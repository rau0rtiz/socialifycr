# Conversiones Meta (CAPI) — fase 1: agendas de Calendly de Karen Mathieu → Purchase

## Objetivo
Medir en Meta los dos pasos reales de Karen Mathieu, desde su propio Calendly, sin WhatsApp ni otras plataformas por ahora:

```text
Agenda en Calendly ──▶ evento de agenda (valor estimado)  ← la campaña optimiza con esto
Venta cerrada      ──▶ Purchase real USD ~3500           ← resultado real, misma persona
```

- **Paso 1, agenda:** se envía al instante. Por defecto como **Purchase** con un *valor estimado por agenda* editable (ej. ticket USD 3500 × % de cierre). Así la campaña de Purchase optimiza desde el primer día. Se puede cambiar a evento «Schedule» con un clic.
- **Paso 2, venta:** en la actividad del flujo, cada agenda tiene el botón **«Marcar vendida»** (monto prellenado con USD 3500, editable). Se envía como un evento aparte (`Purchase` real, o «Venta cerrada» personalizado si el paso 1 ya usa Purchase), con los mismos datos de la persona, para que Meta lo ligue al mismo cliente.
- Recomendación inicial: paso 1 = Purchase con valor estimado; paso 2 = evento personalizado «Venta cerrada» con el monto real. Esto evita contar doble Purchase y mantiene la optimización.

## Lo que ve el equipo (nueva sección «Conversiones» en el menú de agencia)

```text
Conversiones
 ├─ Grid de clientes (tarjetas vidrio: logo, estado ● activo / ○ sin configurar, eventos hoy)
 └─ Cliente (ej. Karen Mathieu)
     ├─ Encabezado: píxel conectado, calidad de emparejamiento, últimos 7 días
     ├─ Flujos (tarjetas): [Calendly → Purchase]  [+ Nuevo flujo]
     └─ Actividad en vivo: cada evento enviado, con estado Meta (enviado / prueba / error)
```

Asistente de nuevo flujo en 4 pasos visuales (mismo estilo de proceso que el plan de contenido):
1. **Origen** — Calendly (WhatsApp, Shopify, etc. aparecen como «próximamente»).
2. **Qué cuenta** — qué tipos de evento de Calendly de ese cliente disparan (lista con checkboxes).
3. **Qué recibe Meta** — evento de agenda (Purchase o Schedule), valor estimado con calculadora ticket × % cierre, evento de venta, moneda, píxel.
4. **Probar y activar** — modo prueba con código de Meta, botón «Enviar evento de prueba», ver la respuesta y luego encender.

Diagrama del flujo dentro de la tarjeta: `Calendly ─▶ Socialify ─▶ Meta Purchase`, con pulso cuando entra un evento. Estilo liquid glass + neón de la agencia.

## Comportamiento
- Agenda nueva → 1 evento de agenda (nunca duplicado: mismo identificador por cita).
- «Marcar vendida» → 1 evento de venta por agenda (se puede corregir el monto antes de enviar; una vez enviado queda bloqueado).
- Cancelación → no se borra en Meta (Meta no lo permite); solo se marca en la bitácora.
- Correo, teléfono (+506) y nombre van normalizados y cifrados, como Meta exige.
- Si Meta falla, queda en la bitácora con botón «Reintentar».

## Orden de construcción
1. Tablas: flujos por cliente (píxel, evento, valor, moneda, tipos Calendly, modo prueba, activo) y bitácora de envíos. Solo agencia.
2. Motor de envío a Meta compartido (cifrado, deduplicación, registro de respuesta).
3. Conectar Calendly de Karen: webhook firmado propio, que identifica cliente y llama al motor.
4. Sección «Conversiones»: grid, detalle, asistente, actividad en vivo.
5. Prueba real con código de prueba de Meta en Karen → revisar en el Administrador de eventos → activar.

## Detalles técnicos
- Tablas `capi_flows` (incluye `booking_event`, `booking_value`, `sale_event`, `default_sale_value`) y `capi_events` (tipo agenda/venta, monto, estado) (RLS agency-only, grants authenticated + service_role); `capi_events.event_id` único = `calendly:<invitee uri>` y `sale:<invitee uri>` para dedupe.
- `_shared/meta-capi.ts`: SHA-256 de em/ph/fn/ln, `action_source: "system_generated"`, POST `/{pixel}/events` v21.0, `test_event_code` opcional.
- Token: primero el token de sistema del portafolio de la agencia si tiene acceso al píxel; si no, token CAPI del cliente guardado solo en servidor (nunca devuelto al navegador).
- Calendly de Karen: función `capi-calendly-webhook` con clave de firma por cliente; no toca el `calendly-webhook` actual de Socialify/Ari.
- Edición/prueba vía función autenticada `capi-admin` (verifica rol agencia).

## Pendientes del lado de ustedes
- Píxel de Karen y acceso (token o portafolio).
- Acceso a la cuenta Calendly de Karen.
