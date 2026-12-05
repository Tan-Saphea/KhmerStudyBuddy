import { getSession } from "@/lib/auth";
import { getUserByEmail, saveProfile } from "@/lib/models/users";
import { COURSES, GENDERS, PROVINCES } from "@/lib/curriculum";

async function requireEmail() {
  const session = await getSession();
  return session?.user?.email ?? null;
}

export async function GET() {
  const email = await requireEmail();
  if (!email) return Response.json({ error: "unauthorized" }, { status: 401 });
  try {
    return Response.json({ user: await getUserByEmail(email) });
  } catch {
    return Response.json({ error: "server" }, { status: 500 });
  }
}

export async function PUT(request) {
  const email = await requireEmail();
  if (!email) return Response.json({ error: "unauthorized" }, { status: 401 });

  const body = await request.json().catch(() => ({}));
  const name = typeof body.name === "string" ? body.name.trim() : "";
  const valid =
    name.length >= 1 && name.length <= 60 &&
    GENDERS.some((g) => g.id === body.gender) &&
    PROVINCES.includes(body.province) &&
    COURSES.some((c) => c.id === body.currentCourse);
  if (!valid) return Response.json({ error: "invalid" }, { status: 400 });

  try {
    const user = await saveProfile(email, {
      name, gender: body.gender, province: body.province, currentCourse: body.currentCourse,
    });
    return Response.json({ user });
  } catch {
    return Response.json({ error: "server" }, { status: 500 });
  }
}
