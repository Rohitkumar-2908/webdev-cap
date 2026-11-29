import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer as createViteServer } from 'vite';
import { env } from './config/env.js';
import { createApiApp } from './app.js';
import { errorHandler, notFound } from './middleware/error.js';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.resolve(__dirname, '..');
const frontendRoot = path.join(root, 'frontend');
const app = createApiApp({ includeErrors: false });

if (env.nodeEnv === 'development') {
  const vite = await createViteServer({ root: frontendRoot, server: { middlewareMode: true, hmr: false }, appType: 'spa' });
  app.use(vite.middlewares);
  app.use('*', async (req, res, next) => {
    if (req.originalUrl.startsWith('/api') || req.originalUrl === '/health' || req.originalUrl === '/manus-routes.json') return next();
    try {
      const fs = await import('node:fs/promises');
      const html = await vite.transformIndexHtml(req.originalUrl, await fs.readFile(path.join(frontendRoot, 'index.html'), 'utf8'));
      res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
    } catch (error) {
      vite.ssrFixStacktrace(error);
      next(error);
    }
  });
} else {
  app.use('/assets', (await import('express')).default.static(path.join(frontendRoot, 'dist', 'assets')));
  app.get('*', (_req, res) => res.sendFile(path.join(frontendRoot, 'dist', 'index.html')));
}

app.use(notFound);
app.use(errorHandler);
app.listen(env.port, '0.0.0.0', () => console.info(`[PlaceMate] API and frontend listening on http://0.0.0.0:${env.port}`));
