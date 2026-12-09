# CHANGELOG (append-only, newest first)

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
