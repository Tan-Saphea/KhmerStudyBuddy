import { getDb } from "@/lib/db";
import { MOCK_LOGIN } from "@/lib/auth";

// Mock mode without MongoDB: keep users in memory (dev only, lost on restart).
const memory = (globalThis._mockUsers ??= new Map());
const useMemory = () => MOCK_LOGIN && !process.env.MONGODB_URI;

const users = async () => (await getDb()).collection("users");

export async function getUserByEmail(email) {
  if (useMemory()) return memory.get(email) ?? null;
  return (await users()).findOne({ email }, { projection: { _id: 0 } });
}

export async function saveProfile(email, { name, gender, province, currentCourse }) {
  if (useMemory()) {
    const prev = memory.get(email);
    memory.set(email, { email, createdAt: new Date(), ...prev, name, gender, province, currentCourse });
    return memory.get(email);
  }
  await (await users()).updateOne(
    { email },
    { $set: { name, gender, province, currentCourse }, $setOnInsert: { email, createdAt: new Date() } },
    { upsert: true },
  );
  return getUserByEmail(email);
}
