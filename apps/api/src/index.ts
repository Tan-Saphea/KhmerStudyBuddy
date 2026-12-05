import "dotenv/config";
import express from "express";
import cors from "cors";
import { connectDb, getMode } from "./db.js";
import { users } from "./routes/users.js";
import { subjects } from "./routes/subjects.js";
import { lessons } from "./routes/lessons.js";
import { quiz } from "./routes/quiz.js";
import { tutor } from "./routes/tutor.js";
import { progress } from "./routes/progress.js";
import { lab } from "./routes/lab.js";

const app = express();
app.use(cors({ origin: process.env.CORS_ORIGIN || "http://localhost:3000" }));
app.use(express.json({ limit: "100kb" }));

app.get("/api/health", (_req, res) => res.json({ status: "ok", db: getMode() }));
app.use("/api/users", users);
app.use("/api/subjects", subjects);
app.use("/api/lessons", lessons);
app.use("/api/quiz", quiz);
app.use("/api/tutor", tutor);
app.use("/api/progress", progress);
app.use("/api/lab", lab);

app.use("/api", (_req, res) => res.status(404).json({ error: "រកមិនឃើញ API នេះ" }));
// eslint-disable-next-line @typescript-eslint/no-unused-vars
app.use((err: Error, _req: express.Request, res: express.Response, _next: express.NextFunction) => {
  console.error("[api]", err.message);
  const bad = err instanceof SyntaxError;
  res.status(bad ? 400 : 500).json({ error: bad ? "JSON មិនត្រឹមត្រូវ" : "មានបញ្ហាក្នុងម៉ាស៊ីនបម្រើ សូមព្យាយាមម្តងទៀត" });
});

const port = Number(process.env.PORT) || 4000;
await connectDb();
app.listen(port, () => console.log(`[api] http://localhost:${port} (db: ${getMode()})`));
