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
import { GeminiProvider } from './services/GeminiProvider';

const app = express();

// CORS: allow localhost (dev) + Vercel deployment + custom FRONTEND_URL
const allowedOrigins = [
  'http://localhost:5173',
  'http://localhost:3000',
  config.frontendUrl,
].filter(Boolean);

app.use(cors({
  origin: (origin, callback) => {
    // Allow requests with no origin (mobile apps, curl, etc.)
    if (!origin) return callback(null, true);
    // Allow any Vercel domain for this project
    if (origin.includes('.vercel.app') || allowedOrigins.includes(origin)) {
      return callback(null, true);
    }
    callback(new Error(`CORS: ${origin} not allowed`));
  },
  credentials: true,
}));
app.use(express.json({ limit: '50mb' })); // For large payloads

// AI Service Provider Selection
let aiService;
let providerName = config.aiProvider;

if (config.aiProvider === 'gemini') {
  if (config.aiApiKey) {
    aiService = new GeminiProvider();
  } else {
    console.warn('WARNING: AI_PROVIDER is set to gemini, but AI_API_KEY is not configured. Falling back to MOCK provider.');
    aiService = new MockAIProvider();
    providerName = 'mock (key missing)';
  }
} else if (config.aiProvider === 'openai') {
  aiService = new OpenAIProvider();
} else {
  aiService = new MockAIProvider();
}

console.log(`Starting server with AI Provider: ${providerName.toUpperCase()}`);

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
