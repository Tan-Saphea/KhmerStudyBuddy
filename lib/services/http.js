import { getSession } from "@/lib/auth";
import { QuizError } from "@/lib/services/quiz";

/** Session email, or a 401 Response. Every student route starts with this. */
export async function requireUser() {
  const email = (await getSession())?.user?.email;
  return email ? { email } : { response: Response.json({ error: "unauthorized" }, { status: 401 }) };
}

export const readJson = (request) => request.json().catch(() => ({}));

export function handleError(err) {
  if (err instanceof QuizError) return Response.json({ error: err.message }, { status: err.status });
  console.error("[api]", err?.message);
  return Response.json({ error: "server error" }, { status: 500 });
}

const toCount = (v) => {
  const n = Number(v ?? 5);
  return n === 5 || n === 10 ? n : null;
};
export { toCount };
