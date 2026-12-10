"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Sparkles } from "lucide-react";
import { cn } from "cn";
import { COMPARE_HREF, QUEST_HREF } from "@/components/programs/course-quest-entry";

export interface CourseTile {
  href: string;
  title: string;
  /** e.g. "7 Months". */
  meta: string;
  image: string;
  alt: string;
  categorySlug: string;
  categoryName: string;
}

export interface CourseTab {
  slug: string;
  name: string;
}

const FOCUS = "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary";

// With the 13 courses, the quest tile fills the last row exactly at each column count (3 / 4 / 5); on a filtered tab
// it simply takes its own full row.
const QUEST_SPAN_ALL = "sm:col-span-2 lg:col-span-3 xl:col-span-2";
const QUEST_SPAN_FILTERED = "sm:col-span-full";

/** The home page's course browser: category tabs over poster-style cards, ending in the Course Quest tile. */
export function CourseGrid({ courses, tabs }: { courses: CourseTile[]; tabs: CourseTab[] }) {
  const [tab, setTab] = useState("all");
  const shown = tab === "all" ? courses : courses.filter((c) => c.categorySlug === tab);
  const all = [{ slug: "all", name: "All courses", count: courses.length }, ...tabs.map((t) => ({ ...t, count: courses.filter((c) => c.categorySlug === t.slug).length }))];

  return (
    <div>
      <div role="group" aria-label="Browse courses by category" className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1 sm:mx-0 sm:flex-wrap sm:justify-center sm:overflow-visible sm:px-0">
        {all.map((t) => {
          const on = tab === t.slug;
          return (
            <button
              key={t.slug}
              type="button"
              aria-pressed={on}
              onClick={() => setTab(t.slug)}
              className={cn(
                "inline-flex min-h-11 shrink-0 items-center gap-2 rounded-full border px-4 text-sm font-semibold whitespace-nowrap transition-colors",
                FOCUS,
                on ? "border-primary bg-primary text-primary-foreground shadow-sm" : "border-primary/20 bg-card text-foreground hover:border-primary/50 hover:bg-accent"
              )}
            >
              {t.name}
              <span className={cn("rounded-full px-1.5 py-0.5 text-[11px] leading-none", on ? "bg-white/20" : "bg-primary/10 text-primary")}>{t.count}</span>
            </button>
          );
        })}
      </div>

      <ul
        key={tab}
        className="mt-6 -mx-4 flex snap-x snap-mandatory gap-3 overflow-x-auto px-4 pb-3 sm:mx-0 sm:grid sm:snap-none sm:grid-cols-3 sm:gap-4 sm:overflow-visible sm:px-0 sm:pb-0 lg:grid-cols-4 xl:grid-cols-5"
      >
        {shown.map((c, i) => (
          <li
            key={c.href}
            style={{ animationDelay: `${Math.min(i, 12) * 45}ms` }}
            className="w-[62%] shrink-0 snap-start min-[480px]:w-[44%] sm:w-auto motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:fill-mode-backwards motion-safe:duration-500"
          >
            <Link
              href={c.href}
              className={cn(
                "group relative isolate block aspect-[4/5] overflow-hidden rounded-2xl bg-foreground text-white shadow-[0_10px_30px_-18px_rgba(6,44,61,0.6)] transition-all duration-300 motion-safe:hover:-translate-y-1 hover:shadow-[0_24px_45px_-20px_rgba(6,44,61,0.6)]",
                FOCUS
              )}
            >
              <Image
                src={c.image}
                alt={c.alt}
                fill
                sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 25vw, (min-width: 640px) 33vw, 62vw"
                className="object-cover transition-transform duration-700 group-hover:scale-110"
              />
              <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/10" />
              <span className="absolute top-3 left-3 rounded-full bg-black/45 px-2.5 py-1 text-[11px] font-semibold tracking-wide backdrop-blur-sm">{c.categoryName}</span>
              <span
                aria-hidden="true"
                className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white/90 text-primary transition-all duration-300 group-hover:bg-primary group-hover:text-white"
              >
                <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </span>
              <span className="absolute inset-x-0 bottom-0 block p-4">
                <span className="block text-lg leading-snug font-semibold tracking-tight">{c.title}</span>
                <span className="mt-1 block text-[13px] text-white/80">{c.meta} &middot; Online or Offline</span>
              </span>
            </Link>
          </li>
        ))}

        <li
          className={cn(
            "w-[78%] shrink-0 snap-start min-[480px]:w-[56%] sm:w-auto",
            tab === "all" ? QUEST_SPAN_ALL : QUEST_SPAN_FILTERED
          )}
        >
          <div className="relative isolate flex h-full min-h-[20rem] flex-col justify-between overflow-hidden rounded-2xl bg-gradient-to-br from-primary via-[#0b5f84] to-[#083f58] p-6 text-primary-foreground sm:min-h-0 sm:p-7">
            <span aria-hidden="true" className="pointer-events-none absolute -top-10 -right-10 size-44 rounded-full bg-brand-sky/30 blur-3xl" />
            <span aria-hidden="true" className="pointer-events-none absolute -bottom-12 -left-8 size-40 rounded-full bg-white/10 blur-3xl" />
            <div className="relative">
              <span className="flex size-11 items-center justify-center rounded-2xl bg-white/15">
                <Sparkles className="size-5" aria-hidden="true" />
              </span>
              <p className="mt-4 text-2xl leading-tight font-semibold tracking-tight text-balance">Not sure which one is yours?</p>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-primary-foreground/80">
                Take the one-minute Course Quest. A few quick questions and we&rsquo;ll match you to the courses that fit.
              </p>
            </div>
            <div className="relative mt-6 flex flex-wrap items-center gap-x-5 gap-y-2">
              <Link
                href={QUEST_HREF}
                className={cn("inline-flex h-12 items-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-primary transition-colors hover:bg-white/90", FOCUS)}
              >
                Take the quest
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href={COMPARE_HREF} className={cn("min-h-11 rounded py-2 text-sm font-medium text-primary-foreground/90 underline-offset-4 hover:underline", FOCUS)}>
                or compare courses
              </Link>
            </div>
          </div>
        </li>
      </ul>
    </div>
  );
}
