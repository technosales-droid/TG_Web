// Checks the Course Quest scoring (src/data/quiz.ts). Run: npx tsx --tsconfig tsconfig.json scripts/quiz-logic.check.ts
import { QUIZ, scoreQuiz, encodeAnswers, decodeAnswers } from "../src/data/quiz";
let bad = 0; const check = (ok: boolean, m: string) => { if (!ok) { bad++; console.log("FAIL", m); } else console.log("ok  ", m); };
const idx = (qi: number, key: string) => QUIZ[qi].options.findIndex((o) => (o.key ?? o.goal) === key);
const run = (g: string, c: string, t: string, p: string) => scoreQuiz([idx(0, g), idx(1, c), idx(2, t), idx(3, p)])!;
const show = (n: string, r: ReturnType<typeof run>) => console.log(n.padEnd(38), r.archetype.name.padEnd(20), r.matches.map((m) => `${m.course.title} ${m.score}/${m.pct}%`).join(" | "));
let r = run("games", "love", "long", "strong"); show("games love long strong", r);
check(["Unity Game Development", "Unreal Engine Game Development"].includes(r.matches[0].course.title), "games lover -> a game engine course first");
r = run("games", "none", "any", "regular"); show("games no-code any regular", r);
check(r.matches[0].course.title.includes("Cinematics") && r.matches.some((m) => m.cautions.some((c) => /coding/.test(c))), "no-code gamer: cinematics first, coding caution shown on game course");
r = run("edit", "little", "short", "regular"); show("edit short regular", r);
check(r.matches[0].course.title === "DaVinci Resolve", "short video editing -> DaVinci (3 months)");
r = run("edit", "little", "medium", "regular"); show("edit medium regular", r);
check(r.matches[0].course.title === "Adobe Premiere Pro", "medium video editing -> Premiere Pro (7 months)");
r = run("ai", "love", "short", "unsure"); show("ai", r);
check(r.matches[0].course.title.includes("AI"), "AI goal -> AI program");
r = run("marketing", "none", "short", "regular"); show("marketing", r);
check(r.matches[0].course.title.includes("Digital Marketing"), "marketing goal -> Digital Marketing");
r = run("3d", "none", "long", "regular"); show("3d long regular", r);
check(["Autodesk Maya", "Blender"].includes(r.matches[0].course.title) && r.matches[0].cautions.some((c) => /powerful PC/.test(c)), "3D long: Maya/Blender with powerful-PC caution on a regular laptop");
r = run("3d", "none", "long", "institute"); check(r.matches[0].reasons.some((x) => /institute/.test(x)), "institute PCs reason shown");
check(r.matches.length >= 2 && r.matches.every((m) => m.pct >= 5 && m.pct <= 99), "matches present, pct in range");
r = run("ai", "love", "short", "unsure"); check(r.matches.length === 1 && r.matches[0].pct >= 90, "AI goal -> exactly one relevant course, near-perfect fit (no filler)");
r = run("games", "love", "long", "strong"); check(r.matches[0].pct >= 95, "perfect-fit games answers -> >=95%");
r = run("edit", "little", "short", "regular"); check(r.matches.every((m) => /DaVinci|Premiere|After Effects|Photoshop|Illustrator/.test(m.course.title)), "no unrelated courses (e.g. Marmoset) in a video result");
// every goal x every combo returns a full result with unique courses
let n = 0; for (let a = 0; a < QUIZ[0].options.length; a++) for (let b = 0; b < 3; b++) for (let c = 0; c < 4; c++) for (let d = 0; d < 4; d++) { const x = scoreQuiz([a, b, c, d]); n++; if (!x || x.matches.length < 1 || x.matches.length > 3 || new Set(x.matches.map((m) => m.course.slug)).size !== x.matches.length) { bad++; console.log("FAIL combo", a, b, c, d); } }
console.log("combos tested:", n);
check(decodeAnswers("5-0-1-2")?.join() === "5,0,1,2" && decodeAnswers("9-0-0-0") === null && decodeAnswers("x") === null && decodeAnswers(encodeAnswers([1, 2, 3, 0]))?.length === 4, "url token round trip + validation");
check(scoreQuiz([0, 0, 0]) === null, "short answers -> null");
console.log(bad ? bad + " FAILURES" : "ALL QUIZ LOGIC CHECKS PASSED");
