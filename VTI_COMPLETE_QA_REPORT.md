# VTI Complete QA Report

**Product audited:** Voice Talent International public marketing website (`vtiweb`)  
**Not audited as the same product:** Operations MVP (`vtimvp`)  
**Audit date:** 5 September 2026  
**Auditor:** Cursor (read-only). No code was modified except the creation of this file.  
**Rule used:** Do not invent facts. If something was not verified in code or in a live render, it is marked **UNKNOWN / NEEDS VERIFICATION**.

---

## 1. PROJECT SNAPSHOT

| Item | Value |
|---|---|
| Current git branch | `master` |
| Tracking | `master...origin/master` (no ahead/behind reported) |
| Current commit SHA | `c5106f2824c4ae28fea5a338461729c3a254e2da` |
| Commit subject / date | `Finalize VTI website` — 2026-09-01 03:06:45 +0500 |
| Author | Ryan Slobodyan `<rslobodyan@gmail.com>` |
| Remote | `https://github.com/rslobodyan-sketch/vtiweb.git` |
| Repository status | **Dirty.** 17 modified tracked files + 3 untracked source/doc paths. Working tree is **not** the same as HEAD. |
| Framework | Next.js **16.3.3** (App Router, Turbopack in `next build`) |
| React | **19.2.8** |
| TypeScript | `^5` |
| Styling | Tailwind CSS **4** (`@tailwindcss/postcss`) |
| Package manager | **npm** (`package-lock.json` present; scripts invoked with `npm`) |
| App version in package.json | `0.1.0` (private) |
| Important runtime dependencies | `next@16.3.3`, `react@19.2.8`, `react-dom@19.2.8` only |
| Important dev dependencies | `typescript`, `eslint`, `eslint-config-next@16.3.3`, `tailwindcss@^4`, `@types/*` |
| Not installed | Framer Motion, Resend SDK (email uses `fetch` to Resend HTTP API when `RESEND_API_KEY` exists), database client |
| Fonts (implementation) | `next/font`: Fraunces (display), Source Sans 3 (body) |
| Dev server command | `npm run dev` (`next dev`) |
| Production build command | `npm run build` (`next build`) |
| Production start command | `npm start` (`next start`) |
| Lint command | `npm run lint` (`eslint`) |
| Script that does **not** exist | `validate:schema` |
| Local audit URL | `http://localhost:3000/` (running `npm run dev`) |
| Env files in repo root | **None found** (`.env*` is gitignored). `RESEND_API_KEY` is therefore **not configured** in this workspace. |
| Inquiry persistence | Filesystem JSON under `data/inquiries/` (gitignored) |
| Site URL used for metadata | `https://www.voicetalent.llc` (default in `src/content/site.ts`; `NEXT_PUBLIC_SITE_URL` unset) |

**Prior commit:** `db1d630` — Initial commit from Create Next App.

**Working-tree delta vs HEAD (this is what the local site is actually serving):**

```
src/app/api/inquiry/route.ts
src/app/globals.css
src/app/layout.tsx
src/app/page.tsx
src/components/contact/InquiryForm.tsx
src/components/home/Clients.tsx
src/components/home/FaqPreview.tsx
src/components/home/Founder.tsx
src/components/home/Hero.tsx
src/components/home/Media.tsx
src/components/home/Process.tsx
src/components/home/ServicesPreview.tsx
src/components/layout/Footer.tsx
src/components/layout/Header.tsx
src/components/layout/Logo.tsx
src/components/ui/Button.tsx
src/content/site.ts
```

Untracked (intentional product files, not generated junk):

```
docs/VTIWEB-PROJECT-CONTEXT.md
src/components/home/ContactSection.tsx
src/components/layout/HashScroll.tsx
```

Stat: **17 files changed, 194 insertions(+), 72 deletions(-)** plus the three untracked files.

---

## 2. COMPLETE ROUTE INVENTORY

Live HTTP check against `http://localhost:3000` on 5 Sep 2026. Status codes below are measured, not assumed.

| Route | Purpose | HTTP | Linked from nav | SEO / dedicated page | Mentioned in Chester / handoff requirements |
|---|---|---|---|---|---|
| `/` | One-page marketing homepage (hero → inquiry) | 200 | Logo; hash targets | Yes (default title + OG + JSON-LD) | Yes — one-page browsing |
| `/services` | Services index | 200 | Header Services (dropdown parent goes to `/#services` on home; footer + “View all services”) | Yes | Yes — dedicated SEO pages may coexist |
| `/services/name-reading` | Core service: Professional Name Reading | 200 | Services dropdown + footer | Yes | Yes — Name Reading is the core public service |
| `/services/recording` | Recording of Names | 200 | Services dropdown + footer | Yes | Yes — keep the existing service set |
| `/services/script-writing` | Script-Writing | 200 | Services dropdown + footer | Yes | Yes |
| `/services/live-announcement-reading` | Live Announcements | 200 | Services dropdown + footer | Yes | Yes |
| `/services/commencement-planning` | Planning & Logistics | 200 | Services dropdown + footer | Yes | Yes |
| `/how-it-works` | Dedicated process page | 200 | Header “How It Works” uses `/#how-it-works` (not this URL) when leaving inner pages; footer uses this URL | Yes | Yes — SEO coexistence |
| `/work` | Videos + featured institutions | 200 | Header uses `/#work`; footer uses `/work` | Yes | Yes — preserve Work/video |
| `/universities` | Full confirmed client list | 200 | Header uses `/#universities`; footer uses `/universities`; homepage “See the complete list” | Yes | Yes — preserve Universities hierarchy |
| `/about` | Founder / company | 200 | Header uses `/#about`; footer uses `/about`; homepage “Read Chester’s story” | Yes | Yes — stronger public-facing company |
| `/faq` | Full FAQ | 200 | Header uses `/#faq`; footer uses `/faq` | Yes | Yes — keep factual FAQ |
| `/contact` | Dedicated inquiry page | 200 | **Not in primary header nav.** Header CTA and most CTAs go to `/#contact`. Footer “Contact” uses `/contact`. | Yes | Yes — inquiry experience; conversation not a ticket |
| `/privacy` | Privacy policy | 200 | Footer Legal | Yes (in sitemap) | Implied (legal before launch); **not** a Chester wow requirement |
| `/accessibility` | Accessibility statement | 200 | Footer Legal | Yes (in sitemap) | Implied (a11y), not a named Chester visual requirement |
| `/api/inquiry` | POST inquiry capture | Dynamic (`ƒ`) | Form only | No | Yes — prepare inquiry data; do not fake MVP sync |
| `/robots.txt` | Robots | 200 | No | SEO system | Yes — marketing SEO |
| `/sitemap.xml` | Sitemap | 200 | No | SEO system | Yes |
| `/icon`, `/apple-icon`, `/opengraph-image` | Generated icons / OG | Built as static routes | No | SEO / sharing | Not specifically named by Chester |
| `/_not-found` / unknown URLs | 404 | **404** confirmed for `/missing-page` | No | Custom `not-found.tsx` | No |

**Homepage section IDs (one-page targets, not separate routes):**

| ID | Section | In primary nav? |
|---|---|---|
| `#services` | Services preview | Yes |
| `#how-it-works` | Process | Yes |
| `#work-behind-every-name` | Scroll theater | No |
| `#behind-the-ceremony` | Call Sheet + Operations glimpse | No |
| `#about` | Founder | Yes |
| `#work` | Videos | Yes |
| `#universities` | Featured universities | Yes |
| `#faq` | FAQ preview | Yes |
| `#contact` | Homepage inquiry | Header CTA only |

**Navigation fact (verified in `Header.tsx`, not assumed from the handoff doc):**

- `navigation[].href` is `/#section`.
- `navigation[].pageHref` exists for SEO current-state highlighting.
- `navHref()` returns `#section` on `/`, and the original `/#section` off-home.
- Off-home primary links therefore return to the **homepage section**, not the dedicated `pageHref`.
- Footer links use dedicated pages.
- Services **children** always go to dedicated service routes.

The handoff file `docs/VTIWEB-PROJECT-CONTEXT.md` §7 says the header uses `pageHref` off-home. **That sentence is stale.** Live code uses `/#section` off-home.

---

## 3. CHESTER REQUIREMENTS AUDIT

Sources used:

- `docs/VTIWEB-PROJECT-CONTEXT.md` §24 (Chester’s 3–4 Sep 2026 website feedback) and locked website constraints
- Live render at `http://localhost:3000/`
- Implementation in `src/`

Original BRD `.docx` files were **not found** on disk (already recorded as unknown in the handoff). They were not used.

| Requirement | Evidence in client feedback / handoff | Implementation location | Status | Notes |
|---|---|---|---|---|
| One-page browsing experience remains important | Chester: restore jump-between-sections convenience; original site was one-page | `src/content/site.ts` nav `href`s; homepage section `id`s; `Header` `navHref`; `HashScroll` | **PASS** | Homepage is a single scroll journey ending in `#contact`. Header jumps to hashes. |
| Dedicated SEO pages may coexist with one-page navigation | Chester: do not delete routes | All `src/app/**/page.tsx` routes still built (24 static pages) | **PASS** | Footer and service dropdown keep dedicated URLs. Header prefers hashes. |
| Website and MVP should share a coherent company visual identity | Chester: same company; website must stay client-facing | Website: navy/orange/ivory, Fraunces + Source Sans 3 (`globals.css`, `layout.tsx`). Glimpse uses the same Crestwood/Sam demo story as the MVP walkthrough. | **PASS (website scope)** | Website does **not** look like an admin dashboard. MVP still uses a different forest-green / IBM Plex system (documented; out of this repo). Whether Chester still wants a later MVP token pass is **UNKNOWN / NEEDS VERIFICATION**. |
| VOICE TALENT should use the preferred all-caps brand treatment | Chester branding note | `site.brand = "VOICE TALENT"`; `Logo.tsx` renders `{site.brand}` with `uppercase` + tracking; hero eyebrow uses `site.brand` | **PASS** | Live 1440 screenshot: header wordmark and hero eyebrow both read **VOICE TALENT**. Legal name “Voice Talent International” remains in body/SEO. |
| “Clearly. Correctly. Confidently.” should be represented appropriately | Chester culture line | `site.culture`; `Hero.tsx` under the H1; `Footer.tsx` under the logo | **PASS** | Live homepage HTML contains the exact line. It is not repeated on every section (appropriate, not overused). |
| Stronger public-facing representation of the company | Chester: likes the refresh; strengthen it | Homepage narrative + theater + Call Sheet + glimpse + founder + contact; `/about` | **PASS** | This is a marketing site with a company story, not a thin brochure. Visual “wow” judgment still belongs to Chester. |
| Reader Event Packet / Call Sheet should function well | Chester + later wow passes: letterhead document, not a widget | `CallSheetSection`, `CallSheetVisual`, `src/content/call-sheet.ts` | **PASS** | Live 1440: letterhead packet with Crestwood / Sam Okonkwo / Nov 21 2026 / $2,800, status “Packet issued”, clearly labeled **DEMONSTRATION PACKET**. Not an imported MVP screen. |
| Website should remain a marketing website, NOT become the MVP/dashboard | Explicit constraint | No admin/reader routes in this repo; one Operations glimpse only | **PASS** | No login, no dashboard chrome, no Wave/Patriot claims. |
| Website should not fake website→MVP integration | Chester inquiry path is intended, not live | `InquiryForm` hidden `source=website`; API writes JSON + optional Resend; copy says the team reviews it | **PASS** | `ContactSection`: “The inquiry is received by Voice Talent and reviewed by the team.” No “synced to the platform” claim. |
| Existing culture/message/content should not be unnecessarily removed | Handoff §20 | Culture line, Every Name Matters., proof points, university list, two YouTube IDs, FAQ facts | **PASS with note** | “Founder. Reader. Educator.” is on `/about` (live HTML confirmed). Homepage `#about` uses a different H2: “Built on experience. Delivered personally.” The phrase was not deleted; it is not on the one-page about block. |
| Do not invent clients, statistics, testimonials, awards, integrations, or unsupported claims | Repeated constraint | `proofPoints`, `clientUniversities`, `featuredUniversities`, `call-sheet.ts` | **PASS** | Crestwood is **not** on `/universities` (live HTML). Client list carries a current-year disclaimer. Call Sheet / glimpse labeled demonstration. No testimonials/awards found. Proof numbers match the documented old-site claims (25+, 99%/1% vs 9%, 100+ countries). |
| Preserve the intended scroll/theater experience | Do not replace theater with cards; do not “fix” height from a screenshot | `WorkBehindTheName.tsx` — desktop sticky pin at `min-width: 1024px`; mobile `Sequence` (`lg:hidden`) | **PASS** | Live 1440: stage 01 Ceremony Brief and stage 02 Team both rendered in the pin with progress 01–05. Desktop visual grid is `aria-hidden`; `sr-only` list exists. |
| Preserve the Operations glimpse | One artifact, labeled demonstration | `OperationsGlimpse.tsx` | **PASS** | Live 1440: dark “VTI Operations” / “Assignment” card, **DEMONSTRATION RECORD**, same Crestwood/Sam story. Not a fake dashboard. |
| Preserve Work/video experience | Keep the two real samples; custom play affordance | `Media.tsx`, `VideoCard.tsx`, `videos` in `site.ts` (`gxRWcyXwwiQ`, `E8kYVafByio`) | **PASS (code + homepage presence)** | Click-to-play → `youtube-nocookie` embed. **Play click was not re-tested in this audit session** (UNKNOWN / NEEDS VERIFICATION for autoplay/captions). |
| Preserve Universities hierarchy | Confidence first; disclaimer second | Homepage `Clients.tsx` featured list + `/universities` full list | **PASS** | Homepage: featured names, then “See the complete list”, then current-year disclaimer. Dedicated page restates published-partial-list framing. |
| Preserve overall intentional design direction | Do not arbitrarily redesign | Tokens in `globals.css`; editorial layout still in place | **PASS** | Uncommitted diff is polish (hash nav, inquiry, header spy, logo brand), not a redesign. |

---

## 4. VISUAL / UI AUDIT

Viewports requested: **390, 768, 1024, 1280, 1440**.

**Honesty limit:** Cursor browser automation disconnected repeatedly during this audit. A full screenshot pass was completed at **1440×900** on `http://localhost:3000/`. Overflow was measured at 1440 (`documentElement.scrollWidth` 1425 vs `innerWidth` 1440 — no horizontal overflow). Other widths were **not fully re-photographed in this session**. Code breakpoints were read. Prior conversation QA claimed no overflow at 768/1024/1280/1440 and a working 390 hamburger; those earlier checks are **not re-certified here**.

### 1440px — verified live

| Surface | Observation |
|---|---|
| Alignment / type / spacing | Editorial left-aligned hero; generous measure; navy/ivory/orange consistent. |
| Header | Desktop nav visible (`xl:flex`). Wordmark **VOICE TALENT** / **INTERNATIONAL**. Phone + orange “Request a Consultation”. On hero, inverted (light type on dark). After scroll, ivory bar + navy type. |
| Hero | H1 “Every Name Matters.” Culture line under it. Two CTAs. Microphone photography with navy gradient. No clipping of headline/CTAs at 1440. |
| Theater | Sticky two-column pin works. Stage 01 and 02 copy + artifact cards visible. Progress 01–05. Header spy incorrectly stays on **How It Works** because theater is not in the spy ID list. |
| Call Sheet | Letterhead document, orange left rule, “Demonstration packet”, Assigned → Packet issued → Accepted. Fields readable. Chain highlights “Call sheet”. |
| Operations glimpse | Single dark artifact, labeled demonstration. Proof section follows cleanly. |
| Overflow / clipping | No page-level horizontal overflow at 1440. |
| Next.js overlay | Red **“1 Issue”** pill visible in the **dev** browser. This is **not** site chrome. Issue contents: **UNKNOWN / NEEDS VERIFICATION**. |

### 1280px — NEEDS VERIFICATION (visual)

Code: desktop nav still `xl:flex` (1280+), so 1280 should match 1440 structure. Not re-shot this session.

### 1024px — NEEDS VERIFICATION (visual)

Code: `xl:flex` means **1024 uses the hamburger**, not the desktop link row. That is a real layout change, not a bug by itself. Theater pin uses `min-width: 1024px`, so 1024 should still get the sticky theater (not the mobile `Sequence`). Combined hamburger + pin at this width was **not** screenshotted this session.

### 768px — NEEDS VERIFICATION (visual)

Code: `Sequence` theater (`lg:hidden`) replaces the pin. Desktop nav hidden. Not re-shot this session.

### 390px — NEEDS VERIFICATION (visual)

Code: hamburger (`xl:hidden`), mobile drawer, stacked hero CTAs (`flex-col`), mobile theater sequence. Not re-shot this session.

### Issues that look unfinished, inconsistent, or misleading

1. **Privacy page live copy includes “Content placeholder: counsel review…”** (`src/app/privacy/page.tsx`). Footer links here. Looks unfinished if Chester opens Legal.
2. **Next.js “1 Issue” overlay** on `next dev` — looks like a broken site if he is shown localhost.
3. **Header scroll-spy** stays on How It Works through theater + Call Sheet + glimpse (those IDs are not observed). Inconsistent current-state.
4. **Hash landing on `#behind-the-ceremony` overshot** the section title (see §5). First paint of that hash showed the packet body; the “Demonstration packet” header was above the fold until manually scrolled up. Risk: a deep link can hide the demo label.
5. **Media copy** still says samples are “from VTI’s current site” while this project is the replacement site (`Media.tsx`). Slightly outdated, not fake.
6. **Universities dedicated page** still says the list is “from the current public website” — same dated framing.
7. **README.md** is still create-next-app / Geist boilerplate. Not user-facing, but the repo looks unfinished to anyone opening GitHub.
8. **Header `scrolled` initializes to `true`.** First paint on the homepage can theoretically flash an ivory header on the dark hero before `onScroll` runs. Not captured as a flash in the 1440 screenshot (header was already inverted). **NEEDS VERIFICATION**.

No broken images among the 11 files in `public/images/` (all HTTP 200 via HEAD).

---

## 5. FUNCTIONAL AUDIT

| Test | Result | Exact failure / note |
|---|---|---|
| Homepage navigation (desktop 1440) | **PASS** | Services, How It Works, Work, Universities, About, FAQ present. Services has `aria-expanded` / dropdown children to dedicated service URLs. |
| Hash navigation on homepage | **PASS with defect** | `#behind-the-ceremony` did change `location.hash` and moved far down the page. After load, `behind-the-ceremony` top was **-846px** (overshoot past the heading). Packet was on screen; title + demo label were not. `HashScroll` uses `scrollIntoView()` (up to 8 rAF retries) plus `html { scroll-padding-top: 5.75rem }`. Late image/layout growth is the likely cause. |
| Navigation from inner pages back to homepage sections | **NEEDS VERIFICATION this session** | Code path: off-home href is `/#section`; `HashScroll` runs on `pathname` change. Prior session reported `/about` → `/#work` with work top ~92px under the header. **Not re-clicked in this session.** |
| CTAs | **PASS (wiring)** | Hero: `#contact` and `#services`. Header CTA: `navHref('/#contact')`. `CtaBand` on inner pages: `/#contact`. Services preview: `/services`. Not every CTA was clicked this session. |
| Contact / inquiry form (UI) | **PASS (present)** | Homepage `#contact` and `/contact` both render `InquiryForm`. Required: first, last, org, email, phone, message. Optional: role, date, venue, graduate count. Event type select. Service checkboxes. Hidden `source=website`. |
| Validation | **PASS (API)** | Empty POST → `400 {"ok":false,"error":"Please complete the required fields."}`. Bad email → `400 {"ok":false,"error":"Please enter a valid email address."}`. Browser native `required` also present on those fields. |
| Success / error states | **PARTIAL** | Success UI exists (`role="status"`, “Inquiry received”). Error UI exists (`role="alert"`, `aria-invalid` **only on the message textarea**). A **new** success submit was **not** performed this session (two older JSON files already exist; see §10). Prior session reported success + `source: "website"`. |
| Email delivery | **FAIL as a live capability / expected limitation** | No env file. `RESEND_API_KEY` unset. API still returns `{ ok: true }` after writing JSON (email branch skipped). Success copy implies the team will be in touch. Locally, Chester will **not** get email. |
| External links | **PASS (wiring)** | `tel:+19099292500`, `mailto:chester@voicetalent.llc`. Not carrier-tested. |
| YouTube / video | **NEEDS VERIFICATION** | `VideoCard` is click-to-play, then `youtube-nocookie.com/embed/{id}?rel=0&modestbranding=1&autoplay=1`. Button `aria-label="Play {title}"`. Play was not clicked this session. Thumbnails: `https://i.ytimg.com/vi/{id}/hqdefault.jpg`. |
| Mobile menu | **NEEDS VERIFICATION** | Implemented: `aria-expanded`, `aria-controls`, sr-only open/close, body scroll lock, navy drawer, service children, phone, CTA. **Not opened at 390 this session.** |
| Keyboard navigation | **NEEDS VERIFICATION** | Skip link exists in DOM (`Skip to main content` → `#main`). Visible focus styles exist in CSS (`--focus`). Full tab order / dropdown Escape / mobile menu keyboard **not** walked this session. Services dropdown opens on focus; parent is also a link. |
| Interactive theater | **PASS at 1440** | Scrolling the pin advanced from stage 01 to 02. Reduced-motion live behavior **not** tested (`prefers-reduced-motion` CSS exists and zeros durations; JS pin bails when reduce is set). |
| Browser back / forward | **NEEDS VERIFICATION** | Not tested this session. |
| 404 | **PASS** | `/missing-page` → 404. Custom copy in `not-found.tsx`. |
| Broken routes in sitemap | **PASS** | All listed marketing routes returned 200. |

---

## 6. TECHNICAL QA

Commands run in this repo on 4–5 Sep 2026. **Do not treat `validate:schema` as having passed — it does not exist.**

### `npx tsc --noEmit`

```
TSC_EXIT:0
```

npm printed an unrelated notice: unknown env config `devdir`; npm 11.13.0 → 12.0.2 available. Not a project failure.

### `npm run lint`

```
> vtiweb@0.1.0 lint
> eslint

LINT_EXIT:0
```

### `npm run build`

```
> vtiweb@0.1.0 build
> next build

▲ Next.js 16.3.3 (Turbopack)
✓ Running next.config.ts took 14ms
✓ Compiled successfully in 1525ms
  Finished TypeScript in 1018ms ...
✓ Generating static pages using 25 workers (24/24) in 719ms

Route (app)
┌ ○ /
├ ○ /_not-found
├ ○ /about
├ ○ /accessibility
├ ƒ /api/inquiry
├ ○ /apple-icon
├ ○ /contact
├ ○ /faq
├ ○ /how-it-works
├ ○ /icon
├ ○ /opengraph-image
├ ○ /privacy
├ ○ /robots.txt
├ ○ /services
├ ○ /services/commencement-planning
├ ○ /services/live-announcement-reading
├ ○ /services/name-reading
├ ○ /services/recording
├ ○ /services/script-writing
├ ○ /sitemap.xml
├ ○ /universities
└ ○ /work

○  (Static)   prerendered as static content
ƒ  (Dynamic)  server-rendered on demand

BUILD_EXIT:0
```

### Runtime / assets / a11y technical notes

| Check | Result |
|---|---|
| Console errors | **UNKNOWN / NEEDS VERIFICATION.** Browser Log CDP was enabled; the “1 Issue” Next overlay was visible; contents were not retrieved before the browser MCP died. `.next/dev/logs/next-development.log` is large and was not successfully grepped for a specific issue. |
| Hydration errors | **UNKNOWN / NEEDS VERIFICATION.** No hydration error was observed in the accessibility snapshot or homepage title. None proven absent. |
| Broken imports | None. `tsc`, lint, and production build all exited 0. |
| Broken assets | All 11 `public/images/*` files used by the site returned HTTP 200. |
| Broken images (implementation) | None detected. |
| Broken routes | None in the inventory. Unknown URL → 404. |
| Missing alt text | Logo `alt=""` with parent `aria-label` — acceptable. Theater decorative image `alt=""`. One theater image: “A commencement audience…”. Video thumbs `alt=""` with play button name — acceptable. Hero/founder/services/problem alts present. |
| Horizontal overflow | None at 1440 (measured). Other widths **NEEDS VERIFICATION**. `html { overflow-x: clip }` is set. |
| Runtime exceptions | None observed during the 1440 walk. |
| Inquiry API | 400 on empty / invalid email (measured). |

---

## 7. CONTENT / BRAND AUDIT

**No copy was rewritten. Issues only.**

| Finding | Where | Severity |
|---|---|---|
| Visible developer language: “Content placeholder: counsel review of this policy…” | `/privacy` (live HTML confirmed) | High for presentation |
| Privacy lede also says the policy “should be reviewed by counsel before public launch” | `/privacy` | High if the page is shown as finished legal copy |
| “These are existing ceremony samples from VTI’s current site” | Homepage Work (`Media.tsx`) | Low — slightly outdated once this site *is* the site |
| Universities lede: list is “from the current public website” | `/universities` | Low — same dated framing |
| JSON-LD `alternateName` includes `"Voice Talent, LLC"` | `src/lib/seo.ts` | Unknown legal accuracy — **NEEDS VERIFICATION**. Legal name in content is `Voice Talent International, LLC`. |
| Homepage contact: “received by Voice Talent” (not VOICE TALENT / full legal name) | `ContactSection.tsx` | Low inconsistency, not a fake claim |
| “Sample assignment packet” / generic “A university ceremony” | Theater inner packet (`work-behind.ts`) | Acceptable — generic, not a fake university |
| “Demonstration packet” / “Demonstration record” | Call Sheet + glimpse | Appropriate, not a content defect |
| Video titles use the word “sample” | Work archive | Appropriate — they are ceremony samples |
| README still describes Geist / create-next-app | `README.md` | Repo hygiene only |
| No invented testimonials, awards, extra universities, or extra statistics found in `src/content` | — | Clean |
| Crestwood / Sam / $2,800 not added to the public client list | `site.ts` / `/universities` | Correct |
| Proof claims (25+, 99%/1% vs 9%, 100+) match documented old-site facts | `site.ts` | Do not treat as newly invented; also do not treat as newly verified with Chester in this audit |
| Privacy policy field list omits newer form fields (role, venue, event type) | `/privacy` | Low accuracy gap |

No live marketing copy was found that claims website→MVP automation, Wave, Patriot, AI, or a university portal.

---

## 8. SEO / ACCESSIBILITY AUDIT

### SEO

| Check | Result |
|---|---|
| Homepage title (live) | `Voice Talent International \| Professional Commencement Name Readers` — no duplicated template suffix observed |
| Layout default title + `%s \| Voice Talent International` template | Present. Inner example from code: About → `About Chester Tadeja & VTI` |
| Descriptions | Per-page `buildMetadata()` descriptions exist on the dedicated routes |
| Canonical | `alternates.canonical` = `site.url + path`. With no env override this is `https://www.voicetalent.llc/...` |
| `metadataBase` | `new URL(site.url)` |
| robots | Index/follow in root metadata; `/robots.txt` allows `/` and points at sitemap |
| sitemap | Includes home, services + 5 service URLs, about, work, faq, contact, how-it-works, universities, privacy, accessibility |
| JSON-LD | `ProfessionalService` in root layout. Includes name, legal name, VTI, and `"Voice Talent, LLC"` |
| OG / Twitter | Root + per-page via `buildMetadata`. Homepage `ogTitle`: “Every Name Matters. \| Voice Talent International” |
| Headings | Homepage H1 is “Every Name Matters.” Sections use H2. Glimpse uses H3. Theater desktop visual is `aria-hidden` with `sr-only` stage list |

### Accessibility

| Check | Result |
|---|---|
| Skip link | Present: “Skip to main content” → `#main` |
| Semantic structure | `header` / `main` / `footer`; form `label`s; fieldset for services |
| Alt text | See §6. No unlabeled content images found in the grep set |
| Keyboard focus | CSS `--focus: #c45c14`; skip link becomes visible on focus. **Tab order not walked this session.** |
| Aria | Header `aria-label="Primary"` / `"Mobile"`; hamburger `aria-expanded` + `aria-controls`; logo `aria-label`; form error `role="alert"`; success `role="status"`; Call Sheet / glimpse `aria-label` includes demonstration wording |
| `aria-invalid` | Applied to **message only**, not other required fields, and only after a server error |
| Services dropdown | `aria-expanded` / `aria-haspopup` on a **link** that also navigates. Escape closes. No `aria-controls` on the submenu. |
| Mobile a11y | Drawer implemented; **not tested with keyboard or screen reader this session** |
| Reduced motion | CSS zeros animation/transition duration; theater JS skips pin when `prefers-reduced-motion: reduce`. **Not live-toggled this session.** |
| Accessibility page | Honest, generic statement. Claims captions on “most VTI video content” — **NEEDS VERIFICATION** against the two YouTube samples. |

---

## 9. REGRESSION AUDIT

Compared to committed HEAD (`c5106f2`, “Finalize VTI website”) the working tree adds Chester one-page / brand / inquiry polish. It does **not** remove theater, Call Sheet, glimpse, services, or universities.

| Area | Appears affected by uncommitted work? | Regression risk |
|---|---|---|
| Homepage | Yes — `page.tsx` swaps CTA band for `ContactSection`; section ids on several previews | Low if HashScroll works; **hash overshoot** is a new risk |
| Services | `ServicesPreview.tsx` small href/copy tweak | Low |
| About | `Founder.tsx` link tweak; `/about` page itself not in the diff | Phrase “Founder. Reader. Educator.” remains on `/about` |
| Work | `Media.tsx` one-line change | Low |
| FAQ | `FaqPreview.tsx` one-line change | Low |
| Universities | `Clients.tsx` link label | Low |
| Contact | **New** homepage `ContactSection`; richer `InquiryForm`; API extra fields | New surface, not a deletion. Email still optional. |
| Theater | Not in the file diff | Preserved in render (1440) |
| Call Sheet | Not in the file diff | Preserved in render (1440) |
| Operations glimpse | Not in the file diff | Preserved in render (1440) |
| Header / footer | Large `Header.tsx` rewrite (spy, hash hrefs, mobile); `Footer` + `Logo` brand | Highest behavioral change. Spy misses theater/Call Sheet. Off-home links go to `/#section`. |
| Responsive | `globals.css` +1 line; header breakpoint still `xl` | 1024 remains hamburger. Full responsive re-QA incomplete. |

Nothing in the diff looks like an accidental deletion of the wow sections.

---

## 10. GIT / CHANGE AUDIT

**Do not modify or clean anything. This section is observational.**

```
branch: master
HEAD:   c5106f2824c4ae28fea5a338461729c3a254e2da
status: ## master...origin/master
```

**Modified (unstaged):** 17 files listed in §1 (194 insertions / 72 deletions).

**Untracked:**

- `docs/` (`VTIWEB-PROJECT-CONTEXT.md`) — handoff documentation; belongs in the repo if this is the project memory.
- `src/components/home/ContactSection.tsx` — required by current `page.tsx`.
- `src/components/layout/HashScroll.tsx` — required by current `layout.tsx`.

**Suspicious / generated / test files in git status:** none in the current `git status -sb`. `.next/` is gitignored (`/.next/`). Inquiry JSON is gitignored.

**Gitignored local artifacts that exist (not in git status):**

- `data/inquiries/2026-08-30T16-18-31-253Z-ellis.json`
- `data/inquiries/2026-09-03T19-30-00-396Z-quincy.json`

These look like prior form tests. They are not committed. They were **not** deleted.

**Accidental?** The source/doc changes look like the intended Chester polish pass, not junk. The risk is process: **HEAD on GitHub does not contain the site Chester would see on this machine.**

`README.md` remains create-next-app boilerplate (tracked, unchanged in this working tree).

---

## 11. FINAL SCORECARD

| Area | Score | Why |
|---|---|---|
| Client requirements | **PASS** | One-page + SEO pages, VOICE TALENT, culture line, marketing-not-MVP, labeled Call Sheet/glimpse, no fake integration, no invented clients. Residual notes in §3. |
| Visual quality | **NEEDS VERIFICATION** | 1440 looks coherent and premium. 390/768/1024/1280 were not fully re-shot this session. |
| Navigation | **PASS** | Hash + footer dual system works as designed. Defects: hash overshoot on a long section; spy skips theater/Call Sheet. |
| Interactions | **NEEDS VERIFICATION** | Theater pin verified at 1440. Mobile menu, YouTube play, keyboard, back/forward not fully re-tested this session. |
| Forms | **PASS** | Validation measured. Success UI exists. Email is not actually sent here. |
| Responsive | **NEEDS VERIFICATION** | Code has mobile theater + hamburger. 1024 is hamburger-by-design. Live multi-width pass incomplete. |
| Accessibility | **PASS** | Skip link, labels, landmarks, reduced-motion CSS, demonstration aria-labels. Keyboard/screen-reader pass incomplete; `aria-invalid` incomplete. |
| SEO | **PASS** | Titles, canonical, robots, sitemap, JSON-LD, 24 static pages. `Voice Talent, LLC` alternateName unverified. |
| Performance / runtime | **PASS** | `tsc`, lint, build all 0. Next.js “1 Issue” in dev is unresolved. |
| Content / branding | **FAIL** | Not because the brand system is wrong — because a **linked legal page still says “Content placeholder”**. Brand marks themselves pass. |
| Regression | **PASS** | Wow sections still render. Uncommitted header/contact changes add risk, not deletions. |
| Git cleanliness | **FAIL** | Presentation site ≠ committed SHA. Uncommitted required components. |

---

## 12. PRIORITIZED FIX LIST

Only items supported by evidence. No invented Chester requirements.

### P0 — Must fix before Chester sees it

1. **Remove or rewrite the live “Content placeholder” paragraph on `/privacy`.**  
   Why P0: Footer → Privacy is one click. That sentence is developer leftover on a legal page. It will read as unfinished even if the rest of the site is strong.

2. **Do not present from `next dev` until the red “1 Issue” overlay is identified and gone — or present a production build (`npm run build && npm start`).**  
   Why P0: The overlay is visible on the marketing page. Chester will see a defect badge that is not the product. The underlying issue is still **UNKNOWN**.

3. **Do not imply the consultation form emails Chester from this machine.**  
   Why P0: There is no env / `RESEND_API_KEY`. The API reports success after a local JSON write. If he tests the form during the walkthrough, he will expect an inbox message that will not arrive.

### P1 — Should fix before presentation

1. **Commit (or otherwise snapshot) the working tree** so the shown site matches a known SHA.  
   Why P1: Not a visual bug, but the GitHub `master` commit is an older “Finalize VTI website” and does not include HashScroll, homepage contact, or the header spy. Easy to show the wrong tree.

2. **Human visual pass at 390 / 768 / 1024** (hamburger + mobile theater sequence + form).  
   Why P1: Chester explicitly asked for those widths. This audit could not complete that screenshot set.

3. **Hash landing overshoot on long sections** (`#behind-the-ceremony` landed ~846px past the title).  
   Why P1: The demonstration label can sit above the fold. That is the one place the site must not look like a real Crestwood job.

4. **Counsel-facing privacy language** (“review before public launch”) if this walkthrough is meant to feel finished.  
   Why P1: Separate from the placeholder sentence; still sounds like a draft.

5. **Identify the Next.js “1 Issue”** even if presenting a production build.  
   Why P1: It may be a hydration or runtime warning that production would also hit.

### P2 — Nice-to-have / future

1. Header scroll-spy does not include theater / Call Sheet / contact (contact is a CTA, not a nav item).  
2. Desktop nav only from `xl` (1280+); 1024 is hamburger.  
3. Confirm whether `"Voice Talent, LLC"` belongs in JSON-LD.  
4. `aria-invalid` / `aria-describedby` on all invalid required fields, not only message.  
5. Header `scrolled` initial `true` — possible ivory flash on the hero.  
6. Media / universities “current site” wording.  
7. Privacy policy field list vs actual form fields.  
8. Replace create-next-app `README.md`.  
9. Decide whether off-home header should use `pageHref` (dedicated pages) or keep `/#section` (current one-page behavior). This is a product choice, not a defect.  
10. Connect Resend / sending domain when launch is actually requested.  
11. Do not add Crestwood to the client list. Do not embed the MVP.

---

## 13. WHAT CURSOR CANNOT VERIFY

- Chester’s visual judgment of “wow,” trust, or whether the site feels like a $20k–$40k institutional piece
- Full visual QA at **390, 768, 1024, 1280** in this session (browser MCP disconnected)
- What the Next.js **“1 Issue”** actually is
- Hydration errors in a clean production runtime
- YouTube click-to-play, autoplay, captions, and mobile fullscreen
- Full keyboard / screen-reader pass
- Browser back/forward after hash and inner-page hops
- `prefers-reduced-motion` live theater behavior
- Whether inner-page `/#section` hops still land correctly after images load (prior session said yes; not re-clicked here)
- A fresh inquiry **success** submit (not repeated, to avoid more local JSON)
- Resend / production inbox / sending-domain authentication
- Production DNS, hosting, HTTPS, and `NEXT_PUBLIC_SITE_URL`
- Counsel review of privacy / accessibility
- Whether `"Voice Talent, LLC"` is a current legal alias
- Whether the two YouTube samples still exist and remain authorized
- Whether proof statistics should still be used (they match the old public site; they were not re-validated with Chester here)
- Location of the original BRD / Discovery `.docx` files
- Whether Chester has seen the site **after** the 3 Sep polish
- Website↔MVP visual kinship as Chester will perceive it (MVP is a different repo and accent system)
- Phone/SMS/carrier behavior of `tel:` links
- Real university-administrator network conditions (YouTube thumbs, font loading)

---

## 14. EXECUTIVE VERDICT

# READY WITH CONDITIONS

The local site is a **marketing website**, not an MVP. At 1440 it already shows the intended company: **VOICE TALENT**, **Clearly. Correctly. Confidently.**, **Every Name Matters.**, a working scroll theater, a labeled Call Sheet, a single Operations glimpse, a confirmed university list without Crestwood, and an inquiry form that does not pretend to sync to the platform.

`tsc`, lint, and production build are clean. Routes resolve. Images resolve. Chester’s stated product rules are largely implemented in the working tree.

It is **not** unconditionally READY because:

1. A footer-linked legal page still contains the words **“Content placeholder.”**
2. `next dev` shows a red **“1 Issue”** badge whose cause was not identified.
3. Email does not send in this workspace; the form still says the team will be in touch.
4. The site Chester would see locally is **uncommitted** and is not SHA `c5106f2`.
5. This audit could not complete the requested 390/768/1024 visual pass.

**Conditions to call it presentation-ready:**

- Strip the privacy placeholder (and decide how honest the counsel-review sentence should be).
- Walk Chester through a **production build**, or kill the Next overlay after identifying the issue.
- Tell him inquiries are captured locally until Resend is configured — or configure Resend.
- Do a human 390 + 1024 pass of hamburger, theater sequence, Call Sheet, and the form.
- Know that GitHub `master` is behind the files on disk.

Until those conditions are met, do not treat this as a clean “show Chester and deploy” package. The product direction is right. The last mile is not clean.
)
