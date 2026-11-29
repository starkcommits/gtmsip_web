import { useLayoutEffect, useRef } from "react";
import { CheckIcon, ZapIcon } from "../components/icons";
import { ScrambleLabel } from "../components/cinematic/ScrambleLabel";
import OrbitingCirclesGlobe from "../components/ui/orbiting-circles-02";
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from "../lib/motion";

/* ------------------------------------------------------------------ */
/* Headline: word-by-word blur-to-sharp reveal + mask wipe             */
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
      aria-label="Find leads with AI. Close deals in one sales & marketing workspace."
      className="text-2xl font-extrabold leading-[1.12] tracking-tight sm:text-4xl md:text-5xl lg:text-[3.5rem]"
    >
      {TITLE.map((word, wordIdx) => (
        <span
          key={word.text + wordIdx}
          className="hero-word mr-2.5 inline-block overflow-hidden align-bottom last:mr-0 sm:mr-4"
        >
          <span
            className={`hero-word-inner inline-block ${
              word.accent
                ? "font-serif font-normal italic text-brand-500 [text-shadow:0_0_28px_rgba(139,92,246,0.65)] dark:text-brand-400"
                : ""
            }`}
          >
            {word.text}
          </span>
          {" "}
        </span>
      ))}
    </h1>
  );
}

/* ------------------------------------------------------------------ */
/* Hero — pinned scene 0 with warp exit                                */
/* ------------------------------------------------------------------ */

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const isMobile = typeof window !== "undefined" && window.innerWidth < 768;
      const introDelay = isMobile ? 0 : 0.15;

      // Intro: immediate rendering for instant LCP < 1.0s, subtle elevate on desktop
      gsap.fromTo(
        ".hero-word-inner",
        {
          yPercent: isMobile ? 0 : 25,
          opacity: isMobile ? 1 : 0.7,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: isMobile ? 0.2 : 0.4,
          ease: EASE.out,
          stagger: isMobile ? 0 : 0.03,
          delay: 0,
        },
      );
      gsap.fromTo(
        ".hero-stagger",
        {
          y: isMobile ? 0 : 12,
          opacity: isMobile ? 1 : 0.8,
        },
        {
          y: 0,
          opacity: 1,
          duration: isMobile ? 0.2 : 0.45,
          ease: EASE.out,
          stagger: isMobile ? 0 : 0.03,
          delay: 0,
        },
      );

      // Scroll: subtle fade and parallax on scroll without pinning
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "bottom top",
          scrub: 0.6,
        },
      });
      tl.to(
        contentRef.current,
        {
          opacity: 0.15,
          y: -40,
          ease: "none",
        },
        0,
      );
      tl.to(".hero-glow-left", { x: -100, opacity: 0 }, 0);
      tl.to(".hero-glow-right", { x: 100, opacity: 0 }, 0);
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex flex-col justify-start items-center min-h-[calc(100svh-4rem)] overflow-hidden border-b border-white/10 bg-transparent pt-6 sm:pt-8 md:pt-10 lg:pt-12 pb-0"
    >
      {/* Atmosphere */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid-pattern opacity-50" />
      <div
        aria-hidden="true"
        className="hero-glow-left pointer-events-none absolute -left-40 -top-52 h-[480px] w-[480px] rounded-full bg-brand-500/25 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="hero-glow-right pointer-events-none absolute -right-32 top-20 h-[380px] w-[380px] rounded-full bg-cyan-400/15 blur-3xl"
      />

      {/* corner brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-6 hidden lg:block">
        <span className="absolute left-0 top-0 h-8 w-8 border-l border-t border-brand-400/40" />
        <span className="absolute right-0 top-0 h-8 w-8 border-r border-t border-cyan-400/40" />
        <span className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-cyan-400/30" />
        <span className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-brand-400/30" />
      </div>

      {/* HUD micro labels */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden font-mono text-[10px] font-bold tracking-[0.18em] text-stone-700 dark:text-stone-300 lg:block">
        <span className="absolute left-10 top-16 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" />
          SYS.ONLINE
        </span>
        <span className="absolute right-10 top-16">LATENCY 12ms</span>
        <span className="absolute left-10 bottom-16">WEBHOOK 200</span>
        <span className="absolute right-10 bottom-16 text-brand-700 dark:text-brand-300">SCROLL TO SCRUB ▾</span>
      </div>

      {/* Top Content: Eyebrow, Headline, Subcopy */}
      <div className="container-x relative z-10 w-full max-w-4xl text-center px-4">
        <div ref={contentRef} className="mx-auto" style={{ willChange: "transform, opacity" }}>
          {/* Eyebrow */}
          <div className="hero-stagger flex justify-center">
            <ScrambleLabel text="AI for sales & social · Firecrawl · Claude MCP">
              <ZapIcon size={13} />
            </ScrambleLabel>
          </div>

          {/* Title */}
          <div className="mt-3 sm:mt-4 md:mt-5">
            <AnimatedTitle />
          </div>

          {/* Subcopy */}
          <p className="hero-stagger mx-auto mt-2.5 sm:mt-3 md:mt-3.5 max-w-2xl text-xs sm:text-sm md:text-base leading-relaxed text-stone-600 dark:text-stone-300">
            GTMSip is the AI-driven sales and social platform. Firecrawl scrapes
            lead lists, Google plugins pull and store data in your sheets, and
            Claude MCP wires it all into AI workflows — with a shared WhatsApp
            &amp; Instagram inbox to close every conversation.
          </p>
        </div>
      </div>

      {/* Bottom Stage: Half Globe */}
      <div className="relative w-full overflow-hidden flex flex-col justify-end items-center flex-1 min-h-[380px] md:min-h-[460px]">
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
/* Trust strip — velocity-linked marquee                                */
/* ------------------------------------------------------------------ */

const TRUST_ITEMS = [
  {
    title: "Firecrawl Lead Scraping",
    detail: "Scrape targeted lead lists from the web and push them straight into your pipeline.",
  },
  {
    title: "Claude MCP Endpoint",
    detail: "Approved AI assistants read and act on lead, conversation and payment events in real time.",
  },
  {
    title: "Google Plugins for Data",
    detail: "Scrape with Google plugins and store results in Sheets and Drive — no copy-paste.",
  },
  {
    title: "AI Workflows",
    detail: "Chain scraping, enrichment, follow-ups and handoffs into workflows your team triggers.",
  },
  {
    title: "Built on Official WhatsApp Business & Instagram APIs",
    detail: "Connected through Meta's official business APIs — no unofficial automation.",
  },
  {
    title: "Automated Opt-Out & 24-Hour Window Compliance",
    detail: "STOP is honoured automatically; window state is visible on every thread.",
  },
];

export function TrustStrip() {
  const rootRef = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const track = rootRef.current?.querySelector<HTMLElement>(".marquee-track");
      if (!track) return;

      // continuous marquee whose speed is boosted by scroll velocity
      const items = Array.from(track.querySelectorAll<HTMLElement>(".marquee-item"));
      let x = 0;
      let velocity = 0;
      let half = track.scrollWidth / 2;
      let raf = 0;

      const measure = () => {
        half = track.scrollWidth / 2;
      };
      window.addEventListener("resize", measure);

      const st = ScrollTrigger.create({
        trigger: rootRef.current,
        start: "top bottom",
        end: "bottom top",
        onUpdate: (self) => {
          velocity = self.getVelocity() / 900;
        },
      });

      const tick = () => {
        raf = requestAnimationFrame(tick);
        const base = 0.6;
        const speed = base + Math.min(6, Math.abs(velocity)) * Math.sign(velocity || 1);
        x -= speed;
        velocity *= 0.94;
        if (half > 0 && x <= -half) x += half;
        track.style.transform = `translate3d(${x}px,0,0)`;

        // light up items crossing the viewport centre
        const center = window.innerWidth / 2;
        for (const item of items) {
          const rect = item.getBoundingClientRect();
          const mid = rect.left + rect.width / 2;
          const lit = Math.abs(mid - center) < rect.width * 0.6;
          item.classList.toggle("marquee-lit", lit);
        }
      };
      raf = requestAnimationFrame(tick);

      return () => {
        cancelAnimationFrame(raf);
        window.removeEventListener("resize", measure);
        st.kill();
      };
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const row = (key: string) => (
    <ul key={key} className="flex shrink-0 items-stretch gap-4 pr-4" aria-hidden={key === "b"}>
      {TRUST_ITEMS.map((item) => (
        <li
          key={item.title}
          className="marquee-item glass-panel relative w-[300px] shrink-0 rounded-2xl p-4 sm:w-[340px]"
        >
          <span className="absolute left-3 top-3 h-3 w-3 border-l border-t border-brand-400/50" />
          <span className="absolute bottom-3 right-3 h-3 w-3 border-b border-r border-cyan-400/40" />
          <span className="flex items-start gap-3">
            <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-brand-500/15 text-brand-700 dark:bg-brand-400/15 dark:text-brand-300">
              <CheckIcon size={15} />
            </span>
            <span>
              <span className="block font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-stone-700 dark:text-stone-300">
                {String(TRUST_ITEMS.indexOf(item) + 1).padStart(2, "0")} / SYS.CHECK
              </span>
              <span className="mt-1 block text-[13px] font-extrabold leading-snug text-stone-900 dark:text-stone-100">
                {item.title}
              </span>
              <span className="mt-1 block text-xs leading-relaxed text-stone-600 dark:text-stone-300">
                {item.detail}
              </span>
            </span>
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <section
      id="trust"
      ref={rootRef}
      aria-label="Architecture highlights"
      className="relative overflow-hidden border-b border-white/10 bg-white/60 py-8 dark:bg-[#0B0A1A]/70"
    >
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-24 bg-gradient-to-r from-white to-transparent dark:from-[#0B0A1A]" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-24 bg-gradient-to-l from-white to-transparent dark:from-[#0B0A1A]" />
      <div className="marquee-mask overflow-hidden">
        <div className="marquee-track flex w-max">
          {row("a")}
          {row("b")}
        </div>
      </div>
      <p className="sr-only">
        Firecrawl lead scraping, Claude MCP endpoint, Google plugins for data,
        AI workflows, official WhatsApp Business &amp; Instagram APIs, and
        automated opt-out &amp; 24-hour window compliance.
      </p>
    </section>
  );
}
