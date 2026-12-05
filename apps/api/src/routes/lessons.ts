import { Router } from "express";
import * as store from "../store.js";

export const lessons = Router();

lessons.get("/:id", async (req, res) => {
  const lesson = await store.getLesson(req.params.id);
  if (!lesson) return res.status(404).json({ error: "រកមិនឃើញមេរៀន" });
  res.json(lesson);
});
