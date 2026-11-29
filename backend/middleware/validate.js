import { httpError } from './error.js';

export function requireFields(fields) {
  return (req, _res, next) => {
    const missing = fields.filter((field) => req.body?.[field] === undefined || req.body?.[field] === '');
    if (missing.length) return next(httpError(400, `Missing required field${missing.length > 1 ? 's' : ''}: ${missing.join(', ')}`));
    next();
  };
}

export function normalizeDriveBody(req, _res, next) {
  if (Array.isArray(req.body?.allowedBranches)) req.body.allowedBranches = req.body.allowedBranches.map((item) => String(item).trim()).filter(Boolean);
  if (typeof req.body?.minCgpa !== 'undefined') req.body.minCgpa = Number(req.body.minCgpa);
  if (typeof req.body?.maxBacklogs !== 'undefined') req.body.maxBacklogs = Number(req.body.maxBacklogs);
  if (typeof req.body?.packageLpa !== 'undefined') req.body.packageLpa = Number(req.body.packageLpa);
  next();
}
