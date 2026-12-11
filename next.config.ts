import type { NextConfig } from "next";

// Security headers. The CSP allows what the site actually uses: its own scripts, styles (Next inlines both), images,
// video and self-hosted fonts, plus the single Google Maps embed in the footer and contact page, YouTube (the
// hero's video card: a thumbnail image, and the player only once a visitor clicks play), the full Google
// tag-platform surface documented at https://developers.google.com/tag-platform/security/guides/csp: GTM itself
// (gtm.js, its /td and /a image-beacon diagnostics, and tagmanager.google.com for Preview/Debug mode), the GA4
// tag configured inside that GTM container (there is no separate GA4 script in this codebase), and the
// doubleclick.net/googlesyndication.com endpoints Google's own guide lists for tags (e.g. Google Ads
// conversion/remarketing) commonly added to the same container later -- allowed now so adding one doesn't need
// another CSP deploy. (Google's guide also lists a `https://*.google.<TLD>` entry for every Google country
// domain; CSP source syntax has no TLD wildcard, so that one is intentionally left out -- add specific ccTLD
// hosts here if a future tag needs one.) Also the Meta Pixel (src/components/analytics/meta-pixel.tsx):
// connect.facebook.net loads its script, and www.facebook.com is both its tracking-call endpoint and its
// <noscript> fallback image. All of this only ever loads once a visitor allows analytics/marketing in their
// cookie preferences (src/lib/consent.ts). The GTM and Meta Pixel <noscript> fallbacks (src/app/layout.tsx) are
// the one exception: they need frame-src/img-src unconditionally, since they only matter to visitors with JS
// disabled, for whom that consent gate could never have run anyway. Applied to production builds only, because
// the dev server needs eval and websockets for hot reload.
const csp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://tagmanager.google.com https://connect.facebook.net",
  "style-src 'self' 'unsafe-inline' https://tagmanager.google.com",
  "img-src 'self' data: blob: https://i.ytimg.com https://www.googletagmanager.com https://*.google-analytics.com https://ssl.gstatic.com https://www.gstatic.com https://*.g.doubleclick.net https://www.facebook.com",
  "media-src 'self'",
  "font-src 'self' data:",
  "connect-src 'self' https://www.googletagmanager.com https://www.google.com https://www.google-analytics.com https://*.google-analytics.com https://*.analytics.google.com https://*.g.doubleclick.net https://pagead2.googlesyndication.com https://www.facebook.com",
  "frame-src https://www.google.com https://www.youtube-nocookie.com https://www.googletagmanager.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
  "upgrade-insecure-requests",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: csp }] : []),
];

const nextConfig: NextConfig = {
  poweredByHeader: false,

  // Lets the dev server's HMR/fonts load when previewed through GoDaddy's Node hosting, which proxies the app
  // through a subdomain of its own rather than localhost. Harmless in production: this only affects next dev.
  allowedDevOrigins: ["*.preview.c40.airoapp.ai"],

  // Files behind the access gate live in /private-content (not /public) and are read by the file route.
  outputFileTracingIncludes: { "/api/content/**": ["./private-content/**"] },

  // The hero's video card thumbnail, once a real YouTube video id is set (src/components/home/hero-video-card.tsx).
  images: { remotePatterns: [{ protocol: "https", hostname: "i.ytimg.com" }] },

  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },

  async redirects() {
    return [
      // The Mission, Why, Approach and Facilities & Faculty pages are folded into /about.
      ...["mission", "why-technogurukul", "approach", "facilities"].map((slug) => ({ source: `/about/${slug}`, destination: "/about", permanent: true })),
      // There is no dedicated faculty page or per-member pages.
      { source: "/faculty", destination: "/about", permanent: true },
      { source: "/faculty/:slug", destination: "/about", permanent: true },
      // The Privacy Policy and Terms moved out of /legal.
      { source: "/legal/privacy-policy", destination: "/privacy-policy", permanent: true },
      { source: "/legal/terms-conditions", destination: "/terms", permanent: true },
      // Career Paths was retired and replaced by Blogs.
      { source: "/career-paths", destination: "/blogs", permanent: true },
      { source: "/career-paths/:slug", destination: "/blogs", permanent: true },
      // Program slugs migrated to keyword-bearing URLs (SEO Phase 3). Keep these forever -- old links,
      // bookmarks and any external site that linked the old slug must keep working.
      { source: "/programs/tg-digital-marketing", destination: "/programs/digital-marketing-course-nashik", permanent: true },
      { source: "/programs/tg-gameforge", destination: "/programs/game-development-course-nashik", permanent: true },
      // The old combined Game Development Professional Program page is gone (archived, see
      // archive/game-development-paused/). Old links, bookmarks and blog posts land on the Unity / Unreal courses.
      // `permanent: false` (a 307) because the combined program may return; the courses it points at exist today.
      { source: "/programs/game-development-course-nashik", destination: "/programs?category=game-engines-and-cinematics", permanent: false },
      // The two Cinematics & Environments courses are paused (archive/cinematics-courses-paused/); 307, not 301, because they may return.
      { source: "/programs/unity-cinematics-and-environments-course-nashik", destination: "/programs?category=game-engines-and-cinematics", permanent: false },
      { source: "/programs/unreal-cinematics-and-environments-course-nashik", destination: "/programs?category=game-engines-and-cinematics", permanent: false },
    ];
  },
};

export default nextConfig;
