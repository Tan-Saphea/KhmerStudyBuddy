"use client";
import { useEffect, useRef, useState } from "react";
import { Send, RotateCcw } from "lucide-react";
import Mascot from "@/components/learn/Mascot";
import RichText from "@/components/learn/RichText";
import Button from "@/components/ui/Button";
import { COURSES } from "@/lib/curriculum";

const STARTERS = {
  math12: [
    "ពន្យល់ពីលីមីតនៃអនុគមន៍ ជាភាសាងាយៗ",
    "តើដេរីវេមានន័យអ្វី?",
    "របៀបគណនាអាំងតេក្រាលមិនកំណត់",
    "តើអ៊ីពែបូលខុសពីអេលីបយ៉ាងដូចម្តេច?",
  ],
  "ai-engineer": [
    "តើ Prompt Engineering គឺជាអ្វី?",
    "ពន្យល់ពី RAG ជាភាសាខ្មែរ",
    "តើ Finetuning ខុសពី Prompting យ៉ាងដូចម្តេច?",
    "តើ Foundation Model គឺជាអ្វី?",
  ],
};

const ERROR_TEXT = "មិនអាចទទួលចម្លើយពីគ្រូ AI បានទេ សូមព្យាយាមម្ដងទៀត";

const LESSON_STARTERS = [
  "ពន្យល់មេរៀននេះឱ្យងាយយល់",
  "តើចំណុចសំខាន់នៃមេរៀននេះជាអ្វី?",
  "សូមឱ្យឧទាហរណ៍ដោះស្រាយមួយជាជំហានៗ",
];

/** `embedded` = compact version inside the lesson page's panel (no header, lesson-specific starters). */
export default function TutorChat({ defaultCourse, lessonId, initialQuestion = "", embedded = false }) {
  const [course, setCourse] = useState(defaultCourse);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState(initialQuestion);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: embedded ? "nearest" : "end" });
  }, [messages, busy, error]);

  async function ask(text, history = messages) {
    const content = text.trim();
    if (!content || busy) return;
    const next = [...history, { role: "user", content }];
    setMessages(next);
    setInput("");
    setError("");
    setBusy(true);
    try {
      const res = await fetch("/api/tutor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ courseId: course, lessonId, messages: next }),
      });
      if (res.status === 503) {
        setMessages(next);
        setError("គ្រូ AI មិនទាន់ត្រូវបានកំណត់ (ខ្វះ ANTHROPIC_API_KEY)");
        return;
      }
      if (!res.ok || !res.body) throw new Error();
      setMessages([...next, { role: "assistant", content: "" }]);
      const reader = res.body.getReader();
      const decoder = new TextDecoder();
      let answer = "";
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        answer += decoder.decode(value, { stream: true });
        setMessages([...next, { role: "assistant", content: answer }]);
      }
      if (!answer) throw new Error();
    } catch {
      setMessages(next);
      setError(ERROR_TEXT);
    } finally {
      setBusy(false);
    }
  }

  const retry = () => {
    const last = messages[messages.length - 1];
    if (last?.role === "user") ask(last.content, messages.slice(0, -1));
  };

  const lastIsTutor = messages.length > 0 && messages[messages.length - 1].role === "assistant";
  const waiting = busy && !lastIsTutor || (busy && messages[messages.length - 1]?.content === "");

  return (
    <div className={embedded ? "flex h-full min-h-0 flex-col" : "flex min-h-[calc(100vh-6rem)] flex-col gap-4 md:min-h-[calc(100vh-4rem)]"}>
      {!embedded && <header className="flex flex-wrap items-center justify-between gap-2">
        <h1 className="text-2xl font-bold">គ្រូ AI</h1>
        <label className="flex items-center gap-2 font-semibold">
          <span className="sr-only">មុខវិជ្ជា</span>
          <select value={course} disabled={busy} onChange={(e) => { setCourse(e.target.value); setMessages([]); setError(""); }}
            className="focus-ring min-h-11 rounded-xl border-2 border-line bg-surface px-3">
            {COURSES.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}
          </select>
        </label>
      </header>}
      {lessonId && !embedded && <p className="rounded-xl bg-primary/10 px-3 py-2 text-sm text-primary">មេរៀន៖ {lessonId}</p>}

      <div className={`flex flex-1 flex-col gap-4 ${embedded ? "min-h-0 overflow-y-auto p-4" : "pb-28"}`} aria-live="polite">
        {messages.length === 0 && (
          <div className="flex flex-col items-center gap-4 py-6 text-center">
            <Mascot className="size-20" />
            <p className="font-semibold">សួស្ដី! សួរសំណួរអ្វីក៏បាន ឬជ្រើសរើសមួយខាងក្រោម</p>
            <div className="grid w-full gap-2 sm:grid-cols-2">
              {(embedded ? LESSON_STARTERS : STARTERS[course]).map((q) => (
                <button key={q} onClick={() => ask(q)}
                  className="focus-ring min-h-11 rounded-2xl border-2 border-line bg-surface p-3 text-left transition-colors duration-150 hover:border-primary/60">
                  {q}
                </button>
              ))}
            </div>
          </div>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="animate-pop ml-auto max-w-[85%] rounded-2xl rounded-br-md bg-primary p-3 font-semibold text-white">
              {m.content}
            </div>
          ) : m.content ? (
            <div key={i} className="animate-pop flex max-w-[92%] gap-2">
              <Mascot className="size-9 shrink-0" />
              <div className="flex flex-col gap-2">
                <div className="rounded-2xl rounded-tl-md border border-line bg-surface p-3 shadow-soft">
                  <RichText text={m.content} />
                </div>
                {i === messages.length - 1 && !busy && (
                  <div className="flex flex-wrap gap-2">
                    <Button variant="secondary" className="text-sm" onClick={() => ask("សូមពន្យល់ម្តងទៀតឱ្យងាយយល់ជាងមុន")}>
                      ពន្យល់ម្តងទៀតឱ្យងាយ
                    </Button>
                    <Button variant="secondary" className="text-sm" onClick={() => ask("សូមឱ្យលំហាត់ស្រដៀងគ្នា ១ ដើម្បីខ្ញុំអនុវត្ត")}>
                      ឱ្យលំហាត់ស្រដៀង
                    </Button>
                  </div>
                )}
              </div>
            </div>
          ) : null,
        )}

        {waiting && (
          <div className="flex items-center gap-2" role="status" aria-label="គ្រូ AI កំពុងសរសេរ">
            <Mascot className="size-9 shrink-0" />
            <div className="flex gap-1 rounded-2xl border border-line bg-surface px-4 py-3">
              {[0, 1, 2].map((d) => (
                <span key={d} className="size-2 animate-bounce rounded-full bg-primary" style={{ animationDelay: `${d * 120}ms` }} />
              ))}
            </div>
          </div>
        )}

        {error && (
          <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl border border-danger/40 bg-danger/5 p-3 font-semibold text-danger">
            {error}
            <Button variant="secondary" onClick={retry}><RotateCcw className="size-4" aria-hidden />ព្យាយាមម្ដងទៀត</Button>
          </div>
        )}
        <div ref={bottomRef} />
      </div>

      <form
        onSubmit={(e) => { e.preventDefault(); ask(input); }}
        className={embedded ? "border-t border-line bg-surface p-3" : "fixed inset-x-0 bottom-16 z-10 border-t border-line bg-surface p-3 md:bottom-0 md:left-64"}
      >
        <div className="mx-auto flex max-w-3xl gap-2">
          <input value={input} onChange={(e) => setInput(e.target.value)} maxLength={4000} placeholder="សរសេរសំណួររបស់អ្នក..."
            aria-label="សំណួរ" className="focus-ring min-h-11 min-w-0 flex-1 rounded-2xl border-2 border-line px-4" />
          <Button type="submit" disabled={!input.trim()} loading={busy} aria-label="ផ្ញើ"><Send className="size-5" aria-hidden /></Button>
        </div>
      </form>
    </div>
  );
}
