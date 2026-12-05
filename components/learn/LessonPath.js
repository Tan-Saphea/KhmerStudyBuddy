import Link from "next/link";
import { Check, Lock, Play, RotateCcw, Star } from "lucide-react";
import Badge from "@/components/ui/Badge";

const STATUS = {
  done: { label: "បានបញ្ចប់", tone: "success", icon: Check, node: "bg-secondary text-white border-secondary" },
  retry: { label: "ត្រូវរៀនឡើងវិញ", tone: "warn", icon: RotateCcw, node: "bg-surface text-warn border-warn" },
  open: { label: "មេរៀនថ្មី", tone: "primary", icon: Play, node: "bg-surface text-primary border-primary" },
  locked: { label: "ជាប់សោ", tone: "neutral", icon: Lock, node: "bg-line text-ink/50 border-line" },
};

export default function LessonPath({ chapters, currentId }) {
  return (
    <ol className="flex flex-col">
      {chapters.map((ch) => (
        <li key={ch.title} className="flex flex-col gap-2 pb-4">
          <h3 className="font-bold text-ink/70">{ch.title}</h3>
          <ol className="flex flex-col">
            {ch.lessons.map((l, i) => {
              const s = STATUS[l.status];
              const Icon = l.id === currentId && l.status === "open" ? Star : s.icon;
              const locked = l.status === "locked";
              const current = l.id === currentId;
              const body = (
                <div
                  className={`flex min-h-16 flex-1 flex-wrap items-center justify-between gap-2 rounded-2xl border-2 bg-surface p-4 transition-transform duration-150 ${
                    current ? "border-primary shadow-soft" : "border-line"
                  } ${locked ? "text-ink/50" : "hover:-translate-y-0.5"}`}
                >
                  <div className="min-w-0">
                    <p className="font-bold">{l.titleKm}</p>
                    <p className="text-sm text-ink/70">
                      {locked ? "បញ្ចប់មេរៀនមុននេះសិន" : l.mastery === null ? l.titleEn : `ជំនាញ ${l.mastery}% · ធ្វើ ${l.attempts} ដង`}
                    </p>
                  </div>
                  <Badge tone={s.tone} icon={s.icon}>{s.label}</Badge>
                </div>
              );
              return (
                <li key={l.id} className="flex gap-3">
                  <div className="flex flex-col items-center">
                    <span aria-hidden className={`grid size-11 shrink-0 place-items-center rounded-full border-2 ${s.node} ${current ? "ring-4 ring-primary/20" : ""}`}>
                      <Icon className="size-5" />
                    </span>
                    {i < ch.lessons.length - 1 && <span aria-hidden className="my-1 w-0.5 flex-1 bg-line" />}
                  </div>
                  <div className="flex flex-1 pb-3">
                    {locked ? body : (
                      <Link href={`/lesson/${l.id}`} className="focus-ring flex flex-1 rounded-2xl" aria-current={current ? "step" : undefined}>
                        {body}
                      </Link>
                    )}
                  </div>
                </li>
              );
            })}
          </ol>
        </li>
      ))}
    </ol>
  );
}
