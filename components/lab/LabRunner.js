"use client";
import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, X, RotateCcw, ArrowRight, Play, Eye, TrendingUp, FlaskConical, ShieldAlert } from "lucide-react";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import Skeleton from "@/components/ui/Skeleton";
import ProgressRing from "@/components/ui/ProgressRing";
import Mascot from "@/components/learn/Mascot";
import RichText from "@/components/learn/RichText";
import { Choice, CountUp, Celebration } from "@/components/quiz/parts";
import { SCENES } from "@/components/lab/scenes";
import { useRun } from "@/components/lab/useRun";
import { labLessonId } from "@/lib/data/lab-experiments";
import { api } from "@/lib/api";

const STEPS = ["ទាយ", "ពិសោធន៍", "ពន្យល់", "សំណួរខ្លី"];
const PHASE_STEP = { loading: 0, predict: 0, experiment: 1, result: 2, quiz: 3, done: 3 };

export default function LabRunner({ experiment: e }) {
  const courseId = e.subject === "chemistry" ? "chemistry" : "math12";
  const lessonId = labLessonId(e.id);
  const Scene = SCENES[e.id];
  const defaults = Object.fromEntries((e.controls ?? []).map((c) => [c.key, c.def]));

  const [phase, setPhase] = useState("loading");
  const [error, setError] = useState(null);
  const [questions, setQuestions] = useState([]);
  const [prediction, setPrediction] = useState(null);
  const [params, setParams] = useState(defaults);
  const [predFb, setPredFb] = useState(null);
  const [explain, setExplain] = useState(null);
  const [qIndex, setQIndex] = useState(1);
  const [picked, setPicked] = useState(null);
  const [fb, setFb] = useState(null);
  const [checking, setChecking] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState([]);
  const [result, setResult] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const run = useRun(e.duration);

  const load = useCallback(async () => {
    setError(null);
    setPhase("loading");
    try {
      const data = await api(`/lab/${e.id}`);
      setQuestions(data.questions);
      setPhase("predict");
    } catch (err) {
      setError({ message: err.message, retry: load });
    }
  }, [e.id]);
  useEffect(() => { load(); }, [load]);

  function restart() {
    run.reset();
    setPrediction(null); setPredFb(null); setExplain(null); setQIndex(1);
    setPicked(null); setFb(null); setQuizAnswers([]); setResult(null);
    setParams(defaults);
    load();
  }

  const predAnswer = () => ({ questionId: questions[0].id, choiceIndex: prediction });

  // Result step: check the prediction on the server, then ask for the explanation.
  async function showResult() {
    setPhase("result");
    setError(null);
    setPredFb(null);
    setExplain(null);
    try {
      const f = await api("/quiz/check", { method: "POST", body: predAnswer() });
      setPredFb(f);
      setExplain(await api("/lab/explain", { method: "POST", body: { experimentId: e.id, params, predictionCorrect: f.correct } }));
    } catch (err) {
      setError({ message: err.message, retry: showResult });
    }
  }

  async function choose(i) {
    if (picked !== null || checking) return;
    setPicked(i);
    setChecking(true);
    setError(null);
    try {
      setFb(await api("/quiz/check", { method: "POST", body: { questionId: questions[qIndex].id, choiceIndex: i } }));
      setQuizAnswers((a) => [...a, { questionId: questions[qIndex].id, choiceIndex: i }]);
    } catch (err) {
      setPicked(null);
      setError({ message: err.message, retry: () => setError(null) });
    } finally {
      setChecking(false);
    }
  }

  async function submit(list = quizAnswers) {
    setSubmitting(true);
    setError(null);
    try {
      setResult(await api("/quiz/submit", { method: "POST", body: { courseId, lessonId, source: "bank", answers: [predAnswer(), ...list] } }));
      setPhase("done");
    } catch (err) {
      setError({ message: err.message, retry: () => submit(list) });
    } finally {
      setSubmitting(false);
    }
  }

  function nextQuestion() {
    if (qIndex < questions.length - 1) {
      setQIndex(qIndex + 1);
      setPicked(null);
      setFb(null);
    } else submit();
  }

  const errorBox = error && (
    <div role="alert" className="flex flex-wrap items-center gap-3 rounded-2xl border border-danger/40 bg-danger/5 p-3 font-semibold text-danger">
      {error.message}
      <Button variant="secondary" onClick={error.retry}><RotateCcw className="size-4" aria-hidden />ព្យាយាមម្ដងទៀត</Button>
    </div>
  );

  const step = PHASE_STEP[phase];
  const header = (
    <>
      <div>
        <Link href="/lab" className="focus-ring text-sm font-semibold text-primary">← បន្ទប់ពិសោធន៍</Link>
        <h1 className="text-2xl font-bold">{e.titleKm}</h1>
      </div>
      <ol className="flex gap-1" aria-label="ជំហាន">
        {STEPS.map((s, i) => (
          <li key={s} aria-current={i === step ? "step" : undefined}
            className={`flex min-h-9 flex-1 items-center justify-center gap-1 rounded-xl px-1 text-sm font-bold ${i === step ? "bg-primary text-white" : i < step ? "bg-primary/10 text-primary" : "bg-line text-ink/70"}`}>
            {i < step ? <Check className="size-4" aria-hidden /> : <span aria-hidden>{i + 1}</span>}
            <span className="truncate">{s}</span>
          </li>
        ))}
      </ol>
    </>
  );

  if (phase === "loading")
    return (
      <div className="flex flex-col gap-4">
        {header}
        {errorBox ?? (<div role="status" aria-label="កំពុងផ្ទុក" className="flex flex-col gap-3"><Skeleton className="h-60 w-full" /><Skeleton className="h-32 w-full" /></div>)}
      </div>
    );

  if (phase === "done" && result) {
    const msg = result.correct === result.total ? "អស្ចារ្យណាស់!" : result.correct >= 2 ? "ពូកែណាស់!" : "បន្តព្យាយាម!";
    return (
      <div className="relative flex flex-col gap-4">
        {result.xpEarned > 0 && <Celebration />}
        {header}
        <Card className="relative flex flex-col items-center gap-3 text-center">
          <Mascot className="size-20" />
          <h2 className="text-2xl font-bold">{msg}</h2>
          <ProgressRing value={result.score} size={104} stroke={12} label="ពិន្ទុ" />
          <p className="text-lg font-semibold">ត្រឹមត្រូវ {result.correct} / {result.total} (ទាយ + សំណួរខ្លី)</p>
          <p className="rounded-full bg-secondary/10 px-4 py-1 text-xl font-bold text-secondary" aria-live="polite">+<CountUp to={result.xpEarned} /> XP</p>
          <div className="mt-2 flex flex-wrap justify-center gap-2">
            <Button onClick={restart}><RotateCcw className="size-4" aria-hidden />ពិសោធន៍ម្ដងទៀត</Button>
            <Link href="/lab" className="btn-chunky focus-ring inline-flex min-h-11 items-center gap-2 rounded-2xl border-2 border-line bg-surface px-5 py-2 font-semibold hover:bg-background"><FlaskConical className="size-4" aria-hidden />ពិសោធន៍ផ្សេងទៀត</Link>
            <Link href="/progress" className="btn-chunky focus-ring inline-flex min-h-11 items-center gap-2 rounded-2xl border-2 border-line bg-surface px-5 py-2 font-semibold hover:bg-background"><TrendingUp className="size-4" aria-hidden />ការរីកចម្រើន</Link>
          </div>
        </Card>
      </div>
    );
  }

  if (phase === "quiz") {
    const q = questions[qIndex];
    const stateOf = (i) => (!fb ? (picked === i ? "picked" : "idle") : i === fb.correctIndex ? "correct" : i === picked ? "wrong" : "dim");
    return (
      <div className="flex flex-col gap-4">
        {header}
        <Card key={q.id} className="flex flex-col gap-4">
          <p className="text-sm font-bold text-primary">សំណួរខ្លី {qIndex} / {questions.length - 1}</p>
          <RichText text={q.questionKm} />
          <div className="flex flex-col gap-3" role="group" aria-label="ជម្រើសចម្លើយ">
            {q.choices.map((c, i) => <Choice key={i} index={i} text={c} state={stateOf(i)} disabled={picked !== null} onPick={() => choose(i)} />)}
          </div>
          {checking && <Skeleton className="h-16 w-full" />}
          {fb && (
            <div role="status" className={`animate-pop flex flex-col gap-2 rounded-2xl border-2 p-4 ${fb.correct ? "border-secondary bg-secondary/10" : "border-danger bg-danger/10"}`}>
              <p className={`flex items-center gap-2 text-lg font-bold ${fb.correct ? "text-secondary" : "text-danger"}`}>
                {fb.correct ? <Check className="size-6" aria-hidden /> : <X className="size-6" aria-hidden />}
                {fb.correct ? "ត្រឹមត្រូវ! +10 XP" : "មិនទាន់ត្រឹមត្រូវទេ"}
              </p>
              <RichText text={fb.explanationKm} />
            </div>
          )}
        </Card>
        {errorBox}
        {fb && (
          <Button className="w-full text-lg" onClick={nextQuestion} loading={submitting}>
            {qIndex < questions.length - 1 ? "បន្ទាប់" : "មើលពិន្ទុ"}<ArrowRight className="size-5" aria-hidden />
          </Button>
        )}
      </div>
    );
  }

  // predict | experiment | result all show the scene
  const elapsed = (run.t * e.duration) / 1000;
  const controls = e.controls ?? [];
  const q0 = questions[0];
  return (
    <div className="flex flex-col gap-4">
      {header}
      <Card className="p-3"><Scene t={run.t} elapsed={elapsed} params={params} /></Card>

      {phase === "predict" && q0 && (
        <Card className="flex flex-col gap-4">
          <p className="text-sm font-bold text-primary">១. ទាយមុនពិសោធន៍</p>
          <p className="text-ink/80">{e.setupKm.includes("$") ? <RichText text={e.setupKm} /> : e.setupKm}</p>
          <RichText text={q0.questionKm} />
          <div className="flex flex-col gap-3" role="group" aria-label="ជម្រើសទស្សន៍ទាយ">
            {q0.choices.map((c, i) => <Choice key={i} index={i} text={c} state={prediction === i ? "picked" : "idle"} disabled={false} onPick={() => setPrediction(i)} />)}
          </div>
          <Button className="w-full text-lg" disabled={prediction === null} onClick={() => setPhase("experiment")}>
            <FlaskConical className="size-5" aria-hidden />ទៅធ្វើពិសោធន៍
          </Button>
          {e.safetyKm && <p className="flex items-start gap-2 text-sm text-ink/70"><ShieldAlert className="mt-0.5 size-4 shrink-0 text-warn" aria-hidden />សុវត្ថិភាព៖ {e.safetyKm}</p>}
        </Card>
      )}

      {phase === "experiment" && (
        <Card className="flex flex-col gap-4">
          <p className="text-sm font-bold text-primary">២. ធ្វើពិសោធន៍</p>
          {controls.map((c) => (
            <label key={c.key} className="flex flex-col gap-1 font-semibold">
              <span className="flex justify-between"><span>{c.labelKm}</span><span className="text-primary">{params[c.key]}{c.unit && ` ${c.unit}`}</span></span>
              <input type="range" min={c.min} max={c.max} step={c.step} value={params[c.key]} disabled={run.state === "running"}
                onChange={(ev) => setParams({ ...params, [c.key]: Number(ev.target.value) })}
                className="focus-ring min-h-11 w-full accent-primary" />
            </label>
          ))}
          {run.state === "idle" && <Button className="w-full text-lg" onClick={run.start}><Play className="size-5" aria-hidden />ចាប់ផ្ដើម</Button>}
          {run.state === "running" && <Button className="w-full text-lg" disabled loading>កំពុងពិសោធន៍…</Button>}
          {run.state === "done" && (
            <div className="flex flex-col gap-2 sm:flex-row">
              <Button className="flex-1 text-lg" onClick={showResult}><Eye className="size-5" aria-hidden />មើលលទ្ធផល</Button>
              <Button variant="secondary" onClick={() => { run.reset(); setTimeout(run.start, 0); }}><RotateCcw className="size-4" aria-hidden />ធ្វើម្ដងទៀត</Button>
            </div>
          )}
        </Card>
      )}

      {phase === "result" && (
        <Card className="flex flex-col gap-4">
          <p className="text-sm font-bold text-primary">៣. លទ្ធផល និងពន្យល់</p>
          {errorBox}
          {!predFb && !error && <Skeleton className="h-16 w-full" />}
          {predFb && (
            <div role="status" className={`animate-pop flex flex-col gap-1 rounded-2xl border-2 p-4 ${predFb.correct ? "border-secondary bg-secondary/10" : "border-danger bg-danger/10"}`}>
              <p className={`flex items-center gap-2 text-lg font-bold ${predFb.correct ? "text-secondary" : "text-danger"}`}>
                {predFb.correct ? <Check className="size-6" aria-hidden /> : <X className="size-6" aria-hidden />}
                {predFb.correct ? "ការទាយរបស់អ្នកត្រឹមត្រូវ!" : "ការទាយមិនត្រឹមត្រូវ"}
              </p>
              {!predFb.correct && <p>ចម្លើយត្រឹមត្រូវ៖ <RichText text={q0.choices[predFb.correctIndex]} /></p>}
            </div>
          )}
          <div className="rounded-2xl bg-background p-4">
            <p className="mb-1 font-bold">សមីការ / រូបមន្ត</p>
            <RichText text={e.equation} />
          </div>
          <p><span className="font-bold">សង្កេត៖ </span>{e.observationKm}</p>
          {predFb && !explain && !error && <Skeleton className="h-28 w-full" />}
          {explain && (
            <div className="flex flex-col gap-2">
              <p className="font-bold">ពន្យល់</p>
              <RichText text={explain.explanation} />
              {explain.source === "mock" && <p className="text-sm text-ink/70">(ចម្លើយគំរូដែលបានសរសេរទុកមុន ព្រោះ AI មិនទាន់អាចភ្ជាប់បាន)</p>}
            </div>
          )}
          {explain && <Button className="w-full text-lg" onClick={() => setPhase("quiz")}>សំណួរខ្លី ២ <ArrowRight className="size-5" aria-hidden /></Button>}
        </Card>
      )}
    </div>
  );
}
