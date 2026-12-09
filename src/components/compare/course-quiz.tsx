"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, Check, Columns3, Info, Layers, Phone, RotateCcw, Share2, Sparkles, Trophy } from "lucide-react";
import { cn } from "cn";
import { CallbackForm } from "@/components/course/callback-form";
import { BUSINESS, FEES_CALL_HREF } from "@/data/business-facts";
import { QUIZ, decodeAnswers, encodeAnswers, scoreQuiz, type QuizMatch } from "@/data/quiz";
import { trackQuizComplete } from "@/lib/track";

const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-sky-300";
const XP_PER_ANSWER = 25;
const TOKEN = "quiz";

/** A bar that fills from empty to `pct` once it appears: the "fit" a course has with the visitor's answers. */
function FitBar({ pct }: { pct: number }) {
  const [on, setOn] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setOn(true));
    return () => cancelAnimationFrame(id);
  }, []);
  return (
    <div className="flex items-center gap-3">
      <div role="img" aria-label={`${pct} percent fit`} className="h-2.5 flex-1 overflow-hidden rounded-full bg-primary/15">
        <div className="h-full rounded-full bg-gradient-to-r from-brand-sky to-primary transition-[width] duration-700 ease-out motion-reduce:transition-none" style={{ width: on ? `${pct}%` : "0%" }} />
      </div>
      <span className="w-12 text-right text-sm font-semibold text-foreground tabular-nums">{pct}%</span>
    </div>
  );
}

function CourseImage({ match, className }: { match: QuizMatch; className?: string }) {
  const { image } = match.course;
  return (
    <span className={cn("relative block overflow-hidden bg-gradient-to-br from-[#0d5674] to-primary", className)}>
      {image.src ? <Image src={image.src} alt={image.alt} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-cover" /> : <Layers aria-hidden="true" className="absolute top-1/2 left-1/2 size-10 -translate-x-1/2 -translate-y-1/2 text-white/30" />}
    </span>
  );
}

/**
 * "Course Quest": four questions, one per screen, auto-advancing, with a Back button, a step count and an XP bar; then a
 * results page that explains each suggestion. No account and no personal details are needed to take it. The answers live
 * in the URL (?quiz=5-0-1-2) so a result can be shared and the browser's Back button behaves.
 */
export function CourseQuiz({ onCompare }: { onCompare: (slugs: string[]) => void }) {
  const [step, setStep] = useState(0); // 0 intro, 1..QUIZ.length questions, QUIZ.length + 1 results
  const [answers, setAnswers] = useState<number[]>([]);
  const [picked, setPicked] = useState<number | null>(null);
  const [shareNote, setShareNote] = useState("");
  const heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const done = step > QUIZ.length;
  const result = done ? scoreQuiz(answers) : null;

  // Restore a shared / bookmarked result. Read after mount (the page is static) and only when the token is valid.
  useEffect(() => {
    const a = decodeAnswers(new URLSearchParams(window.location.search).get(TOKEN));
    if (!a) return;
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time restore from the URL, which only exists in the browser
    setAnswers(a);
    setStep(QUIZ.length + 1);
  }, []);

  useEffect(() => () => void (timer.current && clearTimeout(timer.current)), []);
  // Move keyboard / screen-reader focus to the new question's heading each time the screen changes.
  useEffect(() => {
    if (step > 0) heading.current?.focus({ preventScroll: true });
  }, [step]);

  const setUrl = (token: string | null) => {
    const url = new URL(window.location.href);
    if (token) url.searchParams.set(TOKEN, token);
    else url.searchParams.delete(TOKEN);
    window.history.replaceState(null, "", url.toString());
  };

  function choose(optionIndex: number) {
    if (picked !== null) return;
    const next = [...answers.slice(0, step - 1), optionIndex];
    setPicked(optionIndex);
    setAnswers(next);
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    timer.current = setTimeout(() => {
      setPicked(null);
      if (next.length === QUIZ.length) {
        setUrl(encodeAnswers(next));
        const r = scoreQuiz(next);
        if (r) trackQuizComplete({ topCourse: r.matches[0].course.title, goal: r.archetype.name });
        setStep(QUIZ.length + 1);
      } else setStep(step + 1);
    }, reduce ? 0 : 320);
  }

  function restart() {
    setAnswers([]);
    setPicked(null);
    setUrl(null);
    setStep(1);
  }

  async function share() {
    if (!result) return;
    const top = result.matches[0].course.title;
    const text = `I'm ${result.archetype.name}. My Techno Gurukul course match: ${top}.`;
    const url = window.location.href;
    try {
      if (navigator.share) await navigator.share({ title: "My course match", text, url });
      else {
        await navigator.clipboard.writeText(`${text} ${url}`);
        setShareNote("Link copied. Paste it anywhere to share.");
      }
    } catch {
      window.open(`https://wa.me/?text=${encodeURIComponent(`${text} ${url}`)}`, "_blank", "noopener,noreferrer");
    }
  }

  const q = step >= 1 && step <= QUIZ.length ? QUIZ[step - 1] : null;
  const xp = Math.min(answers.length, QUIZ.length) * XP_PER_ANSWER;

  return (
    <section id="quest" aria-labelledby="quest-h" className="scroll-mt-28 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-[1100px] overflow-hidden rounded-[2rem] bg-[#0b3d50] text-white shadow-[0_30px_60px_-30px_rgba(6,44,61,0.7)]">
        <div className="relative p-5 sm:p-9">
          <span aria-hidden="true" className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-brand-sky/20 blur-3xl" />

          {/* ------------------------------------------------------------------ intro */}
          {step === 0 && (
            <div className="relative mx-auto max-w-2xl py-4 text-center motion-safe:animate-in motion-safe:fade-in motion-safe:duration-500">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/10 px-3.5 py-1.5 text-xs font-semibold tracking-widest text-sky-200 uppercase">
                <Sparkles className="size-3.5" aria-hidden="true" />
                Course Quest
              </span>
              <h2 id="quest-h" className="mt-5 text-3xl font-semibold tracking-tight text-balance sm:text-5xl">Find your course in 1 minute.</h2>
              <p className="mt-4 text-base leading-relaxed text-white/80 sm:text-lg">
                Four quick questions, and we match you to the course that fits what you want to make. No sign-up, no details needed.
              </p>
              <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row">
                <button type="button" onClick={() => setStep(1)} className={cn("inline-flex h-14 items-center gap-2 rounded-full bg-white px-9 text-lg font-semibold text-[#0b3d50] transition-transform hover:scale-[1.03] active:scale-100 motion-reduce:transition-none", FOCUS)}>
                  Start the quest
                  <ArrowRight className="size-5" aria-hidden="true" />
                </button>
                <a href="#find" className={cn("inline-flex min-h-11 items-center rounded-full px-5 text-base font-medium text-white/85 underline underline-offset-4 hover:text-white", FOCUS)}>
                  Skip, show me all courses
                </a>
              </div>
              <ul className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/70">
                <li>4 questions</li>
                <li aria-hidden="true">&middot;</li>
                <li>About 1 minute</li>
                <li aria-hidden="true">&middot;</li>
                <li>Earn up to 100 XP</li>
              </ul>
            </div>
          )}

          {/* ------------------------------------------------------------------ questions */}
          {q && (
            <div className="relative mx-auto max-w-3xl">
              <div className="flex items-center justify-between gap-3">
                <button type="button" onClick={() => { setPicked(null); setStep(step - 1); }} className={cn("inline-flex min-h-11 items-center gap-1.5 rounded-full px-3 text-sm font-medium text-white/85 hover:bg-white/10", FOCUS)}>
                  <ArrowLeft className="size-4" aria-hidden="true" />
                  Back
                </button>
                <p className="text-sm font-semibold text-sky-200">Question {step} of {QUIZ.length}</p>
                <p className="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1 text-sm font-semibold tabular-nums">
                  <Sparkles className="size-3.5 text-amber-300" aria-hidden="true" />
                  {xp} XP
                </p>
              </div>
              <div className="mt-4 grid grid-cols-4 gap-2" role="progressbar" aria-valuemin={0} aria-valuemax={QUIZ.length} aria-valuenow={step - 1} aria-label="Quiz progress">
                {QUIZ.map((_, i) => (
                  <span key={i} className="h-2 overflow-hidden rounded-full bg-white/15">
                    <span className={cn("block h-full rounded-full bg-gradient-to-r from-sky-300 to-white transition-[width] duration-500 motion-reduce:transition-none", i < step - 1 ? "w-full" : i === step - 1 && picked !== null ? "w-full" : "w-0")} />
                  </span>
                ))}
              </div>

              <div key={step} className="motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-right-4 motion-safe:duration-300">
                <h2 id="quest-h" ref={heading} tabIndex={-1} className="mt-7 text-2xl font-semibold tracking-tight text-balance outline-none sm:text-4xl">{q.title}</h2>
                <p className="mt-2 text-base text-white/75">{q.hint}</p>
                <div role="group" aria-labelledby="quest-h" className={cn("mt-6 grid gap-3", q.options.length > 4 ? "sm:grid-cols-2 lg:grid-cols-3" : "sm:grid-cols-2")}>
                  {q.options.map((o, i) => {
                    const on = picked === i || (picked === null && answers[step - 1] === i);
                    return (
                      <button
                        key={o.label}
                        type="button"
                        aria-pressed={on}
                        onClick={() => choose(i)}
                        className={cn(
                          "flex min-h-16 items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-left text-base leading-snug font-medium transition-all duration-200 motion-reduce:transition-none",
                          on ? "scale-[1.02] border-sky-300 bg-sky-300/20 text-white" : "border-white/20 bg-white/5 text-white/95 hover:border-white/50 hover:bg-white/10",
                          FOCUS
                        )}
                      >
                        <span>{o.label}</span>
                        <span aria-hidden="true" className={cn("flex size-6 shrink-0 items-center justify-center rounded-full border transition-all duration-200", on ? "scale-100 border-sky-300 bg-sky-300 text-[#0b3d50]" : "scale-90 border-white/30")}>
                          {on && <Check className="size-4" />}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
              <p role="status" className="sr-only">Question {step} of {QUIZ.length}</p>
            </div>
          )}

          {/* ------------------------------------------------------------------ results */}
          {done && result && (
            <div className="relative motion-safe:animate-in motion-safe:fade-in motion-safe:slide-in-from-bottom-3 motion-safe:duration-500">
              <div className="flex flex-wrap items-center justify-center gap-3 text-center">
                <span className="inline-flex items-center gap-2 rounded-full bg-amber-300 px-3.5 py-1.5 text-sm font-bold text-[#0b3d50]">
                  <Trophy className="size-4" aria-hidden="true" />
                  Quest complete! +{QUIZ.length * XP_PER_ANSWER} XP
                </span>
              </div>
              <div className="mx-auto mt-5 max-w-2xl text-center">
                <p className="text-sm font-semibold tracking-widest text-sky-200 uppercase">You are</p>
                <h2 id="quest-h" ref={heading} tabIndex={-1} className="mt-1 text-3xl font-semibold tracking-tight text-balance outline-none sm:text-5xl">{result.archetype.name}</h2>
                <p className="mt-3 text-base text-white/80 sm:text-lg">{result.archetype.line} Here {result.matches.length === 1 ? "is the course" : "are the courses"} that fit what you told us.</p>
              </div>

              {/* Best match */}
              {(() => {
                const m = result.matches[0];
                return (
                  <article className="mx-auto mt-8 grid max-w-4xl overflow-hidden rounded-3xl bg-card text-foreground shadow-xl md:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
                    <CourseImage match={m} className="aspect-video w-full md:aspect-auto md:min-h-full" />
                    <div className="p-5 sm:p-7">
                      <p className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-bold tracking-wide text-primary uppercase">
                        <Sparkles className="size-3.5" aria-hidden="true" />
                        Best match
                      </p>
                      <h3 className="mt-3 text-2xl font-semibold tracking-tight">{m.course.title}</h3>
                      <p className="mt-1 text-sm text-muted-foreground">{[m.course.category, m.course.duration, m.course.projects].filter(Boolean).join(" · ")}</p>
                      <div className="mt-4">
                        <p className="mb-1.5 text-sm font-medium text-foreground">Fit with your answers</p>
                        <FitBar pct={m.pct} />
                      </div>
                      {m.reasons.length > 0 && (
                        <ul className="mt-4 grid gap-2">
                          {m.reasons.map((r) => (
                            <li key={r} className="flex items-start gap-2.5 text-[15px] text-foreground">
                              <Check className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden="true" />
                              {r}
                            </li>
                          ))}
                        </ul>
                      )}
                      {m.cautions.length > 0 && (
                        <ul className="mt-3 grid gap-2 rounded-xl bg-amber-50 p-3 text-[15px] text-amber-950">
                          {m.cautions.map((c) => (
                            <li key={c} className="flex items-start gap-2.5">
                              <Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                              {c}
                            </li>
                          ))}
                        </ul>
                      )}
                      <Link href={m.course.href} className="mt-5 inline-flex h-12 w-full items-center justify-center gap-2 rounded-full bg-primary px-6 text-base font-semibold text-primary-foreground hover:bg-primary/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                        View {m.course.title}
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                      <CallbackForm courseSlug={m.course.slug} courseTitle={m.course.title} />
                    </div>
                  </article>
                );
              })()}

              {/* Also a good fit */}
              {result.matches.length > 1 && (
                <div className="mx-auto mt-6 max-w-4xl">
                  <h3 className="mb-3 text-lg font-semibold tracking-tight">Also a good fit</h3>
                  <div className="grid gap-4 sm:grid-cols-2">
                    {result.matches.slice(1).map((m) => (
                      <article key={m.course.slug} className="flex flex-col overflow-hidden rounded-2xl bg-card text-foreground">
                        <CourseImage match={m} className="aspect-video w-full" />
                        <div className="flex flex-1 flex-col p-4">
                          <h4 className="text-lg font-semibold tracking-tight">{m.course.title}</h4>
                          <p className="mt-0.5 text-sm text-muted-foreground">{[m.course.duration, m.course.projects].filter(Boolean).join(" · ")}</p>
                          <div className="mt-3"><FitBar pct={m.pct} /></div>
                          {m.reasons[0] && <p className="mt-3 text-sm text-foreground">{m.reasons.slice(0, 2).join(". ")}.</p>}
                          {m.cautions[0] && <p className="mt-2 flex items-start gap-2 text-sm text-amber-900"><Info className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{m.cautions[0]}</p>}
                          <Link href={m.course.href} className="mt-auto inline-flex min-h-11 items-center gap-1.5 pt-3 text-sm font-semibold text-primary hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                            View course
                            <ArrowRight className="size-4" aria-hidden="true" />
                          </Link>
                        </div>
                      </article>
                    ))}
                  </div>
                </div>
              )}

              <div className="mx-auto mt-7 flex max-w-4xl flex-wrap items-center justify-center gap-3">
                {result.matches.length > 1 && (
                  <button type="button" onClick={() => onCompare(result.matches.map((m) => m.course.slug))} className={cn("inline-flex min-h-12 items-center gap-2 rounded-full bg-white px-6 text-base font-semibold text-[#0b3d50] hover:bg-white/90", FOCUS)}>
                    <Columns3 className="size-4" aria-hidden="true" />
                    Compare these side by side
                  </button>
                )}
                <button type="button" onClick={share} className={cn("inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-base font-semibold text-white hover:bg-white/10", FOCUS)}>
                  <Share2 className="size-4" aria-hidden="true" />
                  Share my result
                </button>
                <button type="button" onClick={restart} className={cn("inline-flex min-h-12 items-center gap-2 rounded-full px-5 text-base font-medium text-white/85 hover:bg-white/10", FOCUS)}>
                  <RotateCcw className="size-4" aria-hidden="true" />
                  Retake the quest
                </button>
              </div>
              <p role="status" className="mt-2 text-center text-sm text-sky-200">{shareNote}</p>
              <p className="mx-auto mt-4 max-w-2xl text-center text-sm leading-relaxed text-white/70">
                This is a guide built from your four answers, not a promise or a placement. For advice, or to know the fees, call{" "}
                <a href={FEES_CALL_HREF} className="inline-flex items-center gap-1 font-semibold whitespace-nowrap text-white underline underline-offset-2">
                  <Phone className="size-3.5" aria-hidden="true" />
                  {BUSINESS.telephone}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
