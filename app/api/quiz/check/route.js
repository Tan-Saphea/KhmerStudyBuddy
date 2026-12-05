import { requireUser, readJson, handleError } from "@/lib/services/http";
import { checkAnswer } from "@/lib/services/quiz";

export async function POST(request) {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  const body = await readJson(request);
  try {
    return Response.json(await checkAnswer({ userId: auth.email, questionId: body.questionId, choiceIndex: body.choiceIndex }));
  } catch (err) {
    return handleError(err);
  }
}
