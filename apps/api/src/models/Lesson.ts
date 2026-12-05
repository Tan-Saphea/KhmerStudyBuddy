import { Schema, model } from "mongoose";
import { plainJson } from "./plain.js";

const schema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    subjectId: { type: String, required: true, index: true },
    chapter: String,
    order: Number,
    titleKm: String,
    titleEn: String,
    summaryKm: String,
    contentKm: String,
    examples: { type: [String], default: [] },
  },
  plainJson,
);

export const LessonModel = model("Lesson", schema);
