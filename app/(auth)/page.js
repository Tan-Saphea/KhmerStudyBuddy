import { redirect } from "next/navigation";
import { Target, MessageCircleQuestion, TrendingUp } from "lucide-react";
import Mascot from "@/components/learn/Mascot";
import SignInButton from "@/components/learn/SignInButton";
import Card from "@/components/ui/Card";
import { getSession, MOCK_LOGIN } from "@/lib/auth";

const FEATURES = [
  { icon: Target, text: "សំណួរកម្រិតសមស្របនឹងសមត្ថភាពរបស់អ្នក" },
  { icon: MessageCircleQuestion, text: "ការពន្យល់ជាជំហានៗ ជាភាសាខ្មែរ ភ្លាមៗក្រោយឆ្លើយ" },
  { icon: TrendingUp, text: "ណែនាំមេរៀនបន្ទាប់ពីលទ្ធផលពិតរបស់អ្នក" },
];

export default async function Welcome() {
  if (await getSession()) redirect("/learn");
  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-6 p-6 text-center">
      <Mascot className="size-28" />
      <h1 className="text-3xl font-bold text-primary">Khmer AI Study Buddy</h1>
      <p className="text-lg">មិនត្រឹមតែប្រាប់ចម្លើយ តែជួយឱ្យសិស្សយល់ពីកំហុសរបស់ខ្លួន</p>
      <ul className="flex w-full flex-col gap-3">
        {FEATURES.map(({ icon: Icon, text }) => (
          <li key={text}>
            <Card className="flex items-center gap-3 p-4 text-left">
              <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
                <Icon className="size-5" aria-hidden />
              </span>
              {text}
            </Card>
          </li>
        ))}
      </ul>
      <SignInButton mock={MOCK_LOGIN} />
    </main>
  );
}
