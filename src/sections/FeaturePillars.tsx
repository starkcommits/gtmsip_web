import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Mockup } from "../components/mockups";
import type { PreviewKey } from "../data/features";
import { ArrowRightIcon, CheckIcon } from "../components/icons";
import { ScrambleLabel } from "../components/cinematic/ScrambleLabel";
import { scrollToY } from "../lib/lenis";

interface Pillar {
  id: string;
  label: string;
  preview: PreviewKey;
  title: string;
  description: string;
  bullets: string[];
  href: string;
}

const PILLARS: Pillar[] = [
  {
    id: "ai",
    label: "Sales Automation",
    preview: "integrations",
    title: "AI Sales Automation Software & Claude MCP",
    description:
      "Firecrawl scrapes B2B lead lists, Google plugins store contacts in Sheets, and Claude MCP powers AI sales automation software across your pipeline.",
    bullets: [
      "AI sales automation software powered by Claude MCP",
      "B2B lead generation software with Firecrawl extraction",
      "Google Sheets & Drive plugins for real-time lead sync",
      "AI workflow chains for scoring, enrichment & routing",
    ],
    href: "/solutions/ai-sales-automation",
  },
  {
    id: "inbox",
    label: "WhatsApp CRM",
    preview: "inbox",
    title: "One queue for WhatsApp and Instagram",
    description:
      "Every message, comment reply and DM lands in one shared queue with assignment, collision detection and the full contact record beside it.",
    bullets: [
      "Shared team inbox with Open / Snoozed / Resolved states",
      "CRM tags, owner and notes on every thread",
      "24-hour window countdown per conversation",
      "Canned replies, internal notes and @mentions",
    ],
    href: "/solutions/whatsapp-marketing",
  },
  {
    id: "automations",
    label: "Marketing Automation",
    preview: "commentDm",
    title: "Marketing Automation Software for Social & Chat",
    description:
      "Keyword-triggered replies on Reels and posts continue in the DM, while drip marketing automation flows follow up until a human takes over.",
    bullets: [
      "Marketing automation software for WhatsApp & Instagram",
      "Public reply → private DM → automated CRM lead",
      "Multi-step drip flows with wait & branch steps",
      "100% compliant with official Meta Business APIs",
    ],
    href: "/solutions/instagram-automation",
  },
  {
    id: "crm",
    label: "CRM & Pipelines",
    preview: "pipeline",
    title: "Deals that remember the chat",
    description:
      "Move deals across your own stages and keep the conversation that produced each one one click away.",
    bullets: [
      "Custom pipeline stages with drag & drop",
      "Leads captured from comments, DMs and forms",
      "Conversation history attached to every deal",
      "Filters by owner, stage and value",
    ],
    href: "/features/leads-pipelines-payments",
  },
  {
    id: "payments",
    label: "Payments & Meta Ads",
    preview: "analytics",
    title: "From message to money to measurement",
    description:
      "Attach Razorpay Payment Links to deals and read ad performance through official Meta reporting APIs — next to the conversations they produced.",
    bullets: [
      "Razorpay Payment Links with live status on the deal",
      "Card details stay on Razorpay's checkout",
      "First-response & resolution metrics for the team",
      "Campaign reporting for accounts you authorize",
    ],
    href: "/features/analytics-meta-ads",
  },
  {
    id: "teams",
    label: "Teams & Agencies",
    preview: "team",
    title: "Multi-brand workspaces, clear roles",
    description:
      "A workspace per brand, three simple roles, and assignment rules that keep conversations from falling through the cracks.",
    bullets: [
      "Row-level separation between workspaces",
      "Owner, Admin and Agent roles",
      "Manual & rule-based conversation assignment",
      "Brand approval workflows (Planned)",
    ],
    href: "/features/teams-roles-workspaces",
  },
];

/* ------------------------------------------------------------------ */
/* Live telemetry overlay (typed webhook rows + JSON + status)         */
/* ------------------------------------------------------------------ */

const TELEMETRY: Record<string, { rows: string[]; json: string[]; amber?: number }> = {
  ai: {
    rows: ["POST /v1/scrape  →  200", "GET  /sheets/values  →  200", "MCP  /claude/invoke  →  200"],
    json: ['{ "keyword": "bloom studio",', '  "rows": 240, "dest": "sheets" }'],
  },
  inbox: {
    rows: ["WA  message.received  →  200", "IG  message.created   →  200", "WS  thread.assigned    →  200"],
    json: ['{ "thread": "th_4821",', '  "window": "24h open" }'],
  },
  automations: {
    rows: ["IG  comment.keyword   →  200", "IG  dm.private_reply  →  200", "FL  drip.step_2       →  200"],
    json: ['{ "trigger": "INFO",', '  "post": "summer-lookbook" }'],
  },
  crm: {
    rows: ["CRM  deal.created     →  200", "CRM  stage.changed    →  200", "WS  collision.guard   →  200"],
    json: ['{ "deal": "dl_1193",', '  "stage": "New lead" }'],
  },
  payments: {
    rows: ["PAY  link.created     →  200", "PAY  payment.captured →  200", "ADS  insights.sync    →  200"],
    json: ['{ "order": "#4821",', '  "status": "paid" }'],
    amber: 2,
  },
  teams: {
    rows: ["WS   member.invited   →  200", "RBAC role.applied     →  200", "ASG  roundRobin.tick  →  200"],
    json: ['{ "workspace": "Bloom Studio",', '  "role": "Agent" }'],
  },
};

function Telemetry({ pillarId }: { pillarId: string }) {
  const data = TELEMETRY[pillarId] ?? TELEMETRY.ai;
  const [visible, setVisible] = useState(0);
  const [typed, setTyped] = useState("");

  useEffect(() => {
    setVisible(0);
    setTyped("");
    const full = data.json.join("\n");
    let i = 0;
    const typer = window.setInterval(() => {
      i += 2;
      setTyped(full.slice(0, i));
      if (i >= full.length) window.clearInterval(typer);
    }, 24);
    const rowTimer = window.setInterval(() => {
      setVisible((v) => {
        if (v >= data.rows.length) {
          window.clearInterval(rowTimer);
          return v;
        }
        return v + 1;
      });
    }, 340);
    return () => {
      window.clearInterval(typer);
      window.clearInterval(rowTimer);
    };
  }, [pillarId, data]);

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 rounded-b-2xl border-t border-stone-200/80 bg-white/95 text-stone-700 dark:border-white/10 dark:bg-[#0B0A1A]/95 dark:text-cyan-300 p-2 sm:p-3 font-mono text-[9.5px] sm:text-[10.5px] leading-relaxed backdrop-blur-sm transition-colors">
      <div className="mb-1 flex items-center justify-between">
        <span className="flex items-center gap-1.5 font-bold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-emerald-600 dark:text-emerald-400">
          <span className="h-1.5 w-1.5 animate-pulseDot rounded-full bg-emerald-500 dark:bg-emerald-400" />
          Endpoint healthy
        </span>
        <span className="text-stone-600 dark:text-stone-300 font-mono text-[9px] sm:text-[9.5px]">latency 12ms · webhook</span>
      </div>
      <ul className="space-y-0.5">
        {data.rows.slice(0, visible).map((row, i) => (
          <li
            key={row}
            className={`telemetry-row ${i >= 2 ? "hidden sm:block" : ""} ${
              data.amber === i ? "text-amber-600 dark:text-amber-400" : "text-brand-700 dark:text-cyan-300/90"
            }`}
          >
            {data.amber === i ? `↻ ${row}  · retry` : row}
          </li>
        ))}
      </ul>
      <pre className="mt-1 overflow-hidden whitespace-pre-wrap border-l-2 border-brand-500/60 pl-2 text-stone-800 dark:text-brand-300/90 text-[9px] sm:text-[10px]">
        {typed}
        <span className="telemetry-caret">▌</span>
      </pre>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* FeaturePillars — Enterprise Sticky Split-Scroll Architecture       */
/* ------------------------------------------------------------------ */

export function FeaturePillars() {
  const [active, setActive] = useState(0);
  const cardsRef = useRef<(HTMLDivElement | null)[]>([]);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const tabListRef = useRef<HTMLDivElement | null>(null);
  const isFirstMount = useRef(true);
  const isClickingRef = useRef(false);

  const activePillar = PILLARS[active] ?? PILLARS[0];

  useEffect(() => {
    // Avoid triggering on initial mount so page refresh never scrolls down to pillars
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
        // Find entry closest to middle of viewport
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const idx = cardsRef.current.indexOf(entry.target as HTMLDivElement);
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
      const top = el.getBoundingClientRect().top + window.scrollY - 150;
      scrollToY(top);
      window.setTimeout(() => {
        isClickingRef.current = false;
      }, 700);
    }
  };

  return (
    <section id="pillars" aria-labelledby="pillars-title" className="relative py-20 sm:py-28 border-b border-stone-200 dark:border-white/10">
      {/* Ambient atmosphere depth (static, calm enterprise lighting) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 -translate-x-1/2 h-[500px] w-[800px] rounded-full bg-brand-600/10 dark:bg-brand-500/10 blur-[140px]"
      />

      <div className="container-x relative z-10">
        <div className="max-w-2xl">
          <ScrambleLabel text="Product tour" />
          <h2 id="pillars-title" className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            Six pillars.{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              One workspace.
            </span>
          </h2>
          <p className="mt-4 text-base leading-relaxed text-stone-600 dark:text-stone-400">
            From scraped lead to closed deal — explore the six integrated modules below. Each preview runs on synthetic demo data such as Aarav Sharma, Bloom Studio and Order&nbsp;#4821.
          </p>
        </div>

        {/* Sticky tabs header for quick jumping across pillars */}
        <div className="sticky top-16 z-30 -mx-4 mt-10 px-4 py-3 bg-white/80 backdrop-blur-xl dark:bg-[#0b0a14]/80 border-y border-stone-200/60 dark:border-white/10 transition-colors">
          <div
            ref={tabListRef}
            role="tablist"
            aria-label="Feature pillars"
            className="flex items-center gap-1.5 overflow-x-auto no-scrollbar py-0.5"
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
                  className={`relative whitespace-nowrap rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all duration-200 ${
                    selected
                      ? "text-white"
                      : "text-stone-600 hover:text-stone-900 dark:text-stone-400 dark:hover:text-white hover:bg-stone-100 dark:hover:bg-white/5"
                  }`}
                >
                  {selected && (
                    <motion.span
                      layoutId="active-pillar-sticky-pill"
                      className="absolute inset-0 rounded-full bg-brand-600 shadow-[0_8px_20px_-8px_rgba(124,58,237,0.8)]"
                      transition={{ type: "spring", stiffness: 450, damping: 35 }}
                    />
                  )}
                  <span className="relative z-10 flex items-center gap-2">
                    <span className="font-mono text-[11px] opacity-70">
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
        <div className="mt-12 lg:mt-16 grid gap-12 lg:grid-cols-[0.9fr_1.3fr] relative">
          {/* Left Column: 6 scrolling story cards */}
          <div className="space-y-24 lg:space-y-36 pb-12">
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
                  className={`scroll-mt-40 transition-all duration-300 ${
                    isCurrent
                      ? "opacity-100"
                      : "opacity-60 hover:opacity-90"
                  }`}
                >
                  <div className="inline-flex items-center gap-2 rounded-full border border-brand-200 bg-brand-50 px-3.5 py-1 font-mono text-xs font-extrabold text-brand-700 dark:border-brand-500/30 dark:bg-brand-500/10 dark:text-brand-300 mb-4">
                    <span>{String(idx + 1).padStart(2, "0")}</span>
                    <span>/</span>
                    <span className="uppercase tracking-wider">{pillar.label}</span>
                  </div>

                  <h3 className="text-2xl font-extrabold sm:text-3xl leading-tight text-stone-900 dark:text-white">
                    {pillar.title}
                  </h3>

                  <p className="mt-4 text-base leading-relaxed text-stone-600 dark:text-stone-300">
                    {pillar.description}
                  </p>

                  <ul className="mt-6 space-y-3">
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

                  <div className="mt-8">
                    <Link
                      to={pillar.href}
                      className="inline-flex items-center gap-1.5 text-sm font-extrabold text-brand-600 transition hover:gap-2.5 dark:text-brand-400 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 rounded-md"
                    >
                      Explore this feature
                      <ArrowRightIcon size={15} />
                    </Link>
                  </div>

                  {/* Mobile & Tablet (< lg): render the mockup inline below each card */}
                  <div className="mt-8 lg:hidden">
                    <div className="mock-frame relative w-full h-[440px] overflow-hidden rounded-2xl shadow-xl border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#16132e] transition-colors">
                      <div className="relative h-full">
                        <Mockup name={pillar.preview} />
                        <Telemetry pillarId={pillar.id} />
                        <span className="mock-scan rounded-2xl" aria-hidden="true" />
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {/* Right Column: Sticky Mockup Window on Desktop */}
          <div className="hidden lg:block self-stretch relative">
            <div className="sticky top-28 xl:top-32 w-full">
              <div className="mock-tilt w-full">
                <div className="mock-frame relative w-full h-[520px] overflow-hidden rounded-2xl shadow-[0_30px_80px_-30px_rgba(0,0,0,0.12)] dark:shadow-[0_30px_80px_-30px_rgba(0,0,0,0.8)] border border-stone-200/80 dark:border-white/10 bg-white dark:bg-[#16132e] transition-colors">
                  <div className="relative h-full">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={activePillar.id}
                        initial={{ opacity: 0, y: 8, scale: 0.99 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: -8, scale: 0.99 }}
                        transition={{ duration: 0.2, ease: "easeOut" }}
                        className="h-full bg-white dark:bg-[#16132e]"
                      >
                        <Mockup name={activePillar.preview} />
                      </motion.div>
                    </AnimatePresence>
                    <Telemetry pillarId={activePillar.id} />
                    <span className="mock-scan rounded-2xl" aria-hidden="true" />
                  </div>
                </div>
              </div>
              
              {/* Live Indicator beneath sticky frame */}
              <div className="mt-3 flex items-center justify-between px-2 text-[11px] font-mono text-stone-500 dark:text-stone-400">
                <span className="flex items-center gap-1.5 font-bold">
                  <span className="h-2 w-2 rounded-full bg-brand-500 animate-pulse" />
                  Live Demo Sync
                </span>
                <span>{active + 1} of {PILLARS.length} · {activePillar.label}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
