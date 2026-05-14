# Red Flag Roast — Changelog

## v1.0.0 — Initial Build (May 2026)

### Added

**Core App**
- React + Vite + TypeScript frontend — no backend, no API calls
- wouter routing: `/`, `/modes`, `/quiz/:modeId`, `/results`, `/share`
- QuizContext provider for cross-page state management
- Dark luxury Miami theme with acid green (`#c8f557`) + coral (`#ff4a5c`) palette
- Google Fonts: Syne (headings) + DM Sans (body)
- Fade-in page animations, score meter glow animations

**Quiz Engine**
- Deterministic scoring engine (0–100, weighted by max possible per question)
- Hard flag bumps: 1 flag → floor 65, 2+ flags → floor 80
- Risk levels: low / mild / moderate / high / extreme
- Category-level scoring with top-3 breakdown
- sessionStorage persistence of ScoreResult (`rfr_result` key)

**Content Bank (11 Modes)**
- Swamp Mode — 10 questions, 5 archetypes (dating)
- Miami Crypto Bro — 10 questions, 5 archetypes (business)
- Miami Hot Girl — 8 questions, 5 archetypes (lifestyle)
- Condo Casanova — 8 questions, 5 archetypes (dating)
- Yacht Master — 8 questions, 5 archetypes (safety/dating)
- Dating Red Flags — 8 questions, 5 archetypes (dating)
- Miami Smoke Machine — 8 questions, 5 archetypes (identity)
- Business Partner Roast — 8 questions, 5 archetypes (business)
- Client From Hell — 8 questions, 5 archetypes (business)
- Investor Mirage — 8 questions, 5 archetypes (business)
- Group Chat Autopsy — 8 questions, 5 archetypes (social)

**Total:** 94 questions, 55 archetypes, 11 premium CTAs

**Pages**
- Landing page: hero, stats, how it works, mode grid, teaser result card, social proof, footer
- Mode Selection: full 11-mode grid with Popular badges (Swamp + Dating)
- Quiz flow: progress bar, auto-advance on selection (420ms delay), loading screen
- Results page: score meter, risk badge, archetype card, roast quotes, category bars, Your Move, Shareable Verdict, email capture, premium CTA placeholder, share/retake buttons
- Share Card: standalone minimal share card for screenshots

**Email Capture**
- localStorage only (key: `rfr_emails`)
- Stores `{email, timestamp, modeId}` array
- Supabase-ready schema

**Premium Placeholder**
- Mode-specific CTA text on results page
- Grayed out "Coming Soon" label
- No payment integration yet

### Technical
- All CSS custom properties properly set (no red placeholders)
- QuizMode, Question, AnswerOption, Archetype, ScoreResult TypeScript interfaces
- useQuiz hook with full state management
- No API calls, no Replit Database, no backend
