import { Router } from "express";
import * as store from "../store.js";
import { explainReaction } from "../services/claude.js";

export const lab = Router();

lab.get("/reactions", (_req, res) => res.json({ reagents: store.getReagents(), reactions: store.getReactions() }));

lab.post("/explain", async (req, res) => {
  const { reactionId } = req.body ?? {};
  if (typeof reactionId !== "string") return res.status(400).json({ error: "ត្រូវការ reactionId" });
  const reaction = store.getReaction(reactionId);
  if (!reaction) return res.status(404).json({ error: "រកមិនឃើញប្រតិកម្ម" });
  res.json(await explainReaction(reaction));
});
