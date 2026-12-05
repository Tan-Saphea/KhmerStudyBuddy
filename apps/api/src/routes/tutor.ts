import { Router } from "express";
import * as store from "../store.js";
import { tutorChat } from "../services/claude.js";

export const tutor = Router();

tutor.post("/chat", async (req, res) => {
  const { message, subjectId, lessonId, simpler } = req.body ?? {};
  if (typeof message !== "string" || !message.trim()) return res.status(400).json({ error: "សូមបញ្ចូលសំណួរ" });
  if (message.length > 2000) return res.status(400).json({ error: "សំណួរវែងពេក (អតិបរមា 2000 តួអក្សរ)" });
  const lesson = typeof lessonId === "string" ? await store.getLesson(lessonId) : null;
  const subjects = await store.listSubjects();
  const subject = subjects.find((s) => s.id === (subjectId ?? lesson?.subjectId));
  const out = await tutorChat({ message: message.trim(), lesson, subjectName: subject?.nameKm, simpler: simpler === true });
  res.json(out);
});
