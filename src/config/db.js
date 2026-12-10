import mongoose from 'mongoose';

let isConnected = false;

export async function connectDB(uri) {
  if (!uri) {
    console.warn('[db] MONGODB_URI not set — settings APIs will fail until configured.');
    return false;
  }
  try {
    await mongoose.connect(uri);
    isConnected = true;
    console.log('[db] Connected to MongoDB');
    return true;
  } catch (err) {
    console.error('[db] MongoDB connection failed:', err.message);
    isConnected = false;
    return false;
  }
}

export function dbReady() {
  return isConnected && mongoose.connection.readyState === 1;
}