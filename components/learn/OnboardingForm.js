"use client";
import { useState } from "react";
import { useRouter } from "next/navigation";
import { Check, ArrowLeft } from "lucide-react";
import Mascot from "@/components/learn/Mascot";
import Button from "@/components/ui/Button";
import Card from "@/components/ui/Card";
import ProgressBar from "@/components/ui/ProgressBar";
import { api } from "@/lib/api";
import { COURSES, GENDERS, PROVINCES } from "@/lib/curriculum";

const SPEECH = [
  "សួស្ដី! តើខ្ញុំគួរហៅអ្នកថាអ្វី?",
  "ប្រាប់ខ្ញុំបន្តិចអំពីអ្នក",
  "អ្នកចង់រៀនមុខវិជ្ជាអ្វី?",
];

export default function OnboardingForm({ defaultName }) {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [name, setName] = useState(defaultName);
  const [gender, setGender] = useState("");
  const [province, setProvince] = useState("");
  const [course, setCourse] = useState("");
  const [error, setError] = useState("");
  const [saving, setSaving] = useState(false);

  function validate() {
    if (step === 0 && !name.trim()) return "សូមបញ្ចូលឈ្មោះរបស់អ្នក";
    if (step === 1 && !gender) return "សូមជ្រើសរើសភេទ ឬ «មិនបញ្ជាក់»";
    if (step === 1 && !province) return "សូមជ្រើសរើសខេត្ត ឬរាជធានី";
    if (step === 2 && !course) return "សូមជ្រើសរើសមុខវិជ្ជា";
    return "";
  }

  async function next() {
    const msg = validate();
    setError(msg);
    if (msg) return;
    if (step < 2) return setStep(step + 1);
    setSaving(true);
    try {
      await api("/profile", {
        method: "PUT",
        body: { name: name.trim(), gender, province, currentCourse: course },
      });
      router.replace("/learn");
    } catch (e) {
      setError(e.message);
      setSaving(false);
    }
  }

  const choice = (active) =>
    `focus-ring flex min-h-11 w-full items-center justify-between gap-2 rounded-2xl border-2 p-4 text-left font-semibold transition-colors duration-150 ${
      active ? "border-primary bg-primary/10 text-primary" : "border-line bg-surface hover:border-primary/50"
    }`;

  return (
    <main className="mx-auto flex min-h-screen max-w-md flex-col gap-5 p-6">
      <div className="flex items-center gap-3">
        {step > 0 && (
          <button aria-label="ត្រឡប់ក្រោយ" onClick={() => { setError(""); setStep(step - 1); }}
            className="focus-ring grid size-11 place-items-center rounded-full hover:bg-line/60">
            <ArrowLeft className="size-5" aria-hidden />
          </button>
        )}
        <ProgressBar value={((step + 1) / 3) * 100} label={`ជំហាន ${step + 1} នៃ 3`} />
      </div>

      <div className="flex items-center gap-3">
        <Mascot className="size-16 shrink-0" />
        <p key={step} className="animate-pop rounded-2xl bg-surface p-3 shadow-soft">{SPEECH[step]}</p>
      </div>

      <Card key={step} className="flex flex-col gap-3">
        {step === 0 && (
          <label className="flex flex-col gap-2 font-semibold">
            ឈ្មោះ
            <input value={name} onChange={(e) => setName(e.target.value)} maxLength={60}
              className="focus-ring min-h-11 rounded-xl border-2 border-line px-3 font-normal" />
          </label>
        )}
        {step === 1 && (
          <>
            <fieldset className="flex flex-col gap-2">
              <legend className="mb-2 font-semibold">ភេទ</legend>
              {GENDERS.map((g) => (
                <button key={g.id} type="button" aria-pressed={gender === g.id}
                  onClick={() => setGender(g.id)} className={choice(gender === g.id)}>
                  {g.label}{gender === g.id && <Check className="size-5" aria-hidden />}
                </button>
              ))}
            </fieldset>
            <label className="flex flex-col gap-2 font-semibold">
              ខេត្ត / រាជធានី
              <select value={province} onChange={(e) => setProvince(e.target.value)}
                className="focus-ring min-h-11 rounded-xl border-2 border-line bg-surface px-3 font-normal">
                <option value="">ជ្រើសរើស...</option>
                {PROVINCES.map((p) => <option key={p}>{p}</option>)}
              </select>
            </label>
          </>
        )}
        {step === 2 &&
          COURSES.map((c) => (
            <button key={c.id} type="button" aria-pressed={course === c.id}
              onClick={() => setCourse(c.id)} className={choice(course === c.id)}>
              <span>
                <span className="block">{c.title}</span>
                <span className="block text-sm font-normal text-ink/70">{c.hint}</span>
              </span>
              {course === c.id && <Check className="size-5 shrink-0" aria-hidden />}
            </button>
          ))}
        {error && <p role="alert" className="font-semibold text-danger">{error}</p>}
      </Card>

      <Button onClick={next} loading={saving}>{step < 2 ? "បន្ត" : "ចាប់ផ្តើមរៀន"}</Button>
    </main>
  );
}
