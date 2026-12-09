"use client";

import { useState } from "react";
import { CheckCircle2, PhoneCall } from "lucide-react";
import { cn } from "cn";
import { Honeypot } from "@/components/access/form-ui";
import { newSubmissionId, phoneError, normalizePhone } from "@/lib/access";
import { read } from "@/lib/consent";
import { trackLead } from "@/lib/track";
import { formatPhone } from "@/components/contact/contact-submit";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";
const FIELD =
  "block h-11 w-full rounded-lg border border-primary/20 bg-background px-3.5 text-base text-foreground placeholder:text-muted-foreground outline-none transition-[border-color,box-shadow] duration-150 hover:border-primary/40 focus-visible:border-primary focus-visible:ring-4 focus-visible:ring-primary/15";

/**
 * "Request a callback" on a course page: name + phone, sent to /api/callback and stored as an enquiry. Collapsed by
 * default so the card stays short; the confirmation appears only after the server confirmed it saved the request.
 */
export function CallbackForm({ courseSlug, courseTitle }: { courseSlug: string; courseTitle: string }) {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");
  const [openedAt] = useState(() => Date.now());
  const [submissionId] = useState(newSubmissionId);
  const [errors, setErrors] = useState<{ name?: string; phone?: string; consent?: string }>({});
  const [failure, setFailure] = useState<string | null>(null);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setFailure(null);
    const next: typeof errors = {};
    if (name.trim().length < 2 || !/\p{L}/u.test(name)) next.name = "Please enter your name.";
    const pe = phoneError(normalizePhone(phone));
    if (pe) next.phone = pe;
    if (!consent) next.consent = "Please agree to be called.";
    setErrors(next);
    if (Object.keys(next).length) return;
    setSending(true);
    try {
      const res = await fetch("/api/callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ fullName: name, phone, courseSlug, consent, website, submissionId, elapsedMs: Date.now() - openedAt, trackingAllowed: read().marketing }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setSent(true);
        trackLead({ contentName: courseTitle, eventId: typeof data.eventId === "string" ? data.eventId : undefined });
      } else setFailure(data.error ?? "Something went wrong. Please try again, or call us.");
    } catch {
      setFailure("We could not reach the server. Please try again, or call us.");
    }
    setSending(false);
  }

  if (sent) {
    return (
      <p role="status" className="mt-4 flex items-start gap-2 rounded-lg bg-primary/10 p-3 text-sm leading-relaxed text-foreground">
        <CheckCircle2 className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
        Thank you. We have your number and will call you about {courseTitle}.
      </p>
    );
  }

  return (
    <div className="mt-4 border-t border-primary/10 pt-4">
      {!open ? (
        <button
          type="button"
          onClick={() => setOpen(true)}
          aria-expanded="false"
          className={cn("inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-none border border-primary/30 text-base font-semibold text-primary hover:bg-primary/5", FOCUS)}
        >
          <PhoneCall className="size-4" aria-hidden="true" />
          Request a callback
        </button>
      ) : (
        <form noValidate onSubmit={onSubmit} aria-label={`Request a callback about ${courseTitle}`} className="grid gap-3">
          <p className="text-sm font-semibold text-foreground">We&rsquo;ll call you back about {courseTitle}</p>
          <div>
            <label htmlFor={`cb-name-${courseSlug}`} className="mb-1 block text-sm font-medium text-foreground">Your name</label>
            <input id={`cb-name-${courseSlug}`} type="text" autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} aria-invalid={!!errors.name} className={cn(FIELD, errors.name && "border-destructive")} />
            {errors.name && <p role="alert" className="mt-1 text-sm text-destructive">{errors.name}</p>}
          </div>
          <div>
            <label htmlFor={`cb-phone-${courseSlug}`} className="mb-1 block text-sm font-medium text-foreground">Phone number</label>
            <input id={`cb-phone-${courseSlug}`} type="tel" inputMode="tel" autoComplete="tel" placeholder="98765 43210" value={phone} onChange={(e) => setPhone(formatPhone(e.target.value))} aria-invalid={!!errors.phone} className={cn(FIELD, errors.phone && "border-destructive")} />
            {errors.phone && <p role="alert" className="mt-1 text-sm text-destructive">{errors.phone}</p>}
          </div>
          <div className="flex items-start gap-2.5">
            <input id={`cb-consent-${courseSlug}`} type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} aria-invalid={!!errors.consent} className={cn("tg-checkbox mt-0.5 size-5 shrink-0", FOCUS)} />
            <label htmlFor={`cb-consent-${courseSlug}`} className="text-sm leading-relaxed text-foreground">I agree to be called by Techno Gurukul about this course.</label>
          </div>
          {errors.consent && <p role="alert" className="-mt-1 text-sm text-destructive">{errors.consent}</p>}
          <Honeypot value={website} onChange={setWebsite} />
          {failure && <p role="alert" className="text-sm text-destructive">{failure}</p>}
          <button
            type="submit"
            disabled={sending}
            className={cn("inline-flex h-11 items-center justify-center rounded-none bg-primary text-base font-semibold text-primary-foreground hover:bg-primary/90 disabled:opacity-70", FOCUS)}
          >
            {sending ? "Sending..." : "Call me back"}
          </button>
        </form>
      )}
    </div>
  );
}
