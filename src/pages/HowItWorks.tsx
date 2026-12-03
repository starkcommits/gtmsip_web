import { Link } from "react-router-dom";
import { usePageMeta, buildBreadcrumbsSchema } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CtaBand, PageHeader } from "../components/ui";
import { openWaitlistModal } from "../lib/waitlist";
import { ArrowRightIcon, CheckIcon } from "../components/icons";

const LIFECYCLE_STAGES = [
  {
    step: "01",
    stage: "Find leads",
    summary:
      "Search via Google Maps Places API & Firecrawl Business Finder or capture inbound leads into Google Sheets.",
    href: "/features/lead-scraping-firecrawl",
    linkLabel: "Business Finder",
  },
  {
    step: "02",
    stage: "Capture conversations",
    summary:
      "Route WhatsApp Business messages and Instagram DMs or comments into one shared inbox without duplicate replies.",
    href: "/features/whatsapp-crm-inbox",
    linkLabel: "WhatsApp CRM & Inbox",
  },
  {
    step: "03",
    stage: "Manage relationships",
    summary:
      "Assign ownership, track pipeline stages, and keep internal notes and Google Drive files beside every thread.",
    href: "/features/leads-pipelines-payments",
    linkLabel: "Pipelines & deals",
  },
  {
    step: "04",
    stage: "Automate follow-ups",
    summary:
      "Trigger approved drip flows, comment-to-DM keywords, and Claude MCP AI workflows with explicit policy guardrails.",
    href: "/features/ai-workflows-mcp",
    linkLabel: "AI Workflows & MCP",
  },
  {
    step: "05",
    stage: "Convert customers",
    summary:
      "Attach Razorpay payment links inside active deals and measure closed outcomes against Meta Ads campaigns.",
    href: "/features/analytics-meta-ads",
    linkLabel: "Analytics & Meta Ads",
  },
];

const STEPS = [
  {
    number: "01",
    title: "Connect your channels",
    body: "Link WhatsApp and Instagram through Meta's official business API flows. Your number, messaging settings and permissions stay under your own Meta accounts.",
    points: [
      "Official onboarding — no unofficial automation",
      "Choose which workspace each channel belongs to",
      "Permissions are scoped to what the product needs",
    ],
  },
  {
    number: "02",
    title: "Automate with AI & rules",
    body: "Set up Business Finder (Google Maps Places API & Firecrawl), Google plugins for storing data, and AI workflows — then define pipeline stages, drip flows and comment-to-DM keywords, with platform limits and consent guardrails enforced while you build.",
    points: [
      "Scrape → enrich → route workflows in a few clicks",
      "Keyword rules per post or Reel",
      "Approved-template broadcasts only",
    ],
  },
  {
    number: "03",
    title: "Work as one team",
    body: "Conversations land in the shared inbox, assigned by rule or by hand, with CRM context, internal notes and payment status on every thread.",
    points: [
      "Owner / Admin / Agent roles",
      "Collision detection before double replies",
      "Window countdown on every conversation",
    ],
  },
];

export default function HowItWorks() {
  const breadcrumbs = [{ name: "How it works", path: "/how-it-works" }];

  usePageMeta({
    title: "How GTMSip Works: AI Sales & WhatsApp CRM Architecture",
    description:
      "Discover how GTMSip connects official Meta Business APIs, Firecrawl web scraping, Claude MCP workflows, and shared team inboxes into a 3-step sales engine.",
    canonicalUrl: "/how-it-works",
    jsonLd: [
      buildBreadcrumbsSchema(breadcrumbs),
      {
        "@context": "https://schema.org",
        "@type": "HowTo",
        name: "How to set up GTMSip for AI sales and social automation",
        description:
          "Three steps to connect official channels, automate workflows with AI, and work from a shared inbox.",
        step: STEPS.map((s, idx) => ({
          "@type": "HowToStep",
          position: idx + 1,
          name: s.title,
          text: s.body,
        })),
      },
    ],
  });

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <PageHeader
        eyebrow="How it works"
        title={
          <>
            Live in three steps,{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              not three months.
            </span>
          </>
        }
        description="GTMSip follows how modern sales actually happens: a lead is sourced or messages you, AI enriches the context, and the right teammate replies — with structured follow-up behind every step."
      >
        <button type="button" onClick={openWaitlistModal} className="btn-primary">
          Join the waitlist
        </button>
        <Link to="/features" className="btn-secondary">
          Browse features
        </Link>
      </PageHeader>

      {/* Connected platform lifecycle */}
      <section className="section border-b border-stone-200 dark:border-white/10" aria-labelledby="lifecycle-title">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Connected architecture</span>
            <h2 id="lifecycle-title" className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Five stages in one continuous workspace.
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Instead of stitching scrapers, spreadsheets, inbox tabs, and billing tools by hand, every record passes context forward from discovery to payment.
            </p>
          </div>

          <ol className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
            {LIFECYCLE_STAGES.map((item) => (
              <li
                key={item.step}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 dark:border-white/10 dark:bg-white/[0.02]"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-600 dark:text-brand-400">
                      {item.step}
                    </span>
                    <span className="h-px flex-1 bg-stone-200 dark:bg-white/10" aria-hidden="true" />
                  </div>
                  <h3 className="mt-3 text-base font-extrabold">{item.stage}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                    {item.summary}
                  </p>
                </div>

                <Link
                  to={item.href}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
                >
                  {item.linkLabel} <ArrowRightIcon size={12} />
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Numbered setup sequence (flat editorial sections, zero decorative icon boxes) */}
      <section className="section border-b border-stone-200 dark:border-white/10" aria-label="Onboarding steps">
        <div className="container-x divide-y divide-stone-200 dark:divide-white/10">
          {STEPS.map((step, index) => (
            <article
              key={step.title}
              className={`grid items-start gap-8 lg:grid-cols-[80px_1fr_1fr] ${
                index === 0 ? "pb-10 sm:pb-12" : "py-10 sm:py-12"
              } ${index === STEPS.length - 1 ? "!pb-0" : ""}`}
            >
              <div className="font-mono text-2xl font-extrabold text-brand-600 dark:text-brand-400">
                {step.number}
              </div>

              <div>
                <h2 className="text-xl font-extrabold sm:text-2xl">
                  {step.title}
                </h2>
                <p className="mt-3 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                  {step.body}
                </p>
              </div>

              <ul className="space-y-3 border-l border-stone-200 pl-5 dark:border-white/10">
                {step.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-semibold text-stone-700 dark:text-stone-200"
                  >
                    <CheckIcon size={15} className="mt-0.5 shrink-0 text-brand-500" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </section>

      {/* Daily workflow sequence */}
      <section className="section border-b border-stone-200 dark:border-white/10" aria-labelledby="daily-title">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">A day in the workspace</span>
            <h2 id="daily-title" className="mt-4 text-2xl font-extrabold sm:text-3xl">
              The loop your team runs every day
            </h2>
          </div>

          <ol className="mt-8 grid divide-y divide-stone-200 border-y border-stone-200 dark:divide-white/10 dark:border-white/10 md:grid-cols-4 md:divide-x md:divide-y-0">
            {[
              {
                title: "Message lands",
                body: "A WhatsApp chat, an Instagram DM or a keyword comment enters the shared queue.",
              },
              {
                title: "Context appears",
                body: "Tags, owner, open deals and payment status render beside the thread.",
              },
              {
                title: "Team resolves",
                body: "The right agent replies inside the 24-hour window with notes and canned replies.",
              },
              {
                title: "Automation follows up",
                body: "Drip steps, payment links and stage changes keep deals moving after the reply.",
              },
            ].map((item, index) => (
              <li
                key={item.title}
                className="py-5 md:px-6 md:first:pl-0 md:last:pr-0"
              >
                <span className="font-mono text-xs font-extrabold text-brand-600 dark:text-brand-400">
                  0{index + 1}
                </span>
                <h3 className="mt-2 text-sm font-extrabold">{item.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-stone-200 pt-6 dark:border-white/10">
            <p className="text-sm font-medium text-stone-600 dark:text-stone-300">
              Running an agency? Dedicated brand workspaces keep channels, contacts, and reporting separated per client.
            </p>
            <Link
              to="/use-cases"
              className="text-sm font-bold text-brand-600 underline underline-offset-4 hover:text-brand-500 dark:text-brand-400"
            >
              See use cases →
            </Link>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
