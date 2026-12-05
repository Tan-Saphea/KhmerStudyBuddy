import Link from "next/link";
import { Flame, Zap, RotateCcw, Check, AlertTriangle } from "lucide-react";
import { getSession } from "@/lib/auth";
import { getProgress, WEAK_BELOW } from "@/lib/services/progress";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import ProgressRing from "@/components/ui/ProgressRing";
import EmptyState from "@/components/ui/EmptyState";
import WeekChart from "@/components/quiz/WeekChart";

export const dynamic = "force-dynamic";

const linkBtn = "btn-chunky focus-ring inline-flex min-h-11 items-center gap-2 rounded-2xl px-4 py-2 font-bold";
const fmt = (iso) => new Intl.DateTimeFormat("km-KH", { day: "numeric", month: "short", timeZone: "Asia/Phnom_Penh" }).format(new Date(iso));

export default async function ProgressPage() {
  const session = await getSession();
  let data;
  try {
    data = await getProgress(session.user.email);
  } catch (err) {
    console.error("[progress]", err?.message);
    return (
      <>
        <h1 className="mb-4 text-2xl font-bold">ការរីកចម្រើន</h1>
        <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl border border-danger/40 bg-danger/5 p-4 font-semibold text-danger">
          មិនអាចទាញទិន្នន័យបានទេ សូមព្យាយាមម្ដងទៀត
          <Link href="/progress" className={`${linkBtn} border-2 border-line bg-surface text-ink`}><RotateCcw className="size-4" aria-hidden />ព្យាយាមម្ដងទៀត</Link>
        </div>
      </>
    );
  }

  if (data.isEmpty)
    return (
      <>
        <h1 className="mb-4 text-2xl font-bold">ការរីកចម្រើន</h1>
        <EmptyState hint="ធ្វើលំហាត់ម្ដង នោះពិន្ទុ និងចំណុចខ្សោយនឹងបង្ហាញនៅទីនេះ។"
          action={<Link href="/quiz" className={`${linkBtn} bg-primary text-white`}>ចាប់ផ្ដើមធ្វើលំហាត់</Link>} />
      </>
    );

  return (
    <div className="flex flex-col gap-5">
      <h1 className="text-2xl font-bold">ការរីកចម្រើន</h1>

      <div className="flex flex-wrap gap-2">
        <Badge tone="success" icon={Zap}>{data.xp} XP · កម្រិត {data.level}</Badge>
        <Badge tone="warn" icon={Flame}>{data.streak} ថ្ងៃជាប់ៗគ្នា</Badge>
      </div>

      <section aria-labelledby="mastery" className="flex flex-col gap-3">
        <h2 id="mastery" className="text-xl font-bold">ជំនាញតាមមុខវិជ្ជា</h2>
        <div className="grid gap-3 sm:grid-cols-2">
          {data.courses.map((c) => (
            <Card key={c.courseId} className="flex items-center gap-4">
              <ProgressRing value={c.mastery} label={`ជំនាញ ${c.title}`} />
              <div>
                <p className="font-bold">{c.title}</p>
                <p className="text-ink/70">{c.started > 0 ? `បានរៀន ${c.started}/${c.totalLessons} មេរៀន` : "មិនទាន់មានទិន្នន័យ"}</p>
              </div>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="weak" className="flex flex-col gap-3">
        <h2 id="weak" className="text-xl font-bold">ចំណុចខ្សោយ</h2>
        {data.weakTopics.length === 0 ? (
          <Card className="flex items-center gap-2 font-semibold text-secondary"><Check className="size-5" aria-hidden />គ្មានមេរៀនក្រោម {WEAK_BELOW}% ទេ</Card>
        ) : (
          data.weakTopics.map((t) => (
            <Card key={t.lessonId} className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <AlertTriangle className="size-5 shrink-0 text-warn" aria-hidden />
                <div>
                  <p className="font-bold">{t.titleKm}</p>
                  <p className="text-sm text-warn">ជំនាញ {t.mastery}% · ក្រោម {WEAK_BELOW}%</p>
                </div>
              </div>
              <Link href={t.href} className={`${linkBtn} bg-primary text-white`}><RotateCcw className="size-4" aria-hidden />រៀនឡើងវិញ</Link>
            </Card>
          ))
        )}
      </section>

      <section aria-labelledby="week" className="flex flex-col gap-3">
        <h2 id="week" className="text-xl font-bold">សកម្មភាព ៧ ថ្ងៃចុងក្រោយ</h2>
        <Card><WeekChart week={data.week} /><p className="mt-1 text-center text-sm text-ink/70">ចំនួនសំណួរដែលបានធ្វើក្នុងមួយថ្ងៃ</p></Card>
      </section>

      <section aria-labelledby="history" className="flex flex-col gap-3">
        <h2 id="history" className="text-xl font-bold">ប្រវត្តិធ្វើលំហាត់</h2>
        {data.history.map((h, i) => {
          const good = h.score >= WEAK_BELOW;
          return (
            <Card key={`${h.createdAt}-${i}`} className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="truncate font-bold">{h.titleKm}</p>
                <p className="text-sm text-ink/70">{fmt(h.createdAt)} · {h.source === "ai" ? "បង្កើតដោយ AI" : "លំហាត់ក្នុងប្រព័ន្ធ"}</p>
              </div>
              <Badge tone={good ? "success" : "warn"} icon={good ? Check : AlertTriangle}>{h.correct}/{h.total} · {h.score}%</Badge>
            </Card>
          );
        })}
      </section>
    </div>
  );
}
