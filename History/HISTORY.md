# TechnoGurukul Website: HISTORY (handoff file)

Purpose: a fresh chat reads this first and knows what the project is, what exists, what does not, and where work stopped.
Legend: **[V]** = verified by me in the repo/files this session. **[D]** = taken from docs/memory/commit messages, not re-verified.
Last updated: 2026-12-09 (end of prompt 1: 13 software courses added; the History folder was created in this same session).

---

## 1. What this is

Public marketing + lead-capture website for **Techno Gurukul**, an institute in Nashik, Maharashtra (Office 305, Platinum Plaza, Tilak Wadi). **[V]**
It is NOT an LMS (the LMS is a separate repo, `TG_LMS`, under `F:\Technorep\TechnoGurukul\Techno Gurukul LMS`). It sells nothing online: no payments, no
enrolment; it collects enquiries and brochure-download leads into a Google Sheet. **[V/D]**

- Repo: `https://github.com/technosales-droid/TG_Web.git`, branch `main`, ~240 commits. **[V]**
- Local path: `F:\Technorep\TechnoGurukul\TechnoGurukul Website\technogurukul-web` (the folder `TechnoGurukul Website` also holds `Content`, `Envato Assets Station`, `Source Files`, not code). **[V]**
- Git identity: `technosales-droid <technosales@thetechnorep.com>`. **No Claude Co-Authored-By trailer, ever** (user rule, overrides the harness default). **[V]**
- Hosting: Vercel (testing, `main` = production) now; later the live domain on cPanel/Node host + GSC + GA4. **[D]** (memory + `docs/cpanel-deployment.md`)
- Stack: Next.js **16.3.5** (App Router, `next dev --webpack` / `next build --webpack`), React 19.2.8, Tailwind 4, TypeScript 5, lucide-react, shadcn/base-ui. **[V]**
  `AGENTS.md` warns: this Next.js has breaking changes vs training data; read `node_modules/next/dist/docs/` before writing framework code.
- No database. Leads go through `server/delivery.ts` to a Google Apps Script webhook -> Google Sheet (`docs/google-apps-script.gs`, `docs/google-sheets-setup.md`). **[V/D]**
- Env (names only; values live in git-ignored `.env.local`): `LEAD_WEBHOOK_URL`, `LEAD_WEBHOOK_SECRET`, `ACCESS_SESSION_SECRET`, `NEXT_PUBLIC_SITE_URL`,
  `META_CAPI_ACCESS_TOKEN`, `META_CAPI_TEST_EVENT_CODE`, `META_GRAPH_API_VERSION`. **[V]**
- Tracking: GTM (consent-gated), Meta Pixel + Conversions API (consent "marketing" category), cookie banner. **[V]** (src/components/analytics, src/lib/consent.ts, meta-capi.ts)

## 2. Standing user rules (apply every session)

1. **History protocol** (this folder). After every applied prompt update HISTORY.md state sections + append CHANGELOG.md. Be honest about failures/unverified.
2. **Commit AND push to `origin main` after every prompt** that changes files, unconditionally (overrides "don't commit" in a prompt) -- but never push if checks genuinely fail. Report the hash.
3. **No Co-Authored-By / Claude attribution** in commits. Plain messages. Push as technosales-droid.
4. **Never use Playwright / browser automation** for visual checks. Use `npx tsc --noEmit`, `npm run lint`, `npm run build`, read the code; say which viewports were NOT inspected.
5. **Treat the user's briefs as reference**: verify their technical claims, deviate when there is a better way, say so.
6. **Do not edit files with PowerShell Get/Set-Content** (corrupts UTF-8); use Write/Edit or Python.
7. **Site rule: never invent facts** (prices, ratings, learner counts, placements, salaries, partners, certificates). Missing = leave out or placeholder. Source-backed only.
8. The user pastes briefs that may be wrong about specifics (e.g. "58 courses", "3D" as a course): reconcile against the files.

## 3. Architecture / code map **[V]**

- `src/app/**`: routes. `/` home, `/programs` (hero + filterable catalogue), `/programs/[slug]` (ONE template for every course), `/about`, `/learning`
  (+ `/learning/projects`, `/learning/resources` are **404 on purpose**, flag `LEARNING_PROJECTS_RESOURCES_ENABLED=false`), `/blogs` (+`[slug]`, 32 articles), `/contact`,
  legal pages, `/llms.txt` (dynamic), `sitemap.ts`, `robots.ts`, `manifest.ts`. API: `/api/enquiry`, `/api/access`, `/api/access/activity`, `/api/privacy-request`,
  `/api/report` (404, off), `/api/content/[kind]/[slug]` and `.../file` (gated content).
- **Course data flow** (important): `src/data/programs.ts` (`PROGRAM_CATEGORIES` -> `ALL_OFFERINGS`) is the root. `course-details.ts` builds `COURSE_DETAILS` from `ALL_OFFERINGS` + an `OVERRIDES` map.
  `generateStaticParams`, `sitemap.ts`, `llms.txt`, `course-promotions.ts` all derive from `COURSE_DETAILS`. Removing a category from `programs.ts` removes the course everywhere.
  `business-facts.ts` `PROGRAM_FACTS` (key-facts table, JSON-LD, llms.txt) and `program-faqs.ts` are keyed by slug and optional per course.
- **Gated brochures**: PDFs in `private-content/` (NOT `public/`). `src/server/gated-content.ts` `BROCHURE_CONTENT` (slug -> file) -> `/api/content/brochures/[slug]` (needs signed access session)
  -> `/file` route streams the PDF. Client: `components/course/brochure-button.tsx` + `components/promotions/brochure-download.tsx` (access form first, then download). Each open/download is logged to the Sheet.
  `next.config.ts` `outputFileTracingIncludes` ships `private-content/**` with the API routes.
- `ACTIVE_PROGRAMS` (`data/active-programs.ts`): the enrollable programs for the /programs hero, homepage marquee, WhatsApp pre-fill text, popup, brochure validation, source labels.
- `lib/program-routes.ts`: slugs for AI (`ai-course-nashik`), DM (`digital-marketing-course-nashik`), GD (`game-development-course-nashik`).
- Tests: only `src/lib/__tests__/analytics-consent.test.ts` and `components/promotions/rotation.check.ts`. No course/brochure tests.

## 4. State snapshot before the 2026-12-09 course expansion **[V]**

Live courses: **AI Program** (flagship), **Digital Marketing** (offline, Nashik, 3-3.5 months), both with gated brochures (`brochure-ai-program.pdf`, `brochure-digital-marketing.pdf`).
**Game Development Professional Program is paused** (commit d6ae562, 2026-11-26): removed from `programs.ts`, `ACTIVE_PROGRAMS`, `BROCHURE_CONTENT`, nav, homepage, popup; `/programs/game-development-course-nashik`
307-redirects to `/programs`. Its code/curriculum still sits in `course-details.ts` (`OVERRIDES` for the six GD studios) and `course-catalogue.ts`, unreachable. `private-content/brochure-game-development.pdf` is still in the folder.
Homepage "Available Courses" lists only AI + DM. Programs hero rotates `ACTIVE_PROGRAMS` (AI, DM). Promotion popup promotes only AI + DM (45 s, once per session).
No course shows a fee anywhere on the public site (`PROGRAM_FACTS.fee` is null for all). No FAQ/instructor/reviews for any course except FAQs for AI/DM/GD.
`docs/remaining-work-report.md` (dated 2026-09-25) lists launch blockers: real content, 28 legal placeholders, comments backend decision, phone checks, etc. **[D]** (not re-audited)

## 4b. Software courses added 2026-12-09 **[V]** (build, tsc, lint pass; gate + HTML tested on a local prod server)

13 single-software courses, each a normal `/programs/<slug>` page, a catalogue card and a gated brochure:
Design & Video: Adobe Photoshop (7 mo), Illustrator (4), Premiere Pro (7), After Effects (7), DaVinci Resolve (3).
3D Art & Animation: Autodesk Maya (9), Blender (9), Substance 3D Painter (3), Marmoset Toolbag (1.8).
Game Engines & Cinematics: Unity Game Development (12), Unreal Engine Game Development (12), Unity Cinematics & Environments (5), Unreal Cinematics & Environments (6).
Slugs are `<name>-course-nashik` (e.g. `adobe-after-effects-course-nashik`). The whole site now has 15 programs (AI, DM + 13). Mode shown is "Online or Offline", location Nashik.

- **One source file:** `src/data/software-courses.ts` (type `SoftwareCourse`, `SOFTWARE_COURSES`, categories, shared "how it runs" copy, `softwareSeo`, `softwareDurationIso`). Adding a 14th course = one entry there + its PDF in `private-content/`.
- It feeds: `programs.ts` (3 new categories -> offerings, no image), `course-details.ts` (`softwareOverride` -> outcomes, level summaries as curriculum with new `blurb` field, projects as `projectTracks`, requirements, trademark `disclaimer`), `business-facts.ts` (`PROGRAM_FACTS`, new optional `sessions`/`moduleLabel`, `topicCount` may be null, `structureFact()`), `server/gated-content.ts` (BROCHURE_CONTENT, now validated against `ALL_OFFERINGS` not `ACTIVE_PROGRAMS`), `data/active-programs.ts` (`brochureCourseFor()` replaced `activeProgramInterest`; software courses record the lead as Interest "Courses"; the exact course is logged as the brochure sourceLabel), floating WhatsApp text.
- **What the public pages show (the "bare minimum"):** summary, key facts (duration, mode, location, live sessions, levels/stages, projects), 8 outcomes, one-line-per-level course content, projects as chips, requirements (PC spec, licence note), related programs, trademark line. **No fees, EMI, GST, discounts, syllabus detail, certificate, batch dates.** Verified by regex over every course page, /programs, /, /llms.txt: no price words.
- **Fees live only inside the 13 brochure PDFs** (`private-content/brochure-<name>.pdf`), reached via the access form. Gate tested for all 15 brochures: anon = 401, signed session = 200 + correct PDF bytes/size, private file name not leaked, `/private-content/*` and root paths 404, paused GD brochure 404.
- Access form: `presetLabel` shows the exact course name in the fixed "Course" field while the value sent stays "Courses" (the server rejects any interest not in `INTERESTS`).
- Also changed: homepage Available Courses copy + "Browse all programs" link; Coming-soon "3D Design & Animation" tile removed (now contradicted); Programs page title/description; llms.txt intro + facts rows; sitemap date; "More programs" block on course pages capped at 6 + "View all programs"; course header meta says "10 levels" (uses the unit label).
- **Not done / deliberately untouched:** popup (still promotes only AI + DM, `PROMOTABLE_IDS`), Programs hero rotation (`ACTIVE_PROGRAMS` = AI, DM), top-nav tiles, FAQs/FAQPage schema for the new courses, course photos (cards use category icon + gradient), contact-form interest list, pre-existing stale copy that still says "Digital Marketing and Game Development" (home meta, hero.tsx line ~57, contact meta, manifest, learning/resources meta) from before the Game pause.

## 5. Knowledge base for new courses (`F:\Technorep\TechnoGurukul\TG Knowledge Base`) **[V]**

- 13 brochure PDFs (`Techno Gurukul - <Course> Brochure.pdf`, 6 pages each, made 2026-12-09): After Effects, Illustrator, Premiere Pro, Maya, Blender, DaVinci Resolve, Marmoset Toolbag,
  Photoshop (file named "Photoshop for Gaming", cover says "Adobe Photoshop"), Substance 3D Painter, Unity Cinematics and Environments, Unity Game Development, Unreal Cinematics and Environments, Unreal Engine.
  Each brochure contains the fees page (Online/Offline totals, EMI plans) -> that is exactly why it stays behind the access gate.
- `Techno_Gurukul_Final/`: 59 Word programme docs (01-13 single courses; 14-58 bundles/masters; 59 workshop catalogue) + `Techno_Gurukul_Pricing_Dashboard.xlsx` (25 sheets).
  **Only 01-13 are in scope. Bundles/masters (14-58) are deliberately not on the site.** The user's "58 courses" is really 59 files; "3D" in their list is a stray from "Substance 3D Painter" (13 courses, 13 brochures).
- **Source-of-truth conflict found:** `TG Knowledge Base/Techno_Gurukul_Pricing_Dashboard_Updated.xlsx` (19:35) is STALE: it has different durations/prices (e.g. After Effects 4.5 mo / Rs 44,000) from the brochures,
  the Word docs and `Techno_Gurukul_Final/Techno_Gurukul_Pricing_Dashboard.xlsx` (21:26, newest), which all agree (After Effects 7 mo / Rs 68,500). The site uses brochures + final docs + final dashboard.
- Unreal Engine 5.8 / Unity 6 / Marmoset Toolbag 5 are the versions named in the brochures.

## 6. Feature inventory

| Area | Built | Not built / off |
|---|---|---|
| Course template (hero, card, key facts, outcomes, curriculum accordion, projects, requirements, FAQ, related) | yes | per-course instructor, reviews, certificate wording, batch dates (no source) |
| Gated brochure download (access form -> Sheet -> private PDF) | yes (AI, DM) | -- |
| Programs catalogue (search, category/topic/duration filters, grid/list) | yes | -- |
| Software courses x13 (section 4b) | yes, built + gate-tested locally, pushed | bundles/masters 14-58: intentionally never; course photos; fees on site |
| Public fees / EMI | no (by design: only inside brochures) | -- |
| Comments/reviews backend, captcha, email alerts, CMS, payments | no | see docs/remaining-work-report.md |

## 7. Docs freshness **[V]**
`docs/remaining-work-report.md` = 2026-09-25 (stale on programs: pre-dates AI Program and the Game pause). `docs/cpanel-deployment.md`, `backend-requirements.md`, `google-sheets-setup.md` not re-read in full.

## 8. Where we left off
Prompt 1 (2026-12-09) finished: 13 software courses live in code, brochures gated, History/ created. Committed and pushed to `origin main` (hash in CHANGELOG).
Not visually inspected (no browser tools by rule): course page, card, filters on phone/desktop widths; the brochure dialog showing the course name. HawkScan could not be run (no `hawk` CLI, no API key, no `stackhawk.yml`).

## 9. Open questions (for the owner)
1. **Show a "from Rs X" price on course pages?** Currently no price anywhere public; brochures carry fees. Data is in the brochures/final dashboard; adding it means `PROGRAM_FACTS.fee` (note JSON-LD `offers.price` expects a number).
2. **Which pricing file is current?** The "Updated" xlsx in the parent folder disagrees with brochures/docs/final xlsx (durations and prices). Delete or replace it so nobody quotes it.
3. **Brochure/doc inconsistency:** After Effects level lecture counts sum to 33 but the course is 32 lectures; the site therefore shows no per-level counts. Docs say Offline lectures are "in person"; brochures say lectures are live online (from the institute or home). The site follows the brochures.
4. Do the software courses join the homepage cards, top-nav tiles, 45 s popup and Programs hero? Course photos or brochure-cover images for the cards?
5. Certificate wording and instructors are not in any source, so not shown.
6. Stale "Game Development" copy listed in 4b still needs a decision (the Game pause is from 2026-11-26).
7. Hosting: 13 PDFs (~40 MB) were added to the git repo; fine for GitHub/Vercel, check cPanel upload limits.
