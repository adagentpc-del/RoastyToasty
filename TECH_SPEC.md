# Red Flag Roast — Technical Specification

## Architecture

**MVP: Pure frontend. No backend. No AI calls. All logic deterministic.**

All quiz content, scoring, and result generation runs entirely in the browser. No network calls required to take a quiz or view results.

## Stack

| Layer | Technology |
|---|---|
| Framework | React 18 + Vite 7 |
| Language | TypeScript 5 |
| Styling | Tailwind CSS v4 |
| Routing | wouter |
| UI Components | shadcn/ui (radix primitives) |
| Icons | lucide-react |
| Fonts | Google Fonts (Syne, DM Sans) |
| State | React Context + useState |
| Persistence | sessionStorage (results), localStorage (emails) |
| Monorepo | pnpm workspaces |

## Data Flow

```
User selects mode
  → startQuiz(modeId) initializes state
  → Per question: answerQuestion(questionId, answerIndex)
  → On last question: calculateScore() runs deterministically
  → ScoreResult saved to sessionStorage('rfr_result')
  → Navigate to /results
  → Results page reads from sessionStorage
```

## Scoring Algorithm

```
1. For each answered question:
   - Add option.points to rawTotal
   - Add option.points to each category in option.categories
   - If option.isHardFlag, increment hardFlagsTriggered
   - Add max(option.points) to maxPossible

2. normalizedScore = round((rawTotal / maxPossible) * 100)

3. Hard flag bumps:
   - 1+ hard flags AND score < 65 → score = 65
   - 2+ hard flags AND score < 80 → score = 80

4. Clamp to [0, 100]

5. Risk level thresholds:
   - 0–20: low
   - 21–40: mild
   - 41–60: moderate
   - 61–80: high
   - 81–100: extreme

6. Find archetype where score >= minScore && score <= maxScore
```

## File Structure

```
artifacts/red-flag-roast/src/
  data/
    content.ts      — All 11 modes, questions, archetypes, roast lines
    scoring.ts      — Scoring engine (calculateScore, getRiskLabel, getRiskColor)
  types/
    quiz.ts         — TypeScript interfaces and type definitions
  pages/
    Landing.tsx     — Hero + mode grid + social proof
    ModeSelect.tsx  — Full mode selection grid
    Quiz.tsx        — Question flow with auto-advance
    Results.tsx     — Full results page (10 sections)
    ShareCard.tsx   — Standalone share card
  hooks/
    useQuiz.ts      — Quiz state management, email capture
  App.tsx           — QuizContext provider + routing
  index.css         — Theme variables, fonts, animations
```

## SessionStorage Schema

```typescript
// Key: 'rfr_result'
interface ScoreResult {
  modeId: string;
  modeName: string;
  totalScore: number;          // 0-100
  riskLevel: RiskLevel;        // low | mild | moderate | high | extreme
  archetype: Archetype;
  categoryScores: Partial<Record<CategoryKey, number>>;
  topCategories: { key: CategoryKey; label: string; score: number }[];
  hardFlagsTriggered: number;
}
```

## LocalStorage Schema

```typescript
// Key: 'rfr_emails'
type EmailEntry = {
  email: string;
  timestamp: string;  // ISO 8601
  modeId: string | null;
}[];
```

## Future: Supabase Schema (Planned)

```sql
-- quiz_results
CREATE TABLE quiz_results (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  mode_id TEXT NOT NULL,
  total_score INTEGER NOT NULL,
  risk_level TEXT NOT NULL,
  archetype_id TEXT NOT NULL,
  hard_flags_triggered INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- email_captures
CREATE TABLE email_captures (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT NOT NULL,
  mode_id TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);
```

## Future: AI Report Generation (Planned)

- Triggered manually post-payment only
- Input: ScoreResult JSON (no PII, no user data)
- Cached by content hash to prevent duplicate generation
- Rate-limited per session
- Feature-flagged off by default (VITE_ENABLE_AI_REPORTS=false)
- Provider: OpenAI or Anthropic via Replit AI Integrations proxy
