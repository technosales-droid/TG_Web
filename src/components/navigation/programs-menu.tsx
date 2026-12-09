import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Columns3, Sparkles } from "lucide-react";
import { cn } from "cn";
import {
  NavigationMenuContent,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuTrigger,
} from "@/components/ui/navigation-menu";
import { COMPARE_LINK, SECONDARY_PROGRAMS, SIGNATURE_PROGRAM, SOFTWARE_MENU_GROUPS, type MenuCourse, type ProgramLink } from "@/components/navigation/nav-data";

function Tile({
  program,
  flagship,
  className,
}: {
  program: ProgramLink;
  flagship?: boolean;
  className?: string;
}) {
  return (
    <NavigationMenuLink
      render={<Link href={program.href} />}
      closeOnClick
      className={cn(
        "group/item relative block items-stretch overflow-hidden rounded-2xl bg-muted p-0 text-white hover:bg-muted hover:text-white focus:bg-muted focus:text-white",
        className
      )}
    >
      {program.image ? (
        <Image
          src={program.image}
          alt=""
          fill
          sizes={flagship ? "480px" : "240px"}
          className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover/item:scale-105"
        />
      ) : (
        <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-br from-[#0b3d50] via-primary/80 to-brand-sky/60">
          <Sparkles
            className={cn(
              "absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-white/20 transition-transform duration-700 ease-out motion-safe:group-hover/item:scale-105",
              flagship ? "size-20" : "size-12"
            )}
          />
        </div>
      )}
      <span aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent" />

      {flagship && (
        <span className="absolute top-4 left-4 rounded-full bg-brand-sky px-3 py-1 text-[11px] font-semibold tracking-wide text-white uppercase">
          Signature Course
        </span>
      )}
      <span className="absolute top-3 right-3 flex size-8 items-center justify-center rounded-full bg-white text-foreground opacity-0 transition-all duration-300 motion-safe:translate-y-1 group-hover/item:opacity-100 motion-safe:group-hover/item:translate-y-0 group-focus-visible/item:opacity-100">
        <ArrowUpRight className="size-4" aria-hidden="true" />
      </span>

      <span className={cn("absolute inset-x-0 bottom-0 block", flagship ? "p-5" : "p-3.5")}>
        <span className={cn("block leading-tight font-semibold", flagship ? "text-2xl" : "text-sm")}>{program.label}</span>
        <span className={cn("mt-1 block text-white/80", flagship ? "max-w-xs text-sm" : "line-clamp-2 text-xs")}>
          {program.tagline}
        </span>
      </span>
    </NavigationMenuLink>
  );
}

function CourseLink({ course }: { course: MenuCourse }) {
  return (
    <NavigationMenuLink
      render={<Link href={course.href} />}
      closeOnClick
      className="group/item w-full min-w-0 flex-row items-center gap-3 rounded-xl p-1.5"
    >
      <span className="relative size-11 shrink-0 overflow-hidden rounded-lg bg-muted">
        <Image src={course.image} alt="" fill sizes="44px" className="object-cover transition-transform duration-500 motion-safe:group-hover/item:scale-110" />
      </span>
      <span className="min-w-0 flex-1">
        <span className="block text-sm leading-snug font-medium text-foreground">{course.label}</span>
        <span className="block text-xs text-muted-foreground">{course.meta}</span>
      </span>
    </NavigationMenuLink>
  );
}

export function ProgramsMenu() {
  return (
    <NavigationMenuItem>
      <NavigationMenuTrigger>Programs</NavigationMenuTrigger>
      <NavigationMenuContent>
        <div className="w-[min(64rem,calc(100vw-3rem))] p-5">
          <div className="mb-4 flex items-center justify-between px-1">
            <p className="text-xs font-semibold tracking-widest text-muted-foreground uppercase">Explore Programs</p>
            <NavigationMenuLink
              render={<Link href="/programs" />}
              closeOnClick
              className="group/item w-auto gap-1.5 px-3 py-1.5 text-sm font-medium text-primary"
            >
              View All Programs
              <ArrowRight
                className="size-4 transition-transform duration-300 motion-safe:group-hover/item:translate-x-1"
                aria-hidden="true"
              />
            </NavigationMenuLink>
          </div>

          <div className="grid grid-cols-[minmax(0,0.95fr)_repeat(3,minmax(0,1fr))] gap-x-6">
            <div className="grid content-start gap-3">
              <Tile program={SIGNATURE_PROGRAM} flagship className="h-[11.25rem]" />
              {SECONDARY_PROGRAMS.map((program) => (
                <Tile key={program.href} program={program} className="h-[8.25rem]" />
              ))}
            </div>
            {SOFTWARE_MENU_GROUPS.map((group) => (
              <div key={group.title} className="min-w-0">
                <NavigationMenuLink
                  render={<Link href={group.href} />}
                  closeOnClick
                  className="mb-1 w-auto px-1.5 py-1 text-[11px] font-semibold tracking-wider whitespace-nowrap text-primary uppercase"
                >
                  {group.title}
                </NavigationMenuLink>
                <ul className="grid grid-cols-[minmax(0,1fr)] gap-0.5">
                  {group.courses.map((course) => (
                    <li key={course.href}>
                      <CourseLink course={course} />
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <NavigationMenuLink
            render={<Link href={COMPARE_LINK.href} />}
            closeOnClick
            className="group/item mt-5 flex-row items-center justify-between gap-3 rounded-2xl border border-primary/15 bg-accent/70 px-4 py-3 hover:bg-accent"
          >
            <span className="flex items-center gap-3">
              <span aria-hidden="true" className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <Columns3 className="size-5" />
              </span>
              <span>
                <span className="block text-sm font-semibold text-foreground">Not sure which course? Take the 1-minute quest</span>
                <span className="block text-xs text-muted-foreground">Answer 4 quick questions, or put courses side by side.</span>
              </span>
            </span>
            <ArrowRight className="size-4 shrink-0 text-primary transition-transform duration-300 motion-safe:group-hover/item:translate-x-1" aria-hidden="true" />
          </NavigationMenuLink>
        </div>
      </NavigationMenuContent>
    </NavigationMenuItem>
  );
}
