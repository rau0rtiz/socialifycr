import { createClient } from 'npm:@supabase/supabase-js@2';
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors';
import { z } from 'npm:zod@3';
import { postSigned, safeEqual, sha256Hex } from '../_shared/bridge-sign.ts';

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } });

const Body = z.object({
  recipient_id: z.string().min(1).max(100).optional(),
  conversation_id: z.string().uuid().optional(),
  text: z.string().optional(),
  dry_run: z.boolean().optional(),
  action: z.literal('ping_forward').optional(),
});

const CALENDLY_RE = /https?:\/\/(?:www\.)?(?:calendly\.com\/[^\s)]+|socialifycr\.com\/agendar[^\s)]*)/i;

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders });
  if (req.method !== 'POST') return json({ error: 'Método no permitido' }, 405);
  const started = Date.now();
  const admin = createClient(Deno.env.get('SUPABASE_URL')!, Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!);

  try {
    const token = (req.headers.get('Authorization') ?? '').replace(/^Bearer\s+/i, '').trim();
    const { data: bridge } = await admin.from('external_bot_bridge')
      .select('webhook_url, signing_secret, send_token_sha256, webhook_bearer').eq('id', 'vale').maybeSingle();
    if (!token || !bridge?.send_token_sha256 || !safeEqual(await sha256Hex(token), String(bridge.send_token_sha256).toLowerCase())) {
      return json({ error: 'No autorizado' }, 401);
    }

    const parsed = Body.safeParse(await req.json().catch(() => null));
    if (!parsed.success) return json({ error: parsed.error.flatten().fieldErrors }, 400);
    const b = parsed.data;

    if (b.action === 'ping_forward') {
      if (!bridge.webhook_url || !bridge.signing_secret) return json({ error: 'Falta webhook_url o signing_secret' }, 400);
      try {
        const r = await postSigned(bridge.webhook_url, bridge.signing_secret, { event: 'ping', test: true, sent_at: new Date().toISOString() }, false, bridge.webhook_bearer ?? null);
        return json(r);
      } catch (e) {
        return json({ ok: false, status: 0, ms: Date.now() - started, error: String(e) });
      }
    }

    const text = (b.text ?? '').trim();
    if (!text) return json({ error: 'Falta el texto' }, 400);
    if (text.length > 950) return json({ error: 'El mensaje es demasiado largo (máximo 950 caracteres)' }, 400);

    let conversationId = b.conversation_id ?? null;
    if (!conversationId) {
      if (!b.recipient_id) return json({ error: 'Falta recipient_id o conversation_id' }, 400);
      const { data: conn } = await admin.from('channel_connections').select('external_account_id').eq('channel', 'instagram').limit(1).maybeSingle();
      if (!conn?.external_account_id) return json({ error: 'Conversación no encontrada' }, 404);
      const { data: ident } = await admin.from('msg_contact_identities').select('id')
        .eq('channel', 'instagram').eq('external_id', b.recipient_id).eq('receiving_account_id', conn.external_account_id).maybeSingle();
      if (!ident) return json({ error: 'Conversación no encontrada' }, 404);
      const { data: c } = await admin.from('msg_conversations').select('id').eq('identity_id', ident.id).maybeSingle();
      if (!c) return json({ error: 'Conversación no encontrada' }, 404);
      conversationId = c.id;
    }

    const { data: conv } = await admin.from('msg_conversations')
      .select('id, channel, is_demo, msg_contact_identities!inner(external_id, receiving_account_id)')
      .eq('id', conversationId).maybeSingle();
    if (!conv) return json({ error: 'Conversación no encontrada' }, 404);
    if (conv.channel !== 'instagram') return json({ error: 'Solo conversaciones de Instagram' }, 400);
    if (conv.is_demo) return json({ error: 'Las conversaciones de simulación no envían mensajes' }, 400);
    const identity = (conv as any).msg_contact_identities as { external_id: string; receiving_account_id: string };

    const { data: secret } = await admin.from('channel_secrets').select('access_token')
      .eq('channel', 'instagram').order('updated_at', { ascending: false }).limit(1).maybeSingle();
    if (!secret?.access_token) return json({ error: 'Instagram no está conectado' }, 400);

    if (b.dry_run) return json({ ok: true, dry_run: true, conversation_id: conversationId, recipient_id: identity.external_id });

    const linkMatch = text.match(CALENDLY_RE);
    let sentText = text;
    let taggedUrl: string | null = null;
    if (linkMatch) {
      try {
        const url = new URL(linkMatch[0]);
        ['utm_source', 'utm_medium', 'utm_content', 'utm_campaign', 'utm_term'].forEach((k) => url.searchParams.delete(k));
        taggedUrl = url.toString();
        sentText = text.replace(linkMatch[0], taggedUrl);
      } catch {
        taggedUrl = linkMatch[0];
      }
    }

    const res = await fetch('https://graph.instagram.com/v21.0/me/messages', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ recipient: { id: identity.external_id }, message: { text: sentText }, access_token: secret.access_token }),
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok) {
      console.error('vale ig send error', result?.error?.code, result?.error?.error_subcode);
      return json({ error: result?.error?.message ?? 'Instagram rechazó el envío', code: result?.error?.code, error_subcode: result?.error?.error_subcode }, 400);
    }

    const nowIso = new Date().toISOString();
    const { data: inserted, error: msgErr } = await admin.from('msg_messages').insert({
      conversation_id: conversationId,
      receiving_account_id: identity.receiving_account_id,
      external_message_id: result?.message_id ?? null,
      direction: 'outbound',
      author: 'bot',
      body: sentText,
      delivery_status: 'enviado',
      occurred_at: nowIso,
    }).select('id').single();
    if (msgErr) console.error('vale outbound insert error', msgErr);

    if (taggedUrl) {
      await admin.from('msg_link_offers').insert({
        conversation_id: conversationId, message_id: inserted?.id ?? null, url: taggedUrl, offered_by: 'bot', offered_at: nowIso,
      });
      await admin.from('msg_conversations').update({ stage: 'enlace_enviado' })
        .eq('id', conversationId).in('stage', ['nuevo', 'conversando', 'calificado']);
    }

    await admin.from('msg_conversations').update({ last_outbound_at: nowIso, unread_count: 0 }).eq('id', conversationId);

    return json({ sent: true, message_id: result?.message_id ?? null, conversation_id: conversationId, ms: Date.now() - started });
  } catch (err) {
    console.error('vale-ig-send fatal', err);
    return json({ error: 'Error interno' }, 500);
  }
});
