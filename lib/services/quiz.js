import bank from "@/lib/data/quiz-bank.json";
import { ALL_LESSONS } from "@/lib/lessons";
import { LAB_EXPERIMENTS, labLessonId } from "@/lib/data/lab-experiments";
import { LAB_QUESTIONS } from "@/lib/data/lab-questions";
import { completeText } from "@/lib/ai";
import { saveAttempt } from "@/lib/models/attempts";
import { insertQuestions, getGeneratedByIds } from "@/lib/models/questions";

export const XP_PER_CORRECT = 10;
export const COUNTS = [5, 10];

export class QuizError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const LEVEL = { easy: 1, medium: 2, hard: 3 };
const bankQuestions = bank.questions.map((q) => ({ ...q, difficulty: LEVEL[q.difficulty] ?? 2 }));

// Lab experiments are scored like quiz lessons: lesson "lab-<id>", questions in fixed order.
const labCourse = (e) => (e.subject === "chemistry" ? "chemistry" : "math12");
const labLessons = LAB_EXPERIMENTS.map((e) => ({ id: labLessonId(e.id), courseId: labCourse(e), titleKm: e.titleKm, lab: true }));
const labQuestions = LAB_EXPERIMENTS.flatMap((e) =>
  LAB_QUESTIONS[e.id].map((q, i) => ({ ...q, id: `${labLessonId(e.id)}-q${i}`, courseId: labCourse(e), lessonId: labLessonId(e.id), difficulty: 2 })),
);
const bankById = new Map([...bankQuestions, ...labQuestions].map((q) => [q.id, q]));
const allLessons = [...ALL_LESSONS, ...labLessons];

/** The 3 lab questions (prediction first), without answers. */
export function getLabQuestions(experimentId) {
  const lessonId = labLessonId(experimentId);
  const list = labQuestions.filter((q) => q.lessonId === lessonId);
  if (list.length === 0) throw new QuizError(404, "experiment not found");
  return list.map(toPublic);
}

/** Lessons for the setup screen (no lesson body, no answers). */
export function listLessons() {
  return ALL_LESSONS.map(({ id, courseId, chapter, order, titleKm, titleEn }) => ({
    id,
    courseId,
    chapter,
    order,
    titleKm,
    titleEn,
    bankCount: bankQuestions.filter((q) => q.lessonId === id).length,
  }));
}

export function findLesson(courseId, lessonId) {
  return allLessons.find((l) => l.id === lessonId && l.courseId === courseId) ?? null;
}

/** Never includes the answer or explanation. */
export const toPublic = ({ id, questionKm, choices, difficulty }) => ({ id, questionKm, choices, difficulty });

function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export function startBankQuiz({ courseId, lessonId, count }) {
  if (!ALL_LESSONS.some((l) => l.id === lessonId && l.courseId === courseId)) throw new QuizError(404, "lesson not found");
  const pool = bankQuestions.filter((q) => q.lessonId === lessonId);
  if (pool.length === 0) throw new QuizError(404, "no questions");
  return shuffle(pool).slice(0, count).map(toPublic);
}

// ---------------------------------------------------------------- AI quiz
const QUIZ_SYSTEM = `You write multiple-choice questions for Cambodian Grade 12 students.
Write all text in Khmer; technical terms may keep English in parentheses. Write math as LaTeX between $ signs.
Return ONLY strict JSON, with no markdown fences, in exactly this shape:
{"questions":[{"questionKm":"...","choices":["...","...","...","..."],"answerIndex":0,"explanationKm":"...","difficulty":1}]}
Rules: exactly 4 different choices, exactly one correct answer, answerIndex is 0-3, difficulty is 1, 2 or 3,
and explanationKm is a short step-by-step explanation in Khmer. Mix the three difficulty levels.`;

function parseJson(text) {
  const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  return JSON.parse(start >= 0 ? cleaned.slice(start, end + 1) : cleaned);
}

/** Keep only well-formed questions: 4 choices, one valid answer index, level 1-3, explanation. */
export function validateQuestions(raw) {
  const list = raw?.questions;
  if (!Array.isArray(list)) return [];
  const out = [];
  for (const q of list) {
    const c = q?.choices;
    if (
      typeof q?.questionKm === "string" && q.questionKm.trim() &&
      typeof q.explanationKm === "string" && q.explanationKm.trim() &&
      Array.isArray(c) && c.length === 4 && c.every((x) => typeof x === "string" && x.trim()) &&
      new Set(c).size === 4 &&
      Number.isInteger(q.answerIndex) && q.answerIndex >= 0 && q.answerIndex <= 3
    ) {
      const d = Number.isInteger(q.difficulty) && q.difficulty >= 1 && q.difficulty <= 3 ? q.difficulty : 2;
      out.push({ questionKm: q.questionKm, choices: c, answerIndex: q.answerIndex, explanationKm: q.explanationKm, difficulty: d });
    }
  }
  return out;
}

export async function generateQuiz({ userId, courseId, lessonId, count }) {
  const lesson = ALL_LESSONS.find((l) => l.id === lessonId && l.courseId === courseId);
  if (!lesson) throw new QuizError(404, "lesson not found");
  let valid;
  try {
    const text = await completeText({
      system: QUIZ_SYSTEM,
      prompt: `Lesson: ${lesson.titleKm} (${lesson.titleEn})\nSummary: ${lesson.summaryKm}\nContent:\n${lesson.contentKm}\n\nWrite ${count} questions from this lesson.`,
      maxTokens: count > 5 ? 5000 : 3000,
    });
    valid = validateQuestions(parseJson(text)).slice(0, count);
  } catch (err) {
    console.warn(`[quiz] AI generation failed: ${String(err?.message).slice(0, 120)}`);
    throw new QuizError(502, "ai failed");
  }
  if (valid.length === 0) throw new QuizError(502, "ai returned no valid questions");
  const saved = await insertQuestions(userId, valid.map((q) => ({ ...q, courseId, lessonId })));
  return saved.map(toPublic);
}

// ------------------------------------------------------------ scoring
async function resolveQuestions(userId, ids) {
  const generated = await getGeneratedByIds(userId, ids.filter((id) => !bankById.has(id)));
  const map = new Map(generated.map((q) => [q.id, q]));
  for (const id of ids) if (bankById.has(id)) map.set(id, bankById.get(id));
  return map;
}

const validChoice = (n) => Number.isInteger(n) && n >= 0 && n <= 3;

/** Instant feedback for one question. The answer is only revealed after the student has chosen. */
export async function checkAnswer({ userId, questionId, choiceIndex }) {
  if (typeof questionId !== "string" || !validChoice(choiceIndex)) throw new QuizError(400, "invalid");
  const q = (await resolveQuestions(userId, [questionId])).get(questionId);
  if (!q) throw new QuizError(404, "question not found");
  return { correct: choiceIndex === q.answerIndex, correctIndex: q.answerIndex, explanationKm: q.explanationKm };
}

/** Score on the server, save the attempt, return the full review. */
export async function submitQuiz({ userId, courseId, lessonId, source, answers }) {
  if (!findLesson(courseId, lessonId)) throw new QuizError(404, "lesson not found");
  if (!Array.isArray(answers) || answers.length === 0 || answers.length > 10) throw new QuizError(400, "invalid answers");
  const ids = answers.map((a) => a?.questionId);
  if (ids.some((id) => typeof id !== "string") || new Set(ids).size !== ids.length) throw new QuizError(400, "invalid answers");
  if (!answers.every((a) => validChoice(a.choiceIndex))) throw new QuizError(400, "invalid answers");

  const byId = await resolveQuestions(userId, ids);
  const results = answers.map((a) => {
    const q = byId.get(a.questionId);
    if (!q || q.lessonId !== lessonId) throw new QuizError(400, "question does not belong to this lesson");
    return {
      questionId: q.id,
      choiceIndex: a.choiceIndex,
      correct: a.choiceIndex === q.answerIndex,
      correctIndex: q.answerIndex,
      explanationKm: q.explanationKm,
    };
  });

  const correct = results.filter((r) => r.correct).length;
  const total = results.length;
  const score = Math.round((correct / total) * 100);
  const xpEarned = correct * XP_PER_CORRECT;
  await saveAttempt({
    userId,
    courseId,
    lessonId,
    source: source === "ai" ? "ai" : "bank",
    answers: results.map(({ questionId, choiceIndex, correct: ok }) => ({ questionId, choiceIndex, correct: ok })),
    score,
    correct,
    total,
    xpEarned,
  });
  return { score, correct, total, xpEarned, results };
}
