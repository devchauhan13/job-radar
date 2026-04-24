import { Router, Request, Response, NextFunction } from 'express';
import { upload } from '../middleware/upload';
import { ResumeParserService } from '../services/resumeParser';
import { ClaudeService } from '../services/claudeService';
import { createError } from '../middleware/errorHandler';

const router = Router();


router.post(
  '/parse',
  upload.single('file'),
  async (req: Request, res: Response, next: NextFunction) => {
    try {
      if (!req.file) {
        return next(createError('No file uploaded. Please attach a PDF, DOCX, or TXT file.', 400));
      }

      const { buffer, originalname } = req.file;

      const rawText = await ResumeParserService.extractText(buffer, originalname);
      const cleanText = ResumeParserService.cleanText(rawText);

      if (cleanText.length < 100) {
        return next(createError('Resume text is too short to parse. Please check your file.', 422));
      }

      const profile = await ClaudeService.extractProfile(cleanText);

      res.json({
        success: true,
        profile,
        rawTextLength: cleanText.length,
      });
    } catch (err) {
      next(err);
    }
  }
);

export default router;
