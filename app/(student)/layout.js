import Nav from "@/components/learn/Nav";
import Mascot from "@/components/learn/Mascot";
import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUserByEmail } from "@/lib/models/users";

// XP and streak mini-card will come from /api/progress (stage 4).
export default async function StudentLayout({ children }) {
  const session = await getSession();
  if (!session?.user?.email) redirect("/");
  const user = await getUserByEmail(session.user.email).catch(() => null);
  if (!user?.currentCourse) redirect("/onboarding");
  return (
    <div className="mx-auto flex min-h-screen max-w-5xl">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 border-r border-line bg-surface p-4 md:flex">
        <div className="flex items-center gap-2 px-2 pt-2">
          <Mascot className="size-10" />
          <span className="font-bold text-primary">Study Buddy</span>
        </div>
        <Nav variant="side" />
      </aside>
      <main className="min-w-0 flex-1 p-4 pb-24 md:p-8 md:pb-8">{children}</main>
      <div className="fixed inset-x-0 bottom-0 border-t border-line bg-surface p-1 md:hidden">
        <Nav variant="mobile" />
      </div>
    </div>
  );
}
