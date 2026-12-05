import { Router } from "express";
import * as store from "../store.js";

export const users = Router();
const SUBJECTS = ["math", "chemistry", "ai"];
const GENDERS = ["ប្រុស", "ស្រី", "មិនចង់បញ្ជាក់"];

users.post("/", async (req, res) => {
  const { name, gender, province, subjects } = req.body ?? {};
  if (typeof name !== "string" || !name.trim()) return res.status(400).json({ error: "សូមបញ្ចូលឈ្មោះ" });
  if (gender !== undefined && !GENDERS.includes(gender)) return res.status(400).json({ error: "ភេទមិនត្រឹមត្រូវ" });
  if (subjects !== undefined && (!Array.isArray(subjects) || !subjects.every((s) => SUBJECTS.includes(s))))
    return res.status(400).json({ error: "មុខវិជ្ជាមិនត្រឹមត្រូវ" });
  const user = await store.createUser({ name: name.trim(), gender, province, subjects });
  res.status(201).json(user);
});

users.post("/:id/reset", async (req, res) => {
  // Only the shared demo account can be reset.
  if (req.params.id !== "demo-user") return res.status(403).json({ error: "កំណត់ឡើងវិញបានតែគណនីសាកល្បងប៉ុណ្ណោះ" });
  res.json(await store.resetDemo());
});

users.get("/:id", async (req, res) => {
  const user = await store.getUser(req.params.id);
  if (!user) return res.status(404).json({ error: "រកមិនឃើញអ្នកប្រើ" });
  res.json(user);
});

users.patch("/:id", async (req, res) => {
  const allowed = ["name", "gender", "province", "subjects", "xp", "streak", "level"] as const;
  const patch: Record<string, unknown> = {};
  for (const k of allowed) if (req.body?.[k] !== undefined) patch[k] = req.body[k];
  for (const k of ["xp", "streak", "level"]) {
    if (k in patch && (typeof patch[k] !== "number" || (patch[k] as number) < 0))
      return res.status(400).json({ error: `${k} ត្រូវតែជាលេខវិជ្ជមាន` });
  }
  const user = await store.updateUser(req.params.id, patch);
  if (!user) return res.status(404).json({ error: "រកមិនឃើញអ្នកប្រើ" });
  res.json(user);
});
