import express from 'express';
import cors from 'cors';
import { config } from './config';
import { errorHandler } from './middleware/errorHandler';
import { createCommunicationRouter } from './routes/communication';
import { createSummaryRouter } from './routes/summary';
import { createGrievanceRouter } from './routes/grievance';
import { createAnalysisRouter } from './routes/analysis';
import { MockAIProvider } from './services/MockAIProvider';
import { OpenAIProvider } from './services/OpenAIProvider';

const app = express();

// Middleware
app.use(cors({ origin: config.frontendUrl }));
app.use(express.json({ limit: '50mb' })); // For large payloads

// AI Service Provider Selection
const aiService = config.aiProvider === 'openai' ? new OpenAIProvider() : new MockAIProvider();

console.log(`Starting server with AI Provider: ${config.aiProvider.toUpperCase()}`);

// Routes
app.use('/api/communication', createCommunicationRouter(aiService));
app.use('/api/summary', createSummaryRouter(aiService));
app.use('/api/grievance', createGrievanceRouter(aiService));
app.use('/api/analysis', createAnalysisRouter(aiService));

// Health check
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    mode: config.aiProvider,
    timestamp: new Date().toISOString()
  });
});

// Session Clear (Mock)
app.delete('/api/session/clear', (req, res) => {
  res.json({ success: true });
});

// Global Error Handler
app.use(errorHandler);

// Start server
app.listen(config.port, () => {
  console.log(`Server is running on port ${config.port}`);
});
