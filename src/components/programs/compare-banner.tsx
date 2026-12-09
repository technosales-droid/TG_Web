import Link from "next/link";
import { ArrowRight, Columns3 } from "lucide-react";

/** A slim "not sure which course?" call-out that leads to the comparison page. Used on the Programs page and the home page. */
export function CompareBanner({ className = "" }: { className?: string }) {
  return (
    <section aria-label="Find your course" className={`px-4 sm:px-6 ${className}`}>
      <div className="mx-auto flex max-w-[1350px] flex-col items-start gap-4 rounded-3xl border border-primary/15 bg-accent/70 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-start gap-4">
          <span aria-hidden="true" className="flex size-12 shrink-0 items-center justify-center rounded-2xl bg-primary text-primary-foreground">
            <Columns3 className="size-6" />
          </span>
          <div>
            <p className="text-lg font-semibold tracking-tight text-foreground">Not sure which course is right for you?</p>
            <p className="mt-0.5 text-base text-muted-foreground">Take the one-minute Course Quest, or put up to three courses side by side.</p>
          </div>
        </div>
        <Link
          href="/compare-courses#quest"
          className="inline-flex h-12 shrink-0 items-center gap-2 rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
        >
          Take the quest
          <ArrowRight className="size-4" aria-hidden="true" />
        </Link>
      </div>
    </section>
  );
}
