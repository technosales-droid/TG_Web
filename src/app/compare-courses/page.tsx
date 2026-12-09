import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, Phone } from "lucide-react";
import { JsonLd } from "@/components/seo/json-ld";
import { BUSINESS, FEES_CALL_HREF, PROGRAM_FACTS } from "@/data/business-facts";
import { ALL_OFFERINGS } from "@/data/programs";
import { getSoftwareCourse } from "@/data/software-courses";
import { breadcrumbSchema, courseListSchema } from "@/lib/schema";
import { AI_PROGRAM_SLUG, DM_PROGRAM_SLUG } from "@/lib/program-routes";
import { buildMetadata } from "@/lib/seo";

export const metadata: Metadata = buildMetadata({
  title: "Which Course Is Right for You? Compare Courses | Techno Gurukul",
  description:
    "Not sure which software or program to learn? Pick by what you want to make, then compare duration, projects and requirements for every Techno Gurukul course in Nashik.",
  path: "/compare-courses",
});

// "What do you want to do?" -> the courses that teach it. Only a grouping of existing courses: every fact shown for a
// course comes from its own data, so nothing here can disagree with the course page.
const GOALS: { goal: string; slugs: string[] }[] = [
  { goal: "Edit videos, films and YouTube content", slugs: ["adobe-premiere-pro-course-nashik", "davinci-resolve-course-nashik"] },
  { goal: "Make motion graphics, titles and visual effects", slugs: ["adobe-after-effects-course-nashik", "davinci-resolve-course-nashik"] },
  { goal: "Design logos, posters, social posts and game UI", slugs: ["adobe-photoshop-course-nashik", "adobe-illustrator-course-nashik"] },
  { goal: "Model, rig and animate 3D characters and props", slugs: ["autodesk-maya-course-nashik", "blender-course-nashik"] },
  { goal: "Texture, light and present 3D work", slugs: ["substance-3d-painter-course-nashik", "marmoset-toolbag-course-nashik"] },
  { goal: "Build games with code", slugs: ["unity-game-development-course-nashik", "unreal-engine-game-development-course-nashik"] },
  { goal: "Build and film cinematic worlds without coding", slugs: ["unity-cinematics-and-environments-course-nashik", "unreal-cinematics-and-environments-course-nashik"] },
  { goal: "Use AI to create, automate and build", slugs: [AI_PROGRAM_SLUG] },
  { goal: "Learn to market a business online", slugs: [DM_PROGRAM_SLUG] },
];

const bySlug = (slug: string) => ALL_OFFERINGS.find((o) => o.slug === slug)!;
const factsOf = (slug: string) => PROGRAM_FACTS[slug];

function MiniCourse({ slug }: { slug: string }) {
  const o = bySlug(slug);
  const f = factsOf(slug);
  return (
    <Link
      href={o.href}
      className="group flex h-full flex-col rounded-2xl bg-card p-4 ring-1 ring-primary/10 transition-shadow hover:shadow-[0_16px_36px_-22px_rgba(6,44,61,0.4)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
    >
      <span className="flex items-start justify-between gap-2">
        <span className="text-base font-semibold tracking-tight text-foreground group-hover:text-primary">{o.title}</span>
        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground group-hover:text-primary" aria-hidden="true" />
      </span>
      {o.subtitle && <span className="mt-1 text-sm text-muted-foreground">{o.subtitle}</span>}
      <span className="mt-3 text-sm font-medium text-foreground">
        {[o.duration, f?.projectsLabel ? f.projectsLabel.charAt(0).toUpperCase() + f.projectsLabel.slice(1) : ""].filter(Boolean).join(" · ")}
      </span>
    </Link>
  );
}

export default function Page() {
  const list = ALL_OFFERINGS.map((o) => ({ name: o.title, path: o.href }));
  const unity = getSoftwareCourse("unity-game-development-course-nashik")!;
  const unreal = getSoftwareCourse("unreal-engine-game-development-course-nashik")!;
  const rows: [string, string, string][] = [
    ["Duration", unity.duration, unreal.duration],
    ["Live sessions", unity.sessions, unreal.sessions],
    ["Projects", unity.projectsLabel, unreal.projectsLabel],
    ["Tools", unity.tools.join(", "), unreal.tools.join(", ")],
    ["Computer (Online students)", unity.requirements[0].replace(/ \(Online students\).*$/, ""), unreal.requirements[0].replace(/ \(Online students\).*$/, "")],
    ["Software cost", unity.requirements[1], unreal.requirements[1]],
  ];

  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Programs", path: "/programs" }, { name: "Compare courses", path: "/compare-courses" }])} />
      <JsonLd data={courseListSchema(list)} />

      <section className="px-4 pt-10 pb-6 sm:px-6 sm:pt-14">
        <div className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/15 bg-accent px-3 py-1 text-sm font-medium text-primary">
            <span className="size-1.5 rounded-full bg-brand-sky" aria-hidden="true" />
            Course guide
          </div>
          <h1 className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-5xl">Which course is right for you?</h1>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Start with what you want to make. Each course below is a single piece of software or a single program, taught online
            or offline, and you can add another later.
          </p>
        </div>
      </section>

      <section aria-labelledby="goals-h" className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-[1350px]">
          <h2 id="goals-h" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">I want to&hellip;</h2>
          <div className="mt-6 grid gap-6 lg:grid-cols-2">
            {GOALS.map((g) => (
              <div key={g.goal} className="rounded-3xl border border-primary/10 bg-background p-5 sm:p-6">
                <h3 className="text-lg font-semibold tracking-tight text-foreground">{g.goal}</h3>
                <div className="mt-4 grid gap-3 sm:grid-cols-2">
                  {g.slugs.map((s) => (
                    <MiniCourse key={s} slug={s} />
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="unity-unreal-h" className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-[1350px]">
          <h2 id="unity-unreal-h" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">Unity or Unreal Engine for game development?</h2>
          <p className="mt-3 max-w-3xl text-base leading-relaxed text-muted-foreground">
            The two game development courses side by side, straight from the course details. Unity uses C#. Unreal starts with
            Blueprint (no code) and then moves to C++.
          </p>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-primary/10">
            <table className="w-full min-w-[40rem] border-collapse text-left text-base">
              <thead>
                <tr className="bg-muted/60">
                  <th scope="col" className="p-3.5 text-sm font-semibold text-muted-foreground"><span className="sr-only">Detail</span></th>
                  <th scope="col" className="p-3.5 font-semibold text-foreground"><Link href={`/programs/${unity.slug}`} className="hover:text-primary hover:underline">{unity.title}</Link></th>
                  <th scope="col" className="p-3.5 font-semibold text-foreground"><Link href={`/programs/${unreal.slug}`} className="hover:text-primary hover:underline">{unreal.title}</Link></th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([k, a, b]) => (
                  <tr key={k} className="border-t border-primary/10 align-top">
                    <th scope="row" className="w-44 p-3.5 text-sm font-semibold text-foreground">{k}</th>
                    <td className="p-3.5 text-muted-foreground">{a}</td>
                    <td className="p-3.5 text-muted-foreground">{b}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section aria-labelledby="all-h" className="px-4 py-8 sm:px-6">
        <div className="mx-auto max-w-[1350px]">
          <h2 id="all-h" className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">All courses at a glance</h2>
          <div className="mt-5 overflow-x-auto rounded-2xl border border-primary/10">
            <table className="w-full min-w-[46rem] border-collapse text-left text-base">
              <thead>
                <tr className="bg-muted/60 text-sm">
                  <th scope="col" className="p-3.5 font-semibold text-foreground">Course</th>
                  <th scope="col" className="p-3.5 font-semibold text-foreground">Group</th>
                  <th scope="col" className="p-3.5 font-semibold text-foreground">Duration</th>
                  <th scope="col" className="p-3.5 font-semibold text-foreground">Projects</th>
                  <th scope="col" className="p-3.5 font-semibold text-foreground">Mode</th>
                </tr>
              </thead>
              <tbody>
                {ALL_OFFERINGS.map((o) => {
                  const f = factsOf(o.slug);
                  return (
                    <tr key={o.slug} className="border-t border-primary/10">
                      <th scope="row" className="p-3.5 font-semibold text-foreground">
                        <Link href={o.href} className="hover:text-primary hover:underline">{o.title}</Link>
                      </th>
                      <td className="p-3.5 text-muted-foreground">{o.category}</td>
                      <td className="p-3.5 text-muted-foreground">{o.duration ?? ""}</td>
                      <td className="p-3.5 text-muted-foreground">{f ? f.projectsLabel.charAt(0).toUpperCase() + f.projectsLabel.slice(1) : ""}</td>
                      <td className="p-3.5 text-muted-foreground">{o.mode ?? ""}</td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="px-4 pt-8 pb-20 sm:px-6">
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
