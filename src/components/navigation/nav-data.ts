import { LEARNING_PROJECTS_RESOURCES_ENABLED } from "@/lib/feature-flags";
import { AI_PROGRAM_HREF, DM_PROGRAM_HREF } from "@/lib/program-routes";
import { SOFTWARE_CATEGORIES, SOFTWARE_COURSES, softwareImage } from "@/data/software-courses";

export interface NavLink {
  label: string;
  href: string;
}

export interface ProgramLink extends NavLink {
  tagline: string;
  /** Null when there's no real photography yet; the nav tile renders an icon + gradient fallback instead. */
  image: string | null;
  /** Shown as the small uppercase label on the tile (e.g. "Digital Marketing"). */
  eyebrow: string;
}

// The AI Program is Techno Gurukul's signature course, so it takes the large "flagship" tile in the Programs
// menu; Digital Marketing is a real, available course, shown as a secondary tile.
export const SIGNATURE_PROGRAM: ProgramLink = {
  label: "AI Course",
  href: AI_PROGRAM_HREF,
  tagline: "Generative AI, Automation & Agentic Development",
  image: "/brand/course-tg-ai-program.png",
  eyebrow: "AI Program",
};

// TEMPORARY: the Game Development Course tile was removed -- the course is paused (admissions closed, brochure
// withdrawn). Restore by putting its tile object back here (see git history for this commit).
export const SECONDARY_PROGRAMS: ProgramLink[] = [
  {
    label: "Digital Marketing Course",
    href: DM_PROGRAM_HREF,
    tagline: "SEO, Social Media & Performance Marketing",
    image: "/brand/course-tg-digital-marketing.png",
    eyebrow: "Digital Marketing",
  },
];

export interface MenuCourse {
  label: string;
  href: string;
  /** e.g. "7 Months". */
  meta: string;
  image: string;
  alt: string;
}

export interface MenuGroup {
  title: string;
  /** The Programs page filtered to this group. */
  href: string;
  courses: MenuCourse[];
}

// The single-software courses, grouped as on the Programs page: the Programs menu and the mobile menu list them,
// and the footer links each group. Built from software-courses.ts, so a new course appears here by itself.
export const SOFTWARE_MENU_GROUPS: MenuGroup[] = SOFTWARE_CATEGORIES.map((cat) => ({
  title: cat.name,
  href: `/programs?category=${cat.slug}`,
  courses: SOFTWARE_COURSES.filter((c) => c.categorySlug === cat.slug).map((c) => ({
    label: c.title,
    href: `/programs/${c.slug}`,
    meta: c.duration,
    image: softwareImage(c).src,
    alt: softwareImage(c).alt,
  })),
}));

/** The course finder and side-by-side comparison. */
export const COMPARE_LINK: NavLink = { label: "Find Your Course", href: "/compare-courses#quest" };

export const LEARNING_LINKS: NavLink[] = LEARNING_PROJECTS_RESOURCES_ENABLED
  ? [
      { label: "Projects", href: "/learning/projects" },
      { label: "Resources", href: "/learning/resources" },
    ]
  : [];


export const ABOUT_LINKS: NavLink[] = [{ label: "About Techno Gurukul", href: "/about" }];

export const CTA_LINK: NavLink = { label: "Enquire Now", href: "/contact" };
