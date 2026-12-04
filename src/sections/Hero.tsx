import { useLayoutEffect, useRef } from "react";
import { ArrowRightIcon } from "../components/icons";
import OrbitingCirclesGlobe from "../components/ui/orbiting-circles-02";
import { gsap, EASE, prefersReducedMotion } from "../lib/motion";
import { openWaitlistModal } from "../lib/waitlist";
import { scrollToY } from "../lib/lenis";

/* ------------------------------------------------------------------ */
/* Hero — composed Ink hierarchy over preserved dark grid & globe     */
/* ------------------------------------------------------------------ */

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;

      gsap.fromTo(
        ".hero-stagger",
        {
          y: isMobile ? 0 : 8,
          opacity: isMobile ? 1 : 0.85,
        },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.18 : 0.36,
          ease: EASE.out,
          stagger: isMobile ? 0 : 0.045,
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
      className="relative flex flex-col justify-start items-center min-h-[calc(100svh-4rem)] overflow-hidden border-b border-stone-200 dark:border-[#eef0f5]/[0.08] bg-transparent pt-6 sm:pt-8 md:pt-10 pb-0"
    >
      {/* Preserved background surface grid */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-pattern opacity-40" />

      {/* Top Content: Deliberate hierarchy + two primary actions */}
      <div className="container-x relative z-10 w-full max-w-4xl text-center px-4">
        <div className="mx-auto">
          <p className="hero-stagger eyebrow">
            WhatsApp, Instagram &amp; B2B lead automation
          </p>

          <h1 className="hero-stagger mt-3 text-[2.25rem] font-medium leading-[1.06] tracking-[-0.03em] text-stone-900 sm:text-5xl lg:text-[3.5rem] dark:text-[#eef0f5]">
            Find leads with AI,
            <br className="hidden sm:block" />{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              close deals in one workspace
            </span>
          </h1>

          <p className="hero-stagger mx-auto mt-4 max-w-[36rem] text-[15px] sm:text-[17px] leading-[1.55] text-stone-600 dark:text-[#a3a9b8]">
            One connected system for AI lead sourcing, automated follow-ups, and official WhatsApp &amp; Instagram inboxes — built for sales teams and agencies replacing scattered sheets and shared phones.
          </p>

          <div className="hero-stagger mt-5 sm:mt-6 flex flex-col sm:flex-row items-center justify-center gap-3">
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

      {/* Bottom Stage: Preserved Half Globe Horizon */}
      <div
        className="relative w-full overflow-hidden flex flex-col justify-end items-center flex-1 min-h-[360px] md:min-h-[440px]"
        style={{
          maskImage: "linear-gradient(to bottom, transparent 0%, black 12%)",
          WebkitMaskImage: "linear-gradient(to bottom, transparent 0%, black 12%)",
        }}
      >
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
/* Connected Integrations Band (architectural hairline specification) */
/* ------------------------------------------------------------------ */

const INTEGRATION_GROUPS = [
  {
    index: "01",
    category: "Lead & data sources",
    items: [
      { name: "Google Places API & Firecrawl", detail: "Directory search and website email extraction" },
      { name: "Google Sheets & Drive", detail: "Structured spreadsheet sync and storage" },
    ],
  },
  {
    index: "02",
    category: "AI workflow engines",
    items: [
      { name: "Claude MCP", detail: "Scoped assistant access to leads, deals, and drafts" },
      { name: "OpenAI & Gemini", detail: "Lead enrichment, scoring, and reply drafting" },
    ],
  },
  {
    index: "03",
    category: "Channels & settlement",
    items: [
      { name: "WhatsApp & Instagram APIs", detail: "Official Meta Business Cloud messaging" },
      { name: "Razorpay Payment Links", detail: "In-thread checkout links and payment status" },
    ],
  },
];

export function TrustStrip() {
  return (
    <section
      id="integrations"
      aria-labelledby="integrations-heading"
      className="border-b border-stone-200 bg-stone-50/70 py-12 sm:py-16 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]"
    >
      <div className="container-x">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="eyebrow">Connected ecosystem</p>
            <h2
              id="integrations-heading"
              className="mt-1.5 text-xl font-medium tracking-[-0.02em] text-stone-900 dark:text-[#eef0f5] sm:text-2xl"
            >
              Integrations built around your workflow
            </h2>
          </div>
          <p className="text-sm text-stone-600 dark:text-[#a3a9b8]">
            Official channel APIs, scoped AI tooling, and payment links connected without brittle bridges.
          </p>
        </div>

        <div className="mt-6 grid overflow-hidden rounded-2xl border border-stone-200 bg-white divide-y divide-stone-200 md:grid-cols-3 md:divide-y-0 md:divide-x dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:divide-[#eef0f5]/[0.08]">
          {INTEGRATION_GROUPS.map((group) => (
            <div key={group.category} className="p-5 sm:p-6">
              <p className="flex items-center gap-2 font-mono text-xs font-medium text-stone-500 tabular-nums dark:text-[#7a8296]">
                <span>{group.index}</span>
                <span>·</span>
                <span>{group.category}</span>
              </p>
              <ul className="mt-4 space-y-3">
                {group.items.map((item) => (
                  <li key={item.name}>
                    <p className="text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-[13px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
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
