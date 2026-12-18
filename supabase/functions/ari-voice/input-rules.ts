export const MAX_ARI_TEXT = 100_000;

export function validateAriText(text: string): string | null {
  return text.length > MAX_ARI_TEXT
    ? 'El mensaje supera los 100.000 caracteres. Dividilo en varios mensajes; no se envió ni se recortó.'
    : null;
}