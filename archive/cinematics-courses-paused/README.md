# Unity and Unreal Cinematics & Environments: paused (2026-12-11)

The owner asked for these two courses to be removed from the catalogue "at the moment". Nothing was deleted; to bring them back:

1. Paste the two records from `courses.ts.txt` at the end of `SOFTWARE_COURSES` in `src/data/software-courses.ts`, and add their two `IMAGE_ALT` lines:
   - `unity-cinematics-and-environments-course-nashik`: "A cinematic game scene of a soldier running across a field as explosions go off"
   - `unreal-cinematics-and-environments-course-nashik`: "A lush, forested mountain landscape rendered in a real-time engine"
2. Move `brochures/*.pdf` back to `private-content/` and `covers/*.jpg` back to `public/courses/`.
3. Category: rename "Game Engines" back to "Game Engines & Cinematics" (name and description in `SOFTWARE_CATEGORIES`; the slug never changed).
4. `src/data/compare.ts`: re-add `unreal-cinematics-and-environments-course-nashik: "light"` and `unity-cinematics-and-environments-course-nashik: "none"` to `CODE_LEVEL`, the goal `{ id: "cinematics", label: "Make cinematic worlds, no code", slugs: [both] }` to `COMPARE_GOALS`, and the preset "Unity vs Unreal cinematics" to `COMPARE_PRESETS`.
5. `src/data/quiz.ts`: re-add the option `{ goal: "cinematics", label: "Cinematic worlds and film scenes", because: "You want to build and film cinematic worlds" }` after the "games" option in the first question, and the archetype `cinematics: { name: "The World Builder", line: "You see whole scenes and the camera moving through them." }`. Note that quiz links (`?quiz=a-b-c-d`) store the option's position, so adding the option back shifts the AI and Marketing positions by one.
6. `next.config.ts`: remove the two 307 redirects for these slugs.
7. `scripts/quiz-logic.check.ts`: the "no-code gamer" check can go back to expecting a Cinematics course first.
8. Update the "11"/"13" counts in the comments, `History/HISTORY.md` and run tsc, lint and build.
