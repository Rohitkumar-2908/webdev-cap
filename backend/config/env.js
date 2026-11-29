import dotenv from 'dotenv';

dotenv.config();

const nodeEnv = process.env.NODE_ENV || 'development';
if (nodeEnv === 'production' && (!process.env.JWT_ACCESS_SECRET || !process.env.JWT_REFRESH_SECRET)) {
  throw new Error('JWT_ACCESS_SECRET and JWT_REFRESH_SECRET must be set in production.');
}

export const env = {
  port: Number(process.env.PORT || 3000),
  mongoUri: process.env.MONGO_URI || '',
  useMemoryDb: process.env.USE_MEMORY_DB === 'true',
  accessSecret: process.env.JWT_ACCESS_SECRET || 'placemate-dev-access-secret-change-me',
  refreshSecret: process.env.JWT_REFRESH_SECRET || 'placemate-dev-refresh-secret-change-me',
  accessTtl: process.env.ACCESS_TOKEN_TTL || '15m',
  refreshTtl: process.env.REFRESH_TOKEN_TTL || '7d',
  nodeEnv,
};
