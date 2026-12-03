import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mockup } from "../components/mockups";
import type { PreviewKey } from "../data/features";
import { ArrowRightIcon, CheckIcon } from "../components/icons";
import { scrollToY } from "../lib/lenis";

interface Pillar {
  id: string;
  label: string;
  preview: PreviewKey;
  title: string;
  description: string;
  bullets: string[];
  sampleEvent: string;
  planned?: string;
  href: string;
}

const PILLARS: Pillar[] = [
  {
    id: "ai",
    label: "Lead Capture",
    preview: "scraper",
    title: "Find and capture leads",
    description:
      "Discover local businesses via the Official Google Places API (New) and enrich company sites via Firecrawl, sync to Google Sheets & Drive, and route workflows through Claude MCP.",
    bullets: [
      "Google Maps (Official Google Places API New) directory search by niche & radius",
      "Firecrawl website email enrichment and structured web extraction",
      "Bi-directional sync with Google Sheets & Drive + Claude MCP tools",
      "Public directory leads default to \"unconfirmed\" consent before WhatsApp outreach",
    ],
    sampleEvent: 'GET /v1/places-finder -> 200 · { "niche": "Dentists", "source": "google_places", "enrich": "firecrawl" }',
    href: "/features/lead-scraping-firecrawl",
  },
  {
    id: "inbox",
    label: "Conversations",
    preview: "inbox",
    title: "Manage WhatsApp & Instagram conversations",
    description:
      "Handle every customer message, comment reply, and DM in a single shared queue with teammate assignment, collision detection, and full contact history.",
    bullets: [
      "Unified WhatsApp & Instagram inbox (Open / Snoozed / Resolved)",
      "Owner assignment, internal notes, and @mentions per thread",
      "Visible 24-hour messaging window timer on every chat",
      "Canned replies and contact CRM context side-by-side",
    ],
    sampleEvent: 'WA message.received -> 200 · { "thread": "th_4821", "window": "24h open" }',
    href: "/solutions/whatsapp-marketing",
  },
  {
    id: "automations",
    label: "Automations",
    preview: "commentDm",
    title: "Automate marketing & follow-ups",
    description:
      "Convert high-intent comments into private DMs, broadcast approved WhatsApp templates to opted-in segments, and run conditional drip follow-ups.",
    bullets: [
      "Keyword comment-to-DM replies on Instagram Reels and posts",
      "Scheduled broadcasts restricted to Meta-approved templates",
      "Multi-step drip sequences with wait & reply branches",
      "Automatic opt-out suppression across active sequences",
    ],
    sampleEvent: 'IG comment.keyword -> 200 · { "trigger": "INFO", "post": "summer-lookbook" }',
    href: "/solutions/instagram-automation",
  },
  {
    id: "crm",
    label: "CRM Pipelines",
    preview: "pipeline",
    title: "Manage CRM pipelines",
    description:
      "Track leads from initial message to closed deal across custom stages, keeping every conversation thread tied directly to its opportunity record.",
    bullets: [
      "Custom visual deal stages scoped per workspace",
      "Automatic lead attribution from comments, DMs, and web imports",
      "Linked WhatsApp & Instagram conversation history per deal",
      "Filtering by owner, stage, source, and deal value",
    ],
    sampleEvent: 'CRM deal.stage_changed -> 200 · { "deal": "dl_1193", "stage": "Proposal sent" }',
    href: "/features/leads-pipelines-payments",
  },
  {
    id: "payments",
    label: "Payments & Analytics",
    preview: "analytics",
    title: "Process payments & measure performance",
    description:
      "Create Razorpay Payment Links inside sales chats with payment status reconciled back to deals, alongside team response metrics and Meta ad attribution.",
    bullets: [
      "In-thread Razorpay Payment Links (checkout stays on Razorpay)",
      "Webhook-backed payment status synced onto deal cards",
      "First-response time and resolution reporting per inbox",
      "Campaign attribution metrics for connected Meta ad accounts",
    ],
    sampleEvent: 'PAY payment.captured -> 200 · { "order": "#4821", "status": "paid" }',
    href: "/features/analytics-meta-ads",
  },
  {
    id: "teams",
    label: "Teams & Workspaces",
    preview: "team",
    title: "Manage teams & workspaces",
    description:
      "Run distinct brands from separate workspaces under one agency login, keeping channels, contacts, pipelines, and reporting scoped by workspace.",
    bullets: [
      "Available: Workspace-scoped channels, contacts, and reporting",
      "Available: Owner, Admin, and Agent role-based permissions",
      "Available: Manual and tag-based conversation routing",
    ],
    sampleEvent: 'WS role.applied -> 200 · { "workspace": "Bloom Studio", "role": "Agent" }',
    planned: "Planned (in development): Client brand approval workflows & scheduled publishing calendar (Plan & Publish).",
    href: "/features/teams-roles-workspaces",
  },
];

/* ------------------------------------------------------------------ */
/* FeaturePillars — Sticky Split-Scroll Architecture                  */
/* ------------------------------------------------------------------ */

export function FeaturePillars() {
  const [active, setActive] = useState(0);
  const cardsRef = useRef<(HTMLElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const isFirstMount = useRef(true);
  const isClickingRef = useRef(false);

  const activePillar = PILLARS[active] ?? PILLARS[0];

  useEffect(() => {
    if (isFirstMount.current) {
      isFirstMount.current = false;
      return;
    }
    const container = tabListRef.current;
    const tab = tabRefs.current[active];
    if (container && tab) {
      const scrollLeft = tab.offsetLeft - container.clientWidth / 2 + tab.clientWidth / 2;
      container.scrollTo({
        left: Math.max(0, scrollLeft),
        behavior: "smooth",
      });
    }
  }, [active]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (isClickingRef.current) return;
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = cardsRef.current.indexOf(entry.target as HTMLElement);
            if (idx !== -1) {
              setActive(idx);
            }
          }
        });
      },
      {
        rootMargin: "-25% 0px -40% 0px",
        threshold: 0.1,
      }
    );

    cardsRef.current.forEach((el) => {
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const goToPillar = (idx: number) => {
    setActive(idx);
    const el = cardsRef.current[idx];
    if (el) {
      isClickingRef.current = true;
      const top = el.getBoundingClientRect().top + window.scrollY - 140;
      scrollToY(top);
      window.setTimeout(() => {
        isClickingRef.current = false;
      }, 700);
    }
  };

  return (
    <section
      id="pillars"
      aria-labelledby="pillars-title"
      className="relative border-b border-stone-200 py-16 sm:py-20 lg:py-24 dark:border-white/10"
    >
      <div className="container-x relative z-10">
        <div className="max-w-2xl">
          <span className="eyebrow">Connected Platform Workflow</span>
          <h2 id="pillars-title" className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Six modules.{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              One connected system.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 dark:text-stone-400">
            Follow a lead from capture through inbox conversation, follow-up automation, pipeline deal, payment link, and workspace governance. All previews show illustrative sample records (such as Bloom Studio and Order #4821), not live production telemetry.
          </p>
        </div>

        {/* Sticky tabs header for quick jumping across pillars */}
        <div className="sticky top-16 z-30 -mx-4 mt-8 border-y border-stone-200/70 bg-white/90 px-4 py-2.5 backdrop-blur-md transition-colors dark:border-white/10 dark:bg-[#0b0a14]/90">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Feature pillars"
            className="no-scrollbar flex items-center gap-1.5 overflow-x-auto py-0.5"
          >
            {PILLARS.map((pillar, idx) => {
              const selected = idx === active;
              return (
                <button
                  key={pillar.id}
                  ref={(el) => {
                    tabRefs.current[idx] = el;
                  }}
                  type="button"
                  role="tab"
                  id={`tab-${pillar.id}`}
                  aria-selected={selected}
                  aria-controls={`panel-${pillar.id}`}
                  onClick={() => goToPillar(idx)}
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs font-bold transition-colors duration-200 sm:text-sm ${
                    selected
                      ? "text-white"
                      : "text-stone-700 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/5 dark:hover:text-white"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="active-pillar-sticky-pill"
                      className="absolute inset-0 rounded-full bg-brand-600"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span
                      className={`font-mono text-[11px] ${
                        selected ? "text-white/90" : "text-stone-500 dark:text-stone-400"
                      }`}
                    >
                      {String(idx + 1).padStart(2, "0")}
                    </span>
                    <span>{pillar.label}</span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Split Grid: Left story cards scroll naturally, Right mockup stays sticky */}
        <div className="relative mt-10 grid gap-10 lg:mt-14 lg:grid-cols-[0.88fr_1.32fr] lg:gap-12">
          {/* Left Column: 6 scrolling story cards */}
          <div className="min-w-0 space-y-16 pb-6 lg:space-y-24 lg:pb-10">
            {PILLARS.map((pillar, idx) => {
              const isCurrent = idx === active;
              return (
                <article
                  key={pillar.id}
                  id={`panel-${pillar.id}`}
                  role="tabpanel"
                  aria-labelledby={`tab-${pillar.id}`}
                  ref={(el) => {
                    cardsRef.current[idx] = el;
                  }}
                  className={`scroll-mt-36 transition-opacity duration-200 ${
                    isCurrent ? "opacity-100" : "opacity-85 hover:opacity-100"
                  }`}
                >
                  <div className="mb-3.5 inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-mono text-xs font-bold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>/</span>
                    <span className="uppercase tracking-wider">{pillar.label}</span>
                  </div>

                  <h3 className="text-2xl font-extrabold leading-tight text-stone-900 sm:text-3xl dark:text-white">
                    {pillar.title}
                  </h3>

                  <p className="mt-3.5 text-base leading-relaxed text-stone-600 dark:text-stone-300">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-3 text-sm font-semibold text-stone-700 dark:text-stone-200"
                      >
                        <CheckIcon size={17} className="mt-0.5 shrink-0 text-brand-500" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {pillar.planned && (
                    <p className="mt-4 rounded-xl border border-dashed border-stone-300 bg-stone-50/80 px-3.5 py-2.5 text-xs font-semibold text-stone-700 dark:border-white/20 dark:bg-white/[0.03] dark:text-stone-300">
                      {pillar.planned}
                    </p>
                  )}

                  <div className="mt-6">
                    <Link
                      to={pillar.href}
                      className="inline-flex items-center gap-1.5 rounded-md text-sm font-extrabold text-brand-600 transition-all hover:gap-2.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-brand-400"
                    >
                      Explore this feature
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>

                  {/* Mobile & Tablet (< lg): render the mockup cleanly at natural height below each card */}
                  <div className="mt-7 min-w-0 lg:hidden">
                    <Mockup name={pillar.preview} />
                    <p className="mt-2.5 truncate rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 font-mono text-[10px] text-stone-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-400">
                      {pillar.sampleEvent}
                    </p>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Unobstructed Mockup Window on Desktop */}
          <div className="relative hidden min-w-0 self-stretch lg:block">
            <div className="sticky top-32 w-full">
              <div className="overflow-hidden rounded-2xl">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activePillar.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.16, ease: "easeOut" }}
                    className="min-h-[430px]"
                  >
                    <Mockup name={activePillar.preview} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean, non-overlapping sample event caption beneath frame */}
              <div className="mt-3 flex items-center justify-between gap-4 rounded-xl border border-stone-200 bg-stone-50/80 px-3.5 py-2 font-mono text-[11px] text-stone-600 dark:border-white/10 dark:bg-white/[0.03] dark:text-stone-400">
                <span className="truncate">{activePillar.sampleEvent}</span>
                <span className="shrink-0 font-bold text-stone-700 dark:text-stone-300">
                  {active + 1} / {PILLARS.length} · {activePillar.label}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
