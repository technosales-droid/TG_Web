// The "Course Quest" quiz: four questions, a scored match, and the reasons behind it. Pure logic over COMPARE_COURSES, so
// every number and sentence the result shows comes from the course's own data (duration, code level, PC requirement).
// The scoring is deliberately simple and explainable: a visitor can see exactly why a course was suggested.
import { COMPARE_COURSES, COMPARE_GOALS, type CompareCourse } from "./compare";

export interface QuizOption {
  label: string;
  /** Short sentence used in the "why this fits" list. */
  because?: string;
  /** Question 1 only: the goal this option points at (an id from COMPARE_GOALS). */
  goal?: string;
  /** Questions 2 to 4: a key the scoring below understands. */
  key?: string;
}
export interface QuizQuestion {
  id: "interest" | "code" | "time" | "pc";
  title: string;
  hint: string;
  options: QuizOption[];
}

export const QUIZ: QuizQuestion[] = [
  {
    id: "interest",
    title: "What would you love to spend your days making?",
    hint: "Pick the one that excites you most.",
    options: [
      { goal: "edit", label: "Videos, films and YouTube content", because: "You want to edit videos and films" },
      { goal: "motion", label: "Motion graphics, titles and visual effects", because: "You want to make motion graphics and VFX" },
      { goal: "design", label: "Posters, logos, and app or game screens", because: "You want to design logos, posters and screens" },
      { goal: "3d", label: "3D characters, props and animation", because: "You want to model and animate in 3D" },
      { goal: "texture", label: "Realistic textures and polished 3D renders", because: "You want to texture, light and present 3D work" },
      { goal: "games", label: "Games that people can play", because: "You want to build games" },
      { goal: "cinematics", label: "Cinematic worlds and film scenes", because: "You want to build and film cinematic worlds" },
      { goal: "ai", label: "AI tools, assistants and automation", because: "You want to build with AI" },
      { goal: "marketing", label: "Campaigns that bring customers to a business", because: "You want to market a business online" },
    ],
  },
  {
    id: "code",
    title: "How do you feel about coding?",
    hint: "Some courses use code, some use none at all.",
    options: [
      { key: "love", label: "I enjoy it" },
      { key: "little", label: "A little is fine" },
      { key: "none", label: "I would rather not code" },
    ],
  },
  {
    id: "time",
    title: "How long do you want to study?",
    hint: "Course lengths run from under 2 months to a year.",
    options: [
      { key: "short", label: "Quick: up to about 3 months" },
      { key: "medium", label: "Steady: 4 to 7 months" },
      { key: "long", label: "Deep: 9 to 12 months" },
      { key: "any", label: "Whatever it takes" },
    ],
  },
  {
    id: "pc",
    title: "What will you practise on?",
    hint: "A few courses need a powerful computer. Offline students use the institute's PCs.",
    options: [
      { key: "strong", label: "A powerful PC (32 GB RAM, strong graphics card)" },
      { key: "regular", label: "A regular laptop (about 16 GB RAM)" },
      { key: "institute", label: "The institute's PCs (Offline)" },
      { key: "unsure", label: "I am not sure yet" },
    ],
  },
];

/** A friendly label for what the visitor is "like", from their first answer. Flavour only: no claim about the course. */
export const ARCHETYPES: Record<string, { name: string; line: string }> = {
  edit: { name: "The Storyteller", line: "You think in cuts, pacing and moments." },
  motion: { name: "The Motion Maker", line: "You like things that move, pop and surprise." },
  design: { name: "The Visual Designer", line: "You notice shapes, colour and what makes something look right." },
  "3d": { name: "The 3D Artist", line: "You want to build characters and objects that feel real." },
  texture: { name: "The Detail Perfectionist", line: "You care about surfaces, light and the final polish." },
  games: { name: "The Game Builder", line: "You want people to play what you make." },
  cinematics: { name: "The World Builder", line: "You see whole scenes and the camera moving through them." },
  ai: { name: "The Automator", line: "You want to build things that think and work for you." },
  marketing: { name: "The Growth Builder", line: "You want ideas that reach real customers." },
};

export interface QuizMatch {
  course: CompareCourse;
  score: number;
  /** 0 to 99: the score as a share of the best a course could score for these answers. Shown as a bar, not a promise. */
  pct: number;
  reasons: string[];
  cautions: string[];
}
export interface QuizResult {
  archetype: { name: string; line: string };
  matches: QuizMatch[];
}

const MIN_ALSO_FIT = 30;

/** Scores the courses that are relevant to the visitor's goal (the goal's own courses, plus their siblings in the same group)
 * for a set of answers (one option index per question), and returns the best up to three. A course that has nothing to do
 * with the goal is never suggested just because its length or computer needs happen to suit. */
export function scoreQuiz(answers: number[]): QuizResult | null {
  if (answers.length !== QUIZ.length) return null;
  const opts = QUIZ.map((q, i) => q.options[answers[i]]);
  if (opts.some((o) => !o)) return null;
  const [interest, code, time, pc] = opts;
  const goal = COMPARE_GOALS.find((g) => g.id === interest.goal);
  if (!goal) return null;
  const goalCategories = new Set(COMPARE_COURSES.filter((c) => goal.slugs.includes(c.slug)).map((c) => c.categorySlug));

  const matches: QuizMatch[] = [];
  for (const course of COMPARE_COURSES) {
    const inGoal = goal.slugs.includes(course.slug);
    if (!inGoal && !goalCategories.has(course.categorySlug)) continue;
    let score = 0;
    let best = 0; // the most this course could score for these answers, so the fit reads "how much of what you want it covers"
    const reasons: string[] = [];
    const cautions: string[] = [];

    if (inGoal) {
      score += 10;
      if (interest.because) reasons.push(interest.because);
    } else score += 2; // a sibling in the same group: worth showing if nothing closer exists
    best += 10;

    if (course.code) {
      const table: Record<string, Record<string, number>> = {
        love: { heavy: 4, light: 1, none: 0 },
        little: { heavy: 1, light: 2, none: 2 },
        none: { heavy: -5, light: 2, none: 3 },
      };
      score += table[code.key ?? "little"]?.[course.code] ?? 0;
      best += 4;
      if (course.code === "heavy") (code.key === "none" ? cautions : reasons).push(code.key === "none" ? "This course involves real coding" : code.key === "love" ? "It involves coding, which you enjoy" : "It involves some coding");
      if (course.code === "none" && code.key !== "love") reasons.push("It needs no coding");
      if (course.code === "light" && code.key !== "love") reasons.push("It needs almost no coding");
    }

    const m = course.months;
    if (m > 0 && time.key !== "any") {
      let t = 0;
      if (time.key === "short") t = m <= 3.5 ? 4 : m <= 5 ? 1 : -2;
      else if (time.key === "medium") t = m >= 4 && m <= 7 ? 4 : m < 4 ? 1 : -1;
      else if (time.key === "long") t = m >= 9 ? 4 : m >= 5 ? 1 : -1;
      score += t;
      best += 4;
      if (t >= 4) reasons.push(`${course.duration} fits the time you want`);
      if (t < 0) cautions.push(`It runs ${course.duration.toLowerCase()}, not quite the length you wanted`);
    }

    if (course.strongPc) {
      if (pc.key === "regular") {
        score -= 3;
        cautions.push("Online students need a powerful PC for this one; Offline students use the institute's PCs");
      } else if (pc.key === "institute") reasons.push("You will use the institute's PCs, so the hardware is covered");
    }

    matches.push({ course, score, pct: Math.max(5, Math.min(99, Math.round((100 * Math.max(0, score)) / best))), reasons, cautions });
  }

  matches.sort((a, b) => b.score - a.score || a.course.months - b.course.months);
  // Only real fits are suggested: the best course always, then up to two more that cover at least ~30% of what was asked.
  const shown = matches.filter((m, i) => i === 0 || m.pct >= MIN_ALSO_FIT).slice(0, 3);
  return { archetype: ARCHETYPES[interest.goal ?? ""] ?? ARCHETYPES.games, matches: shown };
}

/** Answers <-> a short URL token like "5-0-1-2", so a result can be shared and the Back button works. */
export const encodeAnswers = (answers: number[]) => answers.join("-");
export function decodeAnswers(token: string | null): number[] | null {
  if (!token || !/^\d(-\d){3}$/.test(token)) return null;
  const a = token.split("-").map(Number);
  return a.every((n, i) => n < QUIZ[i].options.length) ? a : null;
}
