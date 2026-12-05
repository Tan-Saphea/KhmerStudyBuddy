import mongoose from "mongoose";

export type DbMode = "mongo" | "memory";
let mode: DbMode = "memory";

export const getMode = (): DbMode => mode;

/** Try MongoDB once. On failure, log a single warning and use in-memory mock data. */
export async function connectDb(): Promise<DbMode> {
  const uri = process.env.MONGODB_URI;
  if (!uri) {
    console.warn("[db] MONGODB_URI not set — using in-memory mock data.");
    return (mode = "memory");
  }
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: 2500 });
    mode = "mongo";
    console.log("[db] connected to MongoDB");
  } catch {
    console.warn("[db] MongoDB unreachable — falling back to in-memory mock data.");
    mode = "memory";
  }
  return mode;
}
