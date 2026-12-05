"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import ReactMarkdown from "react-markdown";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";
import "katex/dist/katex.min.css";
import { AlertTriangle, Bot, Droplets, FlaskConical, Flame, Palette, RotateCcw, ShieldAlert, Wind, Loader2 } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { ExplainResponse, Reaction, ReactionEffect, ReactionsResponse } from "@/lib/types";
import { Beaker } from "./Beaker";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";

const EFFECT: Record<ReactionEffect, { label: string; Icon: typeof Wind }> = {
  bubbles: { label: "មានពពុះឧស្ម័ន", Icon: Wind },
  precipitate: { label: "កើតសារធាតុធ្លាក់ (កក)", Icon: Droplets },
  color: { label: "ប្តូរពណ៌", Icon: Palette },
  heat: { label: "បញ្ចេញកម្តៅ", Icon: Flame },
};

type Phase = "idle" | "mixing" | "done";
type Ai = { status: "idle" } | { status: "loading" } | { status: "error"; message: string } | ({ status: "ok" } & ExplainResponse);

export function ChemistryLab() {
  const [data, setData] = useState<ReactionsResponse | null>(null);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [picked, setPicked] = useState<string[]>([]);
  const [over, setOver] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [fx, setFx] = useState(false);
  const [ai, setAi] = useState<Ai>({ status: "idle" });
  const dragging = useRef<string | null>(null);

  const load = useCallback(async () => {
    setLoadError(null);
    setData(null);
    try {
      setData(await api<ReactionsResponse>("/lab/reactions"));
    } catch (e) {
      setLoadError(e instanceof ApiError ? e.message : "មានបញ្ហា សូមព្យាយាមម្តងទៀត");
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const reaction: Reaction | null = useMemo(() => {
    if (!data || picked.length !== 2) return null;
    return data.reactions.find((r) => r.reagents.includes(picked[0]) && r.reagents.includes(picked[1]) && picked[0] !== picked[1]) ?? null;
  }, [data, picked]);

  // Animation timeline once two reagents are in the beaker.
  useEffect(() => {
    if (picked.length !== 2) return;
    setPhase("mixing");
    const t1 = setTimeout(() => setFx(true), 800);
    const t2 = setTimeout(() => setPhase("done"), 2600);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [picked]);

  const add = (name: string) => {
    setPicked((p) => (p.length >= 2 || p.includes(name) ? p : [...p, name]));
  };
  const reset = () => {
    setPicked([]);
    setPhase("idle");
    setFx(false);
    setAi({ status: "idle" });
  };

  const explain = async () => {
    if (!reaction) return;
    setAi({ status: "loading" });
    try {
      const res = await api<ExplainResponse>("/lab/explain", { method: "POST", body: JSON.stringify({ reactionId: reaction.id }) });
      setAi({ status: "ok", ...res });
    } catch (e) {
      setAi({ status: "error", message: e instanceof ApiError ? e.message : "មានបញ្ហា សូមព្យាយាមម្តងទៀត" });
    }
  };

  if (loadError) return <ErrorState message={loadError} onRetry={load} />;
  if (!data)
    return (
      <div className="grid gap-6 md:grid-cols-2" aria-busy="true" aria-label="កំពុងផ្ទុក">
        <Skeleton className="h-72" />
        <Skeleton className="h-72" />
      </div>
    );
  if (data.reagents.length === 0)
    return <p className="rounded-2xl border border-border bg-surface p-6 text-center text-muted">មិនទាន់មានសារធាតុសម្រាប់ពិសោធន៍</p>;

  const full = picked.length >= 2;
  const status =
    phase === "idle" ? (picked.length === 0 ? "ជ្រើសសារធាតុទីមួយ" : "ជ្រើសសារធាតុទីពីរ") : phase === "mixing" ? "កំពុងលាយ…" : "ប្រតិកម្មចប់ហើយ";

  return (
    <div className="space-y-6">
      <div className="flex items-start gap-3 rounded-2xl border border-warning/40 bg-warning/10 p-4" role="note">
        <ShieldAlert className="mt-1 shrink-0 text-warning" aria-hidden="true" />
        <p>
          <strong>សុវត្ថិភាព៖</strong> នេះជាការពិសោធន៍និម្មិត។ នៅមន្ទីរពិសោធន៍ពិត ត្រូវពាក់វ៉ែនតា ស្រោមដៃ និងធ្វើក្រោមការមើលរបស់គ្រូ ហើយកុំភ្លក់ ឬស្ទុះសារធាតុគីមី។
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {/* shelf */}
        <section aria-labelledby="shelf" className="rounded-2xl border border-border bg-surface p-5">
          <h2 id="shelf" className="mb-3 text-xl font-bold">ធ្នើសារធាតុ</h2>
          <div className="grid grid-cols-2 gap-3">
            {data.reagents.map((name) => {
              const used = picked.includes(name);
              return (
                <button
                  key={name}
                  type="button"
                  draggable={!used && !full}
                  onDragStart={(e) => {
                    dragging.current = name;
                    e.dataTransfer.setData("text/plain", name);
                    e.dataTransfer.effectAllowed = "copy";
                  }}
                  onDragEnd={() => {
                    dragging.current = null;
                    setOver(false);
                  }}
                  onClick={() => add(name)}
                  disabled={used || full}
                  aria-pressed={used}
                  className={`flex min-h-14 items-center gap-2 rounded-xl border-2 px-3 py-2 text-left font-medium transition active:translate-y-px ${
                    used ? "border-primary bg-primary/10 text-primary" : "border-border bg-background hover:-translate-y-0.5 hover:border-primary"
                  } disabled:cursor-not-allowed ${!used && full ? "opacity-50" : ""}`}
                >
                  <FlaskConical size={22} className="shrink-0 text-primary" aria-hidden="true" />
                  <span className="break-words">{name}</span>
                  {used && <span className="ml-auto text-sm">✓ ក្នុងកែវ</span>}
                </button>
              );
            })}
          </div>
          <p className="mt-3 text-sm text-muted">ចុច ឬទាញសារធាតុទៅដាក់ក្នុងកែវ (ជ្រើសបាន ២ មុខ)។</p>
        </section>

        {/* beaker */}
        <section aria-labelledby="beaker" className="flex flex-col items-center rounded-2xl border border-border bg-surface p-5">
          <h2 id="beaker" className="mb-3 self-start text-xl font-bold">កែវពិសោធន៍</h2>
          <Beaker count={picked.length} reaction={reaction} fx={fx} over={over} setOver={setOver} onDrop={() => dragging.current && add(dragging.current)} />
          <p className="mt-4 min-h-7 font-medium" aria-live="polite">{status}</p>
          <p className="min-h-7 text-center text-muted">{picked.length > 0 ? picked.join("  +  ") : "កែវទទេ"}</p>
          {fx && reaction && (() => {
            const { label, Icon } = EFFECT[reaction.effect];
            return (
              <p className="pop mt-2 inline-flex items-center gap-2 rounded-full bg-primary/10 px-4 py-1 font-bold text-primary">
                <Icon size={18} aria-hidden="true" /> {label}
              </p>
            );
          })()}
          <button
            type="button"
            onClick={reset}
            disabled={picked.length === 0}
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-border px-5 font-bold transition hover:border-primary active:translate-y-px disabled:opacity-40"
          >
            <RotateCcw size={18} aria-hidden="true" /> ចាប់ផ្តើមឡើងវិញ
          </button>
        </section>
      </div>

      {/* result */}
      {phase === "done" && (
        <section aria-labelledby="result" className="pop rounded-2xl border border-border bg-surface p-5 sm:p-6">
          {reaction ? (
            <>
              <h2 id="result" className="mb-4 text-xl font-bold">លទ្ធផលប្រតិកម្ម</h2>
              <dl className="space-y-4">
                <div>
                  <dt className="text-sm font-bold text-muted">សមីការតុល្យការ</dt>
                  <dd className="mt-1 rounded-xl bg-background p-3 text-lg font-bold sm:text-xl">{reaction.equation}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-muted">ប្រភេទប្រតិកម្ម</dt>
                  <dd>{reaction.reactionType}</dd>
                </div>
                <div>
                  <dt className="text-sm font-bold text-muted">ការសង្កេត</dt>
                  <dd>{reaction.observationKm}</dd>
                </div>
                <div className="flex items-start gap-2 rounded-xl bg-warning/10 p-3">
                  <AlertTriangle size={20} className="mt-1 shrink-0 text-warning" aria-hidden="true" />
                  <div>
                    <dt className="text-sm font-bold">សុវត្ថិភាព</dt>
                    <dd>{reaction.safetyKm}</dd>
                  </div>
                </div>
              </dl>

              <div className="mt-5 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={explain}
                  disabled={ai.status === "loading"}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-lg font-bold text-white shadow-[0_4px_0_#047857] transition active:translate-y-1 active:shadow-none disabled:opacity-60"
                >
                  {ai.status === "loading" ? <Loader2 className="animate-spin" size={20} aria-hidden="true" /> : <Bot size={20} aria-hidden="true" />}
                  សួរ AI ពន្យល់
                </button>
                <button
                  type="button"
                  onClick={reset}
                  className="inline-flex min-h-12 items-center gap-2 rounded-xl border-2 border-border px-5 font-bold transition hover:border-primary active:translate-y-px"
                >
                  <RotateCcw size={18} aria-hidden="true" /> ពិសោធន៍ថ្មី
                </button>
              </div>

              <div aria-live="polite" className="mt-4">
                {ai.status === "loading" && <Skeleton className="h-24" />}
                {ai.status === "error" && <ErrorState message={ai.message} onRetry={explain} />}
                {ai.status === "ok" && (
                  <div className="pop rounded-xl border border-primary/30 bg-primary/5 p-4 [&_p]:my-2 [&_strong]:font-bold">
                    <ReactMarkdown remarkPlugins={[remarkMath]} rehypePlugins={[rehypeKatex]}>{ai.explanation}</ReactMarkdown>
                    {ai.source === "mock" && <p className="mt-2 text-sm text-muted">ចម្លើយគំរូ (AI មិនទាន់ភ្ជាប់)</p>}
                  </div>
                )}
              </div>
            </>
          ) : (
            <div className="text-center">
              <h2 id="result" className="mb-2 text-xl font-bold">មិនមានប្រតិកម្មគួរឱ្យកត់សម្គាល់</h2>
              <p className="mb-4 text-muted">សារធាតុ {picked.join(" និង ")} មិនបង្កើតការប្រែប្រួលដែលអាចមើលឃើញទេ។ សាកល្បងគូផ្សេងទៀត។</p>
              <button
                type="button"
                onClick={reset}
                className="inline-flex min-h-12 items-center gap-2 rounded-xl bg-primary px-5 text-lg font-bold text-white shadow-[0_4px_0_#047857] transition active:translate-y-1 active:shadow-none"
              >
                <RotateCcw size={18} aria-hidden="true" /> ពិសោធន៍ថ្មី
              </button>
            </div>
          )}
        </section>
      )}
    </div>
  );
}
