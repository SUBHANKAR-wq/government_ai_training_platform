import fs from 'fs';
import mammoth from 'mammoth';

export async function processDocx(filePath: string): Promise<string> {
  const result = await mammoth.extractRawText({ path: filePath });
  return result.value;
}
