import type { SchemaOptions } from "mongoose";

// Strip Mongo internals so API output is identical in "mongo" and "memory" mode.
export const plainJson: SchemaOptions = {
  versionKey: false,
  toJSON: {
    versionKey: false,
    transform: (_doc, ret: Record<string, unknown>) => {
      delete ret._id;
      return ret;
    },
  },
};
