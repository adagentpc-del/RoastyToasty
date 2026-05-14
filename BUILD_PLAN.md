# Red Flag Roast — Post-MVP Build Plan

## Sprint 2: Persistence + Sharing (2–3 weeks)

### Supabase Integration
- Set up Supabase project and connect via environment variable
- Migrate email captures from localStorage to `email_captures` table
- Anonymous quiz result logging to `quiz_results` table
- Read-only analytics query (mode popularity, score distribution)

### Social Sharing
- Open Graph meta tags per result (`/results` and `/share`)
- Dynamic OG image generation per archetype (Supabase Edge Functions or Vercel OG)
- Twitter/X Card integration
- Native Web Share API for mobile

### SEO
- Static landing pages per mode (e.g., `/swamp-mode`)
- sitemap.xml generation
- Meta descriptions per mode

---

## Sprint 3: Premium Tier (3–4 weeks)

### PayPal Integration
- PayPal Smart Payment Buttons (no subscription, one-time purchase)
- Webhook for payment confirmation
- Feature unlock stored in localStorage + Supabase (session-based)

### Extended Reports
- AI report generation (Anthropic via Replit AI Integrations)
- Post-payment trigger only
- Cached by ScoreResult content hash
- Rate-limited (1 per session)
- PDF export (html2canvas + jsPDF)

### Email Drip
- Supabase Edge Function to send confirmation email on capture
- Simple drip sequence (3 emails, 7-day cadence)
- Provider: Resend or SendGrid

---

## Sprint 4: Analytics + Growth (2 weeks)

### Analytics
- Plausible (privacy-first) for page views and conversion events
- Custom events: quiz_started, quiz_completed, result_shared, email_captured, premium_clicked

### A/B Testing
- Test 2 hero CTAs ("Start Your Roast" vs "Enter the Swamp")
- Test result page email capture placement

### Growth Features
- "Compare your result" — share two results side-by-side
- Mode recommendation after result ("Based on your score, try Condo Casanova mode")
- "Retake same mode" vs "Try another mode" split on results page

---

## Sprint 5: Mobile App (Optional)

- Expo React Native port
- Camera share for result cards
- Push notifications for new mode launches
- App Store / Google Play submission

---

## Future Modes (Backlog)

| ID | Name | Concept |
|---|---|---|
| therapist | Therapy Replacement Risk | How much is this relationship costing you in therapy |
| ghosting | The Ghost Pattern | Map the timing and triggers of the ghosting cycle |
| airbnb | Airbnb Review Energy | Rate the experience like a 5-star property |
| situationship | Situationship Severity Scale | Is this a relationship or a recurring appointment |
| red-flags-self | Self Red Flag Audit | Point the mirror at yourself. The swamp is balanced. |
