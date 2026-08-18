import { Router } from 'express';
import { AIService } from '../services/AIService';
import { upload } from '../middleware/upload';
import { extractTextFromFile } from '../processors/fileProcessor';

export function createSummaryRouter(aiService: AIService): Router {
  const router = Router();

  router.post('/analyze-text', async (req, res, next) => {
    try {
      const { text } = req.body;
      if (!text) {
        return res.status(400).json({ error: 'Text is required' });
      }
      const result = await aiService.analyzeDocument(text);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  router.post('/upload', upload.single('document'), async (req, res, next) => {
    try {
      if (!req.file) {
        return res.status(400).json({ error: 'No file uploaded' });
      }
      
      const text = await extractTextFromFile(req.file.path, req.file.mimetype);
      const result = await aiService.analyzeDocument(text);
      
      res.json({
        ...result,
        extractedText: text.substring(0, 500) + (text.length > 500 ? '...' : '') // Include a snippet or full text depending on requirements
      });
    } catch (error) {
      next(error);
    }
  });

  return router;
}
