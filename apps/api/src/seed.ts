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
