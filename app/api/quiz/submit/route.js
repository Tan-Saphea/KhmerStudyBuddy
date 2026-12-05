import { requireUser, readJson, handleError } from "@/lib/services/http";
import { submitQuiz } from "@/lib/services/quiz";

export async function POST(request) {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  const body = await readJson(request);
  try {
    const result = await submitQuiz({
      userId: auth.email,
      courseId: body.courseId,
      lessonId: body.lessonId,
      source: body.source,
      answers: body.answers,
    });
    return Response.json(result);
  } catch (err) {
    return handleError(err);
  }
}
