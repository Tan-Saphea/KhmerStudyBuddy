import { getSession } from "@/lib/auth";
import { getUserByEmail } from "@/lib/models/users";
import { listLessons } from "@/lib/services/quiz";
import { COURSES } from "@/lib/curriculum";
import QuizFlow from "@/components/quiz/QuizFlow";

export default async function QuizPage({ searchParams }) {
  const { course, lesson } = await searchParams;
  const session = await getSession();
  const user = await getUserByEmail(session.user.email).catch(() => null);
  const lessons = listLessons();
  const fromLesson = lessons.find((l) => l.id === lesson);
  const courseId = fromLesson?.courseId ?? (COURSES.some((c) => c.id === course) ? course : (user?.currentCourse ?? "math12"));
  return (
    <QuizFlow
      lessons={lessons}
      defaultCourse={courseId}
      defaultLesson={fromLesson?.id ?? null}
      autoStart={Boolean(fromLesson)}
    />
  );
}
