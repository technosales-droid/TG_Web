import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { Hero } from "@/components/home/hero";
import { AvailableCourses } from "@/components/home/available-courses";
import { SoftwareCourses } from "@/components/home/software-courses";
import { LearningApproach } from "@/components/home/learning-approach";
import { OutcomesShowcase } from "@/components/home/outcomes-showcase";
import { ComingSoonPrograms } from "@/components/home/programs-preview";
import { ClosingCta } from "@/components/home/closing-cta";

export const metadata: Metadata = buildMetadata({
  title: "Techno Gurukul | AI, Digital Marketing, Design, 3D & Game Courses in Nashik",
  description:
    "A Nashik-based institute for practical learning: an Applied AI Program, Digital Marketing, and software courses in design, video, 3D and game engines, online or offline.",
  path: "/",
});

export default function Page() {
  return (
    <main>
      <Hero />
      <AvailableCourses />
      <SoftwareCourses />
      <LearningApproach />
      <OutcomesShowcase />
      <ComingSoonPrograms />
      <ClosingCta />
    </main>
  );
}
