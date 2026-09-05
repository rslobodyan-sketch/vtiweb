# VTI Website — End-to-End QA + Chester Feedback Audit

**Date:** 5 September 2026  
**Repo:** `D:\Chester Project\vtiweb` only. `vtimvp` was not opened or changed.  
**Rule:** Inspection only. No production application code was modified.  
**Live target this pass:** production preview `http://localhost:3010` (`npx next start -p 3010` after `npm run build` of the current working tree).  
**Note:** `http://localhost:3000` was observed as **VTI Operations** (the MVP). Do not use that tab to judge the marketing site.

---

## 1. EXECUTIVE SUMMARY

The current VTI website is a real, buildable Next.js marketing site with the intended editorial direction intact. Homepage order matches the locked sequence. All expected public routes return 200. Inquiry validation works. Images resolve. Brand marks **VOICE TALENT**, **Clearly. Correctly. Confidently.**, and **Professional name readers and commencement specialists** are live.

Chester’s website-facing feedback is largely **PASS**. Calendar, Wave, Patriot, reader payouts, GRCD, and Call Sheet acknowledgement are **NOT APPLICABLE / FUTURE MVP ONLY** and are correctly absent from this site. The Call Sheet is a labeled demonstration, not a live integration. The inquiry form does **not** claim a platform handoff.

The site is **not presentation-clean** until three conditions are handled: the privacy page still says **“Content placeholder”**; email is not configured; and the files Chester would see locally are **uncommitted** on `master`. A full 390/768/1024 visual pass was only partly completed this session because browser automation dropped.

**Verdict:** technically solid, on-brand, Chester-aligned — **ready with conditions**, not unconditionally ready.

---

## 2. CURRENT TECH STACK

Inspected from `package.json`, lockfile, and source — not assumed.

| Item | Actual |
|---|---|
| App | `vtiweb` `0.1.0` private |
| Next.js | **16.3.3** (App Router, Turbopack in `next build`) |
| React / React DOM | **19.2.8** |
| TypeScript | `^5` |
| Tailwind | **4** (`@tailwindcss/postcss`) |
| Package manager | npm (`package-lock.json`) |
| Runtime deps | `next`, `react`, `react-dom` only |
| Motion | CSS + IntersectionObserver (`Reveal`). No Framer Motion |
| Fonts | `next/font`: Fraunces (display), Source Sans 3 (body) |
| Tokens | Navy `#0c1f3a`, deep navy `#071422`, orange `#c45c14`, ivory `#f6f1e8`, paper `#fffdf8` — match the locked direction |
| Data | No database. Inquiry JSON under `data/inquiries/` (gitignored) |
| Email | Optional Resend via `fetch` if `RESEND_API_KEY` is set |
| Env in this workspace | **None** (`.env*` absent) |
| Scripts | `dev`, `build`, `start`, `lint` |
| Tests / Playwright | **None** |
| Missing script | `validate:schema` (does not exist; do not treat as passing) |

HEAD commit: `c5106f2824c4ae28fea5a338461729c3a254e2da` — `Finalize VTI website` (2026-09-01).  
Working tree is dirty: 17 modified files + untracked `ContactSection.tsx`, `HashScroll.tsx`, `docs/`, and prior QA markdown.

---

## 3. ROUTE INVENTORY

Measured against `http://localhost:3010`.

| Route | HTTP | Role | Header nav | Footer | Chester / handoff |
|---|---|---|---|---|---|
| `/` | 200 | One-page homepage | Logo | — | Yes — one-page + traditional pages |
| `/services` | 200 | Services index | “View all services”; dropdown parent hashes on home | Services column | Yes |
| `/services/name-reading` | 200 | Core service | Dropdown | Yes | Yes |
| `/services/recording` | 200 | Recording | Dropdown | Yes | Yes |
| `/services/script-writing` | 200 | Script-Writing | Dropdown | Yes | Yes |
| `/services/live-announcement-reading` | 200 | Live Announcements | Dropdown | Yes | Yes |
| `/services/commencement-planning` | 200 | Planning & Logistics | Dropdown | Yes | Yes |
| `/how-it-works` | 200 | Process page | Header uses `/#how-it-works` off-home | Dedicated URL | Yes — SEO coexistence |
| `/work` | 200 | Videos | Header uses `/#work` | Dedicated | Yes |
| `/universities` | 200 | Full client list | Header uses `/#universities` | Dedicated | Yes |
| `/about` | 200 | Founder | Header uses `/#about` | Dedicated | Yes |
| `/faq` | 200 | FAQ | Header uses `/#faq` | Dedicated | Yes |
| `/contact` | 200 | Inquiry page | **Not in primary nav**; CTA → `/#contact` | Dedicated | Yes |
| `/privacy` | 200 | Privacy | No | Legal | Implied legal, not a wow item |
| `/accessibility` | 200 | A11y statement | No | Legal | Implied |
| `/api/inquiry` | Dynamic POST | Inquiry API | Form only | — | Yes — no fake MVP sync |
| `/robots.txt` | 200 | Robots | — | — | SEO |
| `/sitemap.xml` | 200 | Sitemap | — | — | SEO |
| `/icon` `/apple-icon` `/opengraph-image` | 200 | Icons / OG | — | — | SEO |
| `/missing-page` | **404** | Custom `not-found.tsx` | — | — | Expected |

**Homepage IDs (actual order in `page.tsx`):** Hero → TrustStrip → Problem → WhyVti → `#services` → `#how-it-works` → `#work-behind-every-name` → `#behind-the-ceremony` → Proof → `#about` → VisualStory → `#work` → `#universities` → `#faq` → `#contact`.

Matches the intended sequence. Do not treat theater whitespace as a bug.

**Nav behavior (code, not the stale handoff sentence):** on `/`, header uses `#section`. Off-home, header uses `/#section` (returns to homepage). Footer uses dedicated pages. `pageHref` is for `aria-current` only.

---

## 4. AUTOMATED QA RESULTS

| Check | Result |
|---|---|
| `npx tsc --noEmit` | **PASS** exit 0 |
| `npm run lint` | **PASS** exit 0 (`eslint`) |
| `npm run build` | **PASS** exit 0 — 24 static pages + `ƒ /api/inquiry` |
| Unit / e2e tests | **NONE** — no `*.test` / `*.spec`, no Playwright |
| Route smoke (`localhost:3010`) | **PASS** — all listed marketing routes 200; unknown URL 404 |
| Image HEAD (11 files in `public/images`) | **PASS** — all 200 |
| `POST /api/inquiry` empty | **400** `Please complete the required fields.` |
| `POST /api/inquiry` bad email | **400** `Please enter a valid email address.` |
| Homepage HTML strings | VOICE TALENT, culture line, Every Name Matters., demonstration labels, five service names — **present**. “Founder. Reader. Educator.” **absent on homepage**, **present on `/about`**. |
| Privacy HTML | **Contains “Content placeholder”** |
| Universities HTML | **No Crestwood** |
| Env / Resend | **Not configured** |

npm printed an unrelated `devdir` warning and a global npm upgrade notice. Not a project failure.

---

## 5. RESPONSIVE QA RESULTS

| Width | What was verified this session | Status |
|---|---|---|
| 1440 | Production screenshots: hero, services, Call Sheet intro. CDP: no horizontal overflow (`scrollWidth` 1425 vs 1440). Desktop nav visible (`xl:flex`). | **PASS** visually at this width |
| 1280 | Same `xl` breakpoint as 1440. Not separately photographed. | **LIKELY PASS / NEEDS VERIFICATION** |
| 1024 | Code: hamburger (`xl:hidden`), theater pin still on (`min-width: 1024px`). Not photographed. | **NEEDS VERIFICATION** |
| 768 | Code: mobile theater `Sequence` (`lg:hidden`). Not photographed. | **NEEDS VERIFICATION** |
| 390 | Code: stacked hero CTAs, hamburger, mobile drawer, body scroll lock. Viewport set failed after MCP drop. | **NEEDS VERIFICATION** |

`html { overflow-x: clip }` is set. That is not a substitute for a human 390 check.

---

## 6. VISUAL QA RESULTS

Rendered on `http://localhost:3010` (production build — no Next.js “1 Issue” overlay).

### What looks premium and intentional

- Hero: cinematic microphone, **VOICE TALENT**, **Every Name Matters.**, culture line, two CTAs. Header inverts to light type on the dark hero at `scrollY === 0` (`bg-transparent text-paper`).
- Services: navy editorial tiles, Name Reading featured as core, not a cheap 3×3 SaaS grid.
- Call Sheet intro: “Behind every ceremony is an operation that has to work.” Chain highlights Call Sheet. Letterhead packet (prior + this tree) labeled **DEMONSTRATION PACKET**.
- Operations glimpse: one dark artifact, **DEMONSTRATION RECORD**. Not a dashboard.
- Tokens, type pairing, and restraint match the locked direction. No neon, glass, or gimmick motion libraries.

### Recorded visual issues

| PAGE | SECTION | PROBLEM | SEVERITY | WHY IT MATTERS | RECOMMENDED FIX |
|---|---|---|---|---|---|
| `/privacy` | Footer of legal copy | Live sentence: “Content placeholder: counsel review…” plus lede “should be reviewed by counsel before public launch.” | **P1** (P0 if Chester will click Legal) | Looks unfinished on a public legal page | Rewrite or remove developer language. Keep counsel review as an internal task, not on-page copy, unless you want that honesty. |
| `/` | Header scroll-spy | “How It Works” stays current through theater + Call Sheet (those IDs are not observed). | **P2** | Current-state underline is wrong for a long stretch | Observe `#work-behind-every-name` / `#behind-the-ceremony` or clear current when between nav sections. |
| `/` | Hash `#behind-the-ceremony` | Prior session: landing overshot ~846px past the title; demo label can sit above the fold. | **P1** | Crestwood can appear without the demonstration label | After images load, re-scroll; or pin the demo label on the packet body. |
| `/` | Header | `scrolled` initializes `true`. First paint can flash ivory on the dark hero before `useEffect`. Not seen after hydration at rest. | **P2** | Possible flicker | Initialize from `scrollY` or default `false` on home. |
| `/` | Work copy | “from VTI’s current site” | **P2** | This project is the replacement | Rephrase to “work archive” / “public samples” when copy is opened. |
| `/universities` | Lede | “from the current public website” | **P2** | Same dated framing | Same as above. |
| Repo | README | create-next-app / Geist boilerplate | **P3** | Not user-facing | Replace later. |
| 1024 | Header | Desktop links hidden until 1280 | **P2 / product choice** | iPad landscape gets hamburger | Only change if Chester wants desktop nav earlier. |

No accidental chopped-image defects were proven at 1440. Theater empty space is **intentional** — do not “fix” it from a screenshot.

One capture at Y≈11150 looked like empty ivory under the header. Treat as **NEEDS VERIFICATION** (possible capture sync), not a confirmed blank section. The Call Sheet heading at Y=10330 rendered correctly.

---

## 7. UX / CONVERSION QA

| Item | Status |
|---|---|
| Primary question “Why trust VTI with commencement?” | **PASS** — hero + proof + universities + founder + inquiry |
| One-page path to contact | **PASS** — homepage ends in `#contact` form |
| Header CTA | **PASS** — `/#contact` |
| Service clarity | **PASS** — five real services, Name Reading marked core |
| Dead buttons | **None found** in wiring |
| Contact not in primary nav | **Acceptable** — CTA covers it; footer has `/contact` |
| Off-home header → homepage hashes | **Works as designed** for one-page browsing; dedicated pages remain via footer/dropdown |
| Mobile conversion | **NEEDS VERIFICATION** (menu + form at 390) |
| Inquiry success implies follow-up | **Risk** — no email in this workspace |

---

## 8. ACCESSIBILITY QA

| Check | Status |
|---|---|
| Skip link | **PASS** — “Skip to main content” → `#main` |
| Landmarks | header / main / footer |
| Form labels | Wrapped `<label>`; services in `<fieldset>` |
| Success / error roles | `role="status"` / `role="alert"` |
| `aria-invalid` | **PARTIAL** — message only, after server error |
| Logo | `alt=""` + parent `aria-label` — OK |
| Video thumbs | `alt=""` + `aria-label="Play {title}"` — OK |
| Theater | Desktop visual `aria-hidden`; `sr-only` stage list |
| Focus | `--focus: #c45c14`; skip link visible on focus |
| Reduced motion | CSS zeros durations; theater JS skips pin | **Live toggle NEEDS VERIFICATION** |
| Keyboard / SR pass | **NEEDS VERIFICATION** this session |
| Services dropdown | `aria-expanded` on a **link**; Escape closes; no `aria-controls` |
| Contrast | Navy/ivory/orange generally strong; stone disclaimer text is quieter — not measured with a meter |
| Accessibility page | Honest generic statement; “most videos have captions” **NEEDS VERIFICATION** on the two YouTube IDs |

---

## 9. SEO QA

| Check | Status |
|---|---|
| Homepage title (live) | `Voice Talent International \| Professional Commencement Name Readers` |
| Inner titles | Template `%s \| Voice Talent International` — Privacy and Contact confirmed |
| Descriptions | Per-page `buildMetadata()` |
| Canonical | `https://www.voicetalent.llc{path}` (`NEXT_PUBLIC_SITE_URL` unset) |
| OG / Twitter | Present (`summary_large_image`) |
| JSON-LD | `ProfessionalService` in root layout |
| JSON-LD `alternateName` | Includes `"Voice Talent, LLC"` — **NEEDS VERIFICATION** vs legal name `Voice Talent International, LLC` |
| robots | `Allow: /` + sitemap URL |
| sitemap | Home, services + 5 children, about, work, faq, contact, how-it-works, universities, privacy, accessibility |
| H1 | Homepage: “Every Name Matters.” Privacy: “Privacy policy” |
| Icons / OG image routes | 200 |

---

## 10. INQUIRY / CONTACT QA

**UI fields (actual):** firstName, lastName, role (opt), organization, email, phone, eventDate (opt), venue (opt), graduateCount (opt), eventType select, services checkboxes, message, hidden `source=website`.

**API required (actual):** firstName, lastName, organization, email, phone, message.

**What actually happens**

1. Browser native `required` on required fields.  
2. `POST /api/inquiry` as `FormData`.  
3. Server validates required + email regex.  
4. Writes `data/inquiries/{iso}-{lastname}.json` (directory gitignored).  
5. If `RESEND_API_KEY` exists, emails Chester (or `INQUIRY_TO_EMAIL`).  
6. If Resend is missing (this machine): still `{ ok: true }`.  
7. If Resend is set and fails: `502` — saved, email not configured correctly.  
8. Success UI: “Thank you. We’ll be in touch.” + phone/email.  
9. Copy: “received by Voice Talent and reviewed by the team.” **No MVP/platform claim.**

**Existing local files (gitignored, not deleted):**  
`2026-08-30T16-18-31-253Z-ellis.json`, `2026-09-03T19-30-00-396Z-quincy.json`.

A new success submit was **not** repeated this session.

**Gaps:** no email here; `aria-invalid` incomplete; privacy field list omits role/venue/eventType; mobile form layout **NEEDS VERIFICATION**.

---

## 11. CHESTER FEEDBACK → WEBSITE MATRIX

| Chester point | Classification | Evidence |
|---|---|---|
| Stronger public-facing VTI | **PASS** | Full narrative site, not a thin brochure |
| Professional / credible representation | **PASS** | Editorial navy/orange; real contact; no fake awards |
| Traditional multi-page format acceptable | **PASS** | 15 content routes + 404 |
| One-page browsing still useful | **PASS** | Hash nav + homepage `#contact` |
| Website + app coherent color direction | **PARTIAL** | Website locked navy/orange. MVP is a different repo/accent (forest green documented). Do not restyle this site to match admin chrome. |
| VOICE TALENT all-caps | **PASS** | Logo + hero eyebrow |
| “Clearly. Correctly. Confidently.” | **PASS** | Hero + footer |
| “Professional name readers and commencement specialists.” | **PASS** | `site.tagline` / description / footer |
| Services: Name Reading, Recording, Script Writing, Live Announcement, Planning | **PASS** | All five routes + homepage preview |
| Reader assignment email + attached Call Sheet | **FUTURE / MVP ONLY** | Correctly not claimed. Site explains the packet conceptually. |
| University operations understanding | **PASS** | Theater, process, Call Sheet, planning service, FAQ on stage cues |
| Operational calendar on the public site | **NOT APPLICABLE TO WEBSITE** | Correctly absent |
| High-level impression VTI runs complex operations | **PASS** | Theater + Call Sheet + glimpse |
| Call Sheet matters operationally | **PASS** | Dedicated section + labeled demo packet |
| Do not expose private ops / invent real events | **PASS** | Crestwood labeled demonstration; not on client list |
| Do not claim live platform / automated reader delivery | **PASS** | No such copy |
| Call Sheet checkmark + initials | **FUTURE / MVP ONLY** | Not on the website |
| Billed date, GRCD, Wave, Patriot, payouts, bank, etc. | **NOT APPLICABLE TO WEBSITE** | Not present. Do not add. |
| Inquiry eventually feeds the platform | **FUTURE / MVP ONLY** | Form has `source=website` and richer fields; no live connection; no false claim |
| Inquiry UX (fields, validation, success) | **PASS** with email caveat | See §10 |

---

## 12. CONTENT / CLAIM ACCURACY

**Supported and present (do not expand):**

- 25+ years (`proofPoints`)
- 99% / 1% or less vs 9% national (`proofPoints` / Why VTI)
- 100+ countries
- More than two dozen readers (Why VTI)
- $1,000,000 GL per reader / $2,000,000 aggregate (FAQ)
- Chester: 20+ years voice, LA radio, Nintendo / P&G / Nestlé / Campbell, Pepperdine doctorate, professor/teacher (About)

**Safe demonstration (labeled):** Crestwood / Sam Okonkwo / Nov 21 2026 / $2,800 — **not** on `/universities`.

**Not invented:** testimonials, awards, extra universities, Wave/Patriot, live integrations, financial performance.

**Issues:** privacy placeholder; “current site” wording; JSON-LD `"Voice Talent, LLC"` unverified; homepage does not repeat “Founder. Reader. Educator.” (kept on `/about`).

---

## 13. CRITICAL BUGS

Nothing that prevents the site from loading, routing, or building.

Closest to critical for a **Chester walkthrough**:

1. **Wrong product on port 3000** — that tab is Operations, not this website.  
2. **Privacy “Content placeholder”** — visible, linked from footer.  
3. **Inquiry success without email** — he will think a message was sent.  
4. **Hash overshoot** on the Call Sheet section (can hide the demo label).

No broken imports, no 500s on listed routes, no missing images in `public/images`.

---

## 14. HIGH-PRIORITY IMPROVEMENTS

1. Remove/replace privacy placeholder language.  
2. Present from `localhost:3010` (or a known vtiweb port), never from the MVP on 3000.  
3. Human pass at **390** and **1024** (hamburger, theater sequence, form).  
4. Decide hash-landing behavior on long sections.  
5. Commit or snapshot the working tree so the shown site matches a SHA.  
6. Either configure Resend or say inquiries are stored for the team, not emailed yet.  
7. Identify any remaining Next.js dev overlay if you switch back to `next dev`.

---

## 15. PREMIUM VISUAL POLISH OPPORTUNITIES

Only if a polish pass is requested later. Do not do these as a redesign.

- Scroll-spy coverage for theater / Call Sheet  
- Confirm 1024 hamburger vs earlier desktop nav  
- Soften “current site” archive wording  
- Header first-paint invert  
- Complete `aria-invalid` on all failed fields  
- Photography crop review at 390 (not done this session)  
- YouTube play-affordance hover at all widths  

Do **not** add parallax, more cards, a calendar, financial widgets, or extra sections.

---

## 16. THINGS WE SHOULD NOT CHANGE

- Homepage section **order**
- Scroll theater (do not collapse because a screenshot looks empty)
- Call Sheet as a letterhead **demonstration** (Crestwood story + labels)
- Single Operations glimpse — do not embed the MVP
- Navy / orange / ivory / Fraunces / Source Sans 3
- **Every Name Matters.**
- **VOICE TALENT** + culture line
- Two real YouTube IDs only
- Confirmed university list (no Crestwood/Harborview/etc.)
- Supported proof numbers — do not invent more
- Marketing vs MVP split
- No Wave, Patriot, calendar, payouts, or bank data
- No fake website→platform integration
- Reduced-motion support
- One-page hashes **plus** dedicated SEO routes

---

## 17. FUTURE SCOPE / NOT THIS PASS

- Website inquiry → VTI platform → university → estimate → event  
- Reader assignment email + attached Call Sheet  
- Call Sheet acknowledgement (checkmark + initials)  
- Operational calendar  
- Wave / Patriot / GRCD / invoicing / margins  
- Resend / sending domain / production DNS  
- Counsel-reviewed privacy/cookies  
- MVP token alignment toward navy/orange  
- Deploy  

---

## 18. RECOMMENDED IMPLEMENTATION ORDER

When (and only when) you ask for code changes:

1. Privacy placeholder / unfinished legal voice  
2. Inquiry honesty or Resend — do not leave a silent no-email success if he will test the form  
3. Hash landing reliability on `#behind-the-ceremony`  
4. Human-confirmed mobile/tablet fixes only (if the 390/1024 pass finds real bugs)  
5. Scroll-spy accuracy  
6. Dated “current site” wording  
7. A11y leftovers (`aria-invalid`, dropdown)  
8. Git snapshot of the working tree  
9. Stop. Do not add sections.

---

## 19. SIMPLE HUMAN VISUAL CHECKLIST

Open **`http://localhost:3010`** (this website). Do **not** use `http://localhost:3000` if it says VTI Operations.

**Desktop (wide window)**

- [ ] Hero: microphone photo, **VOICE TALENT**, **Every Name Matters.**, **Clearly. Correctly. Confidently.**
- [ ] Header: Services / How It Works / Work / Universities / About / FAQ + orange consultation button
- [ ] Header on the hero is light text on the photo (not a solid cream bar covering the headline)
- [ ] No text overlapping the logo or buttons
- [ ] No horizontal scrollbar
- [ ] Services feel like large editorial images, not a cheap app grid
- [ ] Five services exist (Name Reading is the core)
- [ ] “The work behind every name” scroll section feels like a story, not a bug
- [ ] Call Sheet looks like a document and says **Demonstration packet**
- [ ] Crestwood / $2,800 is clearly a demo, not a client testimonial
- [ ] Operations glimpse says **Demonstration record**
- [ ] Universities list looks real; Crestwood is **not** on that list
- [ ] Footer: culture line, phone, email, Privacy, Accessibility
- [ ] Privacy page does **not** look finished (placeholder is still there — expected until we change it)

**Mobile (phone width ~390)**

- [ ] Hamburger opens and closes
- [ ] Menu does not leave the page stuck / scrolling behind
- [ ] Hero buttons stack and are tappable
- [ ] No sideways scrolling
- [ ] Call Sheet is readable (not cut off)
- [ ] Contact form fields are usable with a thumb

**Clicks (2 minutes)**

- [ ] “Request a Consultation” jumps to the form
- [ ] Work / About / FAQ hashes move to the right homepage blocks
- [ ] From About, header “Work” returns to the homepage work videos
- [ ] A service “Learn more” opens the dedicated service page
- [ ] Footer Contact opens `/contact`
- [ ] Unknown URL shows the 404 (“not on the program”)
- [ ] Form empty submit is blocked; bad email is rejected
- [ ] If you submit a real test: success message appears — **do not expect an email on this machine**

**Stop-the-demo if**

- [ ] You are on the Operations MVP by mistake
- [ ] You see a red Next.js “1 Issue” badge (`next dev` only)
- [ ] The Call Sheet looks like a live Crestwood job with no “Demonstration” label
)
