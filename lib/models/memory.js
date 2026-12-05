import { MOCK_LOGIN } from "@/lib/auth";

// Dev-only fallback (mock login without MongoDB): data lives in memory and is lost on restart.
export const useMemory = () => MOCK_LOGIN && !process.env.MONGODB_URI;
export const mem = (globalThis._mockQuizData ??= { attempts: [], questions: [] });
