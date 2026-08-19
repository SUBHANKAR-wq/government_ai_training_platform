import { Router } from 'express';
import { AIService } from '../services/AIService';
import { upload } from '../middleware/upload';
import { extractTextFromFile } from '../processors/fileProcessor';

export function createCommunicationRouter(aiService: AIService): Router {
  const router = Router();

  router.post('/generate', async (req, res, next) => {
    try {
      const { tasks, ...input } = req.body;
      if (!tasks || !Array.isArray(tasks)) {
        return res.status(400).json({ error: 'Tasks array is required' });
      }
      const result = await aiService.generateCommunication(input, tasks);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  router.post('/extract', upload.single('file'), async (req, res, next) => {
    try {
      let text = '';
      if (req.file) {
        text = await extractTextFromFile(req.file.path, req.file.mimetype);
      } else if (req.body.text) {
        text = req.body.text;
      } else {
        return res.status(400).json({ error: 'File or text is required' });
      }

      if (!text || text.trim().length === 0) {
        return res.status(400).json({ error: 'Extracted text is empty' });
      }

      const result = await aiService.extractCommunicationMetadata(text);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  return router;
}
