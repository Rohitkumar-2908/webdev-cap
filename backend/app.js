import express from 'express';
import cors from 'cors';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { connectDatabase } from './config/db.js';
import { seedMemory } from './utils/memoryStore.js';
import { setMemoryMode, isMemoryMode } from './utils/store.js';
import authRoutes from './routes/authRoutes.js';
import appRoutes from './routes/appRoutes.js';
import { errorHandler, notFound } from './middleware/error.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
let initialized = false;
let initializationPromise;

async function initializeStore() {
  if (initialized) return;
  if (!initializationPromise) {
    initializationPromise = (async () => {
      const connected = await connectDatabase();
      setMemoryMode(!connected);
      if (!connected) await seedMemory();
      initialized = true;
    })();
  }
  await initializationPromise;
}

export function createApiApp({ includeErrors = true } = {}) {
  const app = express();
  app.disable('x-powered-by');
  app.use(cors());
  app.use(express.json({ limit: '1mb' }));
  app.use(express.urlencoded({ extended: true }));
  app.use((req, _res, next) => initializeStore().then(() => next()).catch(next));

  app.get('/health', (_req, res) => res.json({ success: true, service: 'placemate-api', database: isMemoryMode() ? 'memory-demo' : 'mongodb', timestamp: new Date().toISOString() }));
  app.get('/manus-routes.json', (_req, res) => res.sendFile(path.join(root, 'public', 'manus-routes.json')));
  app.use('/api/auth', authRoutes);
  app.use('/api', appRoutes);

  if (includeErrors) {
    app.use(notFound);
    app.use(errorHandler);
  }
  return app;
}
