import { requireUser, handleError } from "@/lib/services/http";
import { getProgress } from "@/lib/services/progress";

export async function GET() {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  try {
    return Response.json(await getProgress(auth.email));
  } catch (err) {
    return handleError(err);
  }
}
