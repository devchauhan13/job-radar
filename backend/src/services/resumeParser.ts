import pdfParse from 'pdf-parse';
import mammoth from 'mammoth';
import path from 'path';

export class ResumeParserService {

  static async extractText(
    buffer: Buffer,
    originalName: string
  ): Promise<string> {
    const ext = path.extname(originalName).toLowerCase();

    switch (ext) {
      case '.pdf':
        return ResumeParserService.parsePdf(buffer);
      case '.docx':
        return ResumeParserService.parseDocx(buffer);
      case '.txt':
        return buffer.toString('utf-8');
      default:
        throw new Error(`Unsupported file type: ${ext}`);
    }
  }

  private static async parsePdf(buffer: Buffer): Promise<string> {
    try {
      const data = await pdfParse(buffer);
      if (!data.text || data.text.trim().length < 50) {
        throw new Error('PDF appears to be image-based or empty. Please use a text-based PDF.');
      }
      return data.text;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      throw new Error(`Failed to parse PDF: ${message}`);
    }
  }

  private static async parseDocx(buffer: Buffer): Promise<string> {
    try {
      const result = await mammoth.extractRawText({ buffer });
      if (!result.value || result.value.trim().length < 50) {
        throw new Error('DOCX appears to be empty or unreadable.');
      }
      return result.value;
    } catch (err: unknown) {
      const message = err instanceof Error ? err.message : 'Unknown error';
      throw new Error(`Failed to parse DOCX: ${message}`);
    }
  }

  static cleanText(raw: string): string {
    return raw
      .replace(/\f/g, '\n')
      .replace(/\r\n/g, '\n')
      .replace(/\n{3,}/g, '\n\n')
      .replace(/[ \t]{2,}/g, ' ')
      .trim();
  }
}
