import { requireUser, handleError, toCount } from "@/lib/services/http";
import { startBankQuiz } from "@/lib/services/quiz";

// Start a quiz from the built-in question bank. Answers are not sent.
export async function GET(request) {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  const p = new URL(request.url).searchParams;
  const count = toCount(p.get("count"));
  const courseId = p.get("courseId");
  const lessonId = p.get("lessonId");
  if (!count || !courseId || !lessonId) return Response.json({ error: "invalid" }, { status: 400 });
  try {
    return Response.json({ questions: startBankQuiz({ courseId, lessonId, count }), source: "bank" });
  } catch (err) {
    return handleError(err);
  }
}
