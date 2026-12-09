// The Programs page discovery model: exactly the three real top-level programs Techno Gurukul
// currently offers, each with its real offerings. This does not replace `catalogue.ts` (still the
// validated source of truth for course content, used elsewhere); it's a purpose-built, admin-panel-
// ready shape for this one page: Program -> Offering[], with no "coming soon" concept surfaced.
//
// Game Development offerings are pulled live from COURSE_CATALOGUE by slug, so this page always
// reflects the real, validated course data rather than a second copy of it. Digital Marketing and
// the AI Program are hand-written below, since both are modelled as a Program (not a Course) in
// catalogue.ts.
import { AI_PROGRAM_HREF, AI_PROGRAM_SLUG, DM_PROGRAM_HREF, DM_PROGRAM_SLUG } from "@/lib/program-routes";
import { SOFTWARE_CATEGORIES, SOFTWARE_COURSES, type SoftwareCourse } from "./software-courses";

export interface OfferingImage {
  src: string | null;
  alt: string;
}

export interface Offering {
  id: string;
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  duration?: string;
  mode?: string;
  location?: string;
  tags: string[];
  tools?: string[];
  href: string;
  image: OfferingImage;
  /** Kept for future admin-panel use. Every offering on this page is "active" today. */
  status: "active";
  flagship?: boolean;
}

export interface ProgramCategory {
  id: string;
  slug: string;
  name: string;
  description: string;
  offerings: Offering[];
}

const DIGITAL_MARKETING_OFFERING: Offering = {
  id: DM_PROGRAM_SLUG,
  slug: DM_PROGRAM_SLUG,
  title: "Digital Marketing Professional Program",
  subtitle: "SEO, Social Media & Performance Marketing",
  description:
    "A complete, practical digital marketing learning program covering strategy, content, SEO, advertising, analytics and AI.",
  duration: "3–3.5 Months",
  mode: "Offline / In-Person",
  location: "Nashik, Maharashtra",
  tags: ["Marketing", "SEO", "Social Media", "Performance Marketing", "AI"],
  href: DM_PROGRAM_HREF,
  image: { src: "/brand/course-tg-digital-marketing.png", alt: "A phone held up surrounded by digital marketing icons: content, email, ads and analytics" },
  status: "active",
  flagship: false,
};

const AI_PROGRAM_OFFERING: Offering = {
  id: AI_PROGRAM_SLUG,
  slug: AI_PROGRAM_SLUG,
  title: "Complete Applied AI Program",
  subtitle: "Generative AI, Automation & Agentic Development",
  description:
    "A 3.5-month course to understand AI, create with it and build useful AI-powered experiences and workflows -- from prompting and Claude through image, video, voice, website and automation work to agentic AI development.",
  duration: "3.5 Months",
  mode: "Offline / In-Person",
  location: "Nashik, Maharashtra",
  tags: ["AI", "Generative AI", "Automation", "Claude", "Agentic AI"],
  href: AI_PROGRAM_HREF,
  image: { src: "/brand/course-tg-ai-program.png", alt: "A robotic hand and a human hand reaching toward each other, with an AI chip between their fingertips" },
  status: "active",
  flagship: true,
};

// A single-software course as a catalogue card (see software-courses.ts). No course photo exists yet, so the card
// uses its category's icon + gradient, the same honest fallback other imageless programs get.
const softwareOffering = (c: SoftwareCourse): Offering => ({
  id: c.slug,
  slug: c.slug,
  title: c.title,
  subtitle: c.subtitle,
  description: c.description,
  duration: c.duration,
  mode: "Online or Offline",
  location: "Nashik, Maharashtra",
  tags: c.tags,
  tools: c.tools,
  href: `/programs/${c.slug}`,
  image: { src: null, alt: "" },
  status: "active",
});

export const PROGRAM_CATEGORIES: ProgramCategory[] = [
  {
    id: "ai-program",
    slug: "ai-program",
    name: "AI Program",
    description: "Practical, in-person training in generative AI, creative AI tools, automation and agentic AI development.",
    offerings: [AI_PROGRAM_OFFERING],
  },
  {
    id: "digital-marketing",
    slug: "digital-marketing",
    name: "Digital Marketing",
    description: "Practical, in-person digital marketing training covering strategy through to execution.",
    offerings: [DIGITAL_MARKETING_OFFERING],
  },
  ...SOFTWARE_CATEGORIES.map((cat) => ({
    id: cat.slug,
    slug: cat.slug,
    name: cat.name,
    description: cat.description,
    offerings: SOFTWARE_COURSES.filter((c) => c.categorySlug === cat.slug).map(softwareOffering),
  })),
  // TEMPORARY: the "game-development" category (Game Development Professional Program) is paused -- admissions
  // closed, brochure withdrawn. Removing it here is what actually hides it from /programs (ALL_OFFERINGS below)
  // and, downstream, from generateStaticParams (programs/[slug]/page.tsx), sitemap.ts, llms.txt and
  // course-promotions.ts, all of which derive from COURSE_DETAILS, which derives from ALL_OFFERINGS. To restore:
  // put this category back (its old shape is in git history/the commit that removed it) and remove the
  // matching redirect in next.config.ts plus the other changes that same commit made.
];

export const ALL_OFFERINGS: (Offering & { category: string; categorySlug: string })[] = PROGRAM_CATEGORIES.flatMap(
  (category) => category.offerings.map((offering) => ({ ...offering, category: category.name, categorySlug: category.slug }))
);
