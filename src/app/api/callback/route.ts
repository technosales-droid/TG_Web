import { randomUUID } from "node:crypto";
import type { NextRequest } from "next/server";
import { cellSafe, clean, displayPhone, isSubmissionId, normalizePhone, phoneError } from "@/lib/access";
import { courseForEnquiry } from "@/lib/course-enquiry";
import { PRIVACY_POLICY_VERSION } from "@/lib/legal-versions";
import { sendCapiEvent, splitName } from "@/lib/meta-capi";
import { SITE_URL } from "@/lib/site";
import { DeliveryUnavailable, deliver } from "@/server/delivery";
import { claim, clientIp, fail, guardPost, json, limited, release } from "@/server/guard";

export const dynamic = "force-dynamic";

/**
 * "Request a callback" on a course page: a name and a phone number, nothing else. It is stored as an enquiry (same tab,
 * same alerts, same duplicate handling) with no email and a message naming the course, so the team knows whom to ring and why.
 */
export async function POST(req: NextRequest) {
  const g = await guardPost(req, "callback", 8, 10 * 60_000, 60);
  if (g.res) return g.res;
  const b = g.body;
  if (typeof b.website === "string" && b.website !== "") return fail(400, "Invalid request.");
  if (typeof b.elapsedMs !== "number" || b.elapsedMs < 2000) return fail(400, "Please take a moment to check your details and try again.");

  const course = typeof b.courseSlug === "string" ? courseForEnquiry(b.courseSlug) : null;
  if (!course) return fail(400, "Unknown course.");
  const fullName = clean(b.fullName, 80);
  const phone = normalizePhone(clean(b.phone, 30));
  const errors: Record<string, string> = {};
  if (fullName.length < 2 || !/\p{L}/u.test(fullName)) errors.fullName = "Please enter your name.";
  const pe = phoneError(phone);
  if (pe) errors.phone = pe;
  if (b.consent !== true) errors.consent = "Please agree to be called.";
  if (Object.keys(errors).length) return json({ ok: false, error: "Please check the highlighted fields.", errors }, 400);

  // The same number asking about the same course again is one request; one number cannot flood the Sheet.
  const dupKey = `callback:${phone}:${b.courseSlug}`;
  if (!claim(dupKey)) return json({ ok: true });
  if (limited(`callback-phone:${phone}`, 3, 60 * 60_000)) {
    release(dupKey);
    return fail(429, "We already have your requests. We will call you soon, or you can call us directly.");
  }

  const now = new Date().toISOString();
  try {
    await deliver("enquiry", {
      id: isSubmissionId(b.submissionId) ? b.submissionId.toLowerCase() : randomUUID(),
      name: cellSafe(fullName),
      email: "",
      phone: displayPhone(phone),
      interest: course.interest,
      currentStatus: "",
      preferredContact: "Phone",
      heardVia: "",
      message: `CALLBACK REQUEST: please call about the ${course.title} course.`,
      consent: true,
      consentTimestamp: now,
      privacyPolicyVersion: PRIVACY_POLICY_VERSION,
      receivedAt: now,
      page: `/programs/${b.courseSlug}`,
    });
    const eventId = randomUUID();
    if (b.trackingAllowed === true) {
      void sendCapiEvent({
        eventName: "Lead",
        eventId,
        eventSourceUrl: `${SITE_URL}/programs/${b.courseSlug}`,
        user: {
          phone,
          ...splitName(fullName),
          clientIp: clientIp(req),
          userAgent: req.headers.get("user-agent") ?? undefined,
          fbp: req.cookies.get("_fbp")?.value,
          fbc: req.cookies.get("_fbc")?.value,
        },
        customData: { content_name: course.title },
      });
    }
    return json({ ok: true, eventId });
  } catch (e) {
    release(dupKey);
    if (e instanceof DeliveryUnavailable) {
      console.error("[callback] unavailable:", e.message);
      return fail(503, "We could not send your request right now. Please call us instead.");
    }
    throw e;
  }
}
