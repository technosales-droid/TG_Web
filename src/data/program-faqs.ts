// FAQ content per program: shown on the program page and in its FAQPage schema (so what the schema claims
// always matches what the page actually displays). Every fixed question below is answerable purely from facts
// already published elsewhere in this codebase (course-catalogue.ts, course-details.ts, business-facts.ts) --
// none of it is invented. The data-driven entries at the end of each list only appear once the matching field in
// business-facts.ts is filled in; until then they're simply absent, not shown with a placeholder answer.
import { FEES_CALL_TEXT, PROGRAM_FACTS } from "./business-facts";
import { AI_PROGRAM_SLUG, DM_PROGRAM_SLUG } from "@/lib/program-routes";
import { SOFTWARE_COURSES, type SoftwareCourse } from "./software-courses";

export interface FaqItem {
  question: string;
  answer: string;
}

const dm = PROGRAM_FACTS[DM_PROGRAM_SLUG];
const ai = PROGRAM_FACTS[AI_PROGRAM_SLUG];

export const DM_FAQ: FaqItem[] = [
  {
    question: "Is the Digital Marketing course online or offline?",
    answer: "It's taught offline, in person, at Techno Gurukul's institute in Nashik, Maharashtra.",
  },
  {
    question: "How long is the Digital Marketing course?",
    answer: "The program runs for 3 to 3.5 months.",
  },
  {
    question: "Where is the course held?",
    answer: "At Techno Gurukul's Nashik institute, Office No. 305, Platinum Plaza, Tilak Wadi, Nashik, Maharashtra.",
  },
  {
    question: "What does the Digital Marketing curriculum cover?",
    answer:
      "18 modules covering 205 topics across strategy, content, SEO, social media, paid advertising (Meta Ads and Google Ads), analytics, AI-assisted marketing and an optional Agency Building module.",
  },
  {
    question: "What projects will I build?",
    answer:
      `You'll work through ${dm.projectsLabel}: a social media project (strategy through reporting), an SEO project (keyword research through Search Console), a paid ads project (Meta Ads and Google Ads through reporting), and a complete business project that combines a website, social media, SEO, paid ads and analytics into one campaign.`,
  },
  {
    question: "What roles can the Digital Marketing course prepare me for?",
    answer:
      "It's built around three readiness tracks: job-ready roles such as Digital Marketing Executive, Social Media Executive, SEO Executive or Performance Marketing Executive; freelance-ready skills to package and sell services like Meta Ads, Google Ads, SEO or content; and agency-ready skills covering niche selection, pricing, proposals, client onboarding and basic agency operations.",
  },
  {
    question: "What happens in the Agency Building module?",
    answer:
      "It's an optional module covering how to run a small digital marketing agency or freelance practice: the agency business model, choosing a niche, selecting and packaging services, pricing strategy, proposals and contracts, client onboarding, SOPs, managing a team or freelancers, client reporting, and scaling from freelancer to agency.",
  },
  ...(dm.fee ? [{ question: "What is the fee for the Digital Marketing course?", answer: dm.fee }] : []),
  ...(dm.emi ? [{ question: "Is EMI available for the Digital Marketing course?", answer: dm.emi }] : []),
  ...(dm.eligibility ? [{ question: "Who is eligible for the Digital Marketing course?", answer: dm.eligibility }] : []),
  ...(dm.certificate ? [{ question: "Do I get a certificate?", answer: dm.certificate }] : []),
  ...(dm.nextBatch ? [{ question: "When is the next batch?", answer: dm.nextBatch }] : []),
  ...(dm.timings ? [{ question: "What are the class timings?", answer: dm.timings }] : []),
  ...(dm.demoClassAvailable !== null
    ? [{ question: "Is a demo class available?", answer: dm.demoClassAvailable ? "Yes, a demo class is available -- contact us to arrange one." : "A demo class is not currently offered for this program." }]
    : []),
];

export const AI_FAQ: FaqItem[] = [
  {
    question: "Is the AI Program online or offline?",
    answer: "It's taught offline, in person, at Techno Gurukul's institute in Nashik, Maharashtra.",
  },
  {
    question: "How long is the AI Program?",
    answer: "The program runs for 3.5 months.",
  },
  {
    question: "Where is the course held?",
    answer: "At Techno Gurukul's Nashik institute, Office No. 305, Platinum Plaza, Tilak Wadi, Nashik, Maharashtra.",
  },
  {
    question: "What does the AI Program curriculum cover?",
    answer:
      "9 modules covering 53 topics: AI foundations and prompting, a Claude deep dive, a generative AI studio covering creative concepts and AI-assisted writing, image generation, video generation, voice/music/song generation, AI-assisted website creation, automation with n8n and Make.com, and agentic AI development with Claude Code.",
  },
  {
    question: "What will I build?",
    answer: `You'll work through ${ai.projectsLabel}: an AI work kit, a creative campaign, a digital experience, workflow automations, an AI assistant prototype and a final capstone demonstration.`,
  },
  {
    question: "Do I need to know how to code?",
    answer:
      "No prior coding experience is required to start. The program builds up from prompting and no-code AI tools through to AI-assisted website creation, workflow automation and, in the final module, development work using Claude Code.",
  },
  {
    question: "Which AI tools will I use?",
    answer:
      "Tools explored across the program include ChatGPT, Claude and Gemini; image tools such as Adobe Firefly, Canva and Ideogram; video tools such as Google Flow, Runway and Kling; voice and music tools such as ElevenLabs and Suno; website builders such as Framer, Lovable, Replit and Wix; and n8n, Make.com and Claude Code for automation and development. The program's own material notes that specific tools, access and pricing can change, and each batch uses suitable tools available at the time.",
  },
  ...(ai.fee ? [{ question: "What is the fee for the AI Program?", answer: ai.fee }] : []),
  ...(ai.emi ? [{ question: "Is EMI available for the AI Program?", answer: ai.emi }] : []),
  ...(ai.eligibility ? [{ question: "Who is eligible for the AI Program?", answer: ai.eligibility }] : []),
  ...(ai.certificate ? [{ question: "Do I get a certificate?", answer: ai.certificate }] : []),
  ...(ai.nextBatch ? [{ question: "When is the next batch?", answer: ai.nextBatch }] : []),
  ...(ai.timings ? [{ question: "What are the class timings?", answer: ai.timings }] : []),
  ...(ai.demoClassAvailable !== null
    ? [{ question: "Is a demo class available?", answer: ai.demoClassAvailable ? "Yes, a demo class is available -- contact us to arrange one." : "A demo class is not currently offered for this program." }]
    : []),
];

// The single-software courses: every answer is built from the course's own facts in software-courses.ts.
const softwareFaq = (c: SoftwareCourse): FaqItem[] => [
  {
    question: `Is the ${c.title} course online or offline?`,
    answer:
      "You can take it Online or Offline. The lectures, assignments and projects are the same. Offline adds institute PCs for up to 3 hours of practice a day and in-person mentor sessions at the institute in Nashik on Fridays and Saturdays.",
  },
  { question: `How long is the ${c.title} course?`, answer: `${c.duration.toLowerCase()}, with ${c.sessions}.` },
  {
    question: `What will I build in the ${c.title} course?`,
    answer: `${c.projectsLabel.charAt(0).toUpperCase()}${c.projectsLabel.slice(1)}: ${c.projects.map((p) => p.title).join("; ")}.`,
  },
  { question: `What do I need to take the ${c.title} course?`, answer: c.requirements.join(" ") },
  { question: `What is the fee for the ${c.title} course?`, answer: FEES_CALL_TEXT },
];

export const PROGRAM_FAQS: Record<string, FaqItem[]> = {
  [AI_PROGRAM_SLUG]: [...AI_FAQ, { question: "What is the fee for the AI Program?", answer: FEES_CALL_TEXT }],
  [DM_PROGRAM_SLUG]: [...DM_FAQ, { question: "What is the fee for the Digital Marketing course?", answer: FEES_CALL_TEXT }],
  ...Object.fromEntries(SOFTWARE_COURSES.map((c) => [c.slug, softwareFaq(c)])),
};
