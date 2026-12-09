// What a course means to an enquiry: the course's name and which of the contact form's fixed "interested in" options it
// belongs under. Used by the callback route (server) and the contact form's ?course= pre-fill (browser), so both agree.
import { ALL_OFFERINGS } from "@/data/programs";
import { AI_PROGRAM_SLUG, DM_PROGRAM_SLUG } from "@/lib/program-routes";

export function courseForEnquiry(slug: string): { title: string; interest: "AI Program" | "Digital Marketing" | "Software Courses" } | null {
  const o = ALL_OFFERINGS.find((x) => x.slug === slug);
  if (!o) return null;
  const interest = slug === AI_PROGRAM_SLUG ? "AI Program" : slug === DM_PROGRAM_SLUG ? "Digital Marketing" : "Software Courses";
  return { title: o.title, interest };
}

/** The contact page's link for "Apply Now" / "Enquire Now" on a course, so the form opens with that course chosen. */
export const contactHrefForCourse = (slug: string) => `/contact?course=${encodeURIComponent(slug)}`;
