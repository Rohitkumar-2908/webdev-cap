import jwt from 'jsonwebtoken';
import { env } from '../config/env.js';

export function signAccessToken(user) {
  return jwt.sign({ sub: String(user._id), role: user.role, name: user.name, email: user.email }, env.accessSecret, { expiresIn: env.accessTtl });
}

export function signRefreshToken(user) {
  return jwt.sign({ sub: String(user._id), type: 'refresh' }, env.refreshSecret, { expiresIn: env.refreshTtl });
}

export function verifyAccessToken(token) {
  return jwt.verify(token, env.accessSecret);
}

export function verifyRefreshToken(token) {
  return jwt.verify(token, env.refreshSecret);
}
