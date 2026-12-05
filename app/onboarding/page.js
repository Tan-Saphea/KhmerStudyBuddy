import { redirect } from "next/navigation";
import { getSession } from "@/lib/auth";
import { getUserByEmail } from "@/lib/models/users";
import OnboardingForm from "@/components/learn/OnboardingForm";

export default async function OnboardingPage() {
  const session = await getSession();
  if (!session?.user?.email) redirect("/");
  const user = await getUserByEmail(session.user.email).catch(() => null);
  if (user?.currentCourse) redirect("/learn");
  return <OnboardingForm defaultName={session.user.name ?? ""} />;
}
