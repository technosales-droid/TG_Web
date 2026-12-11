# CHANGELOG (append-only, newest first)

## 2026-12-11, prompt 11: remove the two Cinematics courses for now

**Prompt:** "Remove the Unreal Cinematics and Unity Cinematics from the catalog at the moment."
**Done:** see HISTORY prompt 11 addendum. Records/brochures/covers archived with restore README; compare goals/preset, quiz option + archetype, quiz check script, category name, two 307 redirects, home grid layout adjusted for 11 cards.
**Verified:** tsc, lint, quiz scoring script (384 combos); see commit for build/server checks. **NOT verified:** visuals (home grid at each breakpoint, the compact quest tile).
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 10: move the quest call-out; merge the home course sections

**Prompt (summary):** The "Take the quest" banner sits badly in the middle of /programs: put it in the filter area/beside sort. On the home page do not call them "Software Courses" (just courses), fix the layout from Available Courses to Software Courses and make it more creative.
**Done:** see HISTORY prompt 10 addendum. Quest entry now in the filter rail (lg+) and toolbar pill (<lg); one "Our Courses" home section (flagship feature cards + tabbed poster grid + quest tile); old components deleted.
**Verified:** tsc, lint, build; local prod server HTML: no "Software Courses"/"Available Courses" text on home, all 15 course links present, no price words, quest card/pill present on /programs and the old banner gone. **NOT verified:** how any of it looks or behaves in a browser (tab switching, animations, mobile swipe row, grid fill at each breakpoint, rail height with the new card).
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 9: revert the course images

**Prompt:** "All good, just revert the course image to the original one."
**Done:** `public/courses/{unity-game-development,unreal-engine-game-development,autodesk-maya,blender}.jpg` restored to the brochure photos (sizes match the originals); site-photo versions archived; alt texts and the comment in `software-courses.ts` restored.
**Verified:** tsc; file sizes/dimensions of the restored images (1280x720). **NOT verified:** visually.
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 8: research gamified course finders, then build "Course Quest"

**Prompt (summary):** Better logic/UI/UX, gamification; research online first, find the best, recreate it.
**Done:** web research (5 searches: gamified course-finder quizzes, quiz-funnel results pages, Duolingo onboarding, one-question-per-screen/progress patterns, Baymard/NN-g comparison tables), then the quiz, its scoring, the reordered compare page, sticky compact comparison headers, new entry-point wording. See HISTORY prompt 8 addendum.
**Verified:** tsc, lint, build (67 pages); scoring tests (all 432 combinations, scenario checks); jsdom click-through (30 assertions); server HTML + entry points. **NOT verified:** real browser rendering, animations, mobile layout, touch behaviour, real analytics events; research statistics are vendor-reported.
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 7: rebuild the compare page; make it reachable; menu tile overlap

**Prompt (summary):** Screenshots show the Programs menu with overlapping text on the left tiles and a plain compare page. Make a better layout (learn from browsers/other sites), and add /compare-courses to the nav or program pages.
**Done:** see HISTORY.md prompt 7 addendum.
**Verified:** tsc, lint, build (67 pages); local prod server assertions: two sections, goal chips, presets, 15 cards, default Unity-vs-Unreal table in server HTML with real requirement text, no price words, ItemList, banner on /programs and home, course-page compare link, footer link, mobile-nav entry (panel text split by a comment node, confirmed in HTML). **NOT verified:** the interactive behaviour (chips, selects, Compare toggle, scroll-to) and layout in a browser; the menu tile fix visually.
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 6: do everything that needs no owner input

**Prompt (summary):** Do whatever can be done without the owner; at the end list what is needed from them.
**Done:** see HISTORY.md prompt 6 addendum: course pre-fill on Apply/Enquire, callback form + API, email-alert Apps Script (v9) + setup doc, test fixtures removed, 404 page, /compare-courses, ItemList schema, sitemap/footer/llms entries.
**Verified:** tsc, lint, build (67 pages); local prod server with a fake webhook: 21 assertions (see addendum), Apps Script syntax via node. **NOT verified:** visuals; the contact-form `?course=` pre-fill in a browser (it runs after mount; no browser tools by rule); the Apps Script in Google; real Sheet rows; real phone/mobile layout.
**Open/next:** owner list (chat) and HISTORY section 9.
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 5: checkbox style + "what is missing" review

**Prompt (summary):** Screenshot of the filter checkboxes (plain white squares): fix. Also: what else would make the site more complete overall?
**Done:** `.tg-checkbox` style applied to every checkbox on the site. Gave the owner a prioritised gap list in chat (no code).
**Verified:** tsc, lint, build; the CSS is present in the built stylesheet. **NOT verified:** how it looks (no browser tools by rule).
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 4: stop the GitHub account popup; fix Programs filters

**Prompt (summary):** Screenshot of GitHub's "Select an account" chooser (shown on push): never show it, always push as technosales-droid, no memory rule (project-specific). Fix the filter tab on the Programs page (screenshot of technogurukul.com/programs; the sentence was cut off, so this assumes the Programs filters).
**Done:** origin URL now includes `technosales-droid@`, repo-local credential username set; filters: no nested scroll boxes, topics most-used first with "Show all N", durations in numeric order.
**Verified:** tsc, lint, build; `git ls-remote` and the push ran with `GCM_INTERACTIVE=never` (no chooser). **NOT verified:** the filter rail visually (no browser tools by rule); the cut-off part of the request.
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 3: fix Programs menu layout, alternative covers, what's pending

**Prompt (summary):** Screenshot of the Programs hover menu with the right column clipped and uneven; fix the layout. Brochure covers are fine, but use alternatives from the website where possible. List what is still pending.
**Done:** menu grid/overflow fix (programs-menu.tsx); Unity GD, Unreal GD, Maya, Blender covers replaced with the site's own `course-tg-*` photos (alt text updated), brochure versions archived in `archive/course-covers-brochure/`.
**Verified:** tsc, lint, build pass. **NOT verified:** the menu visually (no browser tools by rule; reasoning from the screenshot: the unconstrained grid column let the `truncate` rows grow past the card), cover crops in each card size.
**Open/next:** HISTORY section 9 plus the list given to the owner in chat.
**Commit:** the commit containing this entry.

## 2026-12-10, prompt 2: audit, course images, navigation, popup, no-price call line, Game Development archive

**Prompt (summary):** Find relevant images for each new course (leave AI and Digital Marketing), use the brochure covers; do a whole-website audit (navigation hover-down, metadata, everything not yet updated); update the 45 s popup, cards/icons, stale Digital Marketing/Game Development copy; stash whatever is not needed off the site; no prices anywhere, instead "to know the fees, call" + the number already in contacts.

**Done:** see HISTORY.md section 4c (the full list). Highlights: 13 cover images from the brochures' own cover photos (full covers could not be used: they print the fee); images on pages/cards/hero/menu/home/popup/OG; Programs mega-menu, mobile menu and footer list all courses; homepage Software Courses section; popup rotates all 15 courses; call-for-fees on every course page + FAQ + llms.txt; FAQs/FAQPage for the 13; metadata and copy fixes; paused Game Development code, its brochure, unused videos/images and an unused catalogue file moved to `archive/` (restore README); blog links/sentences repointed to the live Unity/Unreal courses; redirect updated.

**Files:** new public/courses/*.jpg (13), src/components/home/software-courses.tsx, archive/** (README + 15 files); changed software-courses, programs, active-programs, course-details (GD blocks removed), business-facts, course-promotions, program-faqs, program-routes, nav-data, programs-menu, mobile-nav, footer-data, course-hero, course-sections, popup, home page/hero/available-courses/programs-preview, contact/manifest/blogs/learning metadata, schema.ts, blog-article.ts, blog-content/{game,learning}.ts, llms.txt route, next.config.ts, tsconfig.json, .gitignore, programs/[slug]/page.tsx.

**Verified:** `tsc` clean; `eslint` clean; `next build` OK (66 pages). Local `next start` (webhook disabled): all 15 course pages 200, no price words (strict regex), call link `tel:+917387152953` + key-facts row + FAQPage (>=4 Q) on every one, no `price` in JSON-LD, og:image = the course image for all 13, each image 200 `image/jpeg` and via `/_next/image`; home has all 13 links and the new section, no stale text; nav/mobile/footer chrome links all 13 + the 3 category URLs on every page; `/programs?category=...` 200 and "Showing 15 of 15"; old GD URL 307 to the category; blog article links updated; removed assets 404 and kept ones 200; sitemap and llms.txt list all 15, llms has the fee line; brochure gate re-tested for all 15 (401 anon, exact PDF with session, old GD brochure 404). (One assertion in my script was wrong, not the site: it matched "game-development-course-nashik" inside "unity-game-development-...".)

**NOT verified:** anything visual (see HISTORY section 8); popup timing/rotation in a browser; real lead rows in the Sheet; HawkScan (no `hawk`, no API key, no config); image licence/provenance.

**Open/next:** HISTORY section 9.

**Commit:** the commit containing this entry, pushed to `origin main`.

## 2026-12-09, prompt 1: add the 13 single-software courses

**Prompt (summary):** Add Adobe After Effects, Illustrator, Premiere Pro, Maya, Blender, DaVinci Resolve, Marmoset Toolbag, Photoshop, Substance Painter, Unity Cinematics, Unreal Cinematics, Unity Game Development, Unreal Game Development from `F:\Technorep\TechnoGurukul\TG Knowledge Base`. Put the brochures into private content behind the access gate, use the Final folder (only the first 13 of the 58-59 docs; no bundles/masters), keep the site to bare-minimum informative content (no full syllabus, no EMI/pricing dump), use the history protocol.

**Done**
- Created `History/` (first time in this project): read the repo, git log, docs, all 13 brochures, the Word programme doc structure, both pricing workbooks.
- New `src/data/software-courses.ts` (single source for all 13). Wired into the catalogue (3 new categories), course pages, key facts/JSON-LD/llms.txt/sitemap, gated brochures, lead interest, WhatsApp text.
- 13 brochure PDFs copied to `private-content/brochure-<name>.pdf`; served only via the existing `/api/content/brochures/[slug]` gate.
- Small component changes: `blurb` line in the curriculum accordion, header meta uses the unit label (levels/stages), key-facts "Live sessions"/"Structure" rows, trademark line, "More programs" capped at 6 + link, access form `presetLabel`, category icons on cards.
- Homepage: Available Courses paragraph + "Browse all programs" link; removed the stale "3D Design & Animation: coming soon" tile; Programs page title/description.
- Decisions made (see HISTORY section 4b/9): no fees on the public site; durations/projects from the brochures (newest, consistent with the Word docs and the Final dashboard, NOT the stale "Updated" xlsx); Unreal title "Unreal Engine Game Development"; software leads recorded as Interest "Courses".

**Files:** src/data/{software-courses,programs,course-details,business-facts,active-programs}.ts, src/server/{gated-content,source-label}.ts, src/components/{course/course-client,course/course-hero,course/course-sections,course/brochure-button,promotions/brochure-download,promotions/course-promotion-popup,access/access-gate,access/access-provider,common/floating-contact,programs/discovery/offering-card,home/available-courses,home/programs-preview}.tsx, src/app/{programs/page,programs/[slug]/page,llms.txt/route,sitemap}.ts(x), private-content/*.pdf (13 new), History/*.

**Verified:** `npx tsc --noEmit` clean; `npm run lint` clean; `npm run build` OK (66 static pages, 15 program pages). Local `next start` with the lead webhook disabled and a throwaway session secret: all 15 brochures return 401 without a session and the exact PDF (byte size, %PDF) with one; unknown slug and the paused Game Development brochure 404; PDFs not reachable from any public path; every new course page returns 200 with title "X Course in Nashik", Key Facts, brochure button, disclaimer, valid JSON-LD (courseMode onsite+online, workload P7M etc., no `offers`), no price/EMI/GST words (strict regex, also on /programs, /, /llms.txt); sitemap and llms.txt list all 13; /programs says "Showing 15 of 15".

**NOT verified:** anything visual (no browser tools by user rule): card/hero/filters/mobile layout, the access dialog showing the course name and the real download in a browser; no real lead was sent to the Sheet (webhook disabled on purpose) so the "Courses" interest value and the `lead-activity` row for a software brochure are untested end to end. HawkScan could not run: no `hawk` CLI, no API key, no `stackhawk.yml`. Course-page text accuracy was checked against the brochures by me only; the owner has not proofread it.

**Open/next:** HISTORY section 9 (price on site?, stale pricing xlsx, popup/nav/hero inclusion, course images, stale Game Development copy, hosting size).

**Commit:** the commit that contains this entry (see `git log`), pushed to `origin main`.
