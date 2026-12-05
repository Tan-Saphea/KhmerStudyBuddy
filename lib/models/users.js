import { getDb } from "@/lib/db";

const users = async () => (await getDb()).collection("users");

export async function getUserByEmail(email) {
  return (await users()).findOne({ email }, { projection: { _id: 0 } });
}

export async function saveProfile(email, { name, gender, province, currentCourse }) {
  await (await users()).updateOne(
    { email },
    { $set: { name, gender, province, currentCourse }, $setOnInsert: { email, createdAt: new Date() } },
    { upsert: true },
  );
  return getUserByEmail(email);
}
