"use client";
import { useEffect, useRef, useState } from "react";
import { Bot, X } from "lucide-react";
import TutorChat from "@/components/learn/TutorChat";

const btn = "btn-chunky focus-ring inline-flex min-h-11 flex-1 items-center justify-center gap-2 rounded-2xl border-2 border-line bg-surface px-5 py-2 font-semibold text-ink hover:bg-background";

/** "Ask AI" button that opens the tutor in a side panel (bottom sheet on phones), without leaving the lesson. */
export default function LessonTutor({ courseId, lessonId, lessonTitle }) {
  const [open, setOpen] = useState(false);
  const [everOpened, setEverOpened] = useState(false);
  const closeRef = useRef(null);
  const openerRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  function toggle(next) {
    setOpen(next);
    if (next) setEverOpened(true);
    else openerRef.current?.focus();
  }

  return (
    <>
      <button ref={openerRef} type="button" className={btn} onClick={() => toggle(true)} aria-haspopup="dialog">
        <Bot className="size-5" aria-hidden />សួរគ្រូ AI
      </button>

      {/* Mounted after the first open and only hidden afterwards, so the conversation is kept. */}
      {everOpened && (
        <div hidden={!open} className="fixed inset-0 z-50 flex items-end justify-center md:items-stretch md:justify-end">
          <button aria-label="បិទ" tabIndex={-1} onClick={() => toggle(false)} className="absolute inset-0 bg-ink/40" />
          <section role="dialog" aria-modal="true" aria-label="គ្រូ AI"
            className="animate-pop relative flex h-[85vh] w-full flex-col overflow-hidden rounded-t-3xl bg-background shadow-soft md:h-full md:w-[28rem] md:rounded-none md:border-l md:border-line">
            <header className="flex items-center justify-between gap-2 border-b border-line bg-surface p-3">
              <div className="min-w-0">
                <p className="font-bold">គ្រូ AI</p>
                <p className="truncate text-sm text-ink/70">មេរៀន៖ {lessonTitle}</p>
              </div>
              <button ref={closeRef} type="button" aria-label="បិទ" onClick={() => toggle(false)}
                className="focus-ring grid size-11 shrink-0 place-items-center rounded-full hover:bg-line/60">
                <X className="size-5" aria-hidden />
              </button>
            </header>
            <div className="min-h-0 flex-1">
              <TutorChat embedded defaultCourse={courseId} lessonId={lessonId} />
            </div>
          </section>
        </div>
      )}
    </>
  );
}
