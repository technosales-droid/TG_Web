// Copy for the course promotion popup (components/promotions/course-promotion-popup.tsx).
//
// Courses, titles, images and links come from COURSE_DETAILS, so a promotion can only ever point at a real, routable
// course page. This file adds only the messages: add several per course to vary the copy. A course with no entry here
// still gets promoted, using its own catalogue description. Keep every line truthful: no counts, ratings, discounts,
// deadlines, scarcity or testimonials.
import { COURSE_DETAILS } from "./course-details";
import { AI_PROGRAM_SLUG, DM_PROGRAM_SLUG } from "@/lib/program-routes";
import { SOFTWARE_COURSES, type SoftwareCourse } from "./software-courses";

export interface PromotionMessage {
  headline: string;
  description: string;
  /** Defaults to "Explore <course name>". */
  ctaLabel?: string;
}

export interface CoursePromotion {
  courseId: string;
  courseName: string;
  category: string;
  image: { src: string; alt: string } | null;
  href: string;
  /** Alternative copy for the same course; the popup shows one, chosen at random. */
  messages: PromotionMessage[];
}

// Two truthful lines per software course, built only from its own facts (duration, projects, topic line).
const softwareMessages = (c: SoftwareCourse): PromotionMessage[] => [
  {
    headline: `Learn ${c.title}, start to finish.`,
    description: `${c.subtitle}. ${c.duration} with ${c.projectsLabel}, online or offline.`,
    ctaLabel: `Explore ${c.title}`,
  },
  {
    headline: "Build work you can show.",
    description: `Your ${c.title} projects: ${c.projects.slice(0, 3).map((p) => p.title.replace(/^(A|An) /, "").toLowerCase()).join(", ")}.`,
    ctaLabel: `Explore ${c.title}`,
  },
];

const MESSAGES: Record<string, PromotionMessage[]> = {
  ...Object.fromEntries(SOFTWARE_COURSES.map((c) => [c.slug, softwareMessages(c)])),
  [AI_PROGRAM_SLUG]: [
    { headline: "Build with AI, not just use it.", description: "Go from prompting to creating images, video, voice, websites and automations, hands-on.", ctaLabel: "Explore the AI Program" },
    { headline: "A portfolio across every AI medium.", description: "Nine modules covering generative AI, Claude, creative media, websites, automation and AI agents." },
  ],
  [DM_PROGRAM_SLUG]: [
    { headline: "Your next campaign could start here.", description: "Learn digital marketing through practical projects, tools and real-world workflows.", ctaLabel: "Explore Digital Marketing" },
    { headline: "Build work you can show.", description: "Campaign projects that turn what you learn into portfolio-worthy work." },
    { headline: "Curious how brands get noticed?", description: "Explore SEO, social media and performance marketing, step by step." },
  ],
};

export const COURSE_PROMOTIONS: CoursePromotion[] = COURSE_DETAILS.map((c) => ({
  courseId: c.slug,
  courseName: c.title,
  category: c.category,
  image: c.heroImage ? { src: c.heroImage, alt: c.heroAlt } : null,
  href: `/programs/${c.slug}`,
  messages: MESSAGES[c.slug] ?? [{ headline: c.title, description: c.description }],
}));
