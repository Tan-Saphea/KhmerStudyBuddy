import { ALL_LESSONS } from "@/lib/lessons";
import { getProgress, WEAK_BELOW } from "@/lib/services/progress";

/**
 * Data for the /learn page. Everything comes from saved attempts.
 * Status per lesson: done (mastery >= 70), retry (tried, below 70), open, locked
 * (a lesson unlocks once the previous lesson in the same chapter has been tried).
 */
export async function getLearnData(userId, courseId) {
  const progress = await getProgress(userId);
  const byLesson = new Map(progress.lessons.map((l) => [l.lessonId, l]));

  // Lessons unlock in order within a chapter; the first lesson of each chapter is always open.
  let previousTried = true;
  let currentChapter = null;
  const lessons = ALL_LESSONS
    .filter((l) => l.courseId === courseId)
    .sort((a, b) => a.order - b.order)
    .map((l) => {
      if (l.chapter !== currentChapter) {
        currentChapter = l.chapter;
        previousTried = true;
      }
      const p = byLesson.get(l.id);
      const tried = Boolean(p);
      const status = !previousTried ? "locked" : !tried ? "open" : p.mastery >= WEAK_BELOW ? "done" : "retry";
      previousTried = tried;
      return {
        id: l.id,
        chapter: l.chapter,
        order: l.order,
        titleKm: l.titleKm,
        titleEn: l.titleEn,
        status,
        mastery: tried ? p.mastery : null,
        attempts: p?.attempts ?? 0,
      };
    });

  // Recommendation: weakest lesson under 70% first, otherwise the next unfinished lesson.
  const weakest = lessons.filter((l) => l.status === "retry").sort((a, b) => a.mastery - b.mastery)[0];
  const next = lessons.find((l) => l.status === "open");
  const recommended = weakest ? { lesson: weakest, reason: "weak" } : next ? { lesson: next, reason: "next" } : null;

  const chapters = [];
  for (const l of lessons) {
    const last = chapters[chapters.length - 1];
    if (last?.title === l.chapter) last.lessons.push(l);
    else chapters.push({ title: l.chapter, lessons: [l] });
  }

  return {
    xp: progress.xp,
    level: progress.level,
    streak: progress.streak,
    total: lessons.length,
    doneCount: lessons.filter((l) => l.status === "done").length,
    recommended,
    chapters,
  };
}
