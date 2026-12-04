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
    index: "01",
    eyebrow: "Find & enrich leads",
    title: "Source prospects and automate context before outreach",
    description:
      "Discover businesses via Google Maps Places API & Firecrawl, sync to Google Sheets, and automate via Claude MCP.",
    slugs: ["lead-scraping-firecrawl", "ai-workflows-mcp"],
    gridClass: "sm:grid-cols-2",
  },
  {
    id: "capture-conversations",
    index: "02",
    eyebrow: "Capture conversations & follow-ups",
    title: "Run compliant WhatsApp and Instagram messaging in one queue",
    description:
      "Unify inbound threads, approved template drips, and Reel comment-to-DM triggers inside official Meta rules.",
    slugs: ["whatsapp-crm-inbox", "broadcasts-drip-flows", "instagram-comment-to-dm"],
    gridClass: "sm:grid-cols-2 lg:grid-cols-3",
  },
  {
    id: "convert-connect",
    index: "03",
    eyebrow: "Convert, measure & connect",
    title: "Close pipeline deals, reconcile payments, and attribute outcomes",
    description:
      "Track deal stages with Razorpay payment links, inspect Meta Ads attribution, and integrate custom systems via REST and webhooks.",
    slugs: ["leads-pipelines-payments", "analytics-meta-ads", "integrations-api"],
    gridClass: "sm:grid-cols-2 lg:grid-cols-3",
  },
  {
    id: "govern-roadmap",
    index: "04",
    eyebrow: "Governance & roadmap",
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
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              module by module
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
                  <span className="eyebrow tabular-nums">
                    {group.index} · {group.eyebrow}
                  </span>
                  <h2 className="mt-2 text-xl font-medium tracking-[-0.015em] text-stone-900 sm:text-2xl dark:text-[#eef0f5]">
                    {group.title}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                    {group.description}
                  </p>
                </div>

                <ul className={`mt-6 grid gap-4 ${group.gridClass}`}>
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
                            <span className="font-mono text-xs font-medium tabular-nums text-stone-500 dark:text-[#7a8296]">
                              {String(num).padStart(2, "0")}
                            </span>
                            {feature.status === "soon" ? (
                              <ComingSoon />
                            ) : (
                              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
                                <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                                Available
                              </span>
                            )}
                          </span>
                          <h3 className="mt-3 text-base font-medium leading-snug text-stone-900 dark:text-[#eef0f5]">
                            {feature.title}
                          </h3>
                          <p className="mt-2 flex-1 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                            {feature.summary}
                          </p>
                          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-stone-900 transition-colors group-hover:text-brand-600 dark:text-[#eef0f5] dark:group-hover:text-brand-300">
                            View module
                            <ArrowRightIcon
                              size={15}
                              className="transition-transform duration-150 group-hover:translate-x-0.5"
                            />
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
      <section className="section border-t border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="comparison-title">
        <div className="container-x">
          <div className="max-w-3xl">
            <div className="flex items-center justify-between">
              <span className="eyebrow">
                Architecture comparison
              </span>
              <span className="inline-flex items-center gap-1 font-mono text-xs text-stone-500 sm:hidden dark:text-[#7a8296]">
                Scroll horizontally →
              </span>
            </div>
            <h2 id="comparison-title" className="mt-2 text-2xl font-medium tracking-[-0.02em] text-stone-900 dark:text-[#eef0f5] sm:text-3xl">
              Why sales teams switch to GTMSip
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8] sm:text-base">
              See how GTMSip replaces brittle scripts, unverified browser bots, and shared phone numbers.
            </p>
          </div>

          <div className="mt-8 overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
            <table className="w-full min-w-[700px] text-left">
              <caption className="sr-only">
                Comparison between traditional disconnected sales tools and GTMSip unified AI platform
              </caption>
              <thead className="border-b border-stone-200 bg-stone-50 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
                <tr>
                  <th scope="col" className="w-1/4 px-6 py-3.5 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    Dimension
                  </th>
                  <th scope="col" className="w-[37.5%] px-6 py-3.5 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    Traditional / disconnected tools
                  </th>
                  <th scope="col" className="w-[37.5%] px-6 py-3.5 text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                    GTMSip unified platform
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm dark:divide-[#eef0f5]/[0.08]">
                {[
                  {
                    capability: "WhatsApp compliance & stability",
                    legacy: "Unofficial QR code web scrapers; high risk of permanent Meta number bans and message delays",
                    gtmsip: "Direct Meta Cloud API integration built around approved marketing templates and official platform rules",
                  },
                  {
                    capability: "Team collaboration & routing",
                    legacy: "Single mobile phone passed between reps or disorganized WhatsApp Web logins with collision",
                    gtmsip: "Centralized multi-agent shared inbox with round-robin auto-assignment and real-time collision detection",
                  },
                  {
                    capability: "AI workflows & lead context",
                    legacy: "Isolated ChatGPT copy-pasting or rigid rule-based bots that lack customer conversation history",
                    gtmsip: "Claude Model Context Protocol (MCP) server with real-time deal stage, contact note, and order context",
                  },
                  {
                    capability: "Lead ingestion & storage",
                    legacy: "Manual CSV exports and brittle scraping scripts that require hours of cleaning before outreach",
                    gtmsip: "Google Maps Places API & Firecrawl Business Finder synced to Google Sheets, Drive, and CRM",
                  },
                  {
                    capability: "In-conversation payment settlement",
                    legacy: "External payment links texted manually; sales reps must ask customer for screenshots to confirm receipt",
                    gtmsip: "One-click in-chat Razorpay payment links with instant automatic status reconciliation on deals",
                  },
                  {
                    capability: "Multi-brand & agency tenancy",
                    legacy: "Shared browser profiles and passwords with accidental message leakage across client accounts",
                    gtmsip: "Strict row-level workspace isolation with Owner, Admin, and Agent role-based permissions",
                  },
                ].map((row, idx) => (
                  <tr key={idx} className="transition-colors hover:bg-stone-50/70 dark:hover:bg-white/[0.02]">
                    <th scope="row" className="px-6 py-4 font-medium text-stone-900 dark:text-[#eef0f5]">
                      {row.capability}
                    </th>
                    <td className="px-6 py-4 text-stone-600 dark:text-[#a3a9b8]">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 text-stone-400 dark:text-[#7a8296] shrink-0">✕</span>
                        <span>{row.legacy}</span>
                      </div>
                    </td>
                    <td className="bg-stone-50/60 px-6 py-4 text-stone-800 dark:bg-[#1a1e28]/45 dark:text-[#eef0f5]">
                      <div className="flex items-start gap-2.5">
                        <span className="mt-0.5 shrink-0 font-medium text-emerald-600 dark:text-[#4cc38a]">✓</span>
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
