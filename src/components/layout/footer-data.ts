import { ABOUT_LINKS, LEARNING_LINKS, SOFTWARE_MENU_GROUPS, type NavLink } from "@/components/navigation/nav-data";
import { AI_PROGRAM_HREF, DM_PROGRAM_HREF } from "@/lib/program-routes";
import { BUSINESS } from "@/data/business-facts";

// Single source of truth for the global footer. Every value that is not yet verified is `null`;
// the footer only renders a value once it is filled in here.

export const footerBrand = {
  name: "Techno Gurukul",
  tagline: "Practical learning for skills you can build with.",
} as const;

export interface FooterGroup {
  title: string;
  links: NavLink[];
}

export const footerNavigation: FooterGroup[] = [
  {
    title: "Explore",
    links: [
      { label: "Home", href: "/" },
      { label: "Programs", href: "/programs" },
      { label: "Find your course", href: "/compare-courses" },
      { label: "Blogs", href: "/blogs" },
      { label: "Learning", href: "/learning" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    title: "Programs",
    links: [
      { label: "AI Course", href: AI_PROGRAM_HREF },
      { label: "Digital Marketing Course", href: DM_PROGRAM_HREF },
      ...SOFTWARE_MENU_GROUPS.map((g) => ({ label: g.title, href: g.href })),
    ],
  },
  {
    title: "Learning",
    links: LEARNING_LINKS,
  },
  {
    title: "Company",
    links: ABOUT_LINKS,
  },
];

export const footerLegal: NavLink[] = [
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Cookie Policy", href: "/cookie-policy" },
  { label: "Terms of Use", href: "/terms" },
  { label: "Community Guidelines", href: "/community-guidelines" },
  { label: "Privacy Requests", href: "/privacy-requests" },
  { label: "Refund Policy", href: "/legal/refund-policy" },
  { label: "Disclaimer", href: "/legal/disclaimer" },
  { label: "Contact", href: "/contact" },
];

// Set `href` to the verified profile URL to activate an icon. Still unverified profiles stay `null`.
export type SocialId = "instagram" | "facebook" | "linkedin" | "youtube" | "whatsapp" | "threads" | "pinterest";

// The web copy's Contact page lists the email, phone and address below; all three are real, verified values.
//
// `phone` and `whatsapp` are deliberately two different numbers, each answered by a different thing: `phone`
// is the one real human counselor's line (every "tel:" link on the site -- footer, legal pages, Contact page,
// the floating Call button -- reads this one), while `whatsapp` is a WhatsApp Business number backed by an
// automated chatbot/virtual assistant (answers questions, sends brochures) that cannot take a voice call at
// all, so it is never used to build a "tel:" link anywhere. `whatsapp` is wa.me's plain international digits
// format, no "+", spaces or leading zero. Declared before footerSocials so the social icon below can reuse it
// as the single source of truth, rather than a second hardcoded copy of the digits.
export const footerContact: {
  email: string | null;
  phone: string | null;
  whatsapp: string | null;
  /** Same number as `whatsapp`, formatted for display (wa.me needs plain digits; every visible label needs the
   * human "+91 XXXXX XXXXX" form) -- now that the two numbers differ, both need to actually be visible, not
   * just the phone one, so this can't stay an icon-only link with no digits shown anywhere. */
  whatsappDisplay: string | null;
} = {
  email: BUSINESS.email,
  phone: "+91 73871 52953",
  whatsapp: "917387139952",
  whatsappDisplay: "+91 73871 39952",
};

export const footerSocials: { id: SocialId; label: string; href: string | null }[] = [
  { id: "instagram", label: "Instagram", href: "https://www.instagram.com/_technogurukul_/" },
  { id: "facebook", label: "Facebook", href: "https://www.facebook.com/share/1EsCQmrfKt/" },
  { id: "linkedin", label: "LinkedIn", href: "https://www.linkedin.com/company/technogurukul" },
  { id: "youtube", label: "YouTube", href: "https://www.youtube.com/@techno_gurukul" },
  { id: "whatsapp", label: "WhatsApp", href: footerContact.whatsapp ? `https://wa.me/${footerContact.whatsapp}` : null },
  { id: "threads", label: "Threads", href: "https://www.threads.com/@_technogurukul_" },
  { id: "pinterest", label: "Pinterest", href: "https://pin.it/1EuzMsFLY" },
];

// Office number and building were provided by the team; the rest of the address is the place
// Google Maps resolves for the team's share link (XQXG+VJ2 Platinum Plaza, Tilak Wadi, Nashik).
export const footerLocation: {
  name: string;
  type: string;
  locality: string;
  shortAddress: string | null;
  address: string | null;
  mapUrl: string | null;
  mapEmbedUrl: string | null;
} = {
  name: "Techno Gurukul",
  type: "Learning Institute",
  locality: "Nashik, Maharashtra, India",
  shortAddress: "Office No. 305, Platinum Plaza",
  address:
    "Office No. 305, Platinum Plaza, opp. Ramayan Bungalow, next to Jain Oswal Boarding, Tilak Wadi, Police Staff Colony, Nashik, Maharashtra 422002",
  mapUrl: "https://maps.app.goo.gl/HhqURkxhHpr5fCt29",
  mapEmbedUrl:
    "https://www.google.com/maps?q=XQXG%2BVJ2%20Platinum%20Plaza%2C%20Tilak%20Wadi%2C%20Nashik%2C%20Maharashtra%20422002&z=16&output=embed",
};
