import { MongoClient } from "mongodb";

// One connection reused across requests (and across dev hot reloads).
const globalForMongo = globalThis;

export async function getDb() {
  if (!process.env.MONGODB_URI) throw new Error("MONGODB_URI is not set");
  if (!globalForMongo._mongoPromise) {
    globalForMongo._mongoPromise = new MongoClient(process.env.MONGODB_URI).connect();
  }
  const client = await globalForMongo._mongoPromise;
  return client.db();
}
