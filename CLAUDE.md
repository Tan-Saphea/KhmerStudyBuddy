# CLAUDE.md — Khmer AI Study Buddy

## 1. Project overview
Khmer AI Study Buddy (ដៃគូសិក្សា AI) is a Khmer-first AI learning app for Cambodian **Grade 12 students**.
It explains lessons step by step in Khmer, generates practice quizzes, tracks weak topics, and has a virtual Lab.

- **Problem:** students get stuck studying at home with no one to ask; tutoring costs money; good AI tools and content are mostly in English; students don't know which topics they are weak in; few schools can run hands-on chemistry experiments.
- **Solution:** AI Tutor in Khmer + quiz generator + progress tracking + virtual Lab (បន្ទប់ពិសោធន៍).
- **Users (Phase 1):** students only. Teacher features are Phase 2 — do NOT build them.
- **Subjects:** គណិតវិទ្យា ថ្នាក់ទី១២ (Math), គីមីវិទ្យា ថ្នាក់ទី១២ (Chemistry), AI Engineer.
- **Context:** built in 60 minutes for the Vibe Coding Challenge. **All data is mock data.** No real login.
  Priority: a working, beautiful demo over completeness. Never leave a page broken or empty.

## 2. Tech stack
| Layer | Tech |
|---|---|
| Frontend | Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 |
| Backend | Node.js + Express + TypeScript (run with `tsx`) |
| Database | MongoDB via Mongoose (seeded mock data) |
| AI | Claude API via `@anthropic-ai/sdk` |
| Math rendering | `react-markdown` + `remark-math` + `rehype-katex` (KaTeX) |
| Icons | Keyline Icons (fill) if present in `apps/web/public/icons`; otherwise `lucide-react` |
| Package manager | **pnpm** (workspace). Never use npm or yarn. |

## 3. Folder structure
```
khmer-ai-study-buddy/
├── CLAUDE.md
├── package.json              # root scripts: dev, seed
├── pnpm-workspace.yaml       # apps/*
├── apps/
│   ├── web/                  # Next.js 16 — port 3000
│   │   ├── app/
│   │   │   ├── page.tsx              # Welcome / mock sign-in
│   │   │   ├── onboarding/page.tsx   # 3 steps
│   │   │   └── (main)/               # layout with sidebar
│   │   │       ├── home/page.tsx
│   │   │       ├── subjects/[subjectId]/page.tsx
│   │   │       ├── lessons/[lessonId]/page.tsx
│   │   │       ├── tutor/page.tsx
│   │   │       ├── quiz/page.tsx
│   │   │       ├── progress/page.tsx
│   │   │       ├── lab/page.tsx
│   │   │       ├── lab/chemistry/page.tsx
│   │   │       ├── lab/math/page.tsx
│   │   │       └── profile/page.tsx
│   │   ├── components/ (ui/, layout/, lab/, quiz/, tutor/)
│   │   ├── lib/ (api.ts, store.ts, types.ts)
│   │   └── public/ (logo, icons)
│   └── api/                  # Express — port 4000
│       └── src/
│           ├── index.ts
│           ├── db.ts
│           ├── models/ (User, Subject, Lesson, Question, Progress)
│           ├── routes/ (users, subjects, lessons, quiz, tutor, progress, lab)
│           ├── services/claude.ts
│           └── data/mock.ts    # single source of mock data + seed
```

## 4. Commands
```bash
pnpm install
pnpm dev     # runs web (3000) and api (4000) together
pnpm seed    # seeds MongoDB from apps/api/src/data/mock.ts
```

## 5. Environment variables
`apps/api/.env`
```
PORT=4000
MONGODB_URI=mongodb://127.0.0.1:27017/khmer-study-buddy
ANTHROPIC_API_KEY=
ANTHROPIC_MODEL=claude-sonnet-5-5
CORS_ORIGIN=http://localhost:3000
```
`apps/web/.env.local`
```
NEXT_PUBLIC_API_URL=http://localhost:4000
```
Never commit `.env` files. Never print the API key.

## 6. Resilience rules (very important for the demo)
- If MongoDB is unreachable, the API must **fall back to in-memory mock data** from `data/mock.ts` and log one warning. The app must still work.
- If `ANTHROPIC_API_KEY` is missing or the Claude call fails, return a **pre-written Khmer mock answer** with `"source": "mock"` so the UI never breaks.
- Every page needs loading (skeleton), empty and error states in Khmer.

## 7. Design system
### Colors (define as Tailwind v4 `@theme` tokens in `app/globals.css`)
| Token | Hex | Use |
|---|---|---|
| `primary` | `#059669` | main buttons, links, active nav |
| `secondary` | `#16A34A` | XP, progress bars, correct answers |
| `background` | `#F8FAFC` | page background |
| `surface` | `#FFFFFF` | cards, sidebar, modals |
| `text` | `#0F172A` | main text |
| `border` | `#E2E8F0` | dividers, card borders |
| `muted` | `#64748B` | secondary text |
| `danger` | `#DC2626` | wrong answers, errors |
| `warning` | `#F59E0B` | streaks, hints |

Do not introduce other brand colors. Soft tints of primary (e.g. `primary/10`) are fine.

### Typography
- Latin: **Google Sans**. Khmer: **Kantumruy Pro** (fallback Noto Sans Khmer).
- Load via `next/font/google` if available; otherwise a Google Fonts `<link>` in the root layout.
- Font stack: `"Google Sans", "Kantumruy Pro", "Noto Sans Khmer", sans-serif`.
- Khmer text needs `line-height: 1.7` minimum for body text. Never use letter-spacing on Khmer.

### Look and feel
- Modern, clean, friendly, dynamic. Rounded corners (`rounded-2xl` cards, `rounded-xl` buttons).
- Soft shadows, subtle hover lift, smooth transitions (150–250 ms). Progress rings and bars.
- Gamification: XP, daily streak, level badge, lesson path.
- Mobile-first and responsive: sidebar on desktop (≥ lg), bottom tab bar on mobile.
- Logo: a friendly green robot with a graduation cap (simple inline SVG is fine), name "AI Study Buddy".

## 8. Language rules
- **All UI text is Khmer.** Technical terms may keep English in parentheses, e.g. `ដេរីវេ (Derivative)`.
- Numbers may use Arabic digits (0–9) for clarity in math.
- Claude must always answer in Khmer, step by step, with formulas in LaTeX (`$...$`, `$$...$$`).

## 9. App flow
1. **Welcome (`/`)** — logo, tagline "រៀនឆ្លាតជាមួយ AI ជាភាសាខ្មែរ", button "ចាប់ផ្តើម". Mock sign-in only (no Google OAuth).
2. **Onboarding (`/onboarding`)** — 3 steps with a progress indicator:
   1. Name (ឈ្មោះ)
   2. Gender (ភេទ: ប្រុស / ស្រី / មិនចង់បញ្ជាក់) + Province (dropdown of Cambodia's 25 provinces/capital, Khmer names)
   3. Subjects (multi-select cards: Math, Chemistry, AI Engineer)
   Save to API (`POST /api/users`) and to `localStorage` (`studybuddy_user`). Then go to `/home`.
3. **Main app** with sidebar:
   - ទំព័រដើម (Home) · មុខវិជ្ជា (Subjects) · គ្រូ AI (AI Tutor) · លំហាត់ (Quiz) · វឌ្ឍនភាព (Progress) · **បន្ទប់ពិសោធន៍ (Lab)** · ប្រវត្តិរូប (Profile)

## 10. Features
- **Home:** greeting with the user's name, streak, XP, level; "continue lesson" card; selected subjects with progress rings; daily goal; recommended next lesson (weakest topic).
- **Subjects / Lessons:** chapter list per subject as a lesson path; lesson page shows Khmer content (markdown + KaTeX), examples, and buttons "សួរគ្រូ AI" and "ធ្វើលំហាត់".
- **AI Tutor:** chat UI; choose subject; suggested questions; answers in Khmer step by step with KaTeX; "ពន្យល់ម្តងទៀតឱ្យងាយ" (explain simpler) button.
- **Quiz:** choose subject + lesson + number of questions (5/10); multiple choice; instant feedback with Khmer explanation; score screen with XP earned; wrong answers saved to progress.
- **Progress:** per-subject mastery %, weak topics list, quiz history, weekly activity chart (simple SVG/CSS bars).
- **Lab — Chemistry:** pick 2 reagents from a shelf, add them to a beaker (click or drag), animate the color change / bubbles / precipitate, then show the balanced equation, observation and reaction type in Khmer, plus "សួរ AI ពន្យល់". Reactions come from a mock table (≥ 6 reactions, e.g. HCl + NaOH, AgNO₃ + NaCl, Zn + HCl, CuSO₄ + NaOH, vinegar + baking soda, phenolphthalein + NaOH). Show a safety note in Khmer.
- **Lab — Math:** interactive function grapher (SVG): `y = ax² + bx + c` and `y = sin(x)` with sliders; show vertex/roots and a draggable tangent line with the derivative value at that point.
- **Profile:** name, gender, province, subjects, XP, reset demo button.

## 11. Data models (Mongoose)
- `User`: `name, gender, province, subjects[], xp, level, streak, createdAt`
- `Subject`: `id ('math'|'chemistry'|'ai'), nameKm, nameEn, icon, color, description`
- `Lesson`: `id, subjectId, chapter, order, titleKm, titleEn, summaryKm, contentKm (markdown + LaTeX), examples[]`
- `Question`: `id, subjectId, lessonId, questionKm, choices[4], answerIndex, explanationKm, difficulty`
- `Progress`: `userId, lessonId, completed, quizScores[], mastery (0–100), lastStudiedAt`

## 12. API (prefix `/api`)
| Method | Path | Purpose |
|---|---|---|
| GET | `/health` | status + `db: "mongo" \| "memory"` |
| POST | `/users` | create user from onboarding |
| GET / PATCH | `/users/:id` | get / update user (xp, streak) |
| GET | `/subjects` | list subjects |
| GET | `/subjects/:id/lessons` | lessons of a subject |
| GET | `/lessons/:id` | lesson detail |
| GET | `/quiz?subjectId=&lessonId=&count=` | questions from mock bank |
| POST | `/quiz/generate` | Claude generates new questions (JSON) |
| POST | `/quiz/submit` | score answers, update progress + xp |
| POST | `/tutor/chat` | Claude tutor reply |
| GET | `/progress/:userId` | mastery, weak topics, history |
| GET | `/lab/reactions` | chemistry reactions table |
| POST | `/lab/explain` | Claude explains a reaction in Khmer |

## 13. Claude API usage (`services/claude.ts`)
- Model from `ANTHROPIC_MODEL`. `max_tokens` ≈ 1024 for chat, 2048 for quiz generation.
- Tutor system prompt (summary): "You are Khmer AI Study Buddy, a patient tutor for Cambodian Grade 12 students. Always answer in Khmer. Explain step by step with numbered steps. Use LaTeX for formulas. Give the idea before the answer. End with one short check question. If the question is off-topic, gently bring the student back to studying."
- Include the current lesson's `summaryKm` as context when the student asks from a lesson page.
- Quiz generation must return **strict JSON** (`{ questions: [{questionKm, choices, answerIndex, explanationKm}] }`); validate it and fall back to the mock bank if parsing fails.

## 14. Mock data (`data/mock.ts`)
- 3 subjects; 4–5 lessons each with real Grade 12 topics, e.g.
  - Math: ចំនួនកុំផ្លិច, លីមីត និងភាពជាប់, ដេរីវេ, អាំងតេក្រាល, ប្រូបាប
  - Chemistry: អាស៊ីត និងបាស, ល្បឿនប្រតិកម្ម, លំនឹងគីមី, អេឡិចត្រូគីមី, គីមីសរីរាង្គ
  - AI Engineer: តើ AI ជាអ្វី, Large Language Models, Prompt Engineering, RAG, ការវាយតម្លៃ AI (Evaluation)
- ≥ 5 questions per lesson, each with a Khmer explanation.
- 1 demo user ("សុខា", Siem Reap) with some progress so dashboards look alive.
- Chemistry reactions table for the Lab.
Lesson content is mock and can later be replaced with content from the official textbooks.

## 15. Coding conventions
- TypeScript strict. Shared types in `apps/web/lib/types.ts` mirror the API models.
- Server components by default; `"use client"` only where needed (forms, chat, lab, charts).
- Small reusable UI components: `Button, Card, Badge, ProgressRing, ProgressBar, Skeleton, EmptyState`.
- Fetch through `lib/api.ts` with a typed helper and Khmer error messages.
- No pre-built UI templates or component kits; write components in this project.
- Keep commits small; run `pnpm dev` and check the page in the browser after each feature.
