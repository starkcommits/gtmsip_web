import { Link } from "react-router-dom";
import { usePageMeta, buildBreadcrumbsSchema } from "../lib/seo";
import { FEATURES, type FeatureDetail } from "../data/features";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ComingSoon, CtaBand, PageHeader } from "../components/ui";
import { ArrowRightIcon } from "../components/icons";
import { openWaitlistModal } from "../lib/waitlist";

const FEATURE_GROUPS = [
  {
    id: "find-leads",
    eyebrow: "01 · Find & Enrich Leads",
    title: "Source prospects and automate context before outreach",
    description:
      "Discover businesses via Google Maps Places API & Firecrawl, sync to Google Sheets, and automate via Claude MCP.",
    slugs: ["lead-scraping-firecrawl", "ai-workflows-mcp"],
    gridClass: "sm:grid-cols-2",
  },
  {
    id: "capture-conversations",
    eyebrow: "02 · Capture Conversations & Follow-ups",
    title: "Run compliant WhatsApp and Instagram messaging in one queue",
    description:
      "Unify inbound threads, approved template drips, and Reel comment-to-DM triggers inside official Meta rules.",
    slugs: ["whatsapp-crm-inbox", "broadcasts-drip-flows", "instagram-comment-to-dm"],
    gridClass: "sm:grid-cols-2 lg:grid-cols-3",
  },
  {
    id: "convert-connect",
    eyebrow: "03 · Convert, Measure & Connect",
    title: "Close pipeline deals, reconcile payments, and attribute outcomes",
    description:
      "Track deal stages with Razorpay payment links, inspect Meta Ads attribution, and integrate custom systems via REST and webhooks.",
    slugs: ["leads-pipelines-payments", "analytics-meta-ads", "integrations-api"],
    gridClass: "sm:grid-cols-2 lg:grid-cols-3",
  },
  {
    id: "govern-roadmap",
    eyebrow: "04 · Governance & Roadmap",
    title: "Separate multi-brand client workspaces and preview what is next",
    description:
      "Keep agency accounts isolated with Owner/Admin/Agent roles today, alongside the upcoming Plan & Publish calendar.",
    slugs: ["teams-roles-workspaces", "plan-publish"],
    gridClass: "sm:grid-cols-2",
  },
] as const;

export default function FeaturesHub() {
  const breadcrumbs = [{ name: "Features", path: "/features" }];

  usePageMeta({
    title: "GTMSip Features: AI Sales, WhatsApp CRM & Scraping Modules",
    description:
      "Explore all 10 GTMSip modules: Firecrawl lead scraping, Google plugins, Claude MCP AI workflows, WhatsApp CRM inbox, comment-to-DM, and deal pipelines.",
    canonicalUrl: "/features",
    jsonLd: [buildBreadcrumbsSchema(breadcrumbs)],
  });

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="Features hub"
        title={
          <>
            Everything in GTMSip,{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              module by module.
            </span>
          </>
        }
        description="Each module works on its own and gets better together. Open any detail page for capabilities, honest platform limits and synthetic product previews."
      >
        <button type="button" onClick={openWaitlistModal} className="btn-primary">
          Join the waitlist
        </button>
        <Link to="/how-it-works" className="btn-secondary">
          See how it works
        </Link>
      </PageHeader>

      <section className="section" aria-label="Feature modules">
        <div className="container-x space-y-14">
          {FEATURE_GROUPS.map((group) => {
            const items = group.slugs
              .map((slug) => FEATURES.find((f) => f.slug === slug))
              .filter((f): f is FeatureDetail => Boolean(f));
            return (
              <div key={group.id}>
                <div className="max-w-2xl">
                  <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-brand-600 dark:text-brand-400">
                    {group.eyebrow}
                  </span>
                  <h2 className="mt-2 text-xl font-extrabold text-stone-900 sm:text-2xl dark:text-white">
                    {group.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                    {group.description}
                  </p>
                </div>

                <ul className={`mt-6 grid gap-5 ${group.gridClass}`}>
                  {items.map((feature) => {
                    const num =
                      FEATURE_GROUPS.flatMap((g): string[] => [...g.slugs]).indexOf(
                        feature.slug,
                      ) + 1;
                    return (
                      <li key={feature.slug} className="min-w-0">
                        <Link
                          to={`/features/${feature.slug}`}
                          className="card card-hover group flex h-full flex-col p-6"
                        >
                          <span className="flex items-center justify-between gap-3">
                            <span className="font-mono text-xs font-bold text-stone-500 dark:text-stone-400">
                              {String(num).padStart(2, "0")}
                            </span>
                            {feature.status === "soon" ? (
                              <ComingSoon />
                            ) : (
                              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-300">
                                Available
                              </span>
                            )}
                          </span>
                          <h3 className="mt-3 text-base font-extrabold leading-snug text-stone-900 dark:text-white">
                            {feature.title}
                          </h3>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
                            {feature.summary}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 dark:text-brand-400">
                            View module
                            <ArrowRightIcon size={15} />
                          </span>
                        </Link>
                      </li>
                    );
                  })}
                </ul>
              </div>
            );
          })}
        </div>
      </section>

      {/* Platform Comparison Matrix */}
      <section className="section border-t border-stone-200 dark:border-white/10" aria-labelledby="comparison-title">
        <div className="container-x">
          <div className="max-w-3xl">
            <div className="flex items-center justify-between">
              <span className="font-mono text-xs font-bold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                Architecture Comparison
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs font-semibold text-stone-500 sm:hidden dark:text-stone-400">
                Scroll horizontally →
              </span>
            </div>
            <h2 id="comparison-title" className="mt-2 text-2xl font-extrabold text-stone-900 dark:text-white sm:text-3xl">
              Why fast-growing sales teams switch to GTMSip
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400 sm:text-base">
              See how GTMSip’s unified AI sales platform replaces brittle scripts, unverified browser bots, and chaotic shared phone numbers.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-white/10 dark:bg-white/[0.02]">
            <table className="w-full min-w-[700px] text-left">
              <caption className="sr-only">
                Comparison between traditional disconnected sales tools and GTMSip unified AI platform
              </caption>
              <thead className="border-b border-stone-200 bg-stone-50 dark:border-white/10 dark:bg-white/[0.04]">
                <tr>
                  <th scope="col" className="w-1/4 px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Dimension
                  </th>
                  <th scope="col" className="w-[37.5%] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                    Traditional / Disconnected Tools
                  </th>
                  <th scope="col" className="w-[37.5%] px-6 py-4 text-xs font-extrabold uppercase tracking-wider text-brand-600 dark:text-brand-400">
                    GTMSip Unified Platform
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm dark:divide-white/10">
                {[
                  {
                    capability: "WhatsApp Compliance & Stability",
                    legacy: "Unofficial QR code web scrapers; high risk of permanent Meta number bans and message delays",
                    gtmsip: "Direct Meta Cloud API integration built around approved marketing templates and official platform rules",
                  },
                  {
                    capability: "Team Collaboration & Routing",
                    legacy: "Single mobile phone passed between reps or disorganized WhatsApp Web logins with collision",
                    gtmsip: "Centralized multi-agent shared inbox with round-robin auto-assignment and real-time collision detection",
                  },
                  {
                    capability: "AI Workflows & Lead Context",
                    legacy: "Isolated ChatGPT copy-pasting or rigid rule-based bots that lack customer conversation history",
                    gtmsip: "Claude Model Context Protocol (MCP) server with real-time deal stage, contact note, and order context",
                  },
                  {
                    capability: "Lead Ingestion & Storage",
                    legacy: "Manual CSV exports and brittle scraping scripts that require hours of cleaning before outreach",
                    gtmsip: "Google Maps Places API & Firecrawl Business Finder synced to Google Sheets, Drive, and CRM",
                  },
                  {
                    capability: "In-Conversation Payment Settlement",
                    legacy: "External payment links texted manually; sales reps must ask customer for screenshots to confirm receipt",
                    gtmsip: "One-click in-chat Razorpay payment links with instant automatic status reconciliation on deals",
                  },
                  {
                    capability: "Multi-Brand & Agency Tenancy",
                    legacy: "Shared browser profiles and passwords with accidental message leakage across client accounts",
                    gtmsip: "Strict row-level workspace isolation with Owner, Admin, and Agent role-based permissions",
                  },
                ].map((row, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-stone-50/50 dark:hover:bg-white/[0.01]">
                    <th scope="row" className="px-6 py-4 font-bold text-stone-900 dark:text-white">
                      {row.capability}
                    </th>
                    <td className="px-6 py-4 text-stone-600 dark:text-stone-400">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-stone-400 dark:text-stone-500 shrink-0">✕</span>
                        <span>{row.legacy}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 font-medium text-stone-900 dark:text-stone-200 bg-brand-50/30 dark:bg-brand-950/10">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-emerald-600 dark:text-emerald-400 font-bold shrink-0">✓</span>
                        <span>{row.gtmsip}</span>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
