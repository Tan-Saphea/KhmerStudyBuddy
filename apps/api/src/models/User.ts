import { Schema, model } from "mongoose";
import { plainJson } from "./plain.js";

const schema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    gender: { type: String, default: "" },
    province: { type: String, default: "" },
    subjects: { type: [String], default: [] },
    xp: { type: Number, default: 0 },
    level: { type: Number, default: 1 },
    streak: { type: Number, default: 0 },
    lastActiveDate: { type: String, default: "" },
    createdAt: { type: String, default: () => new Date().toISOString() },
  },
  plainJson,
);

export const UserModel = model("User", schema);
