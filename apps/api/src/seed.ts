import "dotenv/config";
import mongoose from "mongoose";
import { subjects, lessons, questions, demoUser, demoProgress } from "./data/mock.js";
import { SubjectModel } from "./models/Subject.js";
import { LessonModel } from "./models/Lesson.js";
import { QuestionModel } from "./models/Question.js";
import { UserModel } from "./models/User.js";
import { ProgressModel } from "./models/Progress.js";

const uri = process.env.MONGODB_URI;
if (!uri) {
  console.error("MONGODB_URI is not set (apps/api/.env).");
  process.exit(1);
}

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 4000 });
} catch {
  console.error("Cannot reach MongoDB at the configured MONGODB_URI. Start mongod and retry.");
  process.exit(1);
}

// Safety: seeding wipes subjects/lessons/questions. Refuse to run in a database that holds other collections.
const OURS = new Set(["subjects", "lessons", "questions", "users", "progresses"]);
const existing = (await mongoose.connection.db!.listCollections().toArray()).map((c) => c.name);
const foreign = existing.filter((n) => !OURS.has(n) && !n.startsWith("system."));
if (foreign.length > 0 && !process.argv.includes("--force")) {
  console.error(
    `Refusing to seed "${mongoose.connection.name}": it contains collections this app does not own (${foreign.join(", ")}).\n` +
      "Use a dedicated database name in MONGODB_URI, or pass --force if you are sure.",
  );
  await mongoose.disconnect();
  process.exit(1);
}

await Promise.all([
  SubjectModel.deleteMany({}),
  LessonModel.deleteMany({}),
  QuestionModel.deleteMany({}),
  ProgressModel.deleteMany({ userId: demoUser.id }),
  UserModel.deleteMany({ id: demoUser.id }),
]);
await SubjectModel.insertMany(subjects);
await LessonModel.insertMany(lessons);
await QuestionModel.insertMany(questions);
await UserModel.create(demoUser);
await ProgressModel.insertMany(demoProgress);

console.log(
  `Seeded: ${subjects.length} subjects, ${lessons.length} lessons, ${questions.length} questions, 1 demo user, ${demoProgress.length} progress rows.`,
);
await mongoose.disconnect();
