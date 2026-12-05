import { requireUser, readJson, handleError } from "@/lib/services/http";
import { explainExperiment } from "@/lib/services/lab";

export const maxDuration = 60;

export async function POST(request) {
  const auth = await requireUser();
  if (auth.response) return auth.response;
  const body = await readJson(request);
  if (typeof body.experimentId !== "string") return Response.json({ error: "invalid" }, { status: 400 });
  try {
    return Response.json(
      await explainExperiment({
        experimentId: body.experimentId,
        params: body.params && typeof body.params === "object" ? body.params : {},
        predictionCorrect: typeof body.predictionCorrect === "boolean" ? body.predictionCorrect : null,
      }),
    );
  } catch (err) {
    return handleError(err);
  }
}
