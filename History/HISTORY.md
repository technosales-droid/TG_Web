# TechnoGurukul Website: HISTORY (handoff file)

Purpose: a fresh chat reads this first and knows what the project is, what exists, what does not, and where work stopped.
Legend: **[V]** = verified by me in the repo/files this session. **[D]** = taken from docs/memory/commit messages, not re-verified.
Last updated: 2026-12-10 (end of prompt 9: four covers reverted to the brochure photos; prompt 8: Course Quest quiz; prompt 7: compare page rebuilt + entry points; prompt 6: callback form, course pre-fill, email-alert script, 404, compare page, fixtures removed; prompt 5: styled checkboxes; prompt 4: Programs filter fix + push-account pin; prompt 3 mega-menu fix + 4 cover swaps; prompt 2 site-wide audit).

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

## 4. State snapshot BEFORE the 2026-12-09 course expansion (historical; section 4b/4c are current) **[V]**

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

## 4c. Audit + image pass, 2026-12-10 **[V]** (tsc, lint, build pass; 100+ assertions on a local prod server; NOT visually inspected)

- **Course images:** `public/courses/<name>.jpg` (13 files, 1280x720, 44-262 KB). Each is the photo from the cover of that course's own brochure (NOT the whole cover: the covers print "From Rs X, Interest-free EMI"), cropped to 16:9; portrait photos (Maya, Substance, Marmoset) use a blurred extension, After Effects/DaVinci are plain crops, the Unreal Engine crop avoids on-screen debug text. Alt text per image in `software-courses.ts` (`softwareImage()`). AI and Digital Marketing keep their own images. Provenance: the brochures credit "Images: Unsplash" but several cover photos look like game/engine stills; ownership/licence was not verified.
- **Shown now:** course page hero + sidebar card + OG/Twitter image (via heroImage), catalogue cards, Programs hero rotation (`ACTIVE_PROGRAMS` now = AI, DM + 13), Programs mega-menu (AI + DM tiles on the left, 3 category columns with 44 px thumbnails and duration), mobile menu (grouped lists), footer ("Programs" group: AI, DM, the 3 category links), homepage course section (3 groups of image cards in 4c; replaced by `courses-showcase.tsx` in prompt 10), 45 s popup (now rotates through ALL 15 courses, 2 generated truthful messages per software course; image + brochure button).
- **Fees:** never shown. Every course page has "To know the fees, call +91 73871 52953" (sidebar card, a "Fees: Call ..." key-facts row, an FAQ answer, llms.txt line). Number = `BUSINESS.telephone` (the human counsellor line, the same as the Call button); helpers `FEES_CALL_TEXT` / `FEES_CALL_HREF` in `business-facts.ts`. The WhatsApp number is a chatbot and is not used for this.
- **FAQs + FAQPage schema** now exist for all 13 software courses (online/offline, duration, what you build, what you need, fee = call) and a fee question for AI and DM.
- **Metadata/copy fixed:** home title/description/hero line, Programs page, contact, manifest, learning/resources, blogs title, Organization schema description, contact form interest "Software Courses" added.
- **Game Development cleanup:** the old combined program and its 6 studios were unreachable code; moved to `archive/game-development-paused/` (as `.txt`, with a restore README), along with its brochure PDF. Blog links and CTAs that pointed at the paused program now go to `/programs?category=game-engines-and-cinematics` (`GAME_COURSES_HREF`), and sentences that described the old program (AI-in-games, team projects, capstone, both engines in one course) were reworded. `/programs/game-development-course-nashik` 307-redirects to that category. `GD_PROGRAM_SLUG/HREF` remain only for that redirect and the legacy catalogue chain.
- **Archived/unused:** `archive/unused-assets/` (hero-video.mp4, programs-game-development.mp4, programs-gamedesign-studio.mp4 [git-ignored], programs-3d-animation.jpg, programs-ai-ml.jpg), `archive/proposed-courses.ts.txt`. `tsconfig.json` excludes `archive/`.
- **Deliberately left:** legacy catalogue chain (`catalogue.ts`, `course-catalogue.ts`, `future-catalogue.ts`: still read by the switched-off Projects/Resources validation and by DM curriculum), the `access-test-*` fixtures (docs say delete before launch), demo testimonials (hidden), the 6 game-themed blog articles and their `course-tg-*` images (still used by the blog), the six "coming soon" teasers.

**Prompt 11 addendum (2026-12-11):** Unity Cinematics & Environments and Unreal Cinematics & Environments were removed from the catalogue at the owner's request ("at the moment", so paused, not deleted). Their records, brochures and covers are in `archive/cinematics-courses-paused/` (README = restore steps). The catalogue is now 11 single-software courses + AI + DM = 13 programs. Because the course data drives everything, they vanished from /programs, course pages, sitemap, llms.txt, menu, footer, popup, brochure gate (now 404), compare page and quiz; the compare goal/preset and the quiz option "Cinematic worlds and film scenes" (+ archetype) were removed (quiz link tokens for AI/Marketing answers shift by one position). The category slug `game-engines-and-cinematics` is unchanged (URLs/redirects), its display name is now "Game Engines". Old course URLs 307 to that category. Home grid: now 11 cards + a card-sized quest tile (3 / 4 / 6 columns fill exactly). NOT visually checked.

**Prompt 10 addendum (2026-12-10):** (1) The Course Quest call-out was removed from the middle of /programs (`CompareBanner` deleted). It now lives with the filters: a gradient card at the top of the desktop filter rail and a "Find my course" pill in the results toolbar next to Filters/Sort below lg (`components/programs/course-quest-entry.tsx`, also exports `QUEST_HREF`/`COMPARE_HREF`). Programs title is now "Programs & Courses | Nashik". (2) Home: the separate "Available Courses" and "Software Courses" sections were replaced by ONE "Our Courses" section (`components/home/courses-showcase.tsx`, server; `course-grid.tsx`, client). Contents: heading + 4 fact chips (course count derived from data), the AI Program and Digital Marketing as large feature cards, then a category-tab course grid of poster-style cards (13 courses; mobile = swipeable row, sm+ = 3/4/5-column grid) ending in a Course Quest tile that fills the last row at each column count, then "Browse all N programs". `available-courses.tsx`, `software-courses.tsx` and `compare-banner.tsx` were deleted (in git history). The word "Software" no longer appears in the home section copy. NOT changed: the contact form's interest option still reads "Software Courses" (`contact-submit.ts`, tied to the lead Sheet/Apps Script) and the "Master one tool" sub-heading still describes single-software courses. NOT visually checked (no browser tools by rule); server HTML asserted only.

**Prompt 9 addendum (2026-12-10):** the four covers swapped in prompt 3 (Unity GD, Unreal Engine GD, Maya, Blender) were reverted to the brochure photos at the owner's request; all 13 covers are the brochure photos again. The site-photo versions are in `archive/course-covers-site-photos/`; alt texts restored. (Ignore the 'four covers switched' sentence in the prompt 3 addendum below: superseded.)

**Prompt 3 addendum (2026-12-10):** Programs mega-menu fixed after the owner's screenshot (right column was clipped, third heading wrapped): grid `minmax(0,0.95fr)` + 3 `minmax(0,1fr)` columns, course list `grid-cols-[minmax(0,1fr)]`, links `w-full min-w-0`, names wrap instead of truncating, headings 11px nowrap. Four covers switched to the site's own photos (Unity GD = `course-tg-unity-studio`, Unreal Engine GD = `course-tg-unreal-studio`, Maya = `course-tg-gamedesign-studio`, Blender = `course-tg-gameart-studio`); the brochure versions are in `archive/course-covers-brochure/`. Menu fix NOT visually re-checked (rule: no browser tools); owner should reload and look.

**Prompt 4 addendum (2026-12-10):** Programs filter rail fixed (live site screenshot showed nested scroll boxes and unsorted durations): no inner scroll boxes (the rail/sheet scrolls once), Topics sorted most-used first and show 8 with "Show all N" (a ticked topic always stays visible), Durations sorted shortest to longest numerically (`program-utils.ts` `buildFacets`, `program-filters.tsx` `CheckGroup initialVisible`). Git: this repo's `origin` is now `https://technosales-droid@github.com/technosales-droid/TG_Web.git` plus repo-local `credential.https://github.com.username=technosales-droid`, so Git Credential Manager does not show the GitHub account chooser (owner asked this NOT become a memory rule; it is recorded here, project-specific). Note: the site is live on technogurukul.com (seen in the owner's screenshot).

**Prompt 5 addendum (2026-12-10):** all five checkboxes (Programs filters, Projects/Resources filters, contact form consent, access gate consent) now use one `.tg-checkbox` class in `globals.css` (rounded, brand-coloured fill + white tick, hover ring, disabled state) instead of the native white square with `accent-primary`. Not visually checked (no browser tools by rule).

**Prompt 6 addendum (2026-12-10) -- everything doable without owner input:**
- **Apply Now / Enquire Now** on a course page link to `/contact?course=<slug>`; `ContactForm` pre-fills interest + first message line after mount (`lib/course-enquiry.ts`).
- **Request a callback** on every course page (`components/course/callback-form.tsx`, collapsed button in the sidebar card) -> `POST /api/callback` (`app/api/callback/route.ts`): name + phone + consent only, same guards as /api/enquiry (same-origin, per-IP + global limits, honeypot, min time, duplicate absorbing, per-phone cap), stored through `deliver("enquiry")` as an Enquiries row with blank email, `Reply by = Phone`, message "CALLBACK REQUEST: please call about the X course.", `page = /programs/<slug>`; fires the Pixel/CAPI Lead like the contact form. No Apps Script change needed for the row to land.
- **Email alerts:** `docs/google-apps-script.gs` is now version 9 (`ALERT_TABS`, `notifyTeam`): one email per batch for new rows in Enquiries and Brochure Downloads, only if the script property `NOTIFY_EMAIL` is set; failures never block a save. Setup steps added to `docs/google-sheets-setup.md`. **NOT live until the owner pastes the new script, sets NOTIFY_EMAIL and deploys a new version** (cannot be done from here). Syntax checked with node only; never executed in Google.
- **Test fixtures removed:** `access-test-project` / `access-test-resource` (data, gated content map, PDF -> `archive/unused-assets/`). `PROJECT_CONTENT` / `RESOURCE_CONTENT` are empty maps.
- **404 page** `app/not-found.tsx` (branded, noindex, links + call number). **`/compare-courses`** ("Which course is right for you?": goal -> courses, Unity vs Unreal table from course data, all-courses table, counsellor CTA; in sitemap, footer, llms.txt). **ItemList JSON-LD** on /programs and the compare page.
- Tested on a local prod server with a FAKE webhook on :4010 (so no real Sheet rows): callback guards (403 cross-origin, 400 too fast/honeypot/unknown course/bad phone/no consent/bad name), valid save, duplicate absorbed (exactly one record), payload shape, 404 page + noindex, compare page content/links, no price words, sitemap, ItemList. NOT visually checked.

**Prompt 7 addendum (2026-12-10):** `/compare-courses` rebuilt (owner called the first version poor) as an interactive tool: `components/compare/course-compare.tsx` (client) + `data/compare.ts` (all facts derived from course data). Part 1 goal chips filter 15 image course cards (View course / Compare toggle that adds to part 2); part 2 side-by-side table for up to 3 courses (selects grouped by category, 5 preset pairs, "show only what is different", sticky first column, horizontal scroll on phones, missing values say "Not listed"). `?a=<slug>` pre-selects a course (used by the course page's "Compare with another course" link). Entry points: Programs mega-menu bottom strip, mobile menu, `CompareBanner` on /programs and under the home Software Courses section, link in every course card, footer ("Which course?"), sitemap, llms.txt. Menu tile overlap fixed (duplicate eyebrow removed, tiles taller). Design basis: common comparison-tool patterns (goal filters, select-and-compare, difference toggle); no live browsing or browser automation was used. NOT visually checked.

**Prompt 8 addendum (2026-12-10) -- "Course Quest" (researched, then built):** the owner asked for better logic/UX with gamification, researched online first. Findings used (mostly vendor/blog sources, so directional): keep quizzes short (3-5 questions), one question per screen with a visible step count and a Back link (GOV.UK pattern), auto-advance on answer; the RESULTS page does most of the work (personalised pick + why it fits + clear next step, 3-5 options not 20); lead-gen quizzes work because they segment and capture intent; Duolingo-style no-account start, friendly feedback, animated progress; progress bars can encourage rushing (so only a 4-step bar); comparison tables: products in columns, labels left, sticky headers, small sets. Built:
- `data/quiz.ts`: 4 questions (interest, coding comfort, study length, computer), explainable scoring over `COMPARE_COURSES` (relevance-gated: only the goal's courses and their group siblings are ever suggested; code level, months and 32 GB RAM flags derive from course data), fit % = score / best possible for that course, only real fits shown (best always + up to 2 at >=30%), reasons and "keep in mind" cautions, archetype label (flavour only), URL token `?quiz=5-0-2-0` (`encodeAnswers/decodeAnswers`).
- `components/compare/course-quiz.tsx`: intro ("Find your course in 1 minute", skip link), dark game-style panel, XP counter (+25 per answer), 4-segment progress, Back, auto-advance (0 ms with reduced motion), focus moves to each new heading, animated fit bars, results with best-match card (reasons, cautions, View course, inline callback form), 1-2 "Also a good fit" cards, Compare these (fills the comparator), Share (Web Share / clipboard / WhatsApp), Retake; shared links restore the result; `trackQuizComplete` dataLayer event (analytics consent only, no personal data).
- Compare page reordered: quest first, then "Or browse by goal", then side-by-side (sticky compact headers on md+). Entry points reworded to "Take the quest / Find your course" (menu strip, mobile menu, banners, footer; `#quest` anchor).
- Tests: `scripts/quiz-logic.check.ts` (scenario assertions + all 432 answer combinations); a jsdom click-through (start, auto-advance, Back, results, URL, restore, invalid token, compare, retake, goal chips, presets, difference toggle) passed but is not kept in the repo (needs jsdom). NOT visually checked in a browser.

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
Prompt 2 (2026-12-10) finished and pushed: audit, images, navigation/home/hero/popup/footer, call-for-fees line, metadata, Game Development archive. Hash in CHANGELOG.
NOT visually inspected (no browser tools by rule): the mega-menu layout (4 columns inside `w-[min(64rem,...)]`), mobile menu length, homepage section spacing, popup with the new 16:9 images, crops of the 13 images on each card size, blurred-extension look on Maya/Substance/Marmoset. Please look at desktop + phone before announcing. HawkScan still cannot run (no `hawk`, no API key, no `stackhawk.yml`).

## 9. Open questions (for the owner)
1. Confirm you are happy to use the brochure cover photos (some look like game/engine stills); swap any with your own.
2. Show a price at all? Currently only "call +91 73871 52953". (Fees are in the gated brochures.)
3. Which pricing file is current? The "Updated" xlsx in the parent folder disagrees with brochures/docs/final xlsx; delete it.
4. Brochure/doc inconsistency: After Effects level counts sum to 33 vs 32 lectures (site shows no per-level counts); docs say Offline lectures are in person, brochures say live online. Site follows the brochures.
5. Certificate wording, instructors, batch dates: not in any source, not shown.
6. Still-open from docs/remaining-work-report.md (2026-09-25, stale): legal placeholders, comments backend, real faculty/testimonials, test fixtures, Vercel test site indexing.
7. Hosting: ~40 MB of brochure PDFs + 13 images added; check cPanel upload limits. `/hero` folder in `public/` is now empty.
8. The six "coming soon" teasers and the 6 game blog articles: keep or retire?
