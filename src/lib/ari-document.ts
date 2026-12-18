import { MAX_ARI_TEXT, validateAriText } from '../../supabase/functions/ari-voice/input-rules';

export { MAX_ARI_TEXT, validateAriText };
export const MAX_ARI_FILE_BYTES = 10 * 1024 * 1024;

export async function readAriDocument(file: File): Promise<string> {
  const extension = file.name.split('.').pop()?.toLowerCase();
  if (extension !== 'txt' && extension !== 'docx') throw new Error('Elegí un archivo TXT o DOCX.');
  if (file.size > MAX_ARI_FILE_BYTES) throw new Error('El archivo supera los 10 MB.');
  let text: string;
  if (extension === 'txt') {
    text = await file.text();
  } else {
    const { extractRawText } = await import('mammoth/mammoth.browser');
    try {
      text = (await extractRawText({ arrayBuffer: await file.arrayBuffer() })).value;
    } catch {
      throw new Error('No pude leer ese DOCX. Guardalo de nuevo en Word o compartilo como TXT.');
    }
  }
  if (!text.trim()) throw new Error('El documento no contiene texto. Las imágenes no se leen.');
  const error = validateAriText(text);
  if (error) throw new Error(error);
  return text;
}