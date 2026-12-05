import { streamText } from "@/lib/ai";
import { saveChat } from "@/lib/models/chats";
import { ALL_LESSONS } from "@/lib/lessons";

const COURSE_NAMES = {
  math12: "Mathematics, Cambodian Grade 12",
  "ai-engineer": "AI Engineering",
};

function lessonContext(courseId, lessonId) {
  if (!lessonId) return "No lesson is selected, so answer from general knowledge of the subject.";
  const lesson = ALL_LESSONS.find((l) => l.id === lessonId && l.courseId === courseId);
  if (!lesson) return `The student is on lesson "${lessonId}", whose notes are not available, so answer from general knowledge and say so.`;
  return [
    `The student is studying the lesson "${lesson.titleKm}" (${lesson.titleEn}). Base your answers on these lesson notes.`,
    "If the question goes beyond the notes, say so and then answer from general knowledge.",
    "Lesson notes:",
    lesson.contentKm,
  ].join("\n");
}

function systemPrompt(courseId, lessonId) {
  return [
    `You are a friendly tutor for a Cambodian student studying ${COURSE_NAMES[courseId]}.`,
    "Answer in natural Khmer. Write math as LaTeX between $ signs. Keep technical terms in English and explain them in Khmer.",
    "Explain step by step in your own words. Be concise.",
    lessonContext(courseId, lessonId),
  ].join("\n");
}

export function tutorStream({ userId, courseId, lessonId, messages }) {
  const last = messages[messages.length - 1];
  return streamText({
    system: systemPrompt(courseId, lessonId),
    messages,
    onDone: (answer) => saveChat({ userId, lessonId, question: last.content, answer }),
  });
}
