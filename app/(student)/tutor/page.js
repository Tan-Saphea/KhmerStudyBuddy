import { getSession } from "@/lib/auth";
import { getUserByEmail } from "@/lib/models/users";
import { COURSES } from "@/lib/curriculum";
import TutorChat from "@/components/learn/TutorChat";

export default async function TutorPage({ searchParams }) {
  const { lesson, course, q } = await searchParams;
  const session = await getSession();
  const user = await getUserByEmail(session.user.email).catch(() => null);
  const courseId = COURSES.some((c) => c.id === course) ? course : (user?.currentCourse ?? "math12");
  return (
    <TutorChat
      defaultCourse={courseId}
      lessonId={typeof lesson === "string" ? lesson : null}
      initialQuestion={typeof q === "string" ? q.slice(0, 600) : ""}
    />
  );
}
