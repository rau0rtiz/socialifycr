import { expect, test } from 'vitest';
import { readAriDocument, validateAriText, MAX_ARI_FILE_BYTES } from './ari-document';

test('Ari accepts a long script without truncating its ending', async () => {
  const text = 'Guion completo\n'.repeat(4000) + 'FIN DEL GUION';
  expect(validateAriText(text)).toBeNull();
  expect(await readAriDocument({ name: 'guion.txt', size: text.length, text: async () => text } as File)).toBe(text);
});
test('Ari accepts 100000 characters but rejects overflow explicitly', () => {
  expect(validateAriText('a'.repeat(100000))).toBeNull();
  expect(validateAriText('a'.repeat(100001))).not.toBeNull();
});
test('Ari rejects unsupported, oversized and empty documents', async () => {
  await expect(readAriDocument({ name: 'guion.pdf', size: 1 } as File)).rejects.toThrow('TXT o DOCX');
  await expect(readAriDocument({ name: 'guion.docx', size: MAX_ARI_FILE_BYTES + 1 } as File)).rejects.toThrow('10 MB');
  await expect(readAriDocument({ name: 'guion.txt', size: 1, text: async () => ' ' } as File)).rejects.toThrow('no contiene texto');
});