# VTI Project Context — Complete Handoff / Project Memory

**Created:** 4 September 2026  
**Purpose:** Preserve decisions, architecture, and constraints so a new Cursor conversation can continue the Voice Talent International project without redesigning or reinventing work already done.  
**Rule for future agents:** Do not invent missing facts. If something is not in this file, the repositories, or Chester’s source documents, mark it `UNKNOWN / NEEDS VERIFICATION`.

This document covers **two separate products** in two sibling repositories. They belong to the same company and should feel related. They are **not** the same application.

| Product | Repo | Role |
|---|---|---|
| Public marketing website | `D:\Chester Project\vtiweb` | This workspace. Turns university decision-makers into qualified inquiries. |
| Operations platform (MVP) | `D:\Chester Project\vtimvp` | Internal admin + reader product. Runs a season from inquiry through payment tracking. |

**Do not merge these repos. Do not import the MVP into the website. Do not turn the website into a SaaS dashboard.**

---

## 1. How to use this file

Read this first, then go to the source of truth for the product you are changing:

**Website (vtiweb)**

- Content: `src/content/*.ts`
- Design tokens: `src/app/globals.css`
- Routes: `src/app/**/page.tsx`
- Inquiry API: `src/app/api/inquiry/route.ts`

**Operations MVP (vtimvp)**

The MVP already has a documentation set. This file summarizes what a new agent must not lose. Prefer the MVP docs over memory when they conflict with a later guess.

| File | What it is |
|---|---|
| `vtimvp/docs/MVP_SCOPE.md` | MUST / SHOULD / POST-MVP / OUT OF SCOPE from the BRD |
| `vtimvp/docs/PRODUCT_ARCHITECTURE.md` | Intended production architecture (Postgres, Auth.js, etc.) |
| `vtimvp/docs/DATA_MODEL.md` | Logical data model |
| `vtimvp/docs/USER_FLOWS.md` | Admin / reader / university flows |
| `vtimvp/docs/UI_SCREEN_MAP.md` | Screen inventory |
| `vtimvp/docs/SECURITY_PLAN.md` | Roles, sensitive data, file access |
| `vtimvp/docs/CHESTER_CONFIRMATION_QUESTIONS.md` | Still-open Chester questions |
| `vtimvp/docs/FUTURE_ROADMAP.md` | Post-MVP only |
| `vtimvp/docs/MVP_FINAL_COVERAGE_AUDIT.md` | What is actually implemented in the demo (30 Aug 2026) |
| `vtimvp/docs/BUILD_PLAN.md` | Build phases |
| `vtimvp/docs/MASTER_BUILD_READINESS.md` | Readiness notes |
| `vtimvp/docs/PHASE_0_COMPLETION.md` | Phase 0 record |

**Source BRD files** (highest priority when they conflict with inference):

- `02_VTI_Business_Requirements_Document (1).docx` — latest BRD, including Chester’s Word comments and §13 answers
- `Chester_VTI_Milestone_1_Discovery_Summary_FINAL.docx` — earlier discovery

Those `.docx` files were **not found** under `D:\Chester Project` at the time this handoff was written. Treat their location as `UNKNOWN / NEEDS VERIFICATION`. The MVP markdown docs were written from them and should be used until the originals are located.

---

## 2. Company facts (confirmed)

Use these. Do not invent replacements.

| Item | Value |
|---|---|
| Public name | Voice Talent International |
| Public brand emphasis | **VOICE TALENT** |
| Short name | VTI |
| Legal name | Voice Talent International, LLC |
| Culture line | **Clearly. Correctly. Confidently.** |
| Tagline | Professional name readers and commencement specialists. |
| Founder | Chester Tadeja |
| Public email | chester@voicetalent.llc |
| Phone | (909) 929-2500 / `tel:+19099292500` |
| Mail | 4200 Chino Hills Parkway, Suite #135-380, Chino Hills, CA 91709 |
| Locality | Southern California headquarters; ceremony support nationwide |
| Public site URL | `https://www.voicetalent.llc` (override with `NEXT_PUBLIC_SITE_URL`) |
| Existing live site being replaced | `https://voicetalent.llc` / `https://www.voicetalent.llc` — dated; this project replaces it |

**Business:** Professional name-reading and commencement ceremony services for universities and colleges. Specialist professional service — not a voice-over agency, event company, AI company, freelancer marketplace, or cheap staffing company.

**Positioning:** Professional name readers and commencement specialists trusted to help universities deliver polished, accurate, professional graduation experiences.

**Primary audiences:** University commencement/event coordinators, graduation directors, administrators, registrars, event planners, academic departments, colleges/universities planning commencement, organizations needing professional live name reading.

**The question the website must answer immediately:** “Why should I trust VTI with our commencement?”

### Confirmed proof claims (from the existing public site)

Do not exaggerate. Do not invent additional numbers.

- 25+ years of live and recorded name-reading for university commencements
- Stated error rate of 1% or less (presented as 99% names read correctly), compared with a 9% national error rate for names read without trained professional readers
- Experience with names from more than 100 countries
- Team of more than two dozen readers
- Insurance: minimum $1,000,000 general liability per reader, $2,000,000 aggregate
- Chester: 20+ years in voice acting/recording/production; radio announcer, producer, DJ in the Los Angeles market; university professor / secondary teacher; doctorate in education from Pepperdine University; commercial work for Nintendo, Procter & Gamble, Nestlé Foods, Campbell Soup Company; memberships in National Broadcasters Association and Community Broadcasters Association

### Confirmed public client list

Published partial list from the current public website. **Not a claim that every institution is a current-year client.** Do not invent logos, testimonials, or additional universities.

Featured strip: University of Colorado Boulder, UCLA, University of Michigan, Southern New Hampshire University, Walden University, UC Davis, Sam Houston State University, Quinnipiac University, University of Northern British Columbia, Fairleigh Dickinson University.

Full confirmed list is in `vtiweb/src/content/site.ts` → `clientUniversities`.

### Confirmed public video samples

| YouTube ID | Title / context |
|---|---|
| `gxRWcyXwwiQ` | Cal Poly — Master's dual-line sample |
| `E8kYVafByio` | Live announcement reading sample |

Do not fabricate views, ratings, or additional case studies. Additional examples exist and can be shared directly — that is what the FAQ says.

### Pricing (public)

Fees are on a sliding scale by projected graduate count, finalized after names actually called. Rate Card is offered on request. Exact prices are **not published** on the site. Do not invent pricing.

What is typically **not** included: reader accommodations and transportation, usually paid by the hosting university unless negotiated.

---

## 3. Product vision (whole company)

VTI is a founder-led specialist firm. Chester is the operator. The public site sells trust and generates inquiries. The operations platform moves the season out of Chester’s head into a visible system.

The intended business lifecycle (Chester-validated):

```
Inquiry
  → Qualification / interest (estimate may appear around Stage 2)
    → Event + ceremonies on the operational calendar
      → Reader availability
        → Assignment (lead / reader / shadow; veteran-first; Chester final say)
          → Call Sheet issued (versioned; reader accepts)
            → Travel / event execution
              → Expenses + receipts
                → Debrief
                  → Invoice / payment tracking (Wave is ledger SOT)
                    → Historical record + “event ready”
```

Intended **website → operations** path (stated in Chester’s latest website feedback; **not live-integrated**):

```
Website inquiry
  → VTI platform
    → New inquiry
      → University
        → Estimate
          → Event
```

Do not claim this path is automated. The website form currently saves a JSON file and optionally emails via Resend. The MVP inquiry create form is a separate manual admin flow.

---

## 4. Website vision

The marketing site must feel like a **$20k–$40k+ custom professional website** that a university administrator would trust.

Desired Chester reaction (final presentation pass):

1. “They understood the business.”
2. “They understood the experience.”
3. “They actually built the operational system behind it.”

### Core story the homepage must feel (not over-explain)

```
EVERY NAME MATTERS.
  → A commencement ceremony contains many moving parts.
  → VTI coordinates the people, names, scripts and logistics.
  → Professional readers are prepared and assigned.
  → The reader receives a precise assignment.
  → The CALL SHEET makes that assignment tangible.
  → Behind the scenes, VTI OPERATIONS keeps the work organized.
  → The result is a calm, professional ceremony experience.
  → LET’S MAKE EVERY NAME COUNT.
```

### Original website replacement reason

The existing site felt dated and did not reflect quality, experience, professionalism, or growth. The new site must not copy the old layout or its large orange fields. Keep a recognizable navy/orange identity, modernized.

### What the website is not

- Not the operations application
- Not a SaaS product landing page
- Not a generic voice-over or event-company site
- Not an AI/startup aesthetic
- Not a place to invent clients, awards, stats, testimonials, or guarantees

---

## 5. MVP vision

A single usable operations product that lets Chester run a commencement season from inquiry through history, and lets assigned readers execute an event from a phone.

It must feel like **one operational system**, not disconnected screens.

It is **not** the entire future platform. Smallest product that:

- Moves operational knowledge out of Chester’s head
- Gives Chester a 360° operational view
- Gives readers a simple mobile path for Call Sheets, university instructions, receipts, and expense reports
- Keeps automation transparent, editable, and under administrative control
- Can be tested with real readers during the **November/December** season
- Then correct in January/February; full commencement rollout March through early August (OQ-19)

**Current honest status:** Demo-ready MVP. Not production-ready. Session overlay + seed catalog. No production database, Auth.js, Wave, Patriot, bank, or university portal.

Language to use: **demo-ready MVP**. Do not claim production readiness.

---

## 6. Two-repo architecture (must stay)

```
D:\Chester Project\
  vtiweb\          ← public marketing site (this repo)
  vtimvp\          ← operations demo / MVP
```

### Website architecture (`vtiweb`)

Next.js App Router marketing site. Mostly static pages + one inquiry API route.

```
src/
  app/                    routes, layout, API, SEO files
  components/
    contact/              InquiryForm
    home/                 homepage sections
    layout/               Header, Footer, Logo
    services/             ServicePage template
    ui/                   Button, Container, Section, Reveal, etc.
  content/                site.ts, services.ts, faq.ts, work-behind.ts, call-sheet.ts
  lib/                    seo.ts, cn.ts
public/images/            photography and logos
data/inquiries/           local JSON captures (gitignored)
```

**Stack (website, as of this handoff):**

- Next.js **16.3.3**
- React **19.2.8**
- TypeScript
- Tailwind CSS **4**
- `next/font`: Fraunces (display), Source Sans 3 (body)
- No Framer Motion package (original brief allowed it; implementation used CSS + IntersectionObserver instead)
- No database
- Inquiry persistence: filesystem JSON under `data/inquiries/`
- Optional email: Resend HTTP API if `RESEND_API_KEY` is set

**Scripts that exist:** `dev`, `build`, `start`, `lint`  
**Script that does not exist:** `validate:schema` (requested in a later pass; never added)

### MVP architecture (`vtimvp`)

Next.js App Router with `(admin)` and `(reader)` route groups. Client-side session overlay on a seed catalog.

```
src/
  app/
    page.tsx              landing: Admin / Reader entry
    (admin)/admin/...
    (reader)/reader/...
  components/
    operations/           store, inquiry/event/university flows
    call-sheet/
    calendar/
    reader/
    demo/                 demo banner, reader switcher, reset
    layout/               admin-shell, reader-shell
  data/
    catalog.ts            seed catalog
    university-profiles.ts
    queries.ts
  types/
    domain.ts
    operations.ts
  lib/
    navigation.ts
    status.ts
    format.ts
```

**Stack (MVP, as of this handoff):**

- Next.js **15.5.24** (Turbopack for dev/build)
- React **19.1.0**
- TypeScript
- Tailwind CSS **4**
- Fonts: IBM Plex Sans, Source Serif 4, IBM Plex Mono
- Data layer: `sessionStorage` key `vti-operations-overlay` over `src/data/catalog.ts`
- Demo reader identity: `sessionStorage` key `vti-demo-reader`
- PWA: manifest, icons, `sw.js` (installable assets; not a native app)
- No Auth.js, no Postgres, no object storage, no Wave/Patriot adapters

**Intended production architecture (not built):** Next.js monolith + PostgreSQL (Drizzle preferred) + Auth.js invite-only + encrypted object storage + Server Actions. See `vtimvp/docs/PRODUCT_ARCHITECTURE.md`. Do not start that work unless explicitly asked.

---

## 7. Website routes and pages

Dedicated routes were kept for SEO even after one-page homepage navigation was added.

| Route | Purpose |
|---|---|
| `/` | Homepage (one-page journey + section ids) |
| `/services` | Services index |
| `/services/name-reading` | Professional Name Reading (core) |
| `/services/recording` | Recording of Names |
| `/services/script-writing` | Script-Writing |
| `/services/live-announcement-reading` | Live Announcements |
| `/services/commencement-planning` | Planning & Logistics |
| `/how-it-works` | Process page (same `processSteps` as homepage) |
| `/work` | Videos + featured institutions |
| `/universities` | Full confirmed client list |
| `/about` | Founder / company |
| `/faq` | Full FAQ |
| `/contact` | Inquiry form + office details |
| `/privacy` | Privacy policy (needs counsel review before launch) |
| `/accessibility` | Accessibility statement |
| `/api/inquiry` | POST inquiry |
| `robots.ts` / `sitemap.ts` | SEO |
| `icon.tsx` / `apple-icon.tsx` / `opengraph-image.tsx` | Generated icons/OG |
| `not-found.tsx` | 404 |

### Homepage section order (do not reshuffle without a real usability reason)

1. `Hero`
2. `TrustStrip`
3. `Problem`
4. `WhyVti`
5. `ServicesPreview` — `id="services"`
6. `Process` — `id="how-it-works"`
7. `WorkBehindTheName` — scroll theater (“The work behind every name”)
8. `CallSheetSection` — signature Call Sheet + Operations glimpse
9. `Proof`
10. `Founder` — `id="about"`
11. `VisualStory`
12. `Media` — `id="work"`
13. `Clients` — `id="universities"`
14. `FaqPreview` — `id="faq"`
15. `ContactSection` — `id="contact"` (replaced homepage `CtaBand`)

Inner pages still use `CtaBand` (“Let’s make every name count.”).

### One-page navigation

`src/content/site.ts` navigation items have:

- `href`: `/#section` for homepage jump
- `pageHref`: dedicated page for SEO / off-home navigation

`Header` uses hash links when `pathname === "/"`, otherwise the full page href. Hash is tracked for `aria-current`. `html` has `scroll-padding-top: 5.75rem` so the fixed header does not cover section titles. `data-scroll-behavior="smooth"` is on `<html>` to satisfy Next.js.

Services dropdown children still go to dedicated service pages.

Primary CTA: “Request a Commencement Consultation” → `/#contact`.

---

## 8. Website components (current)

### Layout

- `Header` — fixed; transparent/inverted on unscrolled homepage; desktop nav + services dropdown; mobile drawer; hash-aware current state
- `Footer` — logo, culture line, description, links, contact
- `Logo` — wordmark; “Voice Talent” is small-caps / tracked uppercase, not large display serif

### Home

- `Hero`, `TrustStrip`, `Problem`, `WhyVti`, `ServicesPreview`, `Process`
- `WorkBehindTheName` — scroll-driven five-stage theater (brief → team → call sheet → ceremony → completion)
- `CallSheetPreview` — smaller packet used inside the theater
- `CallSheetSection` / `CallSheetVisual` — large letterhead-style assignment packet
- `OperationsGlimpse` — one curated product artifact, not a fake dashboard
- `Proof`, `Founder`, `VisualStory`, `Media`, `Clients`, `FaqPreview`, `ContactSection`

### Shared UI

- `Button` — supports `href` (Link) or button; `onClick` allowed
- `Container`, `Section` (accepts `id` + tone), `PageHero`, `Reveal`, `CtaBand`, `FaqList`, `VideoCard`

### Content modules

- `src/content/site.ts` — brand, nav, CTAs, proof, universities, process, videos, why-VTI
- `src/content/services.ts` — five services
- `src/content/faq.ts` — eight source-backed FAQs
- `src/content/work-behind.ts` — theater copy + generic sample packet (no fake university)
- `src/content/call-sheet.ts` — Crestwood / Sam demonstration packet (explicitly labeled fictional)

### Images (`public/images/`)

`hero.jpg`, `campus-hall.jpg`, `ceremony-audience.jpg`, `ceremony-stage.jpg`, `graduates.jpg`, `outdoor-ceremony.jpg`, `microphone.jpg`, `chester-headshot.png`, `chester-speaking.png`, `logo-navy.png`, `logo-white.png`

---

## 9. Website inquiry requirements

### Current form fields (`InquiryForm`)

| Field | Required | Notes |
|---|---|---|
| `source` | hidden | always `"website"` |
| `firstName` | yes | |
| `lastName` | yes | |
| `role` | no | Role / title — added for future platform fit |
| `organization` | yes | University / organization |
| `email` | yes | format-checked on API |
| `phone` | yes | |
| `eventDate` | no | Expected ceremony date |
| `venue` | no | Venue / city — added for future platform fit |
| `graduateCount` | no | |
| `eventType` | select | Commencement / Department convocation / Other academic ceremony |
| `services` | checkboxes | titles from `services.ts` |
| `message` | yes | |

Required on API: firstName, lastName, organization, email, phone, message.

### What happens on submit

1. POST `/api/inquiry`
2. Write JSON to `data/inquiries/{timestamp}-{lastname}.json` (directory is gitignored)
3. If `RESEND_API_KEY` is set, email via Resend to `INQUIRY_TO_EMAIL` or `chester@voicetalent.llc`
4. Optional empty lines (`role`, `venue`) are omitted from the email body — do not print the word `null`
5. Success UI: “Inquiry received” / “Thank you. We’ll be in touch.”
6. Copy states the inquiry is **received by Voice Talent and reviewed by the team** — not automatically posted to the operations platform

### Env vars (website)

| Var | Purpose |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Canonical URL; default `https://www.voicetalent.llc` |
| `RESEND_API_KEY` | Optional email send |
| `INQUIRY_FROM_EMAIL` | Default `VTI Website <noreply@voicetalent.llc>` |
| `INQUIRY_TO_EMAIL` | Default `chester@voicetalent.llc` |

Whether production email is actually configured is `UNKNOWN / NEEDS VERIFICATION`.

### Future integration (not built)

Keep the payload shaped for later MVP ingest (`source: "website"`, role, venue, eventType). Do **not** fake a live API to `vtimvp`. Do not claim synchronization.

---

## 10. Website design system and brand rules

### Colors (`src/app/globals.css`)

| Token | Hex | Role |
|---|---|---|
| `--navy` | `#0c1f3a` | Authority, headlines, header |
| `--navy-deep` | `#071422` | Hero overlays |
| `--navy-mid` | `#16345c` | |
| `--navy-soft` | `#2a4a73` | |
| `--orange` | `#c45c14` | Accent only: CTAs, eyebrows, focus, stats |
| `--orange-bright` | `#d4691a` | |
| `--orange-soft` | `#f3d4b8` | Soft accent on dark |
| `--ivory` | `#f6f1e8` | Page background |
| `--ivory-deep` | `#ebe3d4` | |
| `--paper` | `#fffdf8` | Raised surfaces |
| `--stone` | `#7d776c` | Secondary text |
| `--charcoal` / `--ink` | `#1b1814` / `#2c2822` | Body |
| `--focus` | `#c45c14` | Focus rings |

Orange is an **accent**, never a large background field (that was the old site). Do not add purple, neon, SaaS blue, or extra accent colors.

### Type

- Display: Fraunces — `display-xl`, `display-lg`, `display-md`
- Body: Source Sans 3 — ~1.125rem, line-height 1.7
- Eyebrows: 0.75rem, tracked uppercase, orange, with a leading rule
- Avoid tiny body text (explicit original-site failure)

### Motion

Allowed: reveal, settle, stagger, fade, gentle image movement (ken-burns), scroll-driven storytelling, Call Sheet field/rule settle.

Forbidden: bounce, spin, excessive parallax, glassmorphism, neon, 3D gimmicks, cursor toys, animation that delays understanding.

**Always respect `prefers-reduced-motion`.** Existing CSS zeros animation/transition duration when reduced motion is requested.

### UX decisions already made

- Editorial / institutional / founder-led / restrained — not SaaS
- Hero headline: **Every Name Matters.**
- Culture line sits under the hero headline
- One-page scroll convenience **and** dedicated SEO pages
- Call Sheet is a **letterhead document**, not a dashboard widget
- Operations glimpse is **one** artifact, labeled demonstration
- Work videos: custom play affordance, title/context/description; youtube-nocookie embed after click
- Universities: confidence first; “published partial list / not current-year claim” is secondary
- About: preserve **Founder. Reader. Educator.**
- Contact: “a conversation, not a ticket form”
- No invented testimonials, awards, logos, or case-study metrics
- Skip-to-content link; visible focus; form labels; semantic headings

### Website vs MVP visual consistency

Chester asked the public site and Operations MVP to belong to the same ecosystem (palette, type, accents, buttons, forms, spacing).

**Implemented on the website:** shared ivory/paper warmth, serif authority, restrained forms, Call Sheet / Operations glimpse using the same demo assignment story.

**Not done:** the MVP still uses a **forest-green operational accent** (`#1e3b34`) and IBM Plex / Source Serif, not the website navy/orange/Fraunces system. Brand-color alignment was marked **non-priority** in the BRD. Do not restyle the entire MVP to look like the marketing site, and do not restyle the marketing site to look like an admin dashboard.

`UNKNOWN / NEEDS VERIFICATION`: whether Chester still wants a later MVP token pass toward navy/orange.

---

## 11. MVP routes

### Public / entry

| Route | Role |
|---|---|
| `/` | Admin / Reader entry. States Wave and Patriot are pending. |
| `/admin` | Dashboard |
| `/admin/calendar` | Operational month calendar |
| `/admin/inquiries` | Inquiry list |
| `/admin/inquiries/new` | Create inquiry |
| `/admin/inquiries/[id]` | Inquiry detail + stage movement |
| `/admin/clients` | Universities |
| `/admin/clients/new` | University onboarding wizard |
| `/admin/clients/[id]` | University profile |
| `/admin/events` | Events |
| `/admin/events/new` | Create event (can take `clientId` + `inquiryId`) |
| `/admin/events/[id]` | Event detail |
| `/admin/readers` | Readers |
| `/admin/readers/[id]` | Reader detail |
| `/admin/assignments` | Assignments |
| `/admin/assignments/[id]` | Assignment detail |
| `/admin/call-sheets` | Call Sheets |
| `/admin/call-sheets/[id]` | Call Sheet document |
| `/admin/expenses` | Expenses |
| `/admin/expenses/[id]` | Expense review |
| `/admin/debriefs` | Debriefs |
| `/admin/payments` | Payment tracking |
| `/admin/settings` | Workspace settings (local UI) |
| `/reader` | Reader home (default Marcus Hale) |
| `/reader/assignments` | Jobs |
| `/reader/assignments/[id]` | Assignment hub |
| `/reader/call-sheets` | Packets |
| `/reader/call-sheets/[id]` | Call Sheet + accept |
| `/reader/calendar` | Assigned events only |
| `/reader/expenses` | Expenses + receipt capture UX |
| `/reader/debrief` | Debrief |
| `/reader/profile` | Read-only profile |
| `/manifest.webmanifest`, `/icons/icon-192`, `/icons/icon-512`, `/sw.js` | PWA |

---

## 12. Data model (MVP)

Canonical TypeScript types: `vtimvp/src/types/domain.ts`.  
Logical documentation: `vtimvp/docs/DATA_MODEL.md`.

Money is **integer cents**. Timestamps are **UTC**. Ceremony examples in the seed catalog are stored from **America/Chicago** wall clock. Org timezone in Settings is America/Chicago.

### Roles

Only two MVP roles:

| Role | Access |
|---|---|
| `VTI_ADMIN` | All operational data, sensitive fields, billing, payment approval, full calendar |
| `READER` | Own non-sensitive profile (view), own assignments, own Call Sheets, own expenses, own pay, permission-filtered calendar (view only) |

Future roles (`SUB_ADMIN`, `UNIVERSITY`) are enum-shaped ideas only. **Not implemented.**

**Universities do not log in (OQ-09).** Chester operates that side. A later university history/payment portal is post-MVP.

Readers do **not** self-signup. Invite-only is the production plan. The demo has no real auth; `/reader` opens as Marcus Hale; a header switcher inspects other contractors via `vti-demo-reader`.

### Core entities

`User`, `ReaderProfile`, `ReaderAddress`, `EmergencyContact`, `Client` (university), `ClientContact`, `Inquiry`, `EventRecord`, `Ceremony`, `Assignment`, `CallSheet`, `CallSheetAcknowledgement`, `EventDocument`, `ReaderDocument`, `AvailabilityBlock`, `PersonalTimeBlock`, `CalendarNote`, `InsuranceRequirement`, `Estimate`, `Invoice`, `UniversityPayment`, `ReaderCompensation`, `ExpenseReport`, `ExpenseLine`, `Debrief`, `OperationalNote`.

Plus overlay-only `UniversityProfile` (onboarding dossier) in `types/operations.ts`.

### Status enums (do not casually rename)

**Inquiry stages:** `initial_inquiry` → `needs_conversation` → `pending_admin_approval` → `coordinator_logistics` → `closed_won` / `closed_lost`

UI labels: New / Discovery / Pending admin approval / Coordinator logistics / Won / Lost

**Event:** `tentative` | `confirmed` | `postponed` | `cancelled`  
Tentative means coordinator confirmed interest **and** budget is available.

**Ceremony kind:** `commencement` | `related_group` | `team_dinner` | `function`

**Assignment role:** `lead` | `reader` | `shadow`  
**Assignment status:** `offered` | `accepted` | `declined` | `assigned` | `released_to_pool` | `completed`

**Call Sheet:** `draft` | `issued` | `superseded`  
Issuing a new version supersedes prior issued versions. Prior versions remain.

**Expense:** `draft` | `submitted` | `approved` | `rejected` | `reimbursed`

**Compensation:** `promised` | `pending_approval` | `approved` | `queued` | `paid` | `cashed` | `void`

**Invoice / estimate:** draft/sent/due/reminded/paid/void and draft/sent/accepted/converted/void

---

## 13. Workflows (MVP — how they actually work today)

These are operable in the demo overlay unless noted. Production auth/DB is not behind them.

### Admin / Chester

1. **University onboarding** — `/admin/clients/new` — 6 locked steps → review → submit → success → profile. Creates a coherent university record in the overlay.
2. **Inquiry** — create (university can be preselected). Move stages: New → Discovery → Pending admin approval → Coordinator logistics → Won (or Lost). Won can create an event (`/admin/events/new?clientId=&inquiryId=`). Returning-year interest/commitment lives on the inquiry/university record.
3. **Event** — one event, multiple ceremonies; travel, hotel, transfers, notes, last-year names/quote.
4. **Calendar** — month grid (desktop) + list (narrow); university color; not Google Calendar.
5. **Assign reader** — offer; promised pay in cents; veteran-first and sound notes are matching criteria Chester uses (admin judgment, not auto-assign).
6. **Issue Call Sheet** — generated from structured event/assignment data; toast “Call Sheet v1 issued.”
7. **Watch queues** — dashboard: universities, events, readers, income vs expenses, needs-attention (unsigned Call Sheets, offers, expenses, insurance, expiring docs).
8. **Expenses** — review submitted reports; approve/return.
9. **Payments** — Approve → Mark paid → Mark cashed. **Every payment requires Chester’s approval.** Tracking only.
10. **Debrief** — read reader answers; mark work-again / event-ready.
11. **Reset demo** — Account → Clear session changes. Clears `vti-operations-overlay` and `vti-demo-reader`. Restores seed catalog.

### Reader

Mobile-first. Bottom nav: Home / Jobs / Packet / Expenses / Profile. More includes calendar and debrief.

1. Home shows next assignment / outstanding packet / draft expenses.
2. Open assignment hub: Call Sheet, files, expenses, debrief.
3. Click-to-accept Call Sheet version (“You accepted this Call Sheet version.”). Drawn signature is **not** implemented.
4. Files: filenames/status notes only; no blob storage. Empty state: “No files on this assignment yet.”
5. Expenses: receipt UX requires a photo/PDF first (“Choose a receipt photo or PDF first.”) — **filename + amount stored, not bytes**.
6. Debrief: thoughts on event, other readers, staff, problems, plan vs execution, ratings.
7. Profile: read-only. No self-edit after onboarding (OQ-07).
8. Calendar: assigned events only (working assumption).
9. Pay: own compensation only. Never other readers’ pay, SSN, or university billing.

### University (real world, recorded by Chester)

No login. Typical path: interest form → phone conversation → university admin approval (slow gate) → commencement coordinator logistics → interest + budget → tentative event → may cancel anytime → weather can postpone → estimate/invoice via Wave → provides documents/name lists → ceremony → may express returning-year interest.

### Assignment

Central object. Connects university, event, reader, Call Sheet, documents, expenses, debrief, pay. Lead / reader / shadow. Can be released back to the pool.

### Call Sheet

Legal/operational assignment packet. Versioned. Generated from structured data. Print CSS / print button exists. Reader acknowledgement is **click-to-accept** until Chester chooses otherwise. Contains talent, schedule, compensation, travel, hotel, transfers, contacts, tasks, prep, dress, error-rate expectations, expense rules, confidentiality/legal, debrief instructions.

Website Call Sheet visual uses the **same demonstration story** as a walkthrough assignment (Crestwood / Sam / Nov 21, 2026 / $2,800) but is marketing HTML/CSS, not the MVP component imported.

### Expenses

Reader drafts lines against an assignment, must attach a receipt filename, submits. Chester reviews. Reimbursement payout is a **separate** payment-tracking action, not the same click as approve.

### Financial

| System | Role |
|---|---|
| VTI | Operational tracking of estimates, invoices, pay, expenses, cashed dates |
| **Wave** | Source of truth for estimates, invoices, general ledger (OQ-12) |
| **Patriot** | Source of truth for reader master profile, onboarding, NDA/financial compliance, pay initiation if integrated (OQ-13) |
| Wells Fargo | Not connected. Not MVP. |

VTI must **not** become the accounting ledger or HRIS. Balance-sheet question: Wave remains the GL.

Payments page groups receivables vs payables vs reimbursements. Compensation and reimbursement are approved separately.

---

## 14. Documents (MVP)

| Kind | Access | Current demo reality |
|---|---|---|
| Call Sheet | Admin; assigned reader | Structured record + printable view |
| University instruction / name list / other | Admin; assigned reader if flagged | Filename + status note only |
| Driver’s license / passport | Admin only in MVP | Masked/status/expiration in catalog; no encrypted blob store |
| NDA | Admin; reader may view own | Status + date in catalog |
| Receipts | Admin; owning reader | Filename + amount; bytes not stored |
| COI / W-9 placeholders | University profile | `documentPlaceholders` on seed profiles |

Production plan: files outside git, encrypted object storage, no public bucket URLs, no sensitive values in emails/notifications. Local filesystem is for development only. Vercel ephemeral FS is **not** acceptable for production documents.

Name-list delivery method, size, and timing remain **NEEDS CHESTER CONFIRMATION**.

---

## 15. Current demo / seed data (MVP)

Do not remove or substantially alter this story unless a bug requires it.

| Constant | Value |
|---|---|
| `DEMO_AS_OF` | `2026-08-28` |
| `DEMO_CATALOG_REVISION` | `walden-fri-nov-13` |
| `DEMO_ADMIN_USER_ID` | `user-chester` |
| `DEMO_DEFAULT_READER_ID` | `reader-marcus` |

### Seed universities

| University | Role |
|---|---|
| Harborview College of Arts | Prospect / inquiry |
| Walden University | Confirmed fall 2026 with assignments and Call Sheet |
| Eastbridge University | Tentative / unassigned |
| Northlake State University | Offer outstanding |
| Riverton University | Completed / paid |

**Walden University is a real public VTI client** (on the marketing site list) **and** the primary seed story in the MVP. Other seed universities (Harborview, Eastbridge, Northlake, Riverton) are **demo institutions**, not public marketing claims. Do not add them to the website client list.

### Seed readers

Marcus Hale (default reader; preferred Walden lead; veteran), Elena Voss, Jordan Park (shadow at Walden; onboarding in progress), Priya Raman (Northlake offer outstanding), Sam Okonkwo (used in website Call Sheet demo and in walkthrough assign-at-$2,800).

Users use `@vti.demo` / `@vti-readers.demo` emails. Tax IDs are masked. These are not real contractors.

### Website demonstration packet (marketing only)

Labeled **Demonstration packet** / fictional:

- Institution: Crestwood University
- Event: Fall Commencement Ceremony
- Date: Saturday, November 21, 2026 · 10:00 AM
- Venue: Lakeshore Arena, Chicago, Illinois
- Reader: Sam Okonkwo
- Compensation: $2,800.00 USD
- Status chain: Assigned → Packet issued → Accepted

Do **not** imply Crestwood or this specific Sam assignment is a real client engagement. The theater’s inner `sampleCallSheet` in `work-behind.ts` stays generic (“A university ceremony”) on purpose.

---

## 16. Features implemented vs intentionally not implemented

### Website — implemented

- Full marketing IA and SEO (titles, descriptions, canonical, OG, JSON-LD ProfessionalService, robots, sitemap)
- Homepage narrative including scroll theater, Call Sheet, Operations glimpse
- One-page hash nav + dedicated pages
- VOICE TALENT + culture line
- Inquiry form + local JSON + optional Resend
- Privacy + accessibility pages
- 404
- Reduced-motion support
- Responsive layouts for the widths listed in QA

### Website — intentionally not implemented

- Live sync from inquiry form into `vtimvp`
- CMS
- Auth
- University portal
- Invented testimonials, logos, extra videos, or pricing
- Framer Motion / extra animation libraries
- Deployment (explicitly forbidden in later passes)
- `validate:schema` script

### MVP — implemented (demo)

See coverage table in `vtimvp/docs/MVP_FINAL_COVERAGE_AUDIT.md`. Short list: dashboard, university onboarding, inquiry lifecycle, events/ceremonies, calendar, assignments, versioned Call Sheets, click-to-accept, reader mobile packet, PWA assets, expense draft/submit/review, debrief, insurance/doc reminders, search, alerts, payment tracking Approve/Paid/Cashed, demo reset, print Call Sheet, event notes.

### MVP — demo / tracking only

Wave, Patriot, bank, file bytes, Auth.js, Settings notification checkboxes, reader switcher.

### MVP — out of scope / post-MVP (do not build unless Chester changes the BRD)

- University login
- Native iOS/Android app
- Google Calendar as system of record
- Replacing Wave or Patriot
- Continuous GPS
- Public marketplace / reader self-signup
- AI features / autonomous decisions
- In-app chat product
- Email ingestion of inquiries
- Extra admin roles (unless Chester answers the second-approver question)
- Wells Fargo connection
- Multi-tenant SaaS
- HIPAA/SOC2/PCI programs not required by the sources
- Balance sheet inside VTI

### Automation constraint (hard rule)

Any automation is limited to reminders, status flags, and pre-filled Call Sheets. **No silent operational decisions. Payments are never auto-approved.** Anything automated must be visible and retractable. AI is not MVP.

---

## 17. Integrations discussed

| Integration | Posture | Status |
|---|---|---|
| Wave | SHOULD. Ledger SOT for estimates/invoices/GL | Not connected. Tracking copy only. |
| Patriot | SHOULD. Master reader profile / compliance / pay initiation | Not connected. Tracking copy only. |
| Resend | Website inquiry email | Code exists; live key `UNKNOWN / NEEDS VERIFICATION` |
| Email ingestion of inquiries | Optional / future | Not built |
| Google Calendar | Optional; not preferred; not SOT | Not built |
| Wells Fargo | Asked; not MVP | Not built |
| AI providers | Not MVP | Not built |
| Stripe | Not in source docs as a requirement | Not built |

November test working assumption: VTI may **track** Wave/Patriot data inside the platform while Chester continues to enter official records in Wave and Patriot by hand.

---

## 18. Wave requirements (do not weaken)

- Wave remains the accounting source of truth.
- VTI may generate/store a tracking estimate associated with university/event (Chester: estimates may appear closer to Stage 2 / qualification).
- Track invoice status: billed, due, reminded, paid, amount.
- Live Wave API sync is SHOULD, not MUST.
- Do not replace Wave. Do not pretend VTI is the general ledger.

---

## 19. Important decisions (do not reopen casually)

1. **Two products, two repos.** Website sells the service. MVP runs the work.
2. **Universities do not log in** in version one.
3. **Chester has final say** on reader matching. No auto-assignment.
4. **Veteran readers usually get first choice.**
5. **Call Sheets remain versioned** and are a legal/operational contract.
6. **Click-to-accept** is the working acknowledgement until Chester picks drawn signature or both.
7. **Availability is admin-entered** until Chester says otherwise. Readers cannot edit it in MVP.
8. **Reader calendar = assigned events only** until Chester says otherwise.
9. **Chester’s personal calendar events are admin-only** (recommended / assumed).
10. **Chester is the only payment approver** in MVP.
11. **Cashed dates are entered manually.**
12. **Reader profiles are view-only after onboarding.**
13. **Purpose-built calendar**, not Google Calendar.
14. **Assignment is the operational hub.**
15. **Website content must come from source material.** Placeholders beat invented facts. The “Content placeholder” on Work was later removed because real videos existed.
16. **Name Reading is the core public service**; the old site’s four listed services plus this core page are the five service routes.
17. **Homepage scroll theater is intentional.** Do not “fix” its height from a full-page screenshot. Do not replace it with cards.
18. **Call Sheet is the signature marketing visual** and the metaphor for the company.
19. **One Operations glimpse only.** Do not embed the MVP.
20. **One-page homepage navigation** restored from Chester’s feedback without deleting SEO routes.
21. **VOICE TALENT** + **Clearly. Correctly. Confidently.** are now public brand constants.
22. **Inquiry is reviewed by the team**, not auto-posted to the platform.
23. **Cursor is the only approved paid development tool** (~$20/month). Prefer built-ins, OSS, and free tiers. Do not add paid auth/chat/automation as requirements.
24. **Money as cents. Time as UTC. Display in Chester’s timezone (America/Chicago in Settings).**
25. **Sensitive data** (SSN, EIN, DL, passport, DOB, KTN, addresses) never in notifications, search snippets, or emails.

---

## 20. Things that must NOT be changed

Treat these as constraints unless Chester or the user explicitly reverses them.

### Website

- Do not rebuild or replace the design system
- Do not introduce a new visual language
- Do not turn the site into SaaS / AI-startup chrome
- Do not add excessive gradients, glassmorphism, neon, 3D, or generic AI animation
- Do not add homepage sections “just to add content”
- Do not remove or compress the scroll theater because a screenshot looks empty
- Do not invent clients, testimonials, awards, statistics, partnerships, or guarantees
- Do not add Crestwood / Harborview / Eastbridge / Northlake / Riverton to the public client list
- Do not imply the demonstration Call Sheet is a real current job
- Do not modify `vtimvp` from a website task
- Do not deploy unless explicitly asked
- Do not copy the old site’s large-orange layout
- Keep orange as accent; navy as authority; ivory as warmth
- Keep “Every Name Matters.”
- Keep “Founder. Reader. Educator.”
- Keep the two real YouTube samples
- Keep factual FAQ answers (pricing variability, inclusions, insurance amounts, contact)

### MVP

- Do not treat the session overlay as a production database
- Do not silently replace Wave or Patriot
- Do not auto-approve payments
- Do not add university login
- Do not add GPS tracking
- Do not add reader self-signup
- Do not destroy seed catalog story
- Do not show readers other readers’ pay or sensitive IDs
- Do not put SSN/DL images in notifications
- Do not install a generic admin template / FullCalendar-as-Google-clone
- Do not add decorative dashboard charts
- Do not start Auth.js / Postgres / encryption work unless the user asks for production Phase 1

---

## 21. Chester confirmation still required

Full text: `vtimvp/docs/CHESTER_CONFIRMATION_QUESTIONS.md`.

1. Visual sample of Chester’s color-coded calendar (density / hierarchy)
2. How name lists are supplied (type, size, timing)
3. Call Sheet legal acceptance: click-to-accept vs drawn signature vs both
4. Who sets reader availability
5. What readers see on the calendar
6. Visibility of Chester’s personal events (recommended: admin-only)
7. How “check cashed” is known today
8. Whether November MVP may track Wave/Patriot data inside VTI without APIs
9. Whether anyone besides Chester may approve payments
10. Wells Fargo: confirm tracking only, no bank connection

**Do not invent answers.** UI should keep labeling working assumptions.

---

## 22. Known bugs / limitations

### Website

- `npm run validate:schema` does not exist. Do not report it as passing.
- Inquiry email only sends if Resend is configured; otherwise JSON is saved locally and the API still returns ok (email branch skipped). If Resend is set and fails, API returns 502: inquiry saved, email not configured correctly.
- Privacy policy **should be reviewed by counsel** before public launch (page says this).
- Whether the live production domain, DNS, and email sending domain are ready is `UNKNOWN / NEEDS VERIFICATION`.
- Browser-automation QA in Cursor was flaky (headless Chrome disconnects). Prefer a running `next dev` + real browser for presentation QA.
- Next.js previously warned about `scroll-behavior: smooth`; addressed with `data-scroll-behavior="smooth"` on `<html>`.

### MVP (intentional limitations, not product defects)

- No authentication, database, or production file storage
- Overlay-created records 404 on the client after hydration if missing from overlay — overlay architecture, not a production 404 pipeline
- Next.js dev “issues overlay” can intercept clicks in `next dev`
- PWA installation not fully tested in the freeze environment
- Receipts store filename + amount only
- Overlay-only detail routes wait on “Loading this record…” until session hydration

---

## 23. QA results (recorded)

### Website — this conversation (30 Aug – 4 Sep 2026)

Passes executed: initial build, differentiation/wow (theater), Call Sheet signature visual, final client-presentation pass, Chester feedback + polish pass.

Requested viewports: 375, 390, 430, 768, 1024, 1280, 1440 (and 1920 in the original brief).

Last polish pass asked for 1440 / 1280 / 1024 / 768 / 390 and: no horizontal overflow, no clipped content, working mobile nav, working one-page nav, working CTAs.

Verification performed in-conversation included homepage theater, Call Sheet, Operations glimpse, major routes, and `tsc` / lint / production build. Exact console/lint/build logs from the final polish moment should be treated as **passed at that time**; re-run before any Chester presentation.

`UNKNOWN / NEEDS VERIFICATION` at handoff time: a fresh `npx tsc --noEmit`, `npm run lint`, and `npm run build` have not been re-run in this documentation-only turn.

### MVP — freeze 30 August 2026

Documented in `vtimvp/docs/MVP_FINAL_COVERAGE_AUDIT.md`. Clean-session walkthrough: onboard university → inquiry stages → event → assign Sam at $2,800 → issue Call Sheet → reader accept → files empty → expenses receipt gate → payments Approve/Paid/Cashed → clear session restores seed. Typecheck, lint, and production build were required before walkthrough.

---

## 24. Previous client / stakeholder feedback (website)

Chronological, from this website conversation only.

### Original master brief (30 Aug 2026)

Replace the dated public site with a premium editorial marketing site. Source material = existing site + screenshots. Do not invent facts. Homepage structure, service pages, SEO, accessibility, and quality bar are in §4 and the original prompt preserved in conversation history.

### Differentiation / wow pass

Add **one** section: “The work behind every name.” Scroll-driven operational story. Mock/product visuals inspired by MVP. No backend. No MVP changes.

### Call Sheet signature visual pass

Separate Call Sheet section: “Behind every ceremony is an operation that has to work.” Letterhead assignment packet. Fictional Crestwood/Sam story, labeled demonstration. Navy/ivory/orange document — not a SaaS card.

### Final wow / client presentation pass

Do not redesign. Preserve scroll theater. Polish Call Sheet to the signature moment. Add **one** Operations glimpse. Improve Work videos and Universities hierarchy. Stop when it feels inevitable, not louder.

### Chester’s latest feedback (3–4 Sep 2026) — the last product direction

Chester **likes the refreshed website** and wants it strengthened:

1. **One-page experience** — original site was a one-page scroll. Restore jump-between-sections convenience without deleting routes.
2. **VOICE TALENT branding** and culture line **Clearly. Correctly. Confidently.**
3. **Website + MVP visual consistency** — same company, but the website must remain client-facing, not an admin dashboard.
4. **Inquiry experience** — prepare data for `Website → platform → inquiry → university → estimate → event`. Do not fake the integration.
5. Content/UX audit for hierarchy, repetition, dead buttons, mobile, a11y — change only where justified.
6. Design standard remains premium / institutional / restrained.
7. Responsive QA at 1440, 1280, 1024, 768, 390.
8. Do not deploy. Do not modify the MVP in that pass.

Implemented in response: hash nav + section ids, brand/culture placement, homepage `ContactSection` + richer inquiry fields + `source=website`, Work/Universities polish, `scroll-padding-top`, Header hash current-state.

---

## 25. Rationale behind implementation choices

| Choice | Why |
|---|---|
| Separate `vtiweb` and `vtimvp` | Different users, different risk (SSN/DL vs public marketing), different quality bars |
| Content in `src/content/*.ts` | Factual claims stay centralized; pages do not invent copy |
| CSS + IntersectionObserver instead of Framer Motion | Original brief allowed Framer; later passes forbade extra dependencies |
| Call Sheet as HTML document, not screenshot of MVP | Marketing control, no confidential data, works without importing the app |
| Crestwood/Sam demo on the site | Same numbers as the MVP walkthrough so Chester sees one story; labeled fictional |
| Generic packet inside the theater (`work-behind.ts`) | Avoid implying a second fake university in the scroll story |
| Filesystem inquiry JSON | Works without a database; gitignored so submissions are not committed |
| Optional Resend | Email when configured; form still succeeds locally |
| Hash nav + `pageHref` | Satisfies Chester’s one-page request without destroying SEO pages |
| `scroll-padding-top` | Fixed header would otherwise cover section titles |
| Homepage contact form instead of only `CtaBand` | One-page journey should end in the actual inquiry, not another hop |
| Overlay instead of Postgres in MVP | Demo-ready November walkthrough without production infra |
| Click-to-accept | Unblocks the legal-ack requirement while signature mechanism is open |
| America/Chicago | Settings + seed ceremonies; Midwest-heavy demo story |

---

## 26. What a new conversation should do next

**If continuing the website**

1. Re-run `npx tsc --noEmit`, `npm run lint`, `npm run build` in `vtiweb`.
2. Walk the homepage in a real browser, including the scroll theater and Call Sheet, at 390 and 1440.
3. Do not add sections. Do not restyle the system.
4. Remaining likely work (only if asked): Resend/domain setup, counsel review of privacy, connecting inquiries to the MVP **without faking it**, photography/legal review, deploy when the user requests it.

**If continuing the MVP**

1. Read `vtimvp/docs/MVP_FINAL_COVERAGE_AUDIT.md` and `CHESTER_CONFIRMATION_QUESTIONS.md`.
2. Do not start Auth/Postgres/Wave/Patriot unless the user explicitly starts Production Phase 1.
3. Do not change seed story or overlay semantics casually.
4. Calendar visual hierarchy is the highest design risk until Chester sends a sample.

**If asked to “make them one product”**

Push back. Shared brand language and a future inquiry handoff are the integration. A merged app is not the current decision.

---

## 27. Conversation history that produced this file

Website work in this Cursor conversation (`8c2bd8d2-d404-44f5-b5e9-f516775a0954`):

1. 30 Aug 2026 — Master build of the premium marketing site from the live `voicetalent.llc` source
2. Differentiation / wow — “The work behind every name”
3. Call Sheet signature visual
4. Final wow / client presentation pass (theater preserved; glimpse added)
5. 3 Sep 2026 — Chester feedback + polish (one-page, branding, inquiry fields)
6. 4 Sep 2026 — This handoff document (no other files changed)

MVP documentation and demo freeze were produced in the sibling `vtimvp` repo (coverage audit dated 30 Aug 2026). That work is not rewritten here; it is referenced.

---

## 28. Explicit unknowns

- Location of the original BRD / Discovery `.docx` files on disk
- Whether Resend / sending domain is configured in any deployed environment
- Whether the new site has been shown to Chester after the 3 Sep polish (feedback above was the brief for that pass; Chester had already liked the prior refresh)
- Whether Chester has answered any of the 10 confirmation questions since the MVP docs were written
- Whether MVP brand tokens should later match website navy/orange
- Name-list file practice
- Call Sheet signature legal mechanism
- How “check cashed” is known in real operations
- Production hosting choice for either repo
- Counsel review of privacy/accessibility pages

Mark any of the above as `UNKNOWN / NEEDS VERIFICATION` in future work until confirmed.
)
