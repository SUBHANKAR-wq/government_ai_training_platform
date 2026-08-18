import fs from 'fs';
import { processPdf } from './pdfProcessor';
import { processDocx } from './docxProcessor';

export async function extractTextFromFile(filePath: string, mimetype: string): Promise<string> {
  let text = '';
  try {
    if (mimetype === 'application/pdf') {
      text = await processPdf(filePath);
    } else if (mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document' || mimetype === 'application/msword') {
      text = await processDocx(filePath);
    } else if (mimetype === 'text/plain') {
      text = fs.readFileSync(filePath, 'utf-8');
    } else {
      throw new Error(`Unsupported file type: ${mimetype}`);
    }
  } finally {
    // Clean up file
    if (fs.existsSync(filePath)) {
      fs.unlinkSync(filePath);
    }
  }
  return text;
}
