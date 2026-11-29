export function asyncHandler(handler) {
  return (req, res, next) => Promise.resolve(handler(req, res, next)).catch(next);
}

export function notFound(req, res) {
  res.status(404).json({ success: false, message: `Route not found: ${req.method} ${req.originalUrl}` });
}

export function errorHandler(error, req, res, _next) {
  console.error(`[PlaceMate] ${req.method} ${req.originalUrl}`, error);
  let status = error.statusCode || 500;
  let message = error.message || 'Internal server error';
  if (error.name === 'ValidationError') { status = 400; message = Object.values(error.errors).map((item) => item.message).join(', '); }
  if (error.code === 11000) { status = 409; message = 'A record with these unique fields already exists.'; }
  if (error.name === 'CastError') { status = 400; message = 'The supplied identifier is invalid.'; }
  res.status(status).json({ success: false, message, ...(process.env.NODE_ENV !== 'production' ? { stack: error.stack } : {}) });
}

export function httpError(statusCode, message) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}
