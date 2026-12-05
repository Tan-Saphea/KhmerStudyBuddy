import { getDb } from "@/lib/db";

export async function saveChat({ userId, lessonId, question, answer }) {
  if (!process.env.MONGODB_URI) return; // mock mode without a database: skip saving
  const db = await getDb();
  await db.collection("chats").insertOne({ userId, lessonId: lessonId ?? null, question, answer, createdAt: new Date() });
}
