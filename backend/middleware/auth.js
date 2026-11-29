import { verifyAccessToken } from '../utils/tokens.js';
import { findUserById } from '../utils/store.js';
import { httpError } from './error.js';

export async function authenticate(req, _res, next) {
  try {
    const header = req.headers.authorization || '';
    if (!header.startsWith('Bearer ')) throw httpError(401, 'Authentication required.');
    const payload = verifyAccessToken(header.slice(7));
    const user = await findUserById(payload.sub);
    if (!user) throw httpError(401, 'User account was not found.');
    req.user = { ...user, password: undefined, refreshTokenHash: undefined };
    next();
  } catch (error) {
    next(error.statusCode ? error : httpError(401, 'Invalid or expired access token.'));
  }
}

export function authorize(...roles) {
  return (req, _res, next) => {
    if (!req.user || !roles.includes(req.user.role)) return next(httpError(403, 'You do not have permission for this action.'));
    next();
  };
}
