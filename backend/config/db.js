import mongoose from 'mongoose';
import { env } from './env.js';

export async function connectDatabase() {
  if (env.useMemoryDb || !env.mongoUri) {
    if (env.nodeEnv === 'production') throw new Error('MONGO_URI must be set and USE_MEMORY_DB must be false in production.');
    console.info('[PlaceMate] Using the in-memory demo store. Set MONGO_URI to use MongoDB.');
    return false;
  }

  try {
    await mongoose.connect(env.mongoUri, { serverSelectionTimeoutMS: 2500 });
    console.info('[PlaceMate] MongoDB connected.');
    return true;
  } catch (error) {
    if (env.nodeEnv === 'production') throw error;
    console.warn(`[PlaceMate] MongoDB unavailable; falling back to demo store: ${error.message}`);
    return false;
  }
}
