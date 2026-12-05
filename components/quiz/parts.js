"use client";
import { useEffect, useState } from "react";
import { Check, X } from "lucide-react";
import { InlineText } from "@/components/learn/RichText";

export const LETTERS = ["ក", "ខ", "គ", "ឃ"];

export function CountUp({ to }) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches || to === 0) return setN(to);
    let raf;
    const start = performance.now();
    const tick = (t) => {
      const k = Math.min(1, (t - start) / 900);
      setN(Math.round(to * k));
      if (k < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return <>{n}</>;
}

export function Celebration() {
  const colors = ["bg-primary", "bg-secondary", "bg-warn", "bg-primary/60"];
  return (
    <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-56 overflow-hidden">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          className={`animate-fall absolute top-0 size-2.5 rounded-sm ${colors[i % colors.length]}`}
          style={{ left: `${(i * 37) % 100}%`, animationDelay: `${(i % 8) * 90}ms` }}
        />
      ))}
    </div>
  );
}

export function Choice({ index, text, state, disabled, onPick }) {
  // state: idle | picked | correct | wrong | dim
  const styles = {
    idle: "border-line bg-surface hover:border-primary/60",
    picked: "border-primary bg-primary/10",
    correct: "border-secondary bg-secondary/10",
    wrong: "animate-shake border-danger bg-danger/10",
    dim: "border-line bg-surface opacity-60",
  };
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onPick}
      className={`btn-chunky focus-ring flex min-h-14 w-full items-center gap-3 rounded-2xl border-2 p-3 text-left font-semibold transition-colors duration-150 disabled:cursor-default ${styles[state]}`}
    >
      <span className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-line font-bold">{LETTERS[index]}</span>
      <span className="min-w-0 flex-1 break-words"><InlineText text={text} /></span>
      {state === "correct" && (
        <span className="flex shrink-0 items-center gap-1 text-secondary"><Check className="size-5" aria-hidden />ត្រឹមត្រូវ</span>
      )}
      {state === "wrong" && (
        <span className="flex shrink-0 items-center gap-1 text-danger"><X className="size-5" aria-hidden />ខុស</span>
      )}
    </button>
  );
}

