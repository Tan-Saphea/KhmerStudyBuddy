"use client";

import { useCallback, useEffect, useState } from "react";
import { Flame, MapPin, RotateCcw, Sparkles, Star, Trophy } from "lucide-react";
import { api, ApiError } from "@/lib/api";
import type { User } from "@/lib/types";
import { Skeleton } from "@/components/ui/Skeleton";
import { ErrorState } from "@/components/ui/ErrorState";

const KEY = "studybuddy_user";
const DEMO_ID = "demo-user";
const SUBJECT_NAMES: Record<string, string> = {
  math: "គណិតវិទ្យា ថ្នាក់ទី១២",
  chemistry: "គីមីវិទ្យា ថ្នាក់ទី១២",
  ai: "AI Engineer",
};

export function ProfileView() {
  const [user, setUser] = useState<User | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<string | null>(null);

  const load = useCallback(async () => {
    setError(null);
    setUser(null);
    const id = localStorage.getItem(KEY) || DEMO_ID;
    try {
      setUser(await api<User>(`/users/${id}`));
    } catch (e) {
      setError(e instanceof ApiError ? e.message : "មានបញ្ហា សូមព្យាយាមម្តងទៀត");
    }
  }, []);
  useEffect(() => {
    load();
  }, [load]);

  const reset = async () => {
    setBusy(true);
    setNotice(null);
    try {
      setUser(await api<User>(`/users/${DEMO_ID}/reset`, { method: "POST" }));
      localStorage.setItem(KEY, DEMO_ID);
      setConfirming(false);
      setNotice("បានកំណត់គណនីសាកល្បងឡើងវិញ។");
    } catch (e) {
      setNotice(e instanceof ApiError ? e.message : "មានបញ្ហា សូមព្យាយាមម្តងទៀត");
    } finally {
      setBusy(false);
    }
  };

  if (error) return <ErrorState message={error} onRetry={load} />;
  if (!user)
    return (
      <div className="space-y-4" aria-busy="true" aria-label="កំពុងផ្ទុក">
        <Skeleton className="h-28" />
        <Skeleton className="h-32" />
        <Skeleton className="h-24" />
      </div>
    );

  const inLevel = user.xp % 100;
  const stats = [
    { label: "ពិន្ទុ XP", value: user.xp, Icon: Star },
    { label: "កម្រិត", value: user.level, Icon: Trophy },
    { label: "ថ្ងៃជាប់គ្នា", value: user.streak, Icon: Flame },
  ];

  return (
    <div className="space-y-5">
      <section className="flex items-center gap-4 rounded-2xl border border-border bg-surface p-5">
        <span className="grid size-16 shrink-0 place-items-center rounded-full bg-primary text-2xl font-bold text-white" aria-hidden="true">
          {user.name.slice(0, 1)}
        </span>
        <div>
          <h2 className="text-2xl font-bold">{user.name}</h2>
          <p className="text-muted">
            {user.gender || "មិនបញ្ជាក់"}
            {user.province && (
              <span className="ml-3 inline-flex items-center gap-1"><MapPin size={16} aria-hidden="true" /> {user.province}</span>
            )}
          </p>
        </div>
      </section>

      <section className="grid grid-cols-3 gap-3" aria-label="ស្ថិតិ">
        {stats.map(({ label, value, Icon }) => (
          <div key={label} className="rounded-2xl border border-border bg-surface p-4 text-center transition hover:-translate-y-0.5 hover:shadow-sm">
            <Icon className="mx-auto mb-1 text-primary" aria-hidden="true" />
            <div className="text-3xl font-bold tabular-nums">{value}</div>
            <div className="text-sm text-muted">{label}</div>
          </div>
        ))}
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5" aria-label="វឌ្ឍនភាពកម្រិត">
        <div className="mb-2 flex justify-between font-medium">
          <span>ទៅកម្រិត {user.level + 1}</span>
          <span className="tabular-nums">{inLevel} / 100 XP</span>
        </div>
        <div className="h-3 overflow-hidden rounded-full bg-border" role="progressbar" aria-valuenow={inLevel} aria-valuemin={0} aria-valuemax={100}>
          <div className="h-full rounded-full bg-secondary transition-all duration-500" style={{ width: `${inLevel}%` }} />
        </div>
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="mb-3 text-xl font-bold">មុខវិជ្ជាដែលបានជ្រើស</h2>
        {user.subjects.length === 0 ? (
          <p className="text-muted">មិនទាន់មានទិន្នន័យ</p>
        ) : (
          <ul className="flex flex-wrap gap-2">
            {user.subjects.map((s) => (
              <li key={s} className="inline-flex min-h-11 items-center gap-2 rounded-xl bg-primary/10 px-4 font-medium text-primary">
                <Sparkles size={16} aria-hidden="true" /> {SUBJECT_NAMES[s] ?? s}
              </li>
            ))}
          </ul>
        )}
      </section>

      <section className="rounded-2xl border border-border bg-surface p-5">
        <h2 className="mb-1 text-xl font-bold">គណនីសាកល្បង</h2>
        <p className="mb-3 text-muted">កំណត់ពិន្ទុ XP ស៊េរីថ្ងៃ និងវឌ្ឍនភាពរបស់គណនីសាកល្បងត្រឡប់ទៅដើមវិញ។</p>
        {confirming ? (
          <div className="pop flex flex-wrap items-center gap-3 rounded-xl bg-danger/5 p-3" role="alert">
            <span className="font-medium text-danger">តើអ្នកប្រាកដទេ?</span>
            <button
              onClick={reset}
              disabled={busy}
              className="min-h-11 rounded-xl bg-danger px-4 font-bold text-white transition active:translate-y-px disabled:opacity-60"
            >
              {busy ? "កំពុងកំណត់…" : "បាទ/ចាស កំណត់ឡើងវិញ"}
            </button>
            <button onClick={() => setConfirming(false)} className="min-h-11 rounded-xl border-2 border-border px-4 font-bold transition hover:border-primary">
              បោះបង់
            </button>
          </div>
        ) : (
          <button
            onClick={() => setConfirming(true)}
            className="inline-flex min-h-11 items-center gap-2 rounded-xl border-2 border-danger px-4 font-bold text-danger transition hover:bg-danger/5 active:translate-y-px"
          >
            <RotateCcw size={18} aria-hidden="true" /> កំណត់ឡើងវិញ
          </button>
        )}
        {notice && <p className="pop mt-3 font-medium" aria-live="polite">{notice}</p>}
      </section>
    </div>
  );
}
