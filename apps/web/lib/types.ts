export type ReactionEffect = "bubbles" | "precipitate" | "color" | "heat";

export interface Reaction {
  id: string;
  reagents: [string, string];
  colorBefore: string;
  colorAfter: string;
  effect: ReactionEffect;
  equation: string;
  reactionType: string;
  observationKm: string;
  safetyKm: string;
}

export interface ReactionsResponse {
  reagents: string[];
  reactions: Reaction[];
}

export interface ExplainResponse {
  explanation: string;
  source: "claude" | "mock";
}

export interface User {
  id: string;
  name: string;
  gender: string;
  province: string;
  subjects: ("math" | "chemistry" | "ai")[];
  xp: number;
  level: number;
  streak: number;
  createdAt: string;
}
