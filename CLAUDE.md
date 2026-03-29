# ICF Tracker — Claude Context

A web app that helps coaches track progress toward ICF credentials (ACC, PCC, MCC). Visual progress indicators, milestone celebrations, and a sense of accomplishment throughout the journey.

## Why
Coaches juggling 5 categories of requirements across 3 credential levels have no good dedicated tool. A clear visual tracker reduces anxiety, builds momentum, and creates a logging habit.

## MVP Scope
Just the tracker. No session logging, no backend, no auth. Data persists in localStorage.

- Client names: free text (no client management UI in MVP)
- Data key: `icf-tracker-v1`

## Tech Stack

| Layer | Choice |
|---|---|
| Framework | React + TypeScript + Vite |
| Styling | Tailwind CSS v4 + shadcn/ui (Radix, Nova preset) |
| Animations | Framer Motion |
| Confetti | canvas-confetti |
| Progress rings | react-circular-progressbar (mini rings) + custom SVG (hero ring) |
| Icons | Lucide React |
| Hosting | Vercel or Netlify (free) |

---

## ICF Requirements

### Transaction Types for Coaching Experience Hours

| Type | ICF Treatment | Notes |
|---|---|---|
| **Paid** | Counts toward "paid hours" requirement | Any amount — $1, buying coffee, etc. all qualify |
| **Barter / Exchange** | Counts as "paid hours" | Goods, services, or reciprocal peer coaching |
| **Pro Bono** | Counts toward total only — capped per credential | Donated coaching, no expectation of payment |

**ICF's exact definition of paid** ([source](https://icfsupport.freshdesk.com/support/solutions/articles/5000881120-what-is-considered-paid-coaching-hours-)):
> "payment may be in any amount, or barter of goods or services, including coaching in exchange for coaching"

No minimum payment amount. Three categories of paid hours:
1. Direct client payment (any amount)
2. Internal coaching (part of your job)
3. Third-party coaching (hired by an org)

**Reciprocal peer coaching:** unequal exchanges (you coach 10 hrs, are coached 8 hrs) → 8 paid + 2 pro bono.

### Experience Requirements by Credential

| Credential | Total | Paid or Barter | Pro Bono Cap | Recent Hours | Min Clients |
|---|---|---|---|---|---|
| ACC | 100 hrs | 75 hrs | 25 hrs (25%) | 25 hrs in last 18 mo | 8 |
| PCC | 500 hrs | 450 hrs | 50 hrs (10%) | 50 hrs in last 18 mo | 25 |
| MCC | 2,500 hrs | 2,250 hrs | 250 hrs (10%) | unconfirmed* | 35 |

*MCC recent hours window not confirmed — verify at [ICF Experience Requirements](https://coachingfederation.org/credentialing/prepare-for-icf-credential-application/experience-requirements/) before implementing MCC progress logic.

Sources: [ICF Experience Requirements](https://coachingfederation.org/credentialing/prepare-for-icf-credential-application/experience-requirements/) · [Lumia – ACC](https://www.lumiacoaching.com/blog/your-first-100-coaching-hours) · [TandemCoach – PCC](https://tandemcoach.co/icf-pcc-requirements/)

### Full Requirements by Credential

**ACC**
- Training: 60 hrs total (24 core competency hrs minimum)
- Experience: see table above
- Mentoring: 10 hrs over 3+ months (3 hrs 1-on-1)
- Evaluations: 1 recorded session
- Exam: pass once

**PCC**
- Training: 125 hrs from ICF-accredited sources
- Experience: see table above
- Mentoring: 10 hrs over 3+ months (3 hrs 1-on-1)
- Evaluations: 2 recorded sessions
- Exam: pass once

**MCC**
- Training: 200+ hrs
- Experience: see table above
- Mentoring: 10 hrs over 3+ months
- Evaluations: as required
- Exam: pass once

### ICF Documentation Requirements

Coaches keep a private log — never submitted to ICF. At application time, coaches report totals and attest they meet requirements. ICF may audit randomly but never accesses client personal data.

Per client, log: name, contact info, start/end dates, paid/barter hours, pro bono hours separately. Clients who don't consent to be named must be excluded (GDPR).

False records risk: credential denial/revocation + 5-year reapplication ban.

---

## App Structure

```
OnboardingFlow (first visit only)
  └── CredentialPicker + optional name prompt

AppShell
  ├── Header
  ├── CredentialTabs (ACC | PCC | MCC)
  └── CredentialDashboard
      ├── OverallProgressRing (hero — large custom SVG)
      ├── RequirementCard × 5 (Training, Experience, Mentoring, Evaluations, Exam)
      └── ReadyToApplyCTA (at 100%)

CelebrationModal (confetti + message on requirement completion)
```

## Folder Structure

```
src/
├── config/credentials.ts       ← single source of truth for all ICF numbers
├── types/tracker.ts
├── store/useTrackerStore.ts    ← only file touching localStorage
├── hooks/
│   ├── useCredentialProgress.ts
│   └── useCelebration.ts
└── components/
    ├── onboarding/
    ├── layout/
    ├── dashboard/
    └── celebration/
```

## Key Types

### `types/tracker.ts`

```ts
type CoachingTransactionType = 'paid' | 'barter' | 'pro_bono'

interface CoachingEntry {
  id: string
  date: string                 // ISO — used for "within 18 months" calculation
  hours: number
  clientId: string             // free text client name, used for unique client count
  transactionType: CoachingTransactionType
  note?: string
}
```

### `config/credentials.ts`

```ts
interface ExperienceConfig {
  totalRequired: number
  paidRequired: number         // paid + barter count toward this
  proBonoCap: number           // max pro bono hours that count toward total
  recentHoursRequired: number
  recentMonths: number         // 18
  minClients?: number
}
```

## Progress Logic (`useCredentialProgress.ts`)

- **Paid/barter**: sum `paid` + `barter` entries → toward `paidRequired`
- **Pro bono effective**: `Math.min(proBonoCap, actual pro bono hours)`
- **Total effective**: paid/barter + pro bono effective → toward `totalRequired`
- **Pro bono warning**: flag when >80% of cap used
- **Recent hours**: filter entries by `date` within last 18 months

## Experience RequirementCard

Four sub-metrics:
- Total hours bar (respects pro bono cap)
- Paid/barter sub-bar ("X of Y paid/barter hrs")
- Pro bono sub-bar + cap warning near limit
- Recent hours chip

## Data Entry: Transaction Type Selector

- **Paid** (default) — "I received compensation (any amount)"
- **Barter / Exchange** — "We exchanged services" (counts as paid per ICF)
- **Pro Bono** — "I donated this session"

Tooltip: "Per ICF policy, any compensation — including $1 or a coffee — counts as paid. Barter also counts as paid."

---

## Build Order

1. Scaffold ✓
2. `types/tracker.ts` + `config/credentials.ts`
3. `useTrackerStore` + `useCredentialProgress`
4. `OnboardingFlow`
5. `CredentialDashboard` with static data
6. Wire `RequirementCard` inputs to store
7. `OverallProgressRing` (custom SVG hero)
8. `useCelebration` + `CelebrationModal` + confetti
9. Responsive polish

---

## Future / Pro Features

- Multi-device sync: `useTrackerStore` is the only seam — swap localStorage for API calls
- `usePlan()` hook to gate Pro features
- Auth: Clerk or Supabase | Payments: Stripe or Lemon Squeezy
- PDF export, deadline calculator, reminders
- **Admin impersonation:** keep `userId` as a first-class field in `useTrackerStore` from the start (even if it's just a local profile name) so swapping in a real user ID + "view as user" is a clean change, not a refactor
