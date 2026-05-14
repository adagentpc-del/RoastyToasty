# Red Flag Roast — Product Requirements Document

## Vision

Red Flag Roast is a viral, mobile-first quiz app that scores red flags and generates shareable roast results. Part psychologically sharp diagnostic, part absurdist Florida comedy, part meme generator. Every quiz result should feel screenshot-worthy.

## Target Users

- People in situationships, dating, or recovering from either
- Professionals evaluating business partners, clients, or investors
- Anyone who has ever said "something felt off but I couldn't explain it"
- Group chats that need a reason to fight

## MVP Scope (v1.0)

### 11 Quiz Modes
| ID | Name | Category |
|---|---|---|
| swamp | Swamp Mode | Dating |
| dating | Dating Red Flags | Dating |
| hotgirl | Miami Hot Girl | Dating/Lifestyle |
| condo | Condo Casanova | Dating |
| yacht | Yacht Master | Safety/Dating |
| crypto | Miami Crypto Bro | Business |
| smoke | Miami Smoke Machine | Identity |
| bizpartner | Business Partner Roast | Business |
| client | Client From Hell | Business |
| investor | Investor Mirage | Business |
| groupchat | Group Chat Autopsy | Social |

### Core Features
- Deterministic scoring engine (0–100, weighted, hard flag bumps)
- 5 archetypes per mode with full roast content
- Shareable result cards (text copy)
- Email capture (localStorage, Supabase-ready)
- Premium CTA placeholder (locked, Coming Soon)
- Full results page with score meter, archetype, roast lines, category breakdown, actionable advice

## Viral Mechanics

- Shareable verdict text formatted for pasting into group chats
- Score + archetype name designed for social media
- Roast lines calibrated to be accurate enough to be uncomfortable
- "Several cried" social proof copy

## Premium Features (Locked, TODO)

- Extended AI-generated report per mode
- PDF export
- Pattern history across multiple quizzes
- Attachment style analysis

## Future Roadmap

- Supabase integration for email persistence and result storage
- PayPal/Stripe for premium unlock
- AI-generated reports (post-payment, cached, rate-limited)
- Social sharing with Open Graph cards
- SEO landing pages per mode
- Analytics (Plausible or similar, privacy-first)

## Success Metrics (Post-Launch)

- 10,000 quizzes completed in first 30 days
- 25% share rate (copy result)
- 5% email capture rate
- 1% premium conversion at launch of paid tier
