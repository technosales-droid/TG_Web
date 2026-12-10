import Link from "next/link";
import { ArrowRight, Columns3, Sparkles } from "lucide-react";
import { cn } from "cn";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-solid focus-visible:outline-offset-2 focus-visible:outline-primary";

/** Where the Course Quest lives. The quiz and the side-by-side comparison are both on this page. */
export const QUEST_HREF = "/compare-courses#quest";
export const COMPARE_HREF = "/compare-courses#compare";

/** A compact card for the top of the Programs filter rail (desktop): the quiz is a filtering aid, so it sits with the filters. */
export function CourseQuestRailCard() {
  return (
    <div className="relative mb-5 overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-[#0a4f6e] p-4 text-primary-foreground shadow-[0_14px_30px_-18px_rgba(6,44,61,0.7)]">
      <span aria-hidden="true" className="pointer-events-none absolute -top-8 -right-8 size-28 rounded-full bg-brand-sky/30 blur-2xl" />
      <div className="relative">
        <span className="flex size-9 items-center justify-center rounded-xl bg-white/15">
          <Sparkles className="size-[1.125rem]" aria-hidden="true" />
        </span>
        <p className="mt-3 text-base leading-snug font-semibold tracking-tight">Not sure where to start?</p>
        <p className="mt-1 text-[13px] leading-relaxed text-primary-foreground/80">Answer a few questions and we&rsquo;ll match you to a course.</p>
        <Link
          href={QUEST_HREF}
          className={cn(
            "mt-3.5 inline-flex h-10 w-full items-center justify-center gap-2 rounded-full bg-white text-sm font-semibold text-primary transition-colors hover:bg-white/90",
            FOCUS
          )}
        >
          Take the Course Quest
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
        <Link href={COMPARE_HREF} className={cn("mt-2 flex min-h-8 items-center justify-center gap-1.5 rounded text-[13px] font-medium text-primary-foreground/85 underline-offset-4 hover:underline", FOCUS)}>
          <Columns3 className="size-3.5" aria-hidden="true" />
          or compare courses side by side
        </Link>
      </div>
    </div>
  );
}

/** A compact pill for the results toolbar next to Filters and Sort, shown where the filter rail is hidden (below lg). */
export function CourseQuestPill({ className = "" }: { className?: string }) {
  return (
    <Link
      href={QUEST_HREF}
      className={cn(
        "inline-flex h-10 items-center gap-2 rounded-lg bg-primary px-3.5 text-sm font-semibold text-primary-foreground transition-colors hover:bg-primary/90",
        FOCUS,
        className
      )}
    >
      <Sparkles className="size-4" aria-hidden="true" />
      Find my course
    </Link>
  );
}
