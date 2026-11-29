import { useLayoutEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { ArrowRightIcon, CheckIcon, ZapIcon } from "../components/icons";
import { ScrambleLabel } from "../components/cinematic/ScrambleLabel";
import OrbitingCirclesGlobe from "../components/ui/orbiting-circles-02";
import { gsap, ScrollTrigger, EASE, prefersReducedMotion } from "../lib/motion";
import { openWaitlistModal, useWaitlistCount } from "../lib/waitlist";
import { useTheme } from "../lib/theme";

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
      className="text-3xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl"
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
  const { count, total, remaining } = useWaitlistCount();
  const { resolved } = useTheme();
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

      // Scroll: headline scales/fades back → warp into scene 2
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: rootRef.current,
          start: "top top",
          end: "+=90%",
          pin: true,
          pinSpacing: true,
          scrub: 0.6,
          anticipatePin: 1,
        },
      });
      tl.to(
        contentRef.current,
        {
          scale: 1.18,
          opacity: 0,
          y: -60,
          ease: "power2.in",
          duration: 1,
        },
        0,
      );
      tl.to(".hero-glow-left", { x: -160, opacity: 0, duration: 1 }, 0);
      tl.to(".hero-glow-right", { x: 160, opacity: 0, duration: 1 }, 0);
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <section
      id="hero"
      ref={rootRef}
      className="relative flex flex-col justify-start items-center min-h-[calc(100svh-4rem)] lg:min-h-[calc(100vh-4rem)] overflow-hidden border-b border-white/10 bg-transparent pt-2 sm:pt-3 lg:pt-4"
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
      {/* Background Orbiting Circles Globe — Half-dome horizon & concentric arches */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 z-0 flex items-end justify-center overflow-hidden"
      >
        <OrbitingCirclesGlobe />
      </div>
      {/* corner brackets */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-6 hidden lg:block">
        <span className="absolute left-0 top-0 h-8 w-8 border-l border-t border-brand-400/40" />
        <span className="absolute right-0 top-0 h-8 w-8 border-r border-t border-cyan-400/40" />
        <span className="absolute bottom-0 left-0 h-8 w-8 border-b border-l border-cyan-400/30" />
        <span className="absolute bottom-0 right-0 h-8 w-8 border-b border-r border-brand-400/30" />
      </div>

      {/* HUD micro labels */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden font-mono text-[10px] font-bold tracking-[0.18em] text-stone-700 dark:text-stone-300 lg:block">
        <span className="absolute left-10 top-12 flex items-center gap-1.5">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-400" />
          SYS.ONLINE
        </span>
        <span className="absolute right-10 top-12">LATENCY 12ms</span>
        <span className="absolute left-10 bottom-24">WEBHOOK 200</span>
        <span className="absolute right-10 bottom-24 text-brand-700 dark:text-brand-300">SCROLL TO SCRUB ▾</span>
      </div>

      {/* Content */}
      <div className="container-x relative z-10 pt-1 pb-4 sm:pt-2 sm:pb-6 lg:pt-2 lg:pb-8 text-center">
        <div ref={contentRef} className="mx-auto max-w-4xl" style={{ willChange: "transform, opacity" }}>
          {/* Logo */}
          <div className="hero-stagger relative mx-auto mb-3 sm:mb-4 flex justify-center">
            <span
              aria-hidden="true"
              className="absolute inset-0 mx-auto h-18 w-18 rounded-full bg-brand-500/30 blur-2xl"
            />
            <div className="relative flex h-[68px] w-[68px] sm:h-[76px] sm:w-[76px] items-center justify-center rounded-[18px] border border-stone-200/80 bg-white/95 p-2.5 shadow-[0_18px_45px_-18px_rgba(124,58,237,0.25)] ring-1 ring-stone-900/5 backdrop-blur-sm dark:border-white/15 dark:bg-[#121024]/90 dark:shadow-[0_18px_45px_-18px_rgba(46,16,101,0.65)] dark:ring-white/15">
              <picture>
                <source
                  type="image/webp"
                  srcSet={resolved === "dark" ? "/images/symbol-dark-2x.webp" : "/images/symbol-light-2x.webp"}
                />
                <img
                  src={resolved === "dark" ? "/images/symbol-dark-2x.webp" : "/images/symbol-light-2x.webp"}
                  alt="GTMSip — AI Sales Automation & Meta Business Platform"
                  width={56}
                  height={56}
                  {...{ fetchpriority: "high" }}
                  decoding="async"
                  className="h-full w-full object-contain"
                />
              </picture>
            </div>
          </div>

          {/* Eyebrow */}
          <div className="hero-stagger flex justify-center">
            <ScrambleLabel text="AI for sales & social · Firecrawl · Claude MCP">
              <ZapIcon size={13} />
            </ScrambleLabel>
          </div>

          {/* Title */}
          <div className="mt-3 sm:mt-4">
            <AnimatedTitle />
          </div>

          {/* Subcopy */}
          <p className="hero-stagger mx-auto mt-3 sm:mt-4 max-w-2xl text-sm sm:text-base lg:text-lg leading-relaxed text-stone-600 dark:text-stone-300">
            GTMSip is the AI-driven sales and social platform. Firecrawl scrapes
            lead lists, Google plugins pull and store data in your sheets, and
            Claude MCP wires it all into AI workflows — with a shared WhatsApp
            &amp; Instagram inbox to close every conversation.
          </p>

          {/* Special Offer & Spots Tracker Badge */}
          <div className="hero-stagger mt-3 sm:mt-3.5 flex justify-center px-2">
            <button
              type="button"
              onClick={openWaitlistModal}
              className="group inline-flex max-w-full flex-wrap items-center justify-center gap-2 rounded-2xl border border-brand-500/30 bg-brand-50/90 px-3.5 py-1.5 text-center text-[11px] font-bold text-brand-800 shadow-sm transition hover:border-brand-500 hover:bg-brand-100/90 sm:rounded-full sm:px-4 sm:text-xs dark:border-brand-400/30 dark:bg-brand-500/10 dark:text-brand-300 dark:hover:bg-brand-500/20"
            >
              <span className="flex h-2 w-2 shrink-0 rounded-full bg-emerald-500 animate-pulse" />
              <span>Special Offer: First 100 users get 50% lifetime discount</span>
              <span className="shrink-0 rounded-full bg-brand-600 px-2 py-0.5 font-mono text-[10px] font-extrabold text-white sm:text-[11px]">
                {count}/{total} spots
              </span>
            </button>
          </div>

          {/* CTAs */}
          <div className="hero-stagger mt-3 sm:mt-3.5 flex w-full max-w-sm flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center">
            <button
              type="button"
              onClick={openWaitlistModal}
              data-magnetic
              className="group btn-primary relative w-full overflow-hidden px-8 py-3 text-base sm:w-auto"
            >
              <span className="btn-shimmer" aria-hidden="true" />
              Join the waitlist
              <ArrowRightIcon
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </button>
            <Link to="/how-it-works" data-magnetic className="btn-secondary w-full px-7 py-3 text-center sm:w-auto">
              See how it works
            </Link>
          </div>

          {/* Trust line */}
          <p className="hero-stagger mt-3 sm:mt-3.5 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs font-semibold text-stone-600 dark:text-stone-300">
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon size={13} className="text-brand-600 dark:text-brand-400" />
              Firecrawl-powered lead scraping
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon size={13} className="text-brand-600 dark:text-brand-400" />
              Claude MCP &amp; AI workflows
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon size={13} className="text-brand-600 dark:text-brand-400" />
              Google Sheets &amp; Drive plugins
            </span>
            <span aria-hidden="true" className="hidden sm:inline">
              ·
            </span>
            <span className="inline-flex items-center gap-1.5">
              <CheckIcon size={13} className="text-brand-600 dark:text-brand-400" />
              Official WhatsApp Business &amp; Instagram APIs
            </span>
          </p>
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
