import { Schema, model } from "mongoose";
import { plainJson } from "./plain.js";

const schema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    subjectId: { type: String, required: true, index: true },
    lessonId: { type: String, required: true, index: true },
    questionKm: { type: String, required: true },
    choices: { type: [String], required: true },
    answerIndex: { type: Number, required: true },
    explanationKm: { type: String, required: true },
    difficulty: { type: String, enum: ["easy", "medium", "hard"], default: "medium" },
  },
  plainJson,
);

export const QuestionModel = model("Question", schema);
