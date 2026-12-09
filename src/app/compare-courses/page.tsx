import type { Metadata } from "next";
import Link from "next/link";
import { Phone } from "lucide-react";
import { CourseCompare } from "@/components/compare/course-compare";
import { JsonLd } from "@/components/seo/json-ld";
import { BUSINESS, FEES_CALL_HREF } from "@/data/business-facts";
import { ALL_OFFERINGS } from "@/data/programs";
import { breadcrumbSchema, courseListSchema } from "@/lib/schema";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Which Course Is Right for You? Compare Courses | Techno Gurukul",
  description:
    "Not sure which software or program to learn? Pick by what you want to make, then compare duration, projects and requirements for every Techno Gurukul course in Nashik.",
  path: "/compare-courses",
});

export default function Page() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Programs", path: "/programs" }, { name: "Compare courses", path: "/compare-courses" }])} />
      <JsonLd data={courseListSchema(ALL_OFFERINGS.map((o) => ({ name: o.title, path: o.href })))} />

      <section className="px-4 pt-10 pb-2 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-accent px-3 py-1 text-sm font-medium text-primary">
            <span className="size-1.5 rounded-full bg-brand-sky" aria-hidden="true" />
            Course guide
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">Which course is right for you?</h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Take the one-minute quest for a match, browse by what you want to make, or put courses side by side. Every course is
            taught online or offline, and you can add another later.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href="#quest" className="inline-flex h-12 items-center rounded-full bg-primary px-7 text-base font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Take the quest
            </a>
            <a href="#find" className="inline-flex h-12 items-center rounded-full border border-primary/30 px-7 text-base font-semibold text-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Browse by goal
            </a>
            <a href="#compare" className="inline-flex h-12 items-center rounded-full border border-primary/30 px-7 text-base font-semibold text-primary hover:bg-primary/5 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
              Compare side by side
            </a>
          </div>
        </div>
      </section>

      <CourseCompare />

      <section className="px-4 pt-12 pb-20 sm:px-6">
        <div className="mx-auto max-w-3xl rounded-3xl bg-[#0b3d50] p-7 text-center text-white sm:p-10">
          <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">Still not sure? Talk to a counsellor.</h2>
          <p className="mt-3 text-base leading-relaxed text-white/85">
            Tell us what you want to make and we will point you to the right course. To know the fees, call as well.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <a href={FEES_CALL_HREF} className="inline-flex h-12 items-center gap-2 rounded-full bg-white px-7 text-base font-semibold text-foreground hover:bg-white/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              <Phone className="size-4" aria-hidden="true" />
              {BUSINESS.telephone}
            </a>
            <Link href="/contact" className="inline-flex h-12 items-center rounded-full border border-white/50 px-7 text-base font-semibold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white">
              Send an enquiry
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
