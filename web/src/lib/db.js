import mongoose from 'mongoose';
import Appointment from '@/models/Appointment';

const MONGODB_URI = process.env.MONGODB_URI;

/**
 * Next.js reloads modules on every edit in dev, so the connection is cached on
 * `globalThis` to avoid opening a new pool per hot reload.
 */
let cached = globalThis.__dcubeMongoose;
if (!cached) {
  cached = globalThis.__dcubeMongoose = { conn: null, promise: null };
}

export default async function connectDb() {
  if (!MONGODB_URI) {
    throw new Error(
      'MONGODB_URI is not set. Copy .env.example to .env.local and fill it in.'
    );
  }

  if (cached.conn) return cached.conn;

  if (!cached.promise) {
    cached.promise = mongoose
      .connect(MONGODB_URI, {
        bufferCommands: false,
        serverSelectionTimeoutMS: 8000,
      })
      // Mongoose builds indexes in the background by default, so the very
      // first requests after a cold start can race ahead of the unique
      // seatKey index and double-book a slot. Model.init() resolves only
      // once its indexes actually exist, so callers can't observe that gap.
      .then((m) => Appointment.init().then(() => m));
  }

  try {
    cached.conn = await cached.promise;
  } catch (err) {
    cached.promise = null; // let the next request retry
    throw err;
  }

  return cached.conn;
}
