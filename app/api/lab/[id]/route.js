import { requireUser, handleError } from "@/lib/services/http";
import { getLabQuestions } from "@/lib/services/lab";

// Prediction question first, then 2 quick quiz questions. No answers are sent.
export async function GET(_request, { params }) {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  try {
    return Response.json({ questions: getLabQuestions((await params).id) });
  } catch (err) {
    return handleError(err);
  }
}
