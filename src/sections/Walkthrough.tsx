import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { AlertIcon } from "../components/icons";
import { Avatar, Pill } from "../components/mockups/common";
import { ScrambleLabel } from "../components/cinematic/ScrambleLabel";
import { scrollToY } from "../lib/lenis";

const STEPS = [
  {
    id: "comment",
    n: 1,
    label: "Comment arrives",
    title: "Someone comments a keyword",
    body: "A follower comments “INFO” on your Reel or post. GTMSip detects the keyword against that post's automation rule.",
    visual: (
      <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
        <p className="text-xs font-extrabold text-stone-700 dark:text-stone-200">
          📹 Summer lookbook · Reel · <span data-countup="12.4" data-countup-decimals="1" data-countup-suffix="k views">12.4k views</span>
        </p>
        <p className="type-in mt-3 rounded-lg rounded-bl-sm bg-white px-3 py-2 text-sm font-bold text-stone-700 shadow-sm dark:bg-[#272247] dark:text-stone-200">
          bloomstudio: INFO
        </p>
        <p className="mt-2 text-[11px] font-bold text-stone-500 dark:text-stone-400">
          Trigger matched · rule: “lookbook keyword”
        </p>
      </div>
    ),
  },
  {
    id: "reply",
    n: 2,
    label: "Public reply",
    title: "Instant public comment reply",
    body: "GTMSip posts your configured reply under their comment — visible to everyone, which keeps engagement on the post itself.",
    visual: (
      <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-white/10 dark:bg-white/[0.04]">
        <p className="text-xs font-extrabold text-stone-700 dark:text-stone-200">
          📹 Summer lookbook · Reel
        </p>
        <p className="mt-3 rounded-lg rounded-bl-sm bg-white px-3 py-2 text-sm font-bold text-stone-700 shadow-sm dark:bg-[#272247] dark:text-stone-200">
          bloomstudio: INFO
        </p>
        <p className="bubble-pop mt-2 rounded-lg rounded-br-sm bg-brand-600 px-3 py-2 text-sm font-semibold text-white">
          Sent you the details in your DMs! ✉️
        </p>
        <p className="mt-2 text-[11px] font-bold text-brand-600 dark:text-brand-400">
          ✓ Public reply posted · <span data-countup="0.8" data-countup-decimals="1" data-countup-suffix="s">0.8s</span>
        </p>
      </div>
    ),
  },
  {
    id: "dm",
    n: 3,
    label: "Private DM",
    title: "Automated private message",
    body: "The conversation continues with the single private reply Instagram allows per comment — carrying your link or message, inside the 24-hour window.",
    visual: (
      <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 dark:border-white/10 dark:bg-black/40">
        <p className="text-[11px] font-extrabold uppercase tracking-wide text-stone-500">
          Direct message · private
        </p>
        <p className="slide-left mt-3 rounded-lg rounded-bl-sm bg-white dark:bg-white/10 text-stone-800 dark:text-stone-200 px-3 py-2 text-sm shadow-sm border border-stone-200/60 dark:border-transparent">
          Hey! Here's the lookbook and pricing you asked for 👇
        </p>
        <p className="slide-left mt-2 inline-block rounded-lg rounded-br-sm bg-brand-600 px-3 py-2 text-sm font-semibold text-white" style={{ animationDelay: "0.15s" }}>
          gtmsip.com/bloom-lookbook
        </p>
        <p className="mt-2.5 flex flex-wrap gap-2">
          <Pill tone="green">✓ Delivered</Pill>
          <Pill tone="blue">24h window open</Pill>
        </p>
      </div>
    ),
  },
  {
    id: "lead",
    n: 4,
    label: "Lead in CRM",
    title: "Lead captured in your CRM",
    body: "The contact, the keyword and the source post are saved as a lead with an owner — ready for your team to pick up from the shared inbox.",
    visual: (
      <div className="rounded-xl border border-stone-200 bg-white p-4 dark:border-white/10 dark:bg-[#1e1a3a]">
        <p className="flex items-center gap-3">
          <Avatar initials="BS" tone="violet" />
          <span>
            <span className="block text-sm font-extrabold text-stone-800 dark:text-white">
              Bloom Studio
            </span>
            <span className="block text-[11px] font-bold text-stone-500 dark:text-stone-400">
              Lead · created 12:04:11
            </span>
          </span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <Pill tone="blue">keyword: INFO</Pill>
          <Pill tone="green">Owner: Arjun M.</Pill>
          <Pill>Stage: New lead</Pill>
        </div>
        <p className="mt-3 rounded-lg bg-stone-50 px-3 py-2 text-[11.5px] font-semibold text-stone-500 dark:bg-white/[0.05] dark:text-stone-400">
          Source: Instagram comment on “Summer lookbook”
        </p>
      </div>
    ),
  },
];

export function CommentToDmWalkthrough() {
  const [active, setActive] = useState(0);
  const stepElementsRef = useRef<(HTMLDivElement | null)[]>([]);
  const isClickingRef = useRef(false);

  const current = STEPS[active] ?? STEPS[0];

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickingRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = stepElementsRef.current.indexOf(entry.target as HTMLDivElement);
            if (idx !== -1) setActive(idx);
          }
        });
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0.1,
      }
    );

    stepElementsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goToStep = (idx: number) => {
    setActive(idx);
    const el = stepElementsRef.current[idx];
    if (el) {
      isClickingRef.current = true;
      const top = el.getBoundingClientRect().top + window.scrollY - 160;
      scrollToY(top);
      window.setTimeout(() => {
        isClickingRef.current = false;
      }, 600);
    }
  };

  return (
    <section
      id="walkthrough"
      className="relative border-b border-stone-200 bg-stone-50/60 dark:border-white/10 dark:bg-white/[0.02] py-20 sm:py-28"
      aria-labelledby="walkthrough-title"
    >
      <div className="container-x relative z-10">
        <div className="max-w-2xl">
          <ScrambleLabel text="Comment-to-DM · live walkthrough" />
          <h2 id="walkthrough-title" className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            From “INFO” comment to{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              booked lead
            </span>{" "}
            in four steps.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 dark:text-stone-400">
            Automate high-intent Instagram Reel comments into private DM conversations and CRM leads compliant with Meta Business APIs.
          </p>
        </div>

        <div className="mt-12 lg:mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.1fr] relative">
          {/* Left Column: 4 narrative step cards + honest callout */}
          <div className="space-y-6">
            <ol className="relative space-y-4" aria-label="Comment-to-DM steps">
              {STEPS.map((step, idx) => {
                const isActive = idx === active;
                const isDone = idx < active;
                return (
                  <li key={step.id}>
                    <div
                      ref={(el) => {
                        stepElementsRef.current[idx] = el;
                      }}
                      className="scroll-mt-40"
                    >
                      <button
                        type="button"
                        aria-current={isActive ? "step" : undefined}
                        onClick={() => goToStep(idx)}
                        className={`group flex w-full items-start gap-4 rounded-2xl border p-5 sm:p-6 text-left transition-all duration-300 ${
                          isActive
                            ? "border-brand-500 bg-white shadow-[0_20px_50px_-20px_rgba(124,58,237,0.4)] dark:border-brand-400/60 dark:bg-[#151228]"
                            : "border-stone-200 bg-white/70 hover:border-brand-300 hover:bg-white dark:border-white/10 dark:bg-white/[0.03] dark:hover:border-brand-400/30 dark:hover:bg-white/[0.06]"
                        }`}
                      >
                        <span
                          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-sm font-extrabold transition-colors ${
                            isActive
                              ? "bg-brand-600 text-white shadow-md shadow-brand-500/30"
                              : isDone
                                ? "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400"
                                : "bg-stone-100 text-stone-500 dark:bg-white/10 dark:text-stone-300"
                          }`}
                        >
                          {isDone ? "✓" : step.n}
                        </span>

                        <div className="flex-1">
                          <span className="block text-base font-extrabold text-stone-900 dark:text-white group-hover:text-brand-600 dark:group-hover:text-brand-400 transition-colors">
                            {step.label}
                          </span>
                          <span className="mt-1.5 block text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                            {step.body}
                          </span>
                        </div>
                      </button>

                      {/* Mobile (< lg): show visual immediately beneath the active step */}
                      {isActive && (
                        <div className="mt-4 lg:hidden">
                          <div className="card card-spot relative p-5">
                            <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400 mb-3">
                              <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">
                                {step.n}
                              </span>
                              {step.title}
                            </p>
                            {step.visual}
                          </div>
                        </div>
                      )}
                    </div>
                  </li>
                );
              })}
            </ol>

            {/* Honest callout explaining Meta platform compliance */}
            <div className="mt-8 flex items-start gap-4 rounded-2xl border border-amber-300/80 bg-amber-50/80 p-5 dark:border-amber-400/30 dark:bg-amber-400/[0.08]">
              <AlertIcon
                size={20}
                className="mt-0.5 shrink-0 text-amber-600 dark:text-amber-400"
              />
              <div className="text-xs sm:text-[13px] leading-relaxed text-amber-900 dark:text-amber-200">
                <p className="text-sm font-extrabold text-amber-900 dark:text-amber-300">
                  The honest version of how this works
                </p>
                <ul className="mt-2.5 space-y-2">
                  <li>
                    <strong>One private reply per comment</strong> — that's an
                    Instagram platform rule, and GTMSip automates exactly that
                    single compliant message.
                  </li>
                  <li>
                    <strong>24-hour window</strong> — free-form replies are only
                    permitted within 24 hours of the prospect's message; after that, official pre-approved templates apply.
                  </li>
                  <li>
                    <strong>Automatic opt-out</strong> — if someone opts out,
                    GTMSip automatically halts all further automated sequences to that contact.
                  </li>
                </ul>
              </div>
            </div>
          </div>

          {/* Right Column: Sticky Visual Simulator on Desktop */}
          <div className="hidden lg:block self-stretch relative">
            <div className="sticky top-28 xl:top-32 w-full">
            <div className="card card-spot relative p-7 shadow-2xl border border-stone-200 dark:border-white/10 bg-white dark:bg-[#151228]">
              <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-brand-400/50" />
              <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-cyan-400/40" />

              <div className="flex items-center justify-between border-b border-stone-200/60 dark:border-white/10 pb-4 mb-5">
                <p className="flex items-center gap-2 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-600 text-[10px] text-white">
                    {current.n}
                  </span>
                  {current.title}
                </p>
                <span className="font-mono text-[10px] text-stone-500 dark:text-stone-400">
                  Step {current.n} of {STEPS.length}
                </span>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.id}
                  initial={{ opacity: 0, y: 12, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -12, scale: 0.98 }}
                  transition={{ duration: 0.25, ease: "easeOut" }}
                >
                  <div className="max-w-md mx-auto">{current.visual}</div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
  );
}
