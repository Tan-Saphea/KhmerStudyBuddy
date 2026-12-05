import { getSession } from "@/lib/auth";
import { tutorStream } from "@/lib/services/tutor";
import { COURSES } from "@/lib/curriculum";

export const maxDuration = 60;

export async function POST(request) {
  const session = await getSession();
  const email = session?.user?.email;
  if (!email) return Response.json({ error: "unauthorized" }, { status: 401 });

  if (!process.env.ANTHROPIC_API_KEY) return Response.json({ error: "ai_not_configured" }, { status: 503 });

  const body = await request.json().catch(() => ({}));
  const messages = Array.isArray(body.messages) ? body.messages.slice(-10) : [];
  const valid =
    COURSES.some((c) => c.id === body.courseId) &&
    messages.length > 0 &&
    messages[messages.length - 1].role === "user" &&
    messages.every(
      (m) => (m.role === "user" || m.role === "assistant") && typeof m.content === "string" && m.content.length > 0 && m.content.length <= 4000,
    );
  if (!valid) return Response.json({ error: "invalid" }, { status: 400 });

  const lessonId = typeof body.lessonId === "string" ? body.lessonId.slice(0, 40) : null;
  const stream = tutorStream({ userId: email, courseId: body.courseId, lessonId, messages });
  return new Response(stream, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
