import { streamText } from "@/lib/ai";
import { saveChat } from "@/lib/models/chats";

const COURSE_NAMES = {
  math12: "Mathematics, Cambodian Grade 12",
  "ai-engineer": "AI Engineering",
};

function systemPrompt(courseId, lessonId) {
  return [
    `You are a friendly tutor for a Cambodian student studying ${COURSE_NAMES[courseId]}.`,
    "Answer in natural Khmer. Write math as LaTeX between $ signs. Keep technical terms in English and explain them in Khmer.",
    "Explain step by step in your own words. Be concise.",
    lessonId
      ? `The student is on lesson "${lessonId}". The lesson file is not loaded in this chat, so do not claim the answer comes from the lesson file; say so if the student asks about it.`
      : "No lesson is selected, so answer from general knowledge of the subject.",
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
