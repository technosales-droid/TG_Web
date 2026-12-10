import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { cn } from "cn";
import { ACTIVE_PROGRAMS, type ActiveProgram } from "@/data/active-programs";
import { SOFTWARE_CATEGORIES, SOFTWARE_COURSES, softwareCategoryName, softwareImage } from "@/data/software-courses";
import { AI_PROGRAM_HREF, DM_PROGRAM_HREF } from "@/lib/program-routes";
import { CourseGrid, type CourseTab, type CourseTile } from "./course-grid";

// The home page's one course section: the two flagship programs as large feature cards, then every other course in
// a browsable grid. Built from the same data as the Programs page, menu and footer, so it cannot drift from what is
// actually offered. Server component; only the category tabs (CourseGrid) are interactive, and it receives light
// props, not the full course records.
const FLAGSHIPS: ActiveProgram[] = [
  ACTIVE_PROGRAMS.find((p) => p.href === AI_PROGRAM_HREF)!,
  ACTIVE_PROGRAMS.find((p) => p.href === DM_PROGRAM_HREF)!,
];

const TABS: CourseTab[] = SOFTWARE_CATEGORIES.map((c) => ({ slug: c.slug, name: c.name }));

const TILES: CourseTile[] = SOFTWARE_COURSES.map((c) => ({
  href: `/programs/${c.slug}`,
  title: c.title,
  meta: c.duration,
  image: softwareImage(c).src,
  alt: softwareImage(c).alt,
  categorySlug: c.categorySlug,
  categoryName: softwareCategoryName(c),
}));

const TOTAL = FLAGSHIPS.length + TILES.length;

export function CoursesShowcase() {
  return (
    <section aria-labelledby="courses-heading" className="relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20">
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[34rem] bg-[radial-gradient(60%_60%_at_50%_0%,rgba(77,184,236,0.16),transparent)]" />
      <div className="mx-auto max-w-[1800px]">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-primary">
            <span className="size-1.5 rounded-full bg-brand-sky" aria-hidden="true" />
            Our Courses
          </div>
          <h2 id="courses-heading" className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
            Pick a Course. <span className="bg-gradient-to-r from-primary to-brand-sky bg-clip-text text-transparent">Start Building.</span>
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            From AI and digital marketing to design, video, 3D and game engines. Learn online or at our Nashik institute, with
            practice after every lecture and projects reviewed by a mentor.
          </p>
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-2 text-[13px] font-semibold text-foreground">
            {[`${TOTAL} courses`, "Online or offline", "Practice after every lecture", "Mentor-reviewed projects"].map((t) => (
              <li key={t} className="rounded-full border border-primary/15 bg-card px-3.5 py-1.5 shadow-sm">
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-5 lg:mt-12 lg:grid-cols-2">
          {FLAGSHIPS.map((p, i) => (
            <Flagship key={p.href} program={p} signature={i === 0} />
          ))}
        </div>

        <div className="mt-12 lg:mt-16">
          <div className="mb-6 flex flex-col items-center gap-1 text-center">
            <h3 className="text-xl font-semibold tracking-tight text-foreground sm:text-2xl">Master one tool, end to end.</h3>
            <p className="text-sm text-muted-foreground sm:text-base">Single-software courses: pick the one you need, or start with the quest.</p>
          </div>
          <CourseGrid courses={TILES} tabs={TABS} />
        </div>

        <div className="mt-10 flex justify-center">
          <Link
            href="/programs"
            className="group inline-flex h-12 items-center gap-2 rounded-full border border-primary/25 bg-card px-7 text-base font-semibold text-primary transition-colors hover:bg-primary hover:text-primary-foreground focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
          >
            Browse all {TOTAL} programs
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

function Flagship({ program, signature }: { program: ActiveProgram; signature: boolean }) {
  return (
    <Link
      href={program.href}
      className={cn(
        "group relative isolate flex min-h-[22rem] flex-col justify-end overflow-hidden rounded-[1.75rem] bg-foreground text-white shadow-[0_18px_45px_-28px_rgba(6,44,61,0.7)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_30px_60px_-30px_rgba(6,44,61,0.75)] sm:min-h-[26rem]",
        "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
      )}
    >
      {program.image && (
        <Image
          src={program.image}
          alt=""
          fill
          sizes="(min-width: 1024px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 group-hover:scale-105"
        />
      )}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/45 to-black/10" />

      <span className="absolute top-4 left-4 flex flex-wrap items-center gap-2 sm:top-5 sm:left-5">
        <span className="rounded-full bg-brand-sky px-3 py-1 text-xs font-semibold text-[#06222f]">{signature ? "Signature program" : program.category}</span>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-black/45 px-3 py-1 text-xs font-semibold backdrop-blur-sm">
          <span className="relative flex size-2">
            <span className="absolute inline-flex size-full rounded-full bg-emerald-400 opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
          </span>
          Open for enrolment
        </span>
      </span>

      <span className="relative block p-5 sm:p-7">
        <span className="flex items-end justify-between gap-4">
          <span className="block min-w-0">
            <span className="block text-2xl leading-tight font-semibold tracking-tight sm:text-3xl">{program.title}</span>
            <span className="mt-2 block max-w-xl text-sm leading-relaxed text-white/80 sm:text-base sm:line-clamp-3">{program.description}</span>
          </span>
          <span
            aria-hidden="true"
            className="flex size-12 shrink-0 items-center justify-center rounded-full bg-white text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-white"
          >
            <ArrowUpRight className="size-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </span>
        </span>
        <span className="mt-4 block border-t border-white/20 pt-3 text-sm font-semibold tracking-wide text-brand-sky">{program.outcome}</span>
      </span>
    </Link>
  );
}
