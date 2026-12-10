import express from 'express';
import cors from 'cors';
import path from 'path';
import { fileURLToPath } from 'url';
import modelsRoutes from './routes/models.routes.js';
import settingsRoutes from './routes/settings.routes.js';
import { errorHandler } from './middleware/errorHandler.js';
import { dbReady } from './config/db.js';
import { UPLOADS_ROOT } from './config/paths.js';
import { getClientUrl } from './config/appConfig.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

export function createApp() {
  const app = express();
  const clientUrl = getClientUrl();

  app.use(
    cors({
      origin: [clientUrl, 'http://localhost:5173', 'http://127.0.0.1:5173'],
      credentials: true,
    })
  );
  app.use(express.json());

  app.get('/api/health', (_req, res) => {
    res.json({
      success: true,
      status: 'ok',
      db: dbReady() ? 'connected' : 'disconnected',
    });
  });

  app.use('/api/models', modelsRoutes);
  app.use('/api/settings', settingsRoutes);
  app.use('/uploads', express.static(UPLOADS_ROOT));

  app.use(errorHandler);
  return app;
}