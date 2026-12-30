# Rural Care Link

Practical care coordination platform for rural aging-in-place and elder care.

**Market:** Rural America has severe shortages in primary care, home health, and caregiver support. 43M+ people in rural primary care shortage areas. Aging population growing (65+ up significantly). Families and local providers need simple tools to coordinate check-ins, medications, and notes without complex EHR systems.

**Profit model:** Monthly subscription per family ($19-49/mo) or per care organization ($99-299/mo for multiple clients). White-label option for home health agencies or rural clinics. Low CAC via local partnerships (churches, senior centers, clinics).

**Stack:** Next.js 14, Tailwind, client-side state for MVP (easy to add Supabase/Postgres). Clean components, reusable. Deploy on Vercel in minutes.

## Quick Start

```bash
npm install
npm run dev
```

## Deploy

Connect repo to Vercel. Zero config for MVP.

## Action Plan to Start & Profit (Practical Steps)

1. **Validate (3-5 days):** Talk to 5 rural families with aging parents and 2-3 local home health or clinic staff. Ask: "What is the hardest part of coordinating care right now?" Common answers: missed meds, no shared notes, hard to reach providers.
2. **Launch this MVP:** Customize for one county (e.g. rural Michigan, Indiana, or Appalachia). Seed with sample family data. Share free access with 10 families via Facebook groups or senior centers.
3. **Get paying users:** Partner with one home health agency or primary care clinic. Offer them free dashboard for their patients for 30 days. Charge families $29/mo after trial or charge the agency $199/mo for 20 clients.
4. **Add value quickly:** Start with check-in logs + shared notes + simple medication list. Later add SMS reminders (Twilio) and basic alerts.
5. **Scale:** Once 20-30 paying families or 2 agencies, add provider login and simple billing. Expand to adjacent counties. Goal: $2-5k MRR in 60-90 days with part-time effort.
6. **Keep it simple:** Don't build full EHR. Focus on the coordination gap that current tools ignore. Rural users want reliability over features.

**Realistic numbers:** 15-25 families at $29/mo = $435-725 MRR early. Agency deals scale faster. Low infrastructure cost.

## Architecture (KISS + Clean)

- `app/` — pages
- `components/` — CheckInForm, CareNote, FamilyDashboard
- `lib/` — sample data helpers
- Client-side for MVP (persist later)

Enterprise-grade: clear separation, typed, no bloat. Reusable for any care coordination use case.

## Next Steps

- Add auth (NextAuth)
- Persist data (Supabase)
- SMS/email reminders
- Provider portal
- Simple analytics for agencies

Built to solve a real rural problem and generate recurring revenue without overcomplicating.