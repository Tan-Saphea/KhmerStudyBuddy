import { requireUser, readJson, handleError, toCount } from "@/lib/services/http";
import { generateQuiz } from "@/lib/services/quiz";

export const maxDuration = 120;

export async function POST(request) {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  const body = await readJson(request);
  const count = toCount(body.count);
  if (!count || typeof body.courseId !== "string" || typeof body.lessonId !== "string")
    return Response.json({ error: "invalid" }, { status: 400 });
  try {
    const questions = await generateQuiz({ userId: auth.email, courseId: body.courseId, lessonId: body.lessonId, count });
    return Response.json({ questions, source: "ai" });
  } catch (err) {
    return handleError(err);
  }
}
