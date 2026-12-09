import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "cn";
import { buttonVariants } from "@/components/ui/button";
import { BUSINESS, FEES_CALL_HREF } from "@/data/business-facts";
import { AI_PROGRAM_HREF, DM_PROGRAM_HREF } from "@/lib/program-routes";

export const metadata: Metadata = {
  title: "Page not found | Techno Gurukul",
  robots: { index: false, follow: true },
};

const LINKS = [
  { label: "All programs", href: "/programs" },
  { label: "Which course is right for me?", href: "/compare-courses" },
  { label: "AI Course", href: AI_PROGRAM_HREF },
  { label: "Digital Marketing Course", href: DM_PROGRAM_HREF },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact us", href: "/contact" },
];

/** Shown for any address that does not exist. Keeps the visitor on the site with a way forward, and is never indexed. */
export default function NotFound() {
  return (
    <main className="px-4 py-16 sm:px-6 sm:py-24">
      <div className="mx-auto max-w-2xl text-center">
        <p className="text-sm font-semibold tracking-widest text-primary uppercase">Error 404</p>
        <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">We couldn&rsquo;t find that page.</h1>
        <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
          The address may have changed or the page may have been removed. Here is where most people go next.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
          <Link href="/" className={cn(buttonVariants({ variant: "default" }), "h-12 rounded-full px-7 text-base")}>
            Back to home
          </Link>
          <Link href="/programs" className="inline-flex h-12 items-center gap-1.5 rounded-full border border-primary/30 px-7 text-base font-semibold text-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
            Browse programs
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>

        <ul className="mt-10 flex flex-wrap items-center justify-center gap-x-6 gap-y-1">
          {LINKS.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="inline-flex min-h-11 items-center text-base font-medium text-foreground hover:text-primary hover:underline">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>

        <p className="mt-8 text-sm text-muted-foreground">
          Need help? Call{" "}
          <a href={FEES_CALL_HREF} className="font-semibold whitespace-nowrap text-primary underline underline-offset-2">
            {BUSINESS.telephone}
          </a>
          .
        </p>
      </div>
    </main>
  );
}
