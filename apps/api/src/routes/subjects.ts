import { Router } from "express";
import * as store from "../store.js";

export const subjects = Router();

subjects.get("/", async (_req, res) => res.json(await store.listSubjects()));

subjects.get("/:id/lessons", async (req, res) => {
  const subs = await store.listSubjects();
  if (!subs.some((s) => s.id === req.params.id)) return res.status(404).json({ error: "រកមិនឃើញមុខវិជ្ជា" });
  const list = await store.listLessons(req.params.id);
  // list view: no heavy markdown body
  res.json(list.map(({ contentKm: _c, examples: _e, ...rest }) => rest));
});
