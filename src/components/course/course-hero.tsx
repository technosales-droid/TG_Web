"use client";

import Image from "next/image";
import Link from "next/link";
import { Award, BarChart3, ChevronRight, Clock, Hammer, Layers, Monitor, Play, Star } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { cn } from "cn";
import { BrochureButton } from "@/components/course/brochure-button";
import { CallbackForm } from "@/components/course/callback-form";
import { contactHrefForCourse } from "@/lib/course-enquiry";
import { buttonVariants } from "@/components/ui/button";
import type { CourseDetail } from "@/data/course-details";
import { BUSINESS, FEES_CALL_HREF } from "@/data/business-facts";
import { FACULTY } from "@/data/institute";
import { useAnyDialogOpen } from "@/lib/use-any-dialog-open";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

/** Left of the header band: breadcrumb, category, title, description, instructor, rating area and metadata. */
export function CourseHeader({ course: c }: { course: CourseDetail }) {
  const instructor = c.instructor ? FACULTY.find((f) => f.slug === c.instructor?.facultySlug) : undefined;
  const meta = [
    c.level && { Icon: BarChart3, text: c.level },
    c.duration && { Icon: Clock, text: c.duration },
    c.learningMode && { Icon: Monitor, text: c.learningMode },
    c.curriculum.length > 0 && { Icon: Layers, text: `${c.curriculum.length} ${(c.curriculumUnitLabel ?? "Module").toLowerCase()}s` },
    c.projectsCount !== undefined && { Icon: Hammer, text: `${c.projectsCount} projects` },
    c.certificate !== undefined && { Icon: Award, text: c.certificate ? "Certificate" : "No certificate" },
  ].filter(Boolean) as { Icon: LucideIcon; text: string }[];

  return (
    <div>
      <nav aria-label="Breadcrumb" className="flex flex-wrap items-center gap-1.5 text-sm font-medium text-[#8fd3f0]">
        <Link href="/programs" className={cn("rounded hover:underline", FOCUS)}>Programs</Link>
        <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
        <span className="text-white/80">{c.category}</span>
        <ChevronRight className="size-3.5 text-white/60" aria-hidden="true" />
        <span aria-current="page" className="text-white/80">{c.title}</span>
      </nav>

      {c.seoH1 && (
        <p className="mt-5 inline-flex w-fit items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#8fd3f0] uppercase">
          Professional Program
        </p>
      )}
      <h1 id="course-title" className={cn("text-3xl leading-[1.15] font-semibold tracking-tight text-balance sm:text-4xl", c.seoH1 ? "mt-2" : "mt-5")}>
        {c.seoH1 ?? c.title}
      </h1>
      {c.programTagline && (
        <p className="mt-2 inline-flex w-fit items-center rounded-full bg-white/10 px-3 py-1 text-xs font-semibold tracking-wide text-[#8fd3f0] uppercase">
          {c.programTagline}
        </p>
      )}
      {c.answerSummary && <p className="mt-3 max-w-3xl text-lg leading-relaxed text-white/85">{c.answerSummary}</p>}
      <p className="mt-3 max-w-3xl text-lg leading-relaxed text-white/85">{c.subtitle ? `${c.subtitle}. ` : ""}{c.description}</p>

      {(c.rating || c.students !== undefined) && (
        <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm">
          {c.rating && (
            <span className="flex items-center gap-1.5 font-semibold">
              <Star className="size-4 fill-amber-400 text-amber-400" aria-hidden="true" />
              {c.rating.value.toFixed(1)}
              <span className="font-normal text-white/70">({c.rating.count} ratings)</span>
            </span>
          )}
          {c.students !== undefined && <span className="text-white/85">{c.students.toLocaleString()} learners</span>}
        </div>
      )}

      {instructor && (
        <p className="mt-3 text-sm text-white/85">
          Instructor: <span className="font-semibold text-[#8fd3f0]">{instructor.name}</span>
        </p>
      )}

      {meta.length > 0 && (
        <ul className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-sm text-white/85">
          {meta.map(({ Icon, text }) => (
            <li key={text} className="flex items-center gap-1.5">
              <Icon className="size-4 text-white/70" aria-hidden="true" />
              {text}
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** The sticky card on the right: preview media, Apply Now / Enquire Now, and what the course includes. */
export function CourseCard({ course: c }: { course: CourseDetail }) {
  // A dialog's backdrop should already dim this sticky card; on real devices it doesn't, so it's hidden outright
  // while any dialog (e.g. its own brochure/access form) is open, the same fix already used for the floating
  // contact buttons.
  const dialogOpen = useAnyDialogOpen();
  return (
    <aside
      aria-label="Course preview"
      inert={dialogOpen}
      className={cn(
        "overflow-hidden border border-primary/20 bg-card text-foreground shadow-[0_24px_48px_-24px_rgba(6,44,61,0.5)] transition-opacity duration-150",
        dialogOpen && "opacity-0"
      )}
    >
      <div className="relative aspect-video bg-gradient-to-br from-[#0d5674] to-primary">
        {c.heroImage ? (
          <Image src={c.heroImage} alt={c.heroAlt} fill priority sizes="(min-width: 1024px) 23rem, 100vw" className="object-cover" />
        ) : (
          <Layers aria-hidden="true" className="absolute top-1/2 left-1/2 size-12 -translate-x-1/2 -translate-y-1/2 text-white/30" strokeWidth={1.25} />
        )}
        <span aria-hidden="true" className="absolute inset-0 bg-black/25" />
        <span aria-hidden="true" className="absolute top-1/2 left-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white shadow-lg">
          <Play className="size-6 translate-x-0.5 fill-[#062c3d] text-[#062c3d]" />
        </span>
        <span className="absolute inset-x-0 bottom-3 text-center text-sm font-semibold text-white">Preview this course</span>
      </div>

      <div className="p-5">
        <h2 className="text-xl font-semibold tracking-tight">Start building real skills</h2>
        <div className="mt-4 grid gap-2.5">
          <Link href={contactHrefForCourse(c.slug)} className={cn(buttonVariants({ variant: "default" }), "h-12 w-full rounded-none text-base font-semibold")}>Apply Now</Link>
          <Link href={contactHrefForCourse(c.slug)} className="inline-flex h-12 w-full items-center justify-center border border-primary text-base font-semibold text-primary transition-colors hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">Enquire Now</Link>
          <BrochureButton slug={c.slug} />
        </div>
        {/* Fees are never published on the site: every course points to the counsellor's number. */}
        <p className="mt-4 text-center text-sm text-foreground">
          To know the fees, call{" "}
          <a href={FEES_CALL_HREF} className="font-semibold whitespace-nowrap text-primary underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            {BUSINESS.telephone}
          </a>
        </p>
        <CallbackForm courseSlug={c.slug} courseTitle={c.title} />
        <p className="mt-4 text-center text-sm">
          <Link href={`/compare-courses?a=${encodeURIComponent(c.slug)}`} className="font-semibold text-primary underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            Compare with another course
          </Link>
        </p>
        {c.note && <p className="mt-3 text-center text-sm text-muted-foreground">{c.note}</p>}
      </div>
    </aside>
  );
}
