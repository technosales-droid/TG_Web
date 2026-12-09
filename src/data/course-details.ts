// Course detail content for /programs/[slug]. ONE template renders every course from a record here.
//
// Adding a course = adding it to the catalogue (course-catalogue.ts / programs.ts) and, when there is more to say,
// an entry in OVERRIDES below. No component or page changes.
//
// Every course starts from its catalogue offering (title, description, duration, mode, tools, topics, image), so the two
// never disagree. OVERRIDES adds only what the repository's source documents state (Digital Marketing "What You Take
// Away", its 18 curriculum modules, and each game course's description restated as outcomes). Anything the sources do not
// state is left empty and the page shows a plain placeholder. Nothing here is a rating, review, price, salary,
// placement figure, learner count, certificate claim or partner.
import { DIGITAL_MARKETING_CURRICULUM } from "./course-catalogue";
import { ALL_OFFERINGS } from "./programs";
import { AI_PROGRAM_SLUG, DM_PROGRAM_SLUG } from "@/lib/program-routes";
import { PROGRAM_FACTS } from "./business-facts";
import { SOFTWARE_COURSES, SOFTWARE_HOW_IT_RUNS, SOFTWARE_HOW_IT_RUNS_GAMES, SOFTWARE_INCLUDES, type SoftwareCourse } from "./software-courses";

export interface CourseLesson {
  title: string;
  duration?: string;
  preview?: boolean;
}
export interface CourseModule {
  title: string;
  /** Shown when the individual lessons are not written yet. */
  summary?: string;
  /** A short caveat about the module (e.g. project selection depending on the candidate), shown under its topics. */
  note?: string;
  /** A plain one-line description of the module, shown as written (no "Skill development" label), for a course that
   * summarises each level instead of listing its topics. */
  blurb?: string;
  duration?: string;
  lessons: CourseLesson[];
}
export type IncludeIcon = "clock" | "mode" | "place" | "tools" | "projects" | "portfolio" | "practice";
export interface CourseReview {
  name: string;
  /** 1-5 */
  rating: number;
  date?: string;
  text: string;
}
export interface CourseDetail {
  slug: string;
  title: string;
  category: string;
  subtitle?: string;
  /** The source document's own positioning line, e.g. "2026 Curriculum | Job • Freelance • Agency Ready", shown
   * as a small badge under the hero title. Unset shows nothing. */
  programTagline?: string;
  /** Keyword-first H1 for search/AI (e.g. "Digital Marketing Course in Nashik"). Unset falls back to `title`.
   * When set, an extra "Professional Program" eyebrow badge renders above the H1 so the original program name
   * (still `title` everywhere else -- cards, breadcrumbs, JSON-LD) stays visible on the page too. */
  seoH1?: string;
  /** A 40-60 word, answer-first paragraph built only from published facts, written to be quoted verbatim by an
   * AI answer engine. Renders directly under the H1. Unset shows nothing (not every course needs one). */
  answerSummary?: string;
  description: string;
  heroImage: string | null;
  heroAlt: string;
  previewVideo?: string;
  /** Slug of a record in FACULTY (data/institute.ts). Unset shows "Instructor to be announced". */
  instructor?: { facultySlug: string };
  /** Only set when real ratings exist. */
  rating?: { value: number; count: number };
  /** Only set when a verified number exists. */
  students?: number;
  level?: string;
  duration?: string;
  learningMode?: string;
  location?: string;
  projectsCount?: number;
  certificate?: boolean;
  /** A short line, only when the source states it (e.g. batch size). */
  note?: string;
  /** Overrides the "What you'll learn" section's title, e.g. to "Career Outcomes" for a program whose source
   * document names it that instead. Unset keeps the default. */
  outcomesHeading?: string;
  learningOutcomes: string[];
  topics: string[];
  includes: { label: string; icon: IncludeIcon }[];
  curriculum: CourseModule[];
  /** Overrides the curriculum accordion's unit label, e.g. "Semester" instead of the default "Module". */
  curriculumUnitLabel?: string;
  requirements: string[];
  /** The source document's own opening philosophy/approach paragraph, if it has one. Prepended to the long description. */
  programPhilosophy?: string;
  /** Paragraphs of the long description. */
  longDescription: string[];
  /** The source document's own closing "what a graduate can do" paragraph, if it has one. Appended to the long description. */
  finalReadiness?: string;
  /** The source document's practical-learning breakdown (e.g. "60% Practical Execution") and the points under it. */
  practicalLearningModel?: { split: { label: string; percent: number }[]; points: string[] };
  /** Named capstone/live-project tracks, each with its own step sequence, e.g. "Strategy → Content → ... → Report". */
  liveProjects?: { title: string; sequence: string }[];
  /** Named project categories, each a short list of what students work with (rather than a single step sequence). */
  projectTracks?: { title: string; points: string[] }[];
  /** Specialization tracks a student can go deeper on, e.g. an engine choice. */
  specializationPaths?: { name: string; tagline: string; stack: string[] }[];
  /** Tools and technologies grouped by category, for a program with enough of them to need grouping. */
  toolsByCategory?: { category: string; items: string[] }[];
  /** Potential career directions/roles: always framed as possibilities, never guarantees. */
  careerDirections?: string[];
  /** A hedged, source-provided market salary range, e.g. "₹3–8 LPA". Only ever an indicative range with its
   * own caveat text, never a promise; omitted entirely for a course with no such source. */
  salaryNote?: string;
  /** What a graduate can show for it, e.g. the portfolio a program builds towards. */
  portfolioNote?: string;
  /** The site's own learning-journey stages (see AboutStages), restated with this program's own detail under each. */
  practicalLearningStages?: { title: string; text: string }[];
  /** A short trademark / non-affiliation line shown at the foot of the page (single-software courses). */
  disclaimer?: string;
  /** Slugs. Unset uses other courses in the same category. */
  relatedCourses?: string[];
  reviews: CourseReview[];
}

type Override = Partial<Omit<CourseDetail, "slug" | "title" | "category" | "description">>;

// Digital Marketing Professional Program, 2026 Curriculum: every string below is that source document's own
// wording, word-for-word (Program Philosophy, Career Outcomes, Practical Learning Model, Live Projects &
// Capstone, Final Student Readiness). Do not paraphrase, shorten or rewrite when editing.
const DM_PROGRAM_PHILOSOPHY =
  "The curriculum is not designed as a collection of disconnected tools or traditional 2018-style subjects. Students learn the complete digital marketing ecosystem through the journey: Understand → Plan → Create → Launch → Measure → Optimize → Sell → Scale.";

const DM_FINAL_READINESS =
  "By the end of the program, a student should be able to understand a business, identify its audience, create a basic digital strategy, manage social media, create content and creatives, build/manage a basic website or landing page, execute entry-level SEO and paid campaigns, generate and nurture leads, track results, prepare reports, communicate with clients and present a portfolio.";

// Complete Applied AI Program: 9 modules, adapted from Techno Gurukul's own "Complete Applied AI Curriculum"
// source document (Technogurukul_AI_Curriculum_Overview.pdf). Each module's SUBTOPICS bullets become its
// lessons and its BUILD OUTCOME paragraph becomes `summary`, word-for-word, the same pattern used for Game
// Development's semesters above. The source document itself caveats that tool names are examples, not fixed
// commitments ("Specific features, access and pricing can change; the batch will use suitable tools available
// at the time"), so no fee, batch date, instructor or certificate claim is made here -- those stay unset, same
// as every other program, until confirmed.
const aiModule = (title: string, topics: string[], buildOutcome: string): CourseModule => ({
  title,
  lessons: topics.map((t) => ({ title: t })),
  summary: buildOutcome,
});

const AI_CURRICULUM: CourseModule[] = [
  aiModule(
    "AI Foundations: Understand the tools, lead the work",
    ["How AI creates", "Prompting that works", "Quality and judgement", "Responsible use", "Practical workflows", "ChatGPT in practice"],
    "A personal AI playbook: reusable prompts, a checked research brief, a repeatable work/study workflow and a checklist for safe, reliable AI use."
  ),
  aiModule(
    "Claude Deep Dive: From capable assistant to build partner",
    ["Work with long context", "Projects and repeatable work", "Think, compare and structure", "Create and iterate", "Visual and file-based work", "Handoff to development"],
    "A Claude-powered project workspace with a reusable instruction set, an analyzed source pack, a polished deliverable and a development-ready product brief."
  ),
  aiModule(
    "Generative AI Studio: Concepts, content and creative direction",
    ["Brief to creative concept", "Prompt craft for media", "AI-assisted writing", "Creative quality control", "Creative production workflow", "Portfolio presentation"],
    "A campaign concept pack: creative brief, messaging, script/caption set, visual direction and a presentation-ready case study."
  ),
  aiModule(
    "Image Generation: Art-direct a visual world",
    ["Image prompting fundamentals", "Generate and refine", "Consistency across assets", "Applied visual formats", "Design review"],
    "A coordinated set of campaign visuals with a style board, selected variations, final crops and a short explanation of the art direction."
  ),
  aiModule(
    "Video Generation: Turn a story into a finished short",
    ["Story and pre-production", "Generate video scenes", "Continuity and control", "Edit the story", "Production practice"],
    "A finished short-form video with script, storyboard, generated/edited scenes, captions, sound mix and a second format or cut-down."
  ),
  aiModule(
    "Voice, Music & Song: Give your ideas a sound",
    ["Voiceover writing", "AI voice production", "Music for mood", "Song generation", "Audio finishing and rights"],
    "A narrated video or audio piece with a generated voiceover, plus an original music bed or song demo and a note on tool and rights checks."
  ),
  aiModule(
    "Website Creation: From idea to a polished online experience",
    ["Plan the experience", "Write and structure content", "Generate the site", "Responsive design and interaction", "Launch readiness", "Iterate from feedback"],
    "A responsive landing page or multi-section site with a clear offer, working navigation/forms or a reviewed preview, plus a short handover note."
  ),
  aiModule(
    "AI Automation: Connect tools and make work flow",
    ["Workflow thinking", "n8n foundations", "Make.com foundations", "AI in a workflow", "Connections and reliability", "Human approval"],
    "Two tested workflow automations, such as form-to-summary and enquiry-to-draft, with sample data, error handling and a human approval step."
  ),
  aiModule(
    "Agentic AI & Development: Build assistants that can act",
    [
      "What makes an agent",
      "Design the agent",
      "Knowledge assistants",
      "Tool use and connections",
      "Claude for agentic work",
      "Claude Code build lab",
      "Test and improve",
      "Capstone and presentation",
    ],
    "A demonstrated AI assistant or agentic workflow, test notes, a simple interface or workflow map, a project readme and a portfolio presentation. All practice uses simulated data; consequential actions stay under human control."
  ),
];

// A single-software course (software-courses.ts): each level as a one-line summary, never the full syllabus. Fees are
// deliberately absent; they are inside the gated brochure.
const softwareOverride = (c: SoftwareCourse): Override => ({
  seoH1: `${c.title} Course in Nashik`,
  note: "Choose Online or Offline: the lectures, assignments and projects are the same.",
  learningOutcomes: c.outcomes,
  projectsCount: c.projectCount,
  curriculumUnitLabel: c.unit,
  curriculum: c.levels.map((l) => ({ title: l.title, blurb: l.summary, lessons: [] })),
  projectTracks: c.projects,
  requirements: c.requirements,
  programPhilosophy: c.unit === "Stage" ? SOFTWARE_HOW_IT_RUNS_GAMES : SOFTWARE_HOW_IT_RUNS,
  includes: [
    { label: c.sessions, icon: "practice" },
    { label: SOFTWARE_INCLUDES[0], icon: "practice" },
    { label: `${c.projectsLabel.charAt(0).toUpperCase()}${c.projectsLabel.slice(1)} with mentor review`, icon: "projects" },
    { label: SOFTWARE_INCLUDES[1], icon: "tools" },
  ],
  disclaimer: c.trademark,
});

const SOFTWARE_OVERRIDES: Record<string, Override> = Object.fromEntries(SOFTWARE_COURSES.map((c) => [c.slug, softwareOverride(c)]));

const OVERRIDES: Record<string, Override> = {
  [DM_PROGRAM_SLUG]: {
    note: "Batch size is limited.",
    programTagline: "2026 Curriculum | Job • Freelance • Agency Ready",
    seoH1: "Digital Marketing Course in Nashik",
    answerSummary:
      `Techno Gurukul's Digital Marketing Course in Nashik is a 3–3.5 month, offline, project-based program covering SEO, social media, Google Ads, Meta Ads, content and analytics across 18 modules and 205 topics. Students work through ${PROGRAM_FACTS[DM_PROGRAM_SLUG].projectsLabel}, building real campaigns rather than studying theory alone, at its institute in Tilak Wadi, Nashik.`,
    outcomesHeading: "Career Outcomes",
    learningOutcomes: [
      "Job Ready: Digital Marketing Executive, Social Media Executive, SEO Executive, Performance Marketing Executive, Digital Marketing Associate and related entry-level roles.",
      "Freelance Ready: Ability to package and sell services such as social media, Meta Ads, Google Ads, SEO, content, websites/landing pages and lead generation.",
      "Agency Ready: Ability to understand niche selection, service packaging, pricing, proposals, client on boarding, execution, reporting and basic agency operations.",
    ],
    curriculum: DIGITAL_MARKETING_CURRICULUM.map((m) => ({
      title: m.title,
      lessons: m.topics.map((t) => ({ title: t })),
      ...(m.description !== m.title ? { note: m.description } : {}),
    })),
    includes: [
      { label: "Campaign projects that build portfolio-worthy work", icon: "portfolio" },
      { label: "Exposure to professional tools", icon: "tools" },
    ],
    programPhilosophy: DM_PROGRAM_PHILOSOPHY,
    finalReadiness: DM_FINAL_READINESS,
    liveProjects: [
      { title: "Project 1: Social Media", sequence: "Strategy → Content → Creatives → Reels → Reporting" },
      { title: "Project 2: SEO", sequence: "Keyword Research → Website Audit → Content → On-page Optimization → Search Console" },
      { title: "Project 3: Paid Ads", sequence: "Strategy → Meta Ads → Google Ads → Tracking → Optimization → Report" },
      {
        title: "Project 4: Complete Business Project",
        sequence: "Research → Strategy → Website/Landing Page → Social Media → Content → SEO → Meta Ads → Google Ads → WhatsApp/CRM → Analytics → Report",
      },
    ],
  },
  [AI_PROGRAM_SLUG]: {
    programTagline: "Complete Applied AI Program",
    seoH1: "AI Course in Nashik",
    answerSummary:
      `Techno Gurukul's AI Course in Nashik is a 3.5-month, offline, project-based program covering generative AI, Claude, image, video, voice and website creation, plus automation and agentic AI development, across 9 modules and 53 topics. Students complete ${PROGRAM_FACTS[AI_PROGRAM_SLUG].projectsLabel}, building a real, presentable AI portfolio at its institute in Tilak Wadi, Nashik.`,
    learningOutcomes: [
      "Generative AI & Prompting",
      "Claude for Research & Development",
      "Creative Content & Campaign Direction",
      "AI Image Generation",
      "AI Video Generation",
      "AI Voice, Music & Song",
      "AI-Assisted Website Creation",
      "Workflow Automation (n8n & Make.com)",
      "Agentic AI & Claude Code Development",
    ],
    curriculum: AI_CURRICULUM,
    includes: [
      { label: "A curated AI portfolio across media, web, automation and agents", icon: "portfolio" },
      { label: "Exposure to current AI and no-code tools", icon: "tools" },
    ],
    programPhilosophy:
      "Learn how generative AI works. Get fluent with ChatGPT and Claude. Create images, videos, voiceovers, music and web experiences. Then design automations and AI agents using tools such as n8n, Make.com and Claude Code.",
    finalReadiness:
      "At the end of the program, a learner has a curated portfolio of original media, an AI-enabled web experience, working workflow automations and a demonstrated AI assistant prototype, and has practised explaining the value of their work and presenting a mock service or product offer.",
    practicalLearningStages: [
      { title: "Understand", text: "Understand the brief behind each AI topic -- what the tool or technique is for -- before building with it." },
      { title: "Practise", text: "See a trainer demonstration, then work through guided exercises across prompting, creation and development tools." },
      { title: "Build", text: "Make an independent version of the task, applying the brief and the demonstration to original work." },
      { title: "Show", text: "Review the work against a checklist, then present what was built and what was learned." },
      {
        title: "Prepare",
        text: "Carry a portfolio of original media, a web experience, automations and an AI assistant prototype into the next step, whether that's further learning or a career.",
      },
    ],
    toolsByCategory: [
      { category: "AI Assistants", items: ["ChatGPT", "Claude", "Gemini"] },
      { category: "Image Generation", items: ["ChatGPT Image Generation", "Adobe Firefly", "Canva", "Ideogram"] },
      { category: "Video Generation", items: ["Google Flow", "Higgsfield", "Veo", "Runway", "Kling", "CapCut"] },
      { category: "Voice & Music", items: ["ElevenLabs", "Suno"] },
      { category: "Website Creation", items: ["Framer", "Lovable", "Replit", "Wix"] },
      { category: "Automation", items: ["n8n", "Make.com"] },
      { category: "Development", items: ["Claude Code"] },
    ],
    projectTracks: [
      { title: "AI Work Kit", points: ["Prompt library", "Source-checked research brief", "Claude project workspace"] },
      {
        title: "Creative Campaign",
        points: ["Original image collection", "Script/copy pack", "Short-form video", "Voiceover", "Original music/song sample"],
      },
      { title: "Digital Experience", points: ["Responsive website or landing page", "Reviewed content", "Tested paths"] },
      { title: "Workflow Automations", points: ["n8n and Make.com examples", "Error handling", "Human approval"] },
      { title: "AI Assistant Prototype", points: ["Knowledge or task assistant", "Appropriate workflow", "Development approach"] },
      { title: "Final Demonstration", points: ["Capstone walkthrough", "Project documentation", "Mock product/service pitch"] },
    ],
    portfolioNote:
      "By the end of the program, a learner has a portfolio spanning an AI work kit, a creative campaign, a digital experience, workflow automations and a demonstrated AI assistant prototype: real, presentable evidence of what they can build, not just what they have studied.",
  },
};

export const COURSE_DETAILS: CourseDetail[] = ALL_OFFERINGS.map((o) => {
  const ov = OVERRIDES[o.slug] ?? SOFTWARE_OVERRIDES[o.slug] ?? {};
  const tools = o.tools ?? [];
  const curriculum = ov.curriculum ?? [];
  const includes: CourseDetail["includes"] = [
    ...(o.duration ? [{ label: `${o.duration} of learning`, icon: "clock" as const }] : []),
    ...(o.mode ? [{ label: o.mode, icon: "mode" as const }] : []),
    ...(o.location ? [{ label: o.location, icon: "place" as const }] : []),
    ...(ov.includes ?? []),
  ];
  const longDescription = [
    ...(ov.programPhilosophy ? [ov.programPhilosophy] : []),
    o.description,
    ...(curriculum.length ? [`The curriculum covers ${curriculum.map((m) => m.title).join(", ")}.`] : []),
    ...(tools.length ? [`Tools and software: ${tools.join(", ")}.`] : []),
    ...(ov.finalReadiness ? [ov.finalReadiness] : []),
  ];
  return {
    slug: o.slug,
    title: o.title,
    category: o.category,
    subtitle: o.subtitle,
    description: o.description,
    heroImage: o.image.src,
    heroAlt: o.image.alt,
    duration: o.duration,
    learningMode: o.mode,
    location: o.location,
    learningOutcomes: [],
    topics: o.tags,
    curriculum,
    requirements: [],
    reviews: [],
    longDescription,
    ...ov,
    includes,
  };
});

export const getCourseDetail = (slug: string) => COURSE_DETAILS.find((c) => c.slug === slug);

/** Related programs: the ones named on the course, else the others in the same category. */
export function relatedOf(course: CourseDetail): CourseDetail[] {
  const named = course.relatedCourses?.map((s) => getCourseDetail(s)).filter((c): c is CourseDetail => Boolean(c));
  if (named?.length) return named;
  return COURSE_DETAILS.filter((c) => c.slug !== course.slug && c.category === course.category).slice(0, 3);
}
