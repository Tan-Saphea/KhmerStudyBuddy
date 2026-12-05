import { Router } from "express";
import * as store from "../store.js";
import { generateQuiz } from "../services/claude.js";
import type { ProgressData } from "../data/mock.js";

export const quiz = Router();

const toCount = (v: unknown, def = 5) => {
  const n = Number(v ?? def);
  return Number.isInteger(n) && n >= 1 && n <= 20 ? n : null;
};

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

quiz.get("/", async (req, res) => {
  const { subjectId, lessonId } = req.query as Record<string, string | undefined>;
  const count = toCount(req.query.count);
  if (!subjectId && !lessonId) return res.status(400).json({ error: "ត្រូវការ subjectId ឬ lessonId" });
  if (count === null) return res.status(400).json({ error: "count ត្រូវតែជា 1–20" });
  const pool = await store.listQuestions({ subjectId, lessonId });
  if (pool.length === 0) return res.status(404).json({ error: "មិនទាន់មានសំណួរសម្រាប់មេរៀននេះ" });
  res.json({ questions: shuffle(pool).slice(0, count), source: "bank" });
});

quiz.post("/generate", async (req, res) => {
  const { lessonId } = req.body ?? {};
  const count = toCount(req.body?.count, 5);
  if (typeof lessonId !== "string") return res.status(400).json({ error: "ត្រូវការ lessonId" });
  if (count === null) return res.status(400).json({ error: "count ត្រូវតែជា 1–20" });
  const lesson = await store.getLesson(lessonId);
  if (!lesson) return res.status(404).json({ error: "រកមិនឃើញមេរៀន" });
  const bank = shuffle(await store.listQuestions({ lessonId }));
  const { questions, source } = await generateQuiz({ lesson, count, fallbackBank: bank });
  // Mock fallback reuses bank questions that are already stored; AI questions are saved so /submit can score them.
  const saved =
    source === "claude"
      ? await store.addQuestions(questions)
      : bank.slice(0, count);
  res.json({ questions: saved, source });
});

quiz.post("/submit", async (req, res) => {
  const { userId, lessonId, answers } = req.body ?? {};
  if (typeof userId !== "string" || typeof lessonId !== "string" || !Array.isArray(answers) || answers.length === 0)
    return res.status(400).json({ error: "ត្រូវការ userId, lessonId និង answers" });
  if (!answers.every((a) => a && typeof a.questionId === "string" && Number.isInteger(a.choiceIndex)))
    return res.status(400).json({ error: "answers មិនត្រឹមត្រូវ" });

  const user = await store.getUser(userId);
  if (!user) return res.status(404).json({ error: "រកមិនឃើញអ្នកប្រើ" });
  const lesson = await store.getLesson(lessonId);
  if (!lesson) return res.status(404).json({ error: "រកមិនឃើញមេរៀន" });

  const qs = await store.getQuestionsByIds(answers.map((a: { questionId: string }) => a.questionId));
  const byId = new Map(qs.map((q) => [q.id, q]));
  const results = answers.flatMap((a: { questionId: string; choiceIndex: number }) => {
    const q = byId.get(a.questionId);
    if (!q) return [];
    return [{
      questionId: q.id,
      choiceIndex: a.choiceIndex,
      correct: a.choiceIndex === q.answerIndex,
      correctIndex: q.answerIndex,
      explanationKm: q.explanationKm,
    }];
  });
  if (results.length === 0) return res.status(400).json({ error: "មិនមានសំណួរត្រូវគ្នា" });

  const correct = results.filter((r) => r.correct).length;
  const score = Math.round((correct / results.length) * 100);
  const xpEarned = correct * 10;

  const prev = await store.getProgressRow(userId, lessonId);
  const scores = [...(prev?.quizScores ?? []), score];
  const recent = scores.slice(-3);
  const row: ProgressData = {
    userId,
    lessonId,
    completed: (prev?.completed ?? false) || score >= 60,
    quizScores: scores,
    mastery: Math.round(recent.reduce((a, b) => a + b, 0) / recent.length),
    lastStudiedAt: new Date().toISOString(),
  };
  await store.saveProgressRow(row);

  const today = new Date().toISOString().slice(0, 10);
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10);
  let streak = user.streak;
  if (user.lastActiveDate !== today) {
    streak = user.lastActiveDate === yesterday ? user.streak + 1 : user.lastActiveDate ? 1 : Math.max(user.streak, 1);
  }
  const xp = user.xp + xpEarned;
  const updated = await store.updateUser(userId, { xp, level: Math.floor(xp / 100) + 1, streak, lastActiveDate: today });

  res.json({ score, correct, total: results.length, xpEarned, results, mastery: row.mastery, user: updated });
});
