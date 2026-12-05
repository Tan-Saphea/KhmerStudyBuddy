import Anthropic from "@anthropic-ai/sdk";
import type { LessonData, QuestionData, ReactionData } from "../data/mock.js";

export type Source = "claude" | "mock";

const MODEL = () => process.env.ANTHROPIC_MODEL || "claude-sonnet-5-5";
const client = () => (process.env.ANTHROPIC_API_KEY ? new Anthropic() : null);

export const TUTOR_SYSTEM_PROMPT = `You are Khmer AI Study Buddy, a patient tutor for Cambodian Grade 12 students.
Always answer in Khmer. Explain step by step with numbered steps. Use LaTeX for formulas ($...$ inline, $$...$$ block).
Give the idea before the answer. End with one short check question.
If the question is off-topic, gently bring the student back to studying.
Keep technical terms in English in parentheses, e.g. ដេរីវេ (Derivative).`;

const QUIZ_SYSTEM_PROMPT = `You write multiple-choice questions for Cambodian Grade 12 students.
Write all text in Khmer (technical terms may keep English in parentheses). Use LaTeX in $...$ for formulas.
Return ONLY strict JSON, no markdown fences, in exactly this shape:
{"questions":[{"questionKm":"...","choices":["...","...","...","..."],"answerIndex":0,"explanationKm":"...","difficulty":"easy|medium|hard"}]}
Rules: exactly 4 choices, exactly one correct answer, answerIndex is 0-3, a short step-by-step Khmer explanation.`;

const LAB_SYSTEM_PROMPT = `You are a chemistry teacher for Cambodian Grade 12 students. Explain the given reaction in Khmer:
1) what happens to the particles, 2) why we see the observation, 3) the reaction type, 4) one safety reminder.
Use LaTeX for formulas. Keep it under 180 words.`;

async function ask(system: string, user: string, maxTokens: number): Promise<string> {
  const c = client();
  if (!c) throw new Error("no ANTHROPIC_API_KEY");
  const res = await c.messages.create({
    model: MODEL(),
    max_tokens: maxTokens,
    system,
    messages: [{ role: "user", content: user }],
  });
  const text = res.content.map((b) => (b.type === "text" ? b.text : "")).join("").trim();
  if (!text) throw new Error("empty response");
  return text;
}

// ------------------------------------------------------------------ tutor
function mockTutorAnswer(message: string, lesson: LessonData | null, simpler: boolean): string {
  const topic = lesson ? `មេរៀន "${lesson.titleKm}"` : "សំណួររបស់អ្នក";
  const context = lesson ? `\n\n**គំនិតសំខាន់៖** ${lesson.summaryKm}` : "";
  const intro = simpler
    ? `ខ្ញុំនឹងពន្យល់ឱ្យងាយជាងមុន ដោយប្រើពាក្យសាមញ្ញ។`
    : `សួស្តី! ចូរយើងរៀន${topic}ជាមួយគ្នា។`;
  return `${intro}${context}

**ជំហានៗ៖**
1. អានសំណួររបស់អ្នកម្តងទៀត៖ «${message.slice(0, 120)}»
2. រកថាតើមេរៀននេះប្រើនិយមន័យ ឬរូបមន្តអ្វី
3. ជំនួសតម្លៃចូលរូបមន្ត ហើយគណនាម្តងមួយជំហាន
4. ពិនិត្យចម្លើយថាសមហេតុផលដែរឬទេ

_(នេះជាចម្លើយគំរូ ព្រោះ AI មិនទាន់អាចភ្ជាប់បាន។ សូមសាកល្បងម្តងទៀតពេលក្រោយ។)_

**សំណួរពិនិត្យ៖** តើអ្នកអាចប្រាប់ជំហានទី ២ ដោយខ្លួនឯងបានទេ?`;
}

export async function tutorChat(opts: {
  message: string;
  lesson: LessonData | null;
  subjectName?: string;
  simpler?: boolean;
}): Promise<{ answer: string; source: Source }> {
  const { message, lesson, simpler = false } = opts;
  try {
    const parts = [] as string[];
    if (opts.subjectName) parts.push(`មុខវិជ្ជា: ${opts.subjectName}`);
    if (lesson) parts.push(`មេរៀនបច្ចុប្បន្ន: ${lesson.titleKm}\nសង្ខេប: ${lesson.summaryKm}`);
    if (simpler) parts.push("សូមពន្យល់ឱ្យងាយជាងមុន ដោយប្រើពាក្យសាមញ្ញ និងឧទាហរណ៍ប្រចាំថ្ងៃ។");
    parts.push(`សំណួររបស់សិស្ស: ${message}`);
    const answer = await ask(TUTOR_SYSTEM_PROMPT, parts.join("\n\n"), 1024);
    return { answer, source: "claude" };
  } catch (e) {
    logFail("tutor", e);
    return { answer: mockTutorAnswer(message, lesson, simpler), source: "mock" };
  }
}

// ------------------------------------------------------------------- quiz
type NewQuestion = Omit<QuestionData, "id">;

/** Validate AI output; returns only well-formed questions. */
export function validateQuestions(raw: unknown, base: { subjectId: QuestionData["subjectId"]; lessonId: string }): NewQuestion[] {
  const list = (raw as { questions?: unknown })?.questions;
  if (!Array.isArray(list)) return [];
  const out: NewQuestion[] = [];
  for (const item of list) {
    const q = item as Record<string, unknown>;
    const choices = q.choices;
    if (
      typeof q.questionKm === "string" && q.questionKm.trim() &&
      typeof q.explanationKm === "string" && q.explanationKm.trim() &&
      Array.isArray(choices) && choices.length === 4 && choices.every((c) => typeof c === "string" && c.trim()) &&
      new Set(choices).size === 4 &&
      Number.isInteger(q.answerIndex) && (q.answerIndex as number) >= 0 && (q.answerIndex as number) <= 3
    ) {
      const d = q.difficulty;
      out.push({
        ...base,
        questionKm: q.questionKm,
        choices: choices as string[],
        answerIndex: q.answerIndex as number,
        explanationKm: q.explanationKm,
        difficulty: d === "easy" || d === "hard" ? d : "medium",
      });
    }
  }
  return out;
}

function parseJson(text: string): unknown {
  const cleaned = text.replace(/^```(?:json)?\s*/i, "").replace(/```\s*$/, "").trim();
  const start = cleaned.indexOf("{");
  const end = cleaned.lastIndexOf("}");
  return JSON.parse(start >= 0 ? cleaned.slice(start, end + 1) : cleaned);
}

export async function generateQuiz(opts: {
  lesson: LessonData;
  count: number;
  fallbackBank: QuestionData[];
}): Promise<{ questions: NewQuestion[]; source: Source }> {
  const { lesson, count, fallbackBank } = opts;
  try {
    const prompt = `មេរៀន: ${lesson.titleKm} (${lesson.titleEn})\nសង្ខេប: ${lesson.summaryKm}\nខ្លឹមសារ:\n${lesson.contentKm}\n\nសូមបង្កើតសំណួរ ${count} ពីមេរៀននេះ លាយកម្រិតងាយ មធ្យម ពិបាក។`;
    const text = await ask(QUIZ_SYSTEM_PROMPT, prompt, 2048);
    const valid = validateQuestions(parseJson(text), { subjectId: lesson.subjectId, lessonId: lesson.id }).slice(0, count);
    if (valid.length === 0) throw new Error("no valid questions in AI response");
    return { questions: valid, source: "claude" };
  } catch (e) {
    logFail("quiz", e);
    const bank = fallbackBank.slice(0, count).map(({ id: _id, ...rest }) => rest);
    return { questions: bank, source: "mock" };
  }
}

// -------------------------------------------------------------------- lab
function mockLabExplanation(r: ReactionData): string {
  return `**${r.reagents.join(" + ")}**

**១. អ្វីកើតឡើង៖** ${r.observationKm}

**២. សមីការ៖** ${r.equation}

**៣. ប្រភេទប្រតិកម្ម៖** ${r.reactionType}

**៤. សុវត្ថិភាព៖** ${r.safetyKm}

_(ចម្លើយគំរូ ព្រោះ AI មិនទាន់អាចភ្ជាប់បាន។)_`;
}

export async function explainReaction(r: ReactionData): Promise<{ explanation: string; source: Source }> {
  try {
    const prompt = `ប្រតិកម្ម: ${r.reagents.join(" + ")}\nសមីការ: ${r.equation}\nប្រភេទ: ${r.reactionType}\nការសង្កេត: ${r.observationKm}`;
    const explanation = await ask(LAB_SYSTEM_PROMPT, prompt, 1024);
    return { explanation, source: "claude" };
  } catch (e) {
    logFail("lab", e);
    return { explanation: mockLabExplanation(r), source: "mock" };
  }
}

let warned = false;
function logFail(where: string, e: unknown) {
  // One concise line; never print the API key.
  const msg = e instanceof Error ? e.message : String(e);
  if (msg === "no ANTHROPIC_API_KEY") {
    if (!warned) console.warn("[claude] ANTHROPIC_API_KEY missing — returning Khmer mock answers.");
    warned = true;
  } else {
    console.warn(`[claude] ${where} failed (${msg.slice(0, 100)}) — returning mock answer.`);
  }
}
