# Red Flag Roast

A viral, mobile-first quiz app that scores red flags and generates shareable roast results. Miami/Florida absurdist humor. 11 quiz modes, deterministic scoring engine (0-100), shareable result cards.

## Run & Operate

- `pnpm --filter @workspace/red-flag-roast run dev` — run the app (port from $PORT env var)
- `pnpm --filter @workspace/red-flag-roast run typecheck` — typecheck the frontend

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5
- Frontend: React 18 + Vite 7
- Styling: Tailwind CSS v4
- Routing: wouter
- UI: shadcn/ui (radix primitives) + lucide-react
- Fonts: Google Fonts — Syne (headings), DM Sans (body)
- State: React Context + useState + sessionStorage/localStorage
- **No backend. No API calls. All logic deterministic.**

## Where things live

- `artifacts/red-flag-roast/src/data/content.ts` — all 11 quiz modes (source of truth for content)
- `artifacts/red-flag-roast/src/data/scoring.ts` — deterministic scoring engine
- `artifacts/red-flag-roast/src/types/quiz.ts` — TypeScript types
- `artifacts/red-flag-roast/src/hooks/useQuiz.ts` — quiz state management
- `artifacts/red-flag-roast/src/App.tsx` — QuizContext + wouter routing
- `artifacts/red-flag-roast/src/index.css` — theme (dark luxury Miami palette)

## Architecture decisions

- Pure frontend MVP — zero API calls, zero backend, all quiz logic runs in browser
- Deterministic scoring: weighted points, hard-flag bumps (1 flag → min 65, 2+ → min 80), clamped 0-100
- sessionStorage key `rfr_result` persists ScoreResult across page navigation
- localStorage key `rfr_emails` stores email captures (Supabase-ready schema)
- QuizContext wraps the entire Router so all pages share quiz state
- Acid green (#c8f557) = primary CTA and low/mild results; coral (#ff4a5c) = high/extreme warnings

## Product

11 quiz modes covering dating, business, and social red flags with Miami absurdist flavor:
swamp, crypto, hotgirl, condo, yacht, dating, smoke, bizpartner, client, investor, groupchat.
Each mode has 8–10 questions, 5 scored archetypes, roast lines, actionable advice, and a shareable verdict.

## User preferences

- No emojis in general UI text — only archetype emojis and risk badge emojis are acceptable
- `extreme` risk color is acid green (#c8f557), not coral (intentional: so bad it loops back to brand color)
- All pages use `animate-fadeIn` class defined in index.css
- No backend for MVP — localStorage/sessionStorage only

## Gotchas

- Do not run `pnpm dev` at workspace root — use workflow or `pnpm --filter` with specific package
- Google Fonts @import must be the first line of index.css (before @import "tailwindcss")
- All CSS custom properties previously set to "red" have been replaced — do not revert
- QuizContext provider must wrap WouterRouter in App.tsx, not the other way around
- sessionStorage stores ScoreResult as JSON string; always JSON.parse on read with try/catch

## Pointers

- See `PRD.md` for product requirements
- See `TECH_SPEC.md` for architecture and scoring algorithm details
- See `COST_CONTROL_PLAN.md` for AI/backend cost guardrails
- See `BUILD_PLAN.md` for post-MVP sprint plan
- See `CONTENT_BANK.md` for full mode/archetype summary table
