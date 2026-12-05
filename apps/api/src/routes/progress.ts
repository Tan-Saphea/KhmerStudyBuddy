import { Router } from "express";
import * as store from "../store.js";

export const progress = Router();
const WEAK_BELOW = 70;

progress.get("/:userId", async (req, res) => {
  const user = await store.getUser(req.params.userId);
  if (!user) return res.status(404).json({ error: "រកមិនឃើញអ្នកប្រើ" });

  const [rows, lessons, subjects] = await Promise.all([
    store.listProgress(user.id),
    store.allLessons(),
    store.listSubjects(),
  ]);
  const lessonById = new Map(lessons.map((l) => [l.id, l]));

  const bySubject = subjects.map((s) => {
    const total = lessons.filter((l) => l.subjectId === s.id).length;
    const mine = rows.filter((r) => lessonById.get(r.lessonId)?.subjectId === s.id);
    const mastery = mine.length ? Math.round(mine.reduce((a, r) => a + r.mastery, 0) / mine.length) : 0;
    return {
      subjectId: s.id,
      nameKm: s.nameKm,
      mastery,
      lessonsStarted: mine.length,
      lessonsCompleted: mine.filter((r) => r.completed).length,
      totalLessons: total,
    };
  });

  const weakTopics = rows
    .filter((r) => r.quizScores.length > 0 && r.mastery < WEAK_BELOW)
    .sort((a, b) => a.mastery - b.mastery)
    .map((r) => ({
      lessonId: r.lessonId,
      titleKm: lessonById.get(r.lessonId)?.titleKm ?? r.lessonId,
      subjectId: lessonById.get(r.lessonId)?.subjectId,
      mastery: r.mastery,
    }));

  const history = rows
    .filter((r) => r.quizScores.length > 0)
    .sort((a, b) => b.lastStudiedAt.localeCompare(a.lastStudiedAt))
    .map((r) => ({
      lessonId: r.lessonId,
      titleKm: lessonById.get(r.lessonId)?.titleKm ?? r.lessonId,
      lastScore: r.quizScores[r.quizScores.length - 1],
      attempts: r.quizScores.length,
      lastStudiedAt: r.lastStudiedAt,
    }));

  const overallMastery = rows.length ? Math.round(rows.reduce((a, r) => a + r.mastery, 0) / rows.length) : 0;
  const recommended = weakTopics[0] ?? null;

  res.json({
    user: { id: user.id, name: user.name, xp: user.xp, level: user.level, streak: user.streak },
    overallMastery,
    bySubject,
    weakTopics,
    history,
    recommendedLesson: recommended,
    isEmpty: rows.length === 0,
  });
});
