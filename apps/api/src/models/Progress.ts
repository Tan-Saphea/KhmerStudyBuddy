import { Schema, model } from "mongoose";
import { plainJson } from "./plain.js";

const schema = new Schema(
  {
    userId: { type: String, required: true, index: true },
    lessonId: { type: String, required: true },
    completed: { type: Boolean, default: false },
    quizScores: { type: [Number], default: [] },
    mastery: { type: Number, default: 0 },
    lastStudiedAt: { type: String, default: () => new Date().toISOString() },
  },
  plainJson,
);
schema.index({ userId: 1, lessonId: 1 }, { unique: true });

export const ProgressModel = model("Progress", schema);
