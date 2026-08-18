import { Router } from 'express';
import { AIService } from '../services/AIService';

export function createGrievanceRouter(aiService: AIService): Router {
  const router = Router();

  router.post('/process', async (req, res, next) => {
    try {
      const { complaints } = req.body;
      if (!complaints || !Array.isArray(complaints)) {
        return res.status(400).json({ error: 'Complaints array is required' });
      }
      const result = await aiService.processGrievances(complaints);
      res.json(result);
    } catch (error) {
      next(error);
    }
  });

  return router;
}
