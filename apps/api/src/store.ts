// Data access with two interchangeable backends: MongoDB (mongoose) and in-memory mock data.
import { randomUUID } from "node:crypto";
import { getMode } from "./db.js";
import {
  subjects as mockSubjects,
  lessons as mockLessons,
  questions as mockQuestions,
  demoUser,
  demoProgress,
  reactions,
  reagentList,
  type SubjectData,
  type LessonData,
  type QuestionData,
  type UserData,
  type ProgressData,
} from "./data/mock.js";
import { SubjectModel } from "./models/Subject.js";
import { LessonModel } from "./models/Lesson.js";
import { QuestionModel } from "./models/Question.js";
import { UserModel } from "./models/User.js";
import { ProgressModel } from "./models/Progress.js";

// ---- in-memory state (deep copies so mock.ts stays pristine)
const clone = <T>(v: T): T => structuredClone(v);
const mem = {
  subjects: clone(mockSubjects),
  lessons: clone(mockLessons),
  questions: clone(mockQuestions),
  users: [clone(demoUser)] as UserData[],
  progress: clone(demoProgress),
};
const isMongo = () => getMode() === "mongo";
const lean = async <T>(q: PromiseLike<unknown>): Promise<T> => q as Promise<T>;

export async function listSubjects(): Promise<SubjectData[]> {
  if (!isMongo()) return mem.subjects;
  return lean(SubjectModel.find({}, { _id: 0, __v: 0 }).lean());
}

export async function listLessons(subjectId: string): Promise<LessonData[]> {
  if (!isMongo()) return mem.lessons.filter((l) => l.subjectId === subjectId).sort((a, b) => a.order - b.order);
  return lean(LessonModel.find({ subjectId }, { _id: 0, __v: 0 }).sort({ order: 1 }).lean());
}

export async function getLesson(id: string): Promise<LessonData | null> {
  if (!isMongo()) return mem.lessons.find((l) => l.id === id) ?? null;
  return lean(LessonModel.findOne({ id }, { _id: 0, __v: 0 }).lean());
}

export async function allLessons(): Promise<LessonData[]> {
  if (!isMongo()) return mem.lessons;
  return lean(LessonModel.find({}, { _id: 0, __v: 0 }).lean());
}

export async function listQuestions(filter: { subjectId?: string; lessonId?: string }): Promise<QuestionData[]> {
  if (!isMongo()) {
    return mem.questions.filter(
      (q) => (!filter.subjectId || q.subjectId === filter.subjectId) && (!filter.lessonId || q.lessonId === filter.lessonId),
    );
  }
  // Mongoose treats `{ field: undefined }` as `{ field: null }`, so drop unset filters.
  const query = Object.fromEntries(Object.entries(filter).filter(([, v]) => v !== undefined));
  return lean(QuestionModel.find(query, { _id: 0, __v: 0 }).lean());
}

export async function getQuestionsByIds(ids: string[]): Promise<QuestionData[]> {
  if (!isMongo()) return mem.questions.filter((q) => ids.includes(q.id));
  return lean(QuestionModel.find({ id: { $in: ids } }, { _id: 0, __v: 0 }).lean());
}

export async function addQuestions(items: Omit<QuestionData, "id">[]): Promise<QuestionData[]> {
  const withIds = items.map((q) => ({ ...q, id: `gen-${randomUUID().slice(0, 8)}` }));
  if (!isMongo()) mem.questions.push(...withIds);
  else await QuestionModel.insertMany(withIds);
  return withIds;
}

export async function createUser(input: Partial<UserData> & { name: string }): Promise<UserData> {
  const user: UserData = {
    id: `u-${randomUUID().slice(0, 8)}`,
    name: input.name,
    gender: input.gender ?? "",
    province: input.province ?? "",
    subjects: input.subjects ?? [],
    xp: 0,
    level: 1,
    streak: 0,
    lastActiveDate: "",
    createdAt: new Date().toISOString(),
  };
  if (!isMongo()) mem.users.push(user);
  else await UserModel.create(user);
  return user;
}

export async function getUser(id: string): Promise<UserData | null> {
  if (!isMongo()) return mem.users.find((u) => u.id === id) ?? null;
  return lean(UserModel.findOne({ id }, { _id: 0, __v: 0 }).lean());
}

export async function updateUser(id: string, patch: Partial<UserData>): Promise<UserData | null> {
  const { id: _ignore, ...safe } = patch;
  if (!isMongo()) {
    const u = mem.users.find((x) => x.id === id);
    if (!u) return null;
    Object.assign(u, safe);
    return u;
  }
  return lean(UserModel.findOneAndUpdate({ id }, safe, { new: true, projection: { _id: 0, __v: 0 } }).lean());
}

export async function listProgress(userId: string): Promise<ProgressData[]> {
  if (!isMongo()) return mem.progress.filter((p) => p.userId === userId);
  return lean(ProgressModel.find({ userId }, { _id: 0, __v: 0 }).lean());
}

export async function getProgressRow(userId: string, lessonId: string): Promise<ProgressData | null> {
  if (!isMongo()) return mem.progress.find((p) => p.userId === userId && p.lessonId === lessonId) ?? null;
  return lean(ProgressModel.findOne({ userId, lessonId }, { _id: 0, __v: 0 }).lean());
}

export async function saveProgressRow(row: ProgressData): Promise<void> {
  if (!isMongo()) {
    const i = mem.progress.findIndex((p) => p.userId === row.userId && p.lessonId === row.lessonId);
    if (i >= 0) mem.progress[i] = row;
    else mem.progress.push(row);
    return;
  }
  await ProgressModel.updateOne({ userId: row.userId, lessonId: row.lessonId }, row, { upsert: true });
}

export const getReactions = () => reactions;
export const getReagents = () => reagentList;
export const getReaction = (id: string) => reactions.find((r) => r.id === id) ?? null;

/** Restore the demo user and its progress to the seed values. Touches only the demo user's rows. */
export async function resetDemo(): Promise<UserData> {
  const user = clone(demoUser);
  const rows = clone(demoProgress);
  if (!isMongo()) {
    mem.users = mem.users.filter((u) => u.id !== user.id);
    mem.users.push(user);
    mem.progress = mem.progress.filter((p) => p.userId !== user.id).concat(rows);
    return user;
  }
  await UserModel.replaceOne({ id: user.id }, user, { upsert: true });
  await ProgressModel.deleteMany({ userId: user.id });
  await ProgressModel.insertMany(rows);
  return user;
}
