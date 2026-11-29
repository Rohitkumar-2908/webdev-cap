import { createApiApp } from '../backend/app.js';

const app = createApiApp();

function restoreRewrittenPath(req) {
  const rewrittenPath = req.query?.path;
  if (!rewrittenPath || typeof rewrittenPath !== 'string') return;
  const remainingQuery = new URLSearchParams();
  for (const [key, value] of Object.entries(req.query || {})) {
    if (key !== 'path' && value !== undefined) remainingQuery.set(key, String(value));
  }
  req.url = `/api/${rewrittenPath.replace(/^\/+/, '')}${remainingQuery.toString() ? `?${remainingQuery}` : ''}`;
}

export default function handler(req, res) {
  restoreRewrittenPath(req);
  return app(req, res);
}
