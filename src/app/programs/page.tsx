import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { breadcrumbSchema, courseListSchema } from "@/lib/schema";
import { ALL_OFFERINGS } from "@/data/programs";
import { JsonLd } from "@/components/seo/json-ld";
import { ProgramsDiscoverySection } from "@/components/programs/discovery/programs-discovery-section";
import { ProgramsFinalCta } from "@/components/programs/programs-final-cta";
import { ProgramsHero } from "@/components/programs/programs-hero";
import { CompareBanner } from "@/components/programs/compare-banner";

// TEMPORARY: Game Development dropped from this title/description while the course is paused (see
// active-programs.ts) -- this page no longer lists or links it, so its own metadata shouldn't claim it does.
// Restore the original wording once the course is back.
export const metadata: Metadata = buildMetadata({
  title: "Programs & Software Courses | Nashik",
  description:
    "Explore Techno Gurukul's programs in Nashik: Applied AI, Digital Marketing and single-software courses in design, video, 3D and game engines, online or offline.",
  path: "/programs",
});

export default function Page() {
  return (
    <main>
      <JsonLd data={breadcrumbSchema([{ name: "Programs", path: "/programs" }])} />
      <JsonLd data={courseListSchema(ALL_OFFERINGS.map((o) => ({ name: o.title, path: o.href })))} />
      <ProgramsHero />
      <CompareBanner />
      <ProgramsDiscoverySection />
      <ProgramsFinalCta />
    </main>
  );
}
