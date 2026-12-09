// The site's currently enrollable programs, with the real routes, imagery and copy also used
// in the homepage programs marquee and the Programs page hero. Single source of truth so both
// stay in sync; do not duplicate this list elsewhere.
//
// `video` is optional: the Programs page hero plays it (muted, looped, 16:9 source expected) in
// place of `image` when set. `image` may be null for a program with no real photo/video yet, in
// that case the hero falls back to an icon + gradient treatment (`visual`) instead of a photo, the
// same honest fallback the /programs catalogue cards already use for programs with no image.
import { INTERESTS, type Interest } from "@/lib/access";
import { AI_PROGRAM_HREF, DM_PROGRAM_HREF } from "@/lib/program-routes";
import { SOFTWARE_COURSES, softwareCategoryName, softwareImage } from "./software-courses";

export interface ActiveProgram {
  category: string;
  title: string;
  description: string;
  outcome: string;
  href: string;
  image: string | null;
  video: string | null;
  alt: string;
  visual?: { tone: "blue" | "sky" | "navy"; icon: "layers" | "pen-tool" | "boxes" };
}

export const ACTIVE_PROGRAMS: ActiveProgram[] = [
  {
    category: "Artificial Intelligence",
    title: "AI Program",
    description:
      "Understand generative AI, get fluent with Claude and ChatGPT, create images, video, voice and music, build an AI-assisted website and design automations and AI agents.",
    outcome: "Understand. Create. Automate. Build.",
    href: AI_PROGRAM_HREF,
    image: "/brand/course-tg-ai-program.png",
    video: null,
    alt: "A robotic hand and a human hand reaching toward each other, with an AI chip between their fingertips",
    visual: { tone: "navy", icon: "boxes" },
  },
  {
    category: "Digital & Marketing",
    title: "Digital Marketing",
    description:
      "Build practical skills across digital marketing, content, campaigns, audience understanding and measurable digital work.",
    outcome: "Learn. Execute. Measure. Grow.",
    href: DM_PROGRAM_HREF,
    image: "/brand/programs-digital-marketing.jpg",
    video: "/brand/programs-digital-marketing.mp4",
    alt: "A laptop showing a digital marketing strategy breakdown beside matching handwritten notes",
  },
  // The single-software courses (software-courses.ts) join the Programs hero rotation and the WhatsApp pre-fill text.
  // The old combined "Game Development Professional Program" is archived, see archive/game-development-paused/.
  ...SOFTWARE_COURSES.map(
    (c): ActiveProgram => ({
      category: softwareCategoryName(c),
      title: c.title,
      description: c.description,
      outcome: c.subtitle,
      href: `/programs/${c.slug}`,
      image: softwareImage(c).src,
      video: null,
      alt: softwareImage(c).alt,
    })
  ),
];

/** A course whose brochure can be downloaded: `name` is what the visitor sees ("Adobe After Effects"), `interest` is the
 * fixed access-form option recorded for the lead (the server only accepts values from INTERESTS). */
export interface BrochureTarget {
  name: string;
  interest: Interest;
}

/** The brochure target for `href`, or null when the course has no brochure on file, in which case no brochure or
 * interest-gated action should be offered for it. The AI Program and Digital Marketing are their own Interest options;
 * every single-software course is recorded as "Courses" (its exact name is logged with the download itself). */
export function brochureCourseFor(href: string): BrochureTarget | null {
  const title = ACTIVE_PROGRAMS.find((p) => p.href === href)?.title;
  if (title && (INTERESTS as readonly string[]).includes(title)) return { name: title, interest: title as Interest };
  const software = SOFTWARE_COURSES.find((c) => `/programs/${c.slug}` === href);
  return software ? { name: software.title, interest: "Courses" } : null;
}
