"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Check, Columns3, Layers, Plus } from "lucide-react";
import { cn } from "cn";
import { CourseQuiz } from "@/components/compare/course-quiz";
import {
  COMPARE_COURSES,
  COMPARE_GOALS,
  COMPARE_PRESETS,
  MAX_COMPARE,
  getCompareCourse,
  type CompareCourse,
} from "@/data/compare";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const SELECT =
  "block h-12 w-full appearance-none rounded-xl border border-primary/20 bg-background px-4 pr-10 text-base text-foreground outline-none transition-[border-color,box-shadow] hover:border-primary/40 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15";

const ROWS: { label: string; get: (c: CompareCourse) => string }[] = [
  { label: "Group", get: (c) => c.category },
  { label: "Duration", get: (c) => c.duration },
  { label: "Live sessions", get: (c) => c.sessions },
  { label: "Structure", get: (c) => c.structure },
  { label: "Projects", get: (c) => c.projects },
  { label: "Mode", get: (c) => c.mode },
  { label: "Software", get: (c) => c.tools },
  { label: "Computer needed", get: (c) => c.computer },
  { label: "Software cost", get: (c) => c.software },
];

function Cover({ course, className, sizes }: { course: CompareCourse; className?: string; sizes: string }) {
  return (
    <span className={cn("relative block overflow-hidden bg-gradient-to-br from-[#0d5674] to-primary", className)}>
      {course.image.src ? (
        <Image src={course.image.src} alt={course.image.alt} fill sizes={sizes} className="object-cover" />
      ) : (
        <Layers aria-hidden="true" className="absolute top-1/2 left-1/2 size-8 -translate-x-1/2 -translate-y-1/2 text-white/30" />
      )}
    </span>
  );
}

/**
 * "Which course is right for you?": pick a goal to see the courses that teach it, then put up to three courses side by
 * side. Every fact comes from the course's own data (data/compare.ts); nothing here is typed in separately.
 */
export function CourseCompare() {
  const [goal, setGoal] = useState("all");
  const [selected, setSelected] = useState<string[]>(COMPARE_PRESETS[0].slugs);
  const [onlyDiffs, setOnlyDiffs] = useState(false);

  // A course page's "Compare with another course" link opens /compare-courses?a=<slug>: start with that course in the
  // first slot, plus one other from the same group so there is something to compare it with. Read after mount (static page).
  useEffect(() => {
    const a = getCompareCourse(new URLSearchParams(window.location.search).get("a") ?? "");
    if (!a) return;
    const other = COMPARE_COURSES.find((c) => c.slug !== a.slug && c.categorySlug === a.categorySlug) ?? COMPARE_COURSES.find((c) => c.slug !== a.slug);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time start state from the URL, which only exists in the browser
    setSelected(other ? [a.slug, other.slug] : [a.slug]);
  }, []);

  const goalDef = COMPARE_GOALS.find((g) => g.id === goal);
  const shown = useMemo(() => (goalDef ? COMPARE_COURSES.filter((c) => goalDef.slugs.includes(c.slug)) : COMPARE_COURSES), [goalDef]);
  const picked = selected.map((s) => getCompareCourse(s)).filter((c): c is CompareCourse => Boolean(c));

  const toggle = (slug: string) =>
    setSelected((cur) => (cur.includes(slug) ? cur.filter((s) => s !== slug) : cur.length >= MAX_COMPARE ? [...cur.slice(1), slug] : [...cur, slug]));
  const setSlot = (index: number, slug: string) =>
    setSelected((cur) => {
      const next = [...cur];
      if (!slug) next.splice(index, 1);
      else if (index >= next.length) next.push(slug);
      else next[index] = slug;
      return next.filter((s, i) => next.indexOf(s) === i);
    });

  const rows = ROWS.map((r) => ({ ...r, values: picked.map(r.get) }))
    .filter((r) => r.values.some(Boolean))
    .filter((r) => !onlyDiffs || new Set(r.values).size > 1);

  const groups = [...new Set(COMPARE_COURSES.map((c) => c.category))];

  const compareThese = (slugs: string[]) => {
    setSelected(slugs);
    document.getElementById("compare")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <>
      <CourseQuiz onCompare={compareThese} />

      {/* ------------------------------------------------------------------ Find by goal */}
      <section id="find" aria-labelledby="find-h" className="scroll-mt-28 px-4 py-10 sm:px-6">
        <div className="mx-auto max-w-[1350px]">
          <h2 id="find-h" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Or browse by goal</h2>
          <p className="mt-2 text-base text-muted-foreground">Pick what you want to do. We show the courses that teach it.</p>

          <div role="group" aria-label="Goal" className="mt-5 flex flex-wrap gap-2">
            {[{ id: "all", label: "All courses" }, ...COMPARE_GOALS].map((g) => {
              const on = g.id === goal;
              return (
                <button
                  key={g.id}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setGoal(g.id)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-primary/25 bg-card text-foreground hover:border-primary hover:bg-primary/5",
                    FOCUS
                  )}
                >
                  {g.label}
                </button>
              );
            })}
          </div>

          <p role="status" className="mt-5 text-sm text-muted-foreground">
            {goalDef ? `${shown.length} ${shown.length === 1 ? "course teaches" : "courses teach"} “${goalDef.label.toLowerCase()}”.` : `Showing all ${shown.length} courses.`}
          </p>

          <ul className="mt-4 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {shown.map((c) => {
              const on = selected.includes(c.slug);
              return (
                <li key={c.slug} className="flex flex-col overflow-hidden rounded-2xl bg-card ring-1 ring-primary/10">
                  <Link href={c.href} className={cn("group block", FOCUS)}>
                    <Cover course={c} className="aspect-video w-full" sizes="(min-width: 1280px) 22vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw" />
                    <span className="block px-4 pt-4">
                      <span className="block text-xs font-semibold tracking-wide text-primary uppercase">{c.category}</span>
                      <span className="mt-1 block text-lg font-semibold tracking-tight text-foreground group-hover:text-primary">{c.title}</span>
                      {c.subtitle && <span className="mt-1 block text-sm text-muted-foreground">{c.subtitle}</span>}
                    </span>
                  </Link>
                  <p className="px-4 pt-3 text-sm font-medium text-foreground">{[c.duration, c.projects].filter(Boolean).join(" · ")}</p>
                  <div className="mt-auto flex items-center gap-2 p-4 pt-4">
                    <Link href={c.href} className={cn("inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90", FOCUS)}>
                      View course
                      <ArrowRight className="size-4" aria-hidden="true" />
                    </Link>
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => {
                        toggle(c.slug);
                        if (!on) document.getElementById("compare")?.scrollIntoView({ behavior: "smooth", block: "start" });
                      }}
                      className={cn(
                        "inline-flex min-h-11 items-center justify-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition-colors",
                        on ? "border-primary bg-primary/10 text-primary" : "border-primary/30 text-primary hover:bg-primary/5",
                        FOCUS
                      )}
                    >
                      {on ? <Check className="size-4" aria-hidden="true" /> : <Plus className="size-4" aria-hidden="true" />}
                      {on ? "Added" : "Compare"}
                    </button>
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </section>

      {/* ------------------------------------------------------------------ Compare side by side */}
      <section id="compare" aria-labelledby="compare-h" className="scroll-mt-28 bg-muted/50 px-4 py-12 sm:px-6">
        <div className="mx-auto max-w-[1350px]">
          <h2 id="compare-h" className="flex items-center gap-3 text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            <Columns3 className="size-7 text-primary" aria-hidden="true" />
            Compare side by side
          </h2>
          <p className="mt-2 text-base text-muted-foreground">Choose up to {MAX_COMPARE} courses, or start from a popular pair.</p>

          <div role="group" aria-label="Popular comparisons" className="mt-5 flex flex-wrap gap-2">
            {COMPARE_PRESETS.map((p) => {
              const on = p.slugs.length === selected.length && p.slugs.every((s) => selected.includes(s));
              return (
                <button
                  key={p.label}
                  type="button"
                  aria-pressed={on}
                  onClick={() => setSelected(p.slugs)}
                  className={cn(
                    "min-h-11 rounded-full border px-4 text-[15px] font-medium transition-colors",
                    on ? "border-primary bg-primary text-primary-foreground" : "border-primary/25 bg-card text-foreground hover:border-primary hover:bg-primary/5",
                    FOCUS
                  )}
                >
                  {p.label}
                </button>
              );
            })}
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-3">
            {Array.from({ length: MAX_COMPARE }, (_, i) => (
              <div key={i}>
                <label htmlFor={`slot-${i}`} className="mb-1.5 block text-sm font-medium text-foreground">
                  Course {i + 1}
                  {i >= 2 && <span className="font-normal text-muted-foreground"> (optional)</span>}
                </label>
                <div className="relative">
                  <select id={`slot-${i}`} value={selected[i] ?? ""} onChange={(e) => setSlot(i, e.target.value)} className={SELECT}>
                    <option value="">{i < 2 ? "Choose a course" : "None"}</option>
                    {groups.map((g) => (
                      <optgroup key={g} label={g}>
                        {COMPARE_COURSES.filter((c) => c.category === g).map((c) => (
                          <option key={c.slug} value={c.slug}>
                            {c.title}
                          </option>
                        ))}
                      </optgroup>
                    ))}
                  </select>
                  <svg aria-hidden="true" viewBox="0 0 20 20" className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted-foreground"><path d="m5 7.5 5 5 5-5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
                </div>
              </div>
            ))}
          </div>

          {picked.length < 2 ? (
            <p className="mt-8 rounded-2xl border border-dashed border-primary/30 bg-card p-8 text-center text-base text-muted-foreground">
              Choose at least two courses to see them side by side.
            </p>
          ) : (
            <>
              <label className="mt-6 inline-flex min-h-11 cursor-pointer items-center gap-3 text-base text-foreground">
                <input type="checkbox" checked={onlyDiffs} onChange={(e) => setOnlyDiffs(e.target.checked)} className={cn("tg-checkbox size-5 shrink-0", FOCUS)} />
                Show only what is different
              </label>

              <div className="mt-3 overflow-x-auto rounded-2xl border border-primary/15 bg-card shadow-sm md:overflow-visible">
                <table className="w-full border-collapse text-left" style={{ minWidth: `${9 + picked.length * 15}rem` }}>
                  <caption className="sr-only">Comparison of {picked.map((c) => c.title).join(", ")}</caption>
                  <thead>
                    <tr>
                      <td className="sticky left-0 z-10 w-36 rounded-tl-2xl bg-card p-3 align-bottom md:top-28 md:z-20" />
                      {picked.map((c) => (
                        <th key={c.slug} scope="col" className="min-w-[14rem] border-l border-primary/10 bg-card p-3 align-top font-normal shadow-[0_1px_0_0_rgba(12,112,154,0.15)] md:sticky md:top-28 md:z-20">
                          <Link href={c.href} className={cn("group flex items-center gap-3", FOCUS)}>
                            <Cover course={c} className="h-14 w-20 shrink-0 rounded-lg" sizes="80px" />
                            <span className="block text-base leading-snug font-semibold tracking-tight text-foreground group-hover:text-primary">{c.title}</span>
                          </Link>
                          <button type="button" onClick={() => toggle(c.slug)} className={cn("mt-1 min-h-9 rounded text-sm font-medium text-muted-foreground underline underline-offset-4 hover:text-foreground", FOCUS)}>
                            Remove
                          </button>
                        </th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {rows.length === 0 && (
                      <tr>
                        <td colSpan={picked.length + 1} className="p-6 text-center text-muted-foreground">These courses match on every detail we list. Open them to see the difference.</td>
                      </tr>
                    )}
                    {rows.map((r) => (
                      <tr key={r.label} className="border-t border-primary/10 align-top">
                        <th scope="row" className="sticky left-0 z-10 bg-card p-3 text-sm font-semibold text-foreground">{r.label}</th>
                        {r.values.map((v, i) => (
                          <td key={picked[i].slug} className={cn("border-l border-primary/10 p-3 text-[15px] leading-relaxed", v ? "text-foreground" : "text-muted-foreground")}>
                            {v || "Not listed"}
                          </td>
                        ))}
                      </tr>
                    ))}
                    <tr className="border-t border-primary/10">
                      <th scope="row" className="sticky left-0 z-10 bg-card p-3" />
                      {picked.map((c) => (
                        <td key={c.slug} className="border-l border-primary/10 p-3">
                          <Link href={c.href} className={cn("inline-flex min-h-11 w-full items-center justify-center gap-1.5 rounded-full bg-primary px-4 text-sm font-semibold text-primary-foreground hover:bg-primary/90", FOCUS)}>
                            View course
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </td>
                      ))}
                    </tr>
                  </tbody>
                </table>
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
