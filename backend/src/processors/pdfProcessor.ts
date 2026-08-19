import fs from 'fs';
const pdfParse = require('pdf-parse-fork');

export async function processPdf(filePath: string): Promise<string> {
  const dataBuffer = fs.readFileSync(filePath);
  const data = await pdfParse(dataBuffer);
  return data.text;
}
