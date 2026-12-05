import { ALL_LESSONS } from "@/lib/lessons";
import { COURSES } from "@/lib/curriculum";
import { LAB_EXPERIMENTS, labLessonId } from "@/lib/data/lab-experiments";
import { listAttempts } from "@/lib/models/attempts";

export const WEAK_BELOW = 70;
const DAY = 86400000;
const WEEKDAY = ["អា", "ច", "អ", "ពុ", "ព្រ", "សុ", "ស"]; // Sunday first

// Days follow Cambodian time (UTC+7) so a late-night quiz counts for the right day.
const dayKey = (d) => new Date(new Date(d).getTime() + 7 * 3600000).toISOString().slice(0, 10);
const keyToUtc = (key) => new Date(`${key}T00:00:00Z`).getTime();
const lessonHref = (id) => (id.startsWith("lab-") ? `/lab/${id.slice(4)}` : `/quiz?lesson=${id}`);
const avg = (xs) => (xs.length ? Math.round(xs.reduce((a, b) => a + b, 0) / xs.length) : 0);

/** Everything on the progress page is computed from saved attempts. */
export async function getProgress(userId) {
  const attempts = await listAttempts(userId);
  const lessonInfo = new Map([
    ...ALL_LESSONS.map((l) => [l.id, l]),
    ...LAB_EXPERIMENTS.map((e) => [labLessonId(e.id), { id: labLessonId(e.id), titleKm: e.titleKm }]),
  ]);

  // XP and streak
  const xp = attempts.reduce((s, a) => s + a.xpEarned, 0);
  const days = new Set(attempts.map((a) => dayKey(a.createdAt)));
  const today = dayKey(new Date());
  let cursor = days.has(today) ? keyToUtc(today) : keyToUtc(today) - DAY; // streak survives until the day ends
  let streak = 0;
  while (days.has(dayKey(cursor))) {
    streak++;
    cursor -= DAY;
  }

  // Per lesson: mastery is the average of the last 3 scores
  const perLesson = new Map();
  for (const a of attempts) {
    const row = perLesson.get(a.lessonId) ?? { lessonId: a.lessonId, courseId: a.courseId, scores: [], lastAt: a.createdAt };
    row.scores.push(a.score);
    row.lastAt = a.createdAt;
    perLesson.set(a.lessonId, row);
  }
  const lessons = [...perLesson.values()].map((r) => ({
    lessonId: r.lessonId,
    courseId: r.courseId,
    titleKm: lessonInfo.get(r.lessonId)?.titleKm ?? r.lessonId,
    href: lessonHref(r.lessonId),
    mastery: avg(r.scores.slice(-3)),
    attempts: r.scores.length,
  }));

  // Chemistry exists only as Lab experiments, so it appears once the student has tried one.
  const hasChem = lessons.some((l) => l.courseId === "chemistry");
  const courseList = hasChem ? [...COURSES, { id: "chemistry", title: "គីមីវិទ្យា (បន្ទប់ពិសោធន៍)" }] : COURSES;
  const courses = courseList.map((c) => {
    const mine = lessons.filter((l) => l.courseId === c.id);
    return {
      courseId: c.id,
      title: c.title,
      mastery: avg(mine.map((l) => l.mastery)),
      started: mine.length,
      totalLessons:
        ALL_LESSONS.filter((l) => l.courseId === c.id).length +
        LAB_EXPERIMENTS.filter((e) => (e.subject === "chemistry" ? "chemistry" : "math12") === c.id).length,
    };
  });

  const weakTopics = lessons.filter((l) => l.mastery < WEAK_BELOW).sort((a, b) => a.mastery - b.mastery);

  const history = attempts
    .slice(-10)
    .reverse()
    .map((a) => ({
      lessonId: a.lessonId,
      courseId: a.courseId,
      titleKm: lessonInfo.get(a.lessonId)?.titleKm ?? a.lessonId,
      score: a.score,
      correct: a.correct,
      total: a.total,
      source: a.source,
      createdAt: new Date(a.createdAt).toISOString(),
    }));

  // Last 7 days, oldest first
  const week = Array.from({ length: 7 }, (_, i) => {
    const t = keyToUtc(today) - (6 - i) * DAY;
    const key = dayKey(t);
    const mine = attempts.filter((a) => dayKey(a.createdAt) === key);
    return {
      date: key,
      label: WEEKDAY[new Date(t).getUTCDay()],
      questions: mine.reduce((s, a) => s + a.total, 0),
      xp: mine.reduce((s, a) => s + a.xpEarned, 0),
    };
  });

  return {
    isEmpty: attempts.length === 0,
    xp,
    level: Math.floor(xp / 100) + 1,
    streak,
    lessons,
    courses,
    weakTopics,
    history,
    week,
  };
}
