// Everything the "Which course?" page shows, built from the same course data as every other page (programs.ts,
// software-courses.ts, business-facts.ts), so a fact here can never disagree with its course page. Plain data, safe to
// import in the browser.
import { PROGRAM_FACTS } from "./business-facts";
import { ALL_OFFERINGS } from "./programs";
import { getSoftwareCourse } from "./software-courses";
import { AI_PROGRAM_SLUG, DM_PROGRAM_SLUG } from "@/lib/program-routes";

export interface CompareCourse {
  slug: string;
  title: string;
  href: string;
  category: string;
  categorySlug: string;
  subtitle: string;
  image: { src: string | null; alt: string };
  duration: string;
  mode: string;
  /** "32 live lectures of 2 hours", or "" when the program does not state it. */
  sessions: string;
  /** "10 levels" / "6 stages" / "18 modules". */
  structure: string;
  projects: string;
  tools: string;
  /** What an Online student needs to run it, from the course's own requirements; "" when not stated. */
  computer: string;
  /** Whether the software itself costs extra, as the course states it; "" when not stated. */
  software: string;
  /** Length in months (the first number of `duration`), for matching against how long someone wants to study. */
  months: number;
  /** How much programming the course involves, from its own description: C# / Blueprint + C++ ("heavy"), "almost no code"
   * ("light"), "no code" ("none"). "" for courses where code is not a feature. */
  code: "" | "heavy" | "light" | "none";
  /** True when the course's own requirements ask for 32 GB RAM (Online students; Offline students use institute PCs). */
  strongPc: boolean;
}

const CODE_LEVEL: Record<string, CompareCourse["code"]> = {
  "unity-game-development-course-nashik": "heavy",
  "unreal-engine-game-development-course-nashik": "heavy",
  "unreal-cinematics-and-environments-course-nashik": "light",
  "unity-cinematics-and-environments-course-nashik": "none",
};

const cap = (s: string) => (s ? s.charAt(0).toUpperCase() + s.slice(1) : s);

export const COMPARE_COURSES: CompareCourse[] = ALL_OFFERINGS.map((o) => {
  const f = PROGRAM_FACTS[o.slug];
  const sw = getSoftwareCourse(o.slug);
  return {
    slug: o.slug,
    title: o.title,
    href: o.href,
    category: o.category,
    categorySlug: o.categorySlug,
    subtitle: o.subtitle ?? "",
    image: o.image,
    duration: o.duration ?? "",
    mode: o.mode ?? "",
    sessions: f?.sessions ?? "",
    structure: f ? (f.topicCount === null ? `${f.moduleCount} ${f.moduleLabel ?? "modules"}` : `${f.moduleCount} modules`) : "",
    projects: f ? cap(f.projectsLabel) : "",
    tools: sw ? sw.tools.join(", ") : "",
    computer: sw ? cap(sw.requirements[0].replace(/ \(Online students\).*$/, "").replace(/^A laptop or PC (that can run [^:]+: |with )/, "")) : "",
    software: sw ? sw.requirements[1] ?? "" : "",
    months: parseFloat(o.duration ?? "") || 0,
    code: CODE_LEVEL[o.slug] ?? "",
    strongPc: sw ? /\b32 GB\b/.test(sw.requirements[0]) : false,
  };
});

export const getCompareCourse = (slug: string) => COMPARE_COURSES.find((c) => c.slug === slug);

/** "What do you want to do?" -> the courses that teach it. Only a grouping of existing courses. */
export const COMPARE_GOALS: { id: string; label: string; slugs: string[] }[] = [
  { id: "edit", label: "Edit videos and films", slugs: ["adobe-premiere-pro-course-nashik", "davinci-resolve-course-nashik"] },
  { id: "motion", label: "Motion graphics and VFX", slugs: ["adobe-after-effects-course-nashik", "davinci-resolve-course-nashik"] },
  { id: "design", label: "Design logos, posters and UI", slugs: ["adobe-photoshop-course-nashik", "adobe-illustrator-course-nashik"] },
  { id: "3d", label: "Model and animate in 3D", slugs: ["autodesk-maya-course-nashik", "blender-course-nashik"] },
  { id: "texture", label: "Texture, light and present 3D", slugs: ["substance-3d-painter-course-nashik", "marmoset-toolbag-course-nashik"] },
  { id: "games", label: "Build games", slugs: ["unity-game-development-course-nashik", "unreal-engine-game-development-course-nashik"] },
  { id: "cinematics", label: "Make cinematic worlds, no code", slugs: ["unity-cinematics-and-environments-course-nashik", "unreal-cinematics-and-environments-course-nashik"] },
  { id: "ai", label: "Use AI", slugs: [AI_PROGRAM_SLUG] },
  { id: "marketing", label: "Market online", slugs: [DM_PROGRAM_SLUG] },
];

/** One-click pairs people usually weigh against each other. */
export const COMPARE_PRESETS: { label: string; slugs: string[] }[] = [
  { label: "Unity vs Unreal", slugs: ["unity-game-development-course-nashik", "unreal-engine-game-development-course-nashik"] },
  { label: "Maya vs Blender", slugs: ["autodesk-maya-course-nashik", "blender-course-nashik"] },
  { label: "Photoshop vs Illustrator", slugs: ["adobe-photoshop-course-nashik", "adobe-illustrator-course-nashik"] },
  { label: "Premiere Pro vs DaVinci Resolve", slugs: ["adobe-premiere-pro-course-nashik", "davinci-resolve-course-nashik"] },
  { label: "Unity vs Unreal cinematics", slugs: ["unity-cinematics-and-environments-course-nashik", "unreal-cinematics-and-environments-course-nashik"] },
];

export const MAX_COMPARE = 3;
