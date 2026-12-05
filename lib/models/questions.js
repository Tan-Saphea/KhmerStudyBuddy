import { randomUUID } from "node:crypto";
import { getDb } from "@/lib/db";
import { useMemory, mem } from "@/lib/models/memory";

// AI-generated questions are stored so the server can score them later.
const questions = async () => (await getDb()).collection("questions");

export async function insertQuestions(userId, items) {
  const docs = items.map((q) => ({ ...q, id: `ai-${randomUUID().slice(0, 12)}`, userId, createdAt: new Date() }));
  if (useMemory()) mem.questions.push(...docs);
  else await (await questions()).insertMany(docs.map((d) => ({ ...d })));
  return docs;
}

export async function getGeneratedByIds(userId, ids) {
  if (ids.length === 0) return [];
  if (useMemory()) return mem.questions.filter((q) => q.userId === userId && ids.includes(q.id));
  return (await questions()).find({ userId, id: { $in: ids } }, { projection: { _id: 0 } }).toArray();
}
