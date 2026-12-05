import { getDb } from "@/lib/db";
import { useMemory, mem } from "@/lib/models/memory";

const attempts = async () => (await getDb()).collection("attempts");

export async function saveAttempt(attempt) {
  const doc = { ...attempt, createdAt: new Date() };
  if (useMemory()) mem.attempts.push(doc);
  else await (await attempts()).insertOne({ ...doc });
  return doc;
}

/** All attempts of one user, oldest first. Always filtered by user. */
export async function listAttempts(userId) {
  if (useMemory()) return mem.attempts.filter((a) => a.userId === userId);
  return (await attempts()).find({ userId }, { projection: { _id: 0 } }).sort({ createdAt: 1 }).toArray();
}
