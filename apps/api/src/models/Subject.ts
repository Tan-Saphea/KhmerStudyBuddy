import { Schema, model } from "mongoose";
import { plainJson } from "./plain.js";

const schema = new Schema(
  {
    id: { type: String, required: true, unique: true },
    nameKm: String,
    nameEn: String,
    icon: String,
    color: String,
    description: String,
  },
  plainJson,
);

export const SubjectModel = model("Subject", schema);
