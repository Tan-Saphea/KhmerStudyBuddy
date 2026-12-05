import { getExperiment } from "@/lib/data/lab-experiments";
import { completeText } from "@/lib/ai";
import { getLabQuestions, QuizError } from "@/lib/services/quiz";

export { getLabQuestions };

const SYSTEM = `You are a friendly science and maths teacher for Cambodian Grade 12 students.
Explain the lab result in natural Khmer, step by step, in about 150 words. Write formulas as LaTeX between $ signs.
Keep technical terms in English in parentheses. Do not use markdown headings.`;

const clamp = (v, c) => {
  const n = Number(v);
  return Number.isFinite(n) ? Math.min(c.max, Math.max(c.min, n)) : c.def;
};

/** AI explanation; falls back to the pre-written Khmer explanation (source "mock"). */
export async function explainExperiment({ experimentId, params, predictionCorrect }) {
  const e = getExperiment(experimentId);
  if (!e) throw new QuizError(404, "experiment not found");
  const used = (e.controls ?? []).map((c) => `${c.labelKm}: ${clamp(params?.[c.key], c)}${c.unit}`);
  try {
    const explanation = await completeText({
      system: SYSTEM,
      maxTokens: 900,
      prompt: [
        `Experiment: ${e.titleKm}`,
        `Setup: ${e.setupKm}`,
        `Equation: ${e.equation}`,
        `Observation: ${e.observationKm}`,
        used.length ? `Settings used: ${used.join(", ")}` : "",
        predictionCorrect === true ? "The student predicted correctly; briefly praise, then explain why." : "",
        predictionCorrect === false ? "The student predicted incorrectly; be kind, and explain why the real result happened." : "",
      ].filter(Boolean).join("\n"),
    });
    return { explanation, source: "ai" };
  } catch (err) {
    console.warn(`[lab] AI explain failed: ${String(err?.message).slice(0, 120)}`);
    return { explanation: e.fallbackKm, source: "mock" };
  }
}
