import Link from "next/link";
import { Flame, Zap, RotateCcw, Sparkles, Bot, Trophy } from "lucide-react";
import Mascot from "@/components/learn/Mascot";
import LessonPath from "@/components/learn/LessonPath";
import XpCount from "@/components/learn/XpCount";
import Badge from "@/components/ui/Badge";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import EmptyState from "@/components/ui/EmptyState";
import { getSession } from "@/lib/auth";
import { getUserByEmail } from "@/lib/models/users";
import { COURSES } from "@/lib/curriculum";
import { getLearnData } from "@/lib/services/learn";

export const dynamic = "force-dynamic";

const linkBtn = "btn-chunky focus-ring inline-flex min-h-11 items-center justify-center gap-2 rounded-2xl px-5 py-2 font-bold";

export default async function LearnPage({ searchParams }) {
  const { course } = await searchParams;
  const session = await getSession();
  const email = session.user.email;
  const user = await getUserByEmail(email).catch(() => null);
  const courseId = COURSES.some((c) => c.id === course) ? course : (user?.currentCourse ?? COURSES[0].id);
  const title = COURSES.find((c) => c.id === courseId).title;

  let data;
  try {
    data = await getLearnData(email, courseId);
  } catch (err) {
    console.error("[learn]", err?.message);
    return (
      <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl border border-danger/40 bg-danger/5 p-4 font-semibold text-danger">
        មិនអាចទាញទិន្នន័យមេរៀនបានទេ សូមព្យាយាមម្ដងទៀត
        <Link href={`/learn?course=${courseId}`} className={`${linkBtn} border-2 border-line bg-surface text-ink`}>
          <RotateCcw className="size-4" aria-hidden />ព្យាយាមម្ដងទៀត
        </Link>
      </div>
    );
  }

  const rec = data.recommended;
  const pct = data.total ? (data.doneCount / data.total) * 100 : 0;

  return (
    <div className="flex flex-col gap-5">
      <header className="flex items-center gap-3">
        <Mascot className="size-14 shrink-0" />
        <div className="min-w-0 flex-1">
          <h1 className="truncate text-2xl font-bold">សួស្ដី {user?.name ?? session.user.name ?? ""}!</h1>
          <p className="text-ink/70">តោះរៀនពីកំហុស ដើម្បីឆ្លាតជាងមុន</p>
        </div>
      </header>

      <div className="flex flex-wrap gap-2">
        <Badge tone="success" icon={Zap}><span><XpCount value={data.xp} /> XP · កម្រិត {data.level}</span></Badge>
        <Badge tone="warn" icon={Flame}>{data.streak} ថ្ងៃជាប់ៗគ្នា</Badge>
      </div>

      <nav aria-label="មុខវិជ្ជា" className="grid grid-cols-2 gap-2">
        {COURSES.map((c) => {
          const active = c.id === courseId;
          return (
            <Link key={c.id} href={`/learn?course=${c.id}`} aria-current={active ? "page" : undefined}
              className={`focus-ring flex min-h-11 items-center justify-center rounded-2xl border-2 px-3 py-2 text-center font-semibold transition-colors duration-150 ${
                active ? "border-primary bg-primary text-white" : "border-line bg-surface hover:border-primary/50"
              }`}>
              {c.title}
            </Link>
          );
        })}
      </nav>

      <Card className="flex flex-col gap-2">
        <div className="flex items-center justify-between gap-2 font-bold">
          <span>{title}</span>
          <span className="text-primary">{data.doneCount}/{data.total} មេរៀន</span>
        </div>
        <ProgressBar value={pct} label={`វឌ្ឍនភាព ${title}`} />
      </Card>

      {data.total === 0 ? (
        <EmptyState hint="មុខវិជ្ជានេះមិនទាន់មានមេរៀនទេ។" />
      ) : rec ? (
        <Card className="flex flex-col gap-3 border-2 border-primary/40 bg-primary/5">
          <Badge tone="primary" icon={Sparkles} className="self-start">
            {rec.reason === "weak" ? `ណែនាំ៖ ពិន្ទុទាបបំផុត (${rec.lesson.mastery}%)` : "ណែនាំ៖ មេរៀនបន្ទាប់"}
          </Badge>
          <div>
            <p className="text-xl font-bold">{rec.lesson.titleKm}</p>
            <p className="text-ink/70">{rec.lesson.chapter}</p>
          </div>
          <div className="flex flex-wrap gap-2">
            <Link href={`/lesson/${rec.lesson.id}`} className={`${linkBtn} bg-primary text-white`}>
              {rec.reason === "weak" ? "រៀនឡើងវិញ" : "ចាប់ផ្ដើមមេរៀន"}
            </Link>
            <Link href={`/tutor?course=${courseId}&lesson=${rec.lesson.id}`} className={`${linkBtn} border-2 border-line bg-surface text-ink`}>
              <Bot className="size-5" aria-hidden />សួរគ្រូ AI
            </Link>
          </div>
        </Card>
      ) : (
        <Card className="flex items-center gap-3 border-2 border-secondary/40 bg-secondary/5 font-semibold text-secondary">
          <Trophy className="size-6 shrink-0" aria-hidden />អ្នកបានបញ្ចប់គ្រប់មេរៀនក្នុងមុខវិជ្ជានេះ ពិន្ទុទាំងអស់ពី ៧០% ឡើង!
        </Card>
      )}

      <section aria-labelledby="path" className="flex flex-col gap-3">
        <h2 id="path" className="text-xl font-bold">ផ្លូវមេរៀន</h2>
        <LessonPath chapters={data.chapters} currentId={rec?.lesson.id} />
      </section>
    </div>
  );
}
