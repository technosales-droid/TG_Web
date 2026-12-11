# archive/

Things that are NOT part of the website any more, kept (in git) so nothing is lost. Nothing here is served, compiled
or deployed: `archive/` is outside `public/` and `src/`, and `tsconfig.json` excludes it. Code is stored as `.txt` on
purpose so the TypeScript build never sees it.

## game-development-paused/
The old combined **Game Development Professional Program** (and its six studio courses): paused 2026-11-26, archived
2026-12-10 when the single Unity / Unreal game courses went live. Contents:
- `course-details.gd-curriculum.ts.txt`: the 7-semester curriculum + helpers (`gdSemester`, `gdModule`, `GD_CURRICULUM`).
- `course-details.gd-override.ts.txt`: its entry in `OVERRIDES` (src/data/course-details.ts).
- `course-details.gd-studios.ts.txt`: the six studio entries (Unity, Unreal, Game Art, Game Design, Animation & VFX, AI for Games).
- `business-facts.gd-facts.ts.txt`, `program-faqs.gd-faq.ts.txt`, `course-promotions.gd-messages.ts.txt`, `program-page.gd-seo-copy.ts.txt`.
- `brochure-game-development.pdf`: its old brochure.
To restore: paste each block back where its header says, re-add the program to `PROGRAM_CATEGORIES` (src/data/programs.ts;
see git history before d6ae562 for the old category object), `BROCHURE_CONTENT` (src/server/gated-content.ts) and move the PDF back
to `private-content/`, and remove the `/programs/game-development-course-nashik` redirect in next.config.ts.
The legacy catalogue chain (`src/data/course-catalogue.ts`, `catalogue.ts`, `future-catalogue.ts`) still holds the GD course
records because the (switched-off) Projects/Resources validation reads them; it is not served.

## unused-assets/
Files nothing referenced, taken out of `public/` (they were being shipped to every visitor's server for nothing):
`hero-video.mp4` (the homepage hero now uses a YouTube card), `programs-game-development.mp4`, `programs-gamedesign-studio.mp4`
(git-ignored, local only), `programs-3d-animation.jpg`, `programs-ai-ml.jpg`. Put one back in `public/` to use it.

## proposed-courses.ts.txt
An unused file of earlier course ideas (no consumer in the code): archived, not deleted.

## course-covers-site-photos/
Alternative course covers made from the site's own photos (`public/brand/course-tg-*.png`) for Unity Game Development,
Unreal Engine Game Development, Autodesk Maya and Blender. Used briefly on 2026-12-10, then reverted to the brochure photos at the
owner's request. Copy one over `public/courses/<name>.jpg` (and update its alt text in `src/data/software-courses.ts`) to use it again.

## Cinematics courses paused (2026-12-11)
Unity and Unreal Cinematics & Environments (records, brochures, covers) are in `cinematics-courses-paused/`, with restore steps in its README.
