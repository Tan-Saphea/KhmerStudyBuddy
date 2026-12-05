"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { Check, X, RotateCcw, Sparkles, Library, ArrowRight, Bot, TrendingUp } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import ProgressBar from "@/components/ui/ProgressBar";
import ProgressRing from "@/components/ui/ProgressRing";
import Mascot from "@/components/learn/Mascot";
import RichText, { InlineText } from "@/components/learn/RichText";
import { Choice, CountUp, Celebration } from "@/components/quiz/parts";
import { COURSES } from "@/lib/curriculum";
import { api } from "@/lib/api";

export default function QuizFlow({ lessons, defaultCourse, defaultLesson, autoStart }) {
  const [course, setCourse] = useState(defaultCourse);
  const [lessonId, setLessonId] = useState(defaultLesson ?? lessons.find((l) => l.courseId === defaultCourse)?.id ?? null);
  const [count, setCount] = useState(5);
  const [source, setSource] = useState("bank");

  const [phase, setPhase] = useState("setup"); // setup | loading | playing | result
  const [error, setError] = useState(null); // { message, retry }
  const [questions, setQuestions] = useState([]);
  const [index, setIndex] = useState(0);
  const [picked, setPicked] = useState(null);
  const [feedback, setFeedback] = useState(null); // { correct, correctIndex, explanationKm }
  const [checking, setChecking] = useState(false);
  const [answers, setAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const settings = useRef(null);

  const courseLessons = lessons.filter((l) => l.courseId === course);
  const lesson = lessons.find((l) => l.id === lessonId);
  const bankMax = lesson?.bankCount ?? 0;
  const effectiveCount = source === "bank" ? Math.min(count, bankMax) : count;

  // No bank questions for this lesson: default to AI-generated ones.
  useEffect(() => {
    if (lesson && bankMax === 0 && source === "bank") setSource("ai");
  }, [lesson, bankMax, source]);

  const start = useCallback(async (cfg) => {
    settings.current = cfg;
    setError(null);
    setPhase("loading");
    try {
      const data =
        cfg.source === "ai"
          ? await api("/quiz/generate", { method: "POST", body: { courseId: cfg.course, lessonId: cfg.lessonId, count: cfg.count } })
          : await api(`/quiz?courseId=${cfg.course}&lessonId=${cfg.lessonId}&count=${cfg.count}`);
      setQuestions(data.questions);
      setIndex(0);
      setPicked(null);
      setFeedback(null);
      setAnswers([]);
      setResult(null);
      setPhase("playing");
    } catch (err) {
      setError({ message: err.message, retry: () => start(cfg), ai: cfg.source === "ai" });
      setPhase("setup");
    }
  }, []);

  // Arriving from "រៀនឡើងវិញ": start straight away with the bank questions.
  const autoStarted = useRef(false);
  useEffect(() => {
    if (autoStart && defaultLesson && !autoStarted.current) {
      autoStarted.current = true;
      const bc = lessons.find((l) => l.id === defaultLesson)?.bankCount ?? 5;
      // Lessons without bank questions go straight to AI-generated ones.
      start(bc > 0
        ? { course: defaultCourse, lessonId: defaultLesson, count: Math.min(5, bc), source: "bank" }
        : { course: defaultCourse, lessonId: defaultLesson, count: 5, source: "ai" });
    }
  }, [autoStart, defaultCourse, defaultLesson, lessons, start]);

  async function choose(i) {
    if (picked !== null || checking) return;
    const q = questions[index];
    setPicked(i);
    setChecking(true);
    setError(null);
    try {
      const fb = await api("/quiz/check", { method: "POST", body: { questionId: q.id, choiceIndex: i } });
      setFeedback(fb);
      setAnswers((a) => [...a, { questionId: q.id, choiceIndex: i }]);
    } catch (err) {
      setPicked(null);
      setError({ message: err.message, retry: () => setError(null) });
    } finally {
      setChecking(false);
    }
  }

  async function finish(list = answers) {
    setSubmitting(true);
    setError(null);
    try {
      const cfg = settings.current;
      const res = await api("/quiz/submit", {
        method: "POST",
        body: { courseId: cfg.course, lessonId: cfg.lessonId, source: cfg.source, answers: list },
      });
      setResult(res);
      setPhase("result");
    } catch (err) {
      setError({ message: err.message, retry: () => finish(list) });
    } finally {
      setSubmitting(false);
    }
  }

  function next() {
    if (index + 1 < questions.length) {
      setIndex(index + 1);
      setPicked(null);
      setFeedback(null);
    } else finish();
  }

  const errorBox = error && (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl border border-danger/40 bg-danger/5 p-3 font-semibold text-danger">
      {error.message}
      <Button variant="secondary" onClick={error.retry}><RotateCcw className="size-4" aria-hidden />ព្យាយាមម្ដងទៀត</Button>
      {error.ai && (
        <Button variant="secondary" onClick={() => start({ ...settings.current, source: "bank", count: Math.min(settings.current.count, bankMax || 5) })}>
          <Library className="size-4" aria-hidden />ប្រើលំហាត់ក្នុងប្រព័ន្ធ
        </Button>
      )}
    </div>
  );

  // ------------------------------------------------------------- setup
  if (phase === "setup")
    return (
      <div className="flex flex-col gap-5">
        <h1 className="text-2xl font-bold">លំហាត់</h1>
        {errorBox}
        <Card className="flex flex-col gap-5">
          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 font-bold">១. មុខវិជ្ជា</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {COURSES.map((c) => (
                <label key={c.id} className={`focus-within:outline-3 focus-within:outline-primary flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border-2 p-3 font-semibold ${course === c.id ? "border-primary bg-primary/10" : "border-line"}`}>
                  <input type="radio" name="course" className="sr-only" checked={course === c.id}
                    onChange={() => { setCourse(c.id); setLessonId(lessons.find((l) => l.courseId === c.id)?.id ?? null); }} />
                  {course === c.id && <Check className="size-5 text-primary" aria-hidden />}{c.title}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 font-bold">២. មេរៀន</legend>
            {courseLessons.length === 0 ? (
              <p className="text-ink/70">មិនទាន់មានមេរៀន</p>
            ) : (
              <div className="flex flex-col gap-2">
                {courseLessons.map((l) => (
                  <label key={l.id} className={`focus-within:outline-3 focus-within:outline-primary flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border-2 p-3 ${lessonId === l.id ? "border-primary bg-primary/10" : "border-line"}`}>
                    <input type="radio" name="lesson" className="sr-only" checked={lessonId === l.id} onChange={() => setLessonId(l.id)} />
                    {lessonId === l.id && <Check className="size-5 shrink-0 text-primary" aria-hidden />}
                    <span className="flex flex-col"><span className="font-semibold">{l.titleKm}</span><span className="text-sm text-ink/70">{l.chapter}</span></span>
                  </label>
                ))}
              </div>
            )}
          </fieldset>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 font-bold">៣. ចំនួនសំណួរ</legend>
            <div className="flex gap-2">
              {[5, 10].map((n) => (
                <label key={n} className={`focus-within:outline-3 focus-within:outline-primary flex min-h-11 flex-1 cursor-pointer items-center justify-center gap-2 rounded-2xl border-2 p-3 text-lg font-bold ${count === n ? "border-primary bg-primary/10" : "border-line"}`}>
                  <input type="radio" name="count" className="sr-only" checked={count === n} onChange={() => setCount(n)} />
                  {count === n && <Check className="size-5 text-primary" aria-hidden />}{n}
                </label>
              ))}
            </div>
            {source === "bank" && count > bankMax && bankMax > 0 && (
              <p className="text-sm text-warn">មេរៀននេះមានលំហាត់ក្នុងប្រព័ន្ធត្រឹម {bankMax} សំណួរ។ ជ្រើស «បង្កើតដោយ AI» ដើម្បីបានច្រើនជាង។</p>
            )}
          </fieldset>

          <fieldset className="flex flex-col gap-2">
            <legend className="mb-1 font-bold">៤. ប្រភពសំណួរ</legend>
            <div className="grid gap-2 sm:grid-cols-2">
              {[
                { id: "bank", label: "លំហាត់ក្នុងប្រព័ន្ធ", icon: Library },
                { id: "ai", label: "បង្កើតដោយ AI", icon: Sparkles },
              ].map(({ id, label, icon: Icon }) => (
                <label key={id} className={`focus-within:outline-3 focus-within:outline-primary flex min-h-11 cursor-pointer items-center gap-2 rounded-2xl border-2 p-3 font-semibold ${source === id ? "border-primary bg-primary/10" : "border-line"}`}>
                  <input type="radio" name="source" className="sr-only" checked={source === id} onChange={() => setSource(id)} />
                  <Icon className="size-5 text-primary" aria-hidden />{label}
                  {source === id && <Check className="ml-auto size-5 text-primary" aria-hidden />}
                </label>
              ))}
            </div>
          </fieldset>

          <Button className="w-full text-lg" disabled={!lessonId || effectiveCount < 1}
            onClick={() => start({ course, lessonId, count: effectiveCount, source })}>
            ចាប់ផ្ដើម ({effectiveCount} សំណួរ)
          </Button>
        </Card>
      </div>
    );

  // ----------------------------------------------------------- loading
  if (phase === "loading")
    return (
      <div className="flex flex-col gap-4" role="status" aria-live="polite">
        <p className="flex items-center gap-2 font-semibold">
          <Mascot className="size-10" />
          {settings.current?.source === "ai" ? "AI កំពុងបង្កើតសំណួរ… (អាចចំណាយពេលបន្តិច)" : "កំពុងរៀបចំសំណួរ…"}
        </p>
        <Skeleton className="h-3 w-full" />
        <Skeleton className="h-28 w-full" />
        {[0, 1, 2, 3].map((i) => <Skeleton key={i} className="h-14 w-full" />)}
      </div>
    );

  // ------------------------------------------------------------ result
  if (phase === "result" && result) {
    const cfg = settings.current;
    const byId = new Map(questions.map((q) => [q.id, q]));
    const wrong = result.results.filter((r) => !r.correct);
    const lessonTitle = lessons.find((l) => l.id === cfg.lessonId)?.titleKm ?? "";
    const message = result.score === 100 ? "អស្ចារ្យណាស់!" : result.score >= 70 ? "ពូកែណាស់!" : result.score >= 40 ? "ព្យាយាមបន្តិចទៀត!" : "កុំបោះបង់ យើងរៀនពីកំហុសជាមួយគ្នា";
    return (
      <div className="relative flex flex-col gap-5">
        {result.xpEarned > 0 && <Celebration />}
        <Card className="relative flex flex-col items-center gap-3 text-center">
          <Mascot className="size-20" />
          <h1 className="text-2xl font-bold">{message}</h1>
          <p className="text-ink/70">{lessonTitle}</p>
          <ProgressRing value={result.score} size={112} stroke={12} label="ពិន្ទុ" />
          <p className="text-lg font-semibold">ត្រឹមត្រូវ {result.correct} / {result.total}</p>
          <p className="rounded-full bg-secondary/10 px-4 py-1 text-xl font-bold text-secondary" aria-live="polite">
            +<CountUp to={result.xpEarned} /> XP
          </p>
          <div className="mt-2 flex w-full flex-wrap justify-center gap-2">
            <Button onClick={() => start(cfg)}><RotateCcw className="size-4" aria-hidden />ធ្វើម្ដងទៀត</Button>
            <Button variant="secondary" onClick={() => { setPhase("setup"); setError(null); }}>ប្ដូរមេរៀន</Button>
            <Link href="/progress" className="btn-chunky focus-ring inline-flex min-h-11 items-center gap-2 rounded-2xl border-2 border-line bg-surface px-5 py-2 font-semibold hover:bg-background">
              <TrendingUp className="size-4" aria-hidden />មើលការរីកចម្រើន
            </Link>
          </div>
        </Card>

        <section aria-labelledby="review" className="flex flex-col gap-3">
          <h2 id="review" className="text-xl font-bold">{wrong.length ? `ពិនិត្យចម្លើយខុស (${wrong.length})` : "ចម្លើយទាំងអស់ត្រឹមត្រូវ"}</h2>
          {wrong.length === 0 && <p className="flex items-center gap-2 font-semibold text-secondary"><Check className="size-5" aria-hidden />មិនមានចម្លើយខុសទេ។</p>}
          {wrong.map((r) => {
            const q = byId.get(r.questionId);
            if (!q) return null;
            const ask = `/tutor?course=${cfg.course}&lesson=${cfg.lessonId}&q=${encodeURIComponent(`សូមពន្យល់សំណួរនេះ៖ ${q.questionKm}`.slice(0, 500))}`;
            return (
              <Card key={r.questionId} className="flex flex-col gap-3">
                <RichText text={q.questionKm} />
                <p className="flex items-start gap-2 rounded-xl bg-danger/10 p-2 font-semibold text-danger">
                  <X className="mt-1 size-5 shrink-0" aria-hidden /><span><span className="sr-only">ចម្លើយរបស់អ្នក៖ </span>ចម្លើយអ្នក៖ <InlineText text={q.choices[r.choiceIndex]} /></span>
                </p>
                <p className="flex items-start gap-2 rounded-xl bg-secondary/10 p-2 font-semibold text-secondary">
                  <Check className="mt-1 size-5 shrink-0" aria-hidden /><span>ចម្លើយត្រឹមត្រូវ៖ <InlineText text={q.choices[r.correctIndex]} /></span>
                </p>
                <RichText text={r.explanationKm} />
                <Link href={ask} className="btn-chunky focus-ring inline-flex min-h-11 items-center gap-2 self-start rounded-2xl border-2 border-line bg-surface px-4 py-2 font-semibold hover:bg-background">
                  <Bot className="size-4" aria-hidden />សួរគ្រូ AI
                </Link>
              </Card>
            );
          })}
        </section>
      </div>
    );
  }

  // ----------------------------------------------------------- playing
  const q = questions[index];
  const isLast = index + 1 === questions.length;
  const stateOf = (i) => {
    if (!feedback) return picked === i ? "picked" : "idle";
    if (i === feedback.correctIndex) return "correct";
    if (i === picked) return "wrong";
    return "dim";
  };
  return (
    <div className="flex flex-col gap-4">
      <div className="flex items-center gap-3">
        <ProgressBar value={((index + (feedback ? 1 : 0)) / questions.length) * 100} label="ដំណើរការសំណួរ" />
        <span className="shrink-0 font-bold">{index + 1}/{questions.length}</span>
      </div>
      <Card key={q.id} className="flex flex-col gap-4">
        <RichText text={q.questionKm} />
        <div className="flex flex-col gap-3" role="group" aria-label="ជម្រើសចម្លើយ">
          {q.choices.map((c, i) => (
            <Choice key={i} index={i} text={c} state={stateOf(i)} disabled={picked !== null} onPick={() => choose(i)} />
          ))}
        </div>
        {checking && <Skeleton className="h-16 w-full" />}
        {feedback && (
          <div role="status" className={`animate-pop flex flex-col gap-2 rounded-2xl border-2 p-4 ${feedback.correct ? "border-secondary bg-secondary/10" : "border-danger bg-danger/10"}`}>
            <p className={`flex items-center gap-2 text-lg font-bold ${feedback.correct ? "text-secondary" : "text-danger"}`}>
              {feedback.correct ? <Check className="size-6" aria-hidden /> : <X className="size-6" aria-hidden />}
              {feedback.correct ? "ត្រឹមត្រូវ! +10 XP" : "មិនទាន់ត្រឹមត្រូវទេ"}
            </p>
            <RichText text={feedback.explanationKm} />
          </div>
        )}
      </Card>
      {errorBox}
      {feedback && (
        <Button className="w-full text-lg" onClick={next} loading={submitting}>
          {isLast ? "មើលលទ្ធផល" : "បន្ទាប់"}<ArrowRight className="size-5" aria-hidden />
        </Button>
      )}
    </div>
  );
}
