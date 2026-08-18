import { Router } from 'express';
import { AIService } from '../services/AIService';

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

  return router;
}
