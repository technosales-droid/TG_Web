import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { SOFTWARE_MENU_GROUPS } from "@/components/navigation/nav-data";
import { CompareBanner } from "@/components/programs/compare-banner";

// The single-software courses on the homepage, grouped as on /programs. Built from the same data as the Programs
// menu and catalogue, so it cannot drift from what is actually offered. Server component: plain links and images.
export function SoftwareCourses() {
  return (
    <section aria-labelledby="software-courses-heading" className="px-4 py-14 sm:px-6 sm:py-16">
      <div className="mx-auto max-w-[1800px]">
        <div className="mx-auto max-w-3xl text-center">
          <div className="flex items-center justify-center gap-2 text-sm font-medium text-primary">
            <span className="size-1.5 rounded-full bg-brand-sky" aria-hidden="true" />
            Software Courses
          </div>
          <h2 id="software-courses-heading" className="mt-4 text-3xl font-semibold tracking-tight text-balance text-foreground sm:text-4xl lg:text-5xl">
            Learn the Software the Industry Uses.
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Single-software courses in design, video, 3D and game engines. Take them online or offline, each with practice
            after every lecture and final projects reviewed by a mentor.
          </p>
        </div>

        <div className="mt-10 grid gap-10 lg:mt-12">
          {SOFTWARE_MENU_GROUPS.map((group) => (
            <div key={group.title}>
              <div className="mb-4 flex items-end justify-between gap-4">
                <h3 className="text-xl font-semibold tracking-tight text-foreground">{group.title}</h3>
                <Link href={group.href} className="shrink-0 text-sm font-semibold text-primary hover:underline">
                  View all<span className="sr-only"> {group.title} courses</span>
                </Link>
              </div>
              <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
                {group.courses.map((course) => (
                  <li key={course.href}>
                    <Link
                      href={course.href}
                      className="group block h-full overflow-hidden rounded-2xl bg-card ring-1 ring-primary/10 transition-shadow duration-300 hover:shadow-[0_20px_45px_-25px_rgba(6,44,61,0.35)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                    >
                      <span className="relative block aspect-video w-full overflow-hidden bg-muted">
                        <Image
                          src={course.image}
                          alt={course.alt}
                          fill
                          sizes="(min-width: 1280px) 20vw, (min-width: 1024px) 30vw, (min-width: 640px) 45vw, 92vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </span>
                      <span className="flex items-start justify-between gap-2 p-4">
                        <span className="min-w-0">
                          <span className="block text-base font-semibold tracking-tight text-foreground">{course.label}</span>
                          <span className="mt-0.5 block text-sm text-muted-foreground">{course.meta} &middot; Online or Offline</span>
                        </span>
                        <ArrowUpRight className="mt-0.5 size-4 shrink-0 text-muted-foreground transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" aria-hidden="true" />
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <CompareBanner className="mt-12 !px-0 sm:!px-0" />
      </div>
    </section>
  );
}
