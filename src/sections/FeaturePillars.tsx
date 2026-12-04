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
      className="section relative border-b border-stone-200 dark:border-[#eef0f5]/[0.08]"
    >
      <div className="container-x relative z-10">
        <div className="max-w-2xl">
          <p className="eyebrow">Platform workflow</p>
          <h2 id="pillars-title" className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl lg:text-[2.25rem]">
            Six modules,{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              one connected system
            </span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-[#a3a9b8]">
            Follow a lead from capture through inbox conversation, follow-up automation, pipeline deal, payment link, and workspace governance. All previews show illustrative sample records (such as Bloom Studio and Order #4821), not live production telemetry.
          </p>
        </div>

        {/* Sticky tabs header for quick jumping across pillars */}
        <div className="sticky top-16 z-30 -mx-4 mt-8 border-y border-stone-200/80 bg-white/90 px-4 py-2.5 backdrop-blur-md transition-colors dark:border-[#eef0f5]/[0.08] dark:bg-[#07060F]/90">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Feature pillars"
            className="no-scrollbar flex items-center gap-1 overflow-x-auto py-0.5"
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
                  className={`relative h-9 whitespace-nowrap rounded-[8px] px-3.5 text-xs font-medium transition-colors duration-150 sm:text-sm ${
                    selected
                      ? "text-white dark:text-[#0b0d14]"
                      : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:bg-white/[0.06] dark:hover:text-[#eef0f5]"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="active-pillar-sticky-pill"
                      className="absolute inset-0 rounded-[8px] bg-[#111827] dark:bg-[#eef0f5]"
                      transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2 tabular-nums">
                    <span
                      className={`font-mono text-[11px] ${
                        selected
                          ? "text-white/75 dark:text-[#0b0d14]/70"
                          : "text-stone-400 dark:text-[#7a8296]"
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
                    isCurrent ? "opacity-100" : "opacity-80 hover:opacity-100"
                  }`}
                >
                  <p className="mb-2.5 flex items-center gap-2 font-mono text-xs font-medium text-stone-500 tabular-nums dark:text-[#7a8296]">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>·</span>
                    <span>{pillar.label}</span>
                  </p>

                  <h3 className="text-2xl font-medium leading-tight tracking-[-0.015em] text-stone-900 sm:text-[1.75rem] dark:text-[#eef0f5]">
                    {pillar.title}
                  </h3>

                  <p className="mt-3 text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-[#a3a9b8]">
                    {pillar.description}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {pillar.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm font-normal leading-relaxed text-stone-700 dark:text-[#eef0f5]/90"
                      >
                        <CheckIcon size={16} className="mt-1 shrink-0 text-stone-500 dark:text-[#7a8296]" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  {pillar.planned && (
                    <p className="mt-4 rounded-[10px] border border-stone-200 bg-stone-50 px-3.5 py-2.5 text-xs font-medium text-stone-600 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:text-[#a3a9b8]">
                      {pillar.planned}
                    </p>
                  )}

                  <div className="mt-5">
                    <Link
                      to={pillar.href}
                      className="group inline-flex items-center gap-1.5 rounded-md text-sm font-medium text-stone-900 transition-colors hover:text-brand-600 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 dark:text-[#eef0f5] dark:hover:text-brand-300"
                    >
                      Explore this feature
                      <ArrowRightIcon
                        size={15}
                        className="transition-transform duration-150 group-hover:translate-x-0.5"
                      />
                    </Link>
                  </div>

                  {/* Mobile & Tablet (< lg): render the mockup cleanly at natural height below each card */}
                  <div className="mt-7 min-w-0 lg:hidden">
                    <Mockup name={pillar.preview} />
                    <p className="mt-2.5 truncate rounded-[10px] border border-stone-200 bg-stone-50 px-3 py-1.5 font-mono text-[11px] text-stone-600 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:text-[#7a8296]">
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
                    transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
                    className="min-h-[430px]"
                  >
                    <Mockup name={activePillar.preview} />
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Clean, non-overlapping sample event caption beneath frame */}
              <div className="mt-3 flex items-center justify-between gap-4 rounded-[10px] border border-stone-200 bg-stone-50 px-3.5 py-2 font-mono text-xs text-stone-600 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:text-[#a3a9b8]">
                <span className="truncate">{activePillar.sampleEvent}</span>
                <span className="shrink-0 font-medium tabular-nums text-stone-800 dark:text-[#eef0f5]">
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
