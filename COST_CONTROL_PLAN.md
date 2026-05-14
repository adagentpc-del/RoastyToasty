# Red Flag Roast — Cost Control Plan

## MVP: Zero Variable Cost

The MVP generates zero API costs. All logic is deterministic and runs in the browser.

- No AI calls
- No backend calls
- No database (dev or prod)
- No third-party paid APIs

## Email Capture: localStorage Only

Email addresses are stored in `localStorage` key `rfr_emails` as a JSON array. No backend, no Supabase, no cost. When Supabase is integrated in a future sprint, the same array format maps directly to the `email_captures` table.

## Premium Tier: PayPal TODO Placeholder

The premium CTA is currently displayed as "Coming Soon" with no click handler. Payment integration is a future sprint item. Planned provider: PayPal (simple, no subscription complexity for MVP).

## Database Policy

> **CRITICAL: Replit Database must NOT be used for production.**

The Replit built-in key-value database is inappropriate for production use of this app. All production data storage must use Supabase (PostgreSQL) or equivalent managed database service.

## If AI Reports Are Added Later

The following rules are non-negotiable before enabling AI generation:

1. **Payment gate**: AI report generation requires confirmed payment. No exceptions.
2. **Manual trigger only**: Reports are never generated automatically. User must explicitly request.
3. **Content hash cache**: Report inputs are hashed. If the same hash exists in cache (Supabase), return cached result. Never regenerate for identical inputs.
4. **Rate limiting**: Max 1 report per session. Enforced server-side.
5. **Feature flag**: `VITE_ENABLE_AI_REPORTS=false` in all environments until explicitly enabled.
6. **Token budget**: If enabled, set explicit max_tokens per request. Never unbounded.
7. **Provider**: Use Replit AI Integrations proxy (no raw API keys stored in codebase).
8. **Audit log**: Every AI call logged with timestamp, input hash, output length, and cost estimate.

## Infrastructure Cost Targets

| Phase | Monthly Cost Target |
|---|---|
| MVP (current) | $0 |
| With email persistence (Supabase free tier) | $0 |
| With 10k users (Supabase Pro) | <$30/month |
| With AI reports (post-payment gate) | Self-funded by premium revenue |
