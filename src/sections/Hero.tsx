import { useLayoutEffect, useRef } from "react";
import { ArrowRightIcon } from "../components/icons";
import OrbitingCirclesGlobe from "../components/ui/orbiting-circles-02";
import { gsap, EASE, prefersReducedMotion } from "../lib/motion";
import { openWaitlistModal } from "../lib/waitlist";
import { scrollToY } from "../lib/lenis";

/* ------------------------------------------------------------------ */
/* Headline: calm reveal + clear first-screen hierarchy               */
/* ------------------------------------------------------------------ */

type TitleWord = { text: string; accent?: boolean };

const TITLE: TitleWord[] = [
  { text: "Find" },
  { text: "leads" },
  { text: "with" },
  { text: "AI.", accent: true },
  { text: "Close" },
  { text: "deals" },
  { text: "in" },
  { text: "one" },
  { text: "workspace." },
];

function AnimatedTitle() {
  return (
    <h1
      aria-label="Find leads with AI. Close deals in one workspace."
      className="text-3xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.5rem]"
    >
      {TITLE.map((word, wordIdx) => (
        <span
          key={word.text + wordIdx}
          className="hero-word mr-2.5 inline-block overflow-hidden align-bottom last:mr-0 sm:mr-3.5"
        >
          <span
            className={`hero-word-inner inline-block ${
              word.accent
                ? "font-serif font-normal italic text-brand-600 dark:text-brand-400"
                : ""
            }`}
          >
            {word.text}
          </span>{" "}
        </span>
      ))}
    </h1>
  );
}

/* ------------------------------------------------------------------ */
/* Hero — first screen clarity + half-globe showcase                   */
/* ------------------------------------------------------------------ */

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

      gsap.fromTo(
        ".hero-word-inner",
        {
          yPercent: isMobile ? 0 : 18,
          opacity: isMobile ? 1 : 0.85,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: isMobile ? 0.2 : 0.35,
          ease: EASE.out,
          stagger: isMobile ? 0 : 0.02,
          delay: 0,
        },
      );
      gsap.fromTo(
        ".hero-stagger",
        {
          y: isMobile ? 0 : 8,
          opacity: isMobile ? 1 : 0.85,
        },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.2 : 0.4,
          ease: EASE.out,
          stagger: isMobile ? 0 : 0.04,
          delay: 0,
        },
      );
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const scrollToProduct = (event: React.MouseEvent<HTMLAnchorElement>) => {
    event.preventDefault();
    const target = document.getElementById("pillars");
    if (target) {
      const top = target.getBoundingClientRect().top + window.scrollY - 72;
      scrollToY(top);
    }
  };

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex flex-col justify-start items-center min-h-[calc(100svh-4rem)] overflow-hidden border-b border-stone-200 dark:border-white/10 bg-transparent pt-4 sm:pt-5 md:pt-6 lg:pt-7 pb-0"
    >
      {/* Subtle static surface grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />

      {/* Top Content: Value Proposition + Two Clear CTAs */}
      <div className="container-x relative z-10 w-full max-w-4xl text-center px-4">
        <div ref={contentRef} className="mx-auto">
          <div className="hero-stagger flex justify-center">
            <span className="eyebrow">Connected B2B Sales &amp; Social CRM</span>
          </div>

          <div className="mt-2.5 sm:mt-3">
            <AnimatedTitle />
          </div>

          <p className="hero-stagger mx-auto mt-2.5 sm:mt-3 max-w-2xl text-sm sm:text-base leading-relaxed text-stone-600 dark:text-stone-300">
            GTMSip brings AI lead sourcing, automated follow-ups, and official WhatsApp &amp; Instagram inboxes into one connected system for sales teams, D2C brands, and multi-brand agencies — replacing scattered spreadsheets and shared phones.
          </p>

          <div className="hero-stagger mt-4 sm:mt-5 flex flex-col sm:flex-row items-center justify-center gap-3">
            <button
              type="button"
              onClick={openWaitlistModal}
              className="btn-primary w-full sm:w-auto"
            >
              Join the waitlist
              <ArrowRightIcon size={16} />
            </button>
            <a
              href="#pillars"
              onClick={scrollToProduct}
              className="btn-secondary w-full sm:w-auto"
            >
              Explore the product
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Stage: Half Globe */}
      <div
        className="relative w-full overflow-hidden flex flex-col justify-end items-center flex-1 min-h-[360px] md:min-h-[440px]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 12%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 12%)",
        }}
      >
        {/* Background Orbiting Circles Globe — Half-dome horizon & concentric arches */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex items-end justify-center overflow-hidden"
        >
          <OrbitingCirclesGlobe />
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Connected Integrations Band (separated from core capabilities)     */
/* ------------------------------------------------------------------ */

const INTEGRATION_GROUPS = [
  {
    category: "Lead & Data Sources",
    items: [
      { name: "Firecrawl", detail: "Targeted web scraping & directory extraction" },
      { name: "Google Sheets & Drive", detail: "Structured spreadsheet sync & storage" },
    ],
  },
  {
    category: "AI Workflow Engines",
    items: [
      { name: "Claude MCP", detail: "Scoped assistant access to leads, deals & drafts" },
      { name: "OpenAI & Gemini", detail: "Lead enrichment, scoring & reply drafting" },
    ],
  },
  {
    category: "Channels & Settlement",
    items: [
      { name: "WhatsApp & Instagram APIs", detail: "Official Meta Business Cloud messaging" },
      { name: "Razorpay Payment Links", detail: "In-thread checkout links & payment status" },
    ],
  },
];

export function TrustStrip() {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="border-b border-stone-200 bg-stone-50/70 py-10 sm:py-12 dark:border-white/10 dark:bg-[#0B0A1A]/70"
    >
      <div className="container-x">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-brand-700 dark:text-brand-300">
              Connected Ecosystem
            </p>
            <h2 id="integrations-heading" className="mt-1 text-lg font-extrabold text-stone-900 dark:text-white sm:text-xl">
              Integrations built around your workflow
            </h2>
          </div>
          <p className="text-xs sm:text-sm text-stone-600 dark:text-stone-400">
            Official channel APIs, scoped AI tooling, and payment links connected without brittle bridges.
          </p>
        </div>

        <div className="mt-6 grid gap-4 md:grid-cols-3">
          {INTEGRATION_GROUPS.map((group) => (
            <div
              key={group.category}
              className="rounded-2xl border border-stone-200 bg-white p-5 dark:border-white/10 dark:bg-[#151228]"
            >
              <p className="font-mono text-[10.5px] font-bold uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                {group.category}
              </p>
              <ul className="mt-3 space-y-2.5">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="text-sm font-extrabold text-stone-900 dark:text-white">
                      {item.name}
                    </p>
                    <p className="text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                      {item.detail}
                    </p>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
