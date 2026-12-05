import { Link } from "react-router-dom";
import { usePageMeta, buildBreadcrumbsSchema, buildFaqSchema, SOFTWARE_APPLICATION_SCHEMA } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CtaBand, InfoDisclosure, PageHeader } from "../components/ui";
import { Accordion } from "../components/Accordion";
import { PRICING_FAQ } from "../data/faq";
import { CheckIcon, CloseIcon } from "../components/icons";

const TIERS = [
  {
    id: "starter",
    name: "Starter",
    blurb: "For small teams running one brand on WhatsApp and Instagram.",
    best: "1 brand workspace",
    features: [
      "Shared WhatsApp & Instagram inbox",
      "Contact CRM tags and notes",
      "Comment-to-DM keyword automation",
      "Razorpay payment links on deals",
      "Email support",
    ],
  },
  {
    id: "growth",
    name: "Growth",
    blurb: "For growing teams that need scraping, broadcasts, drips and deeper automation.",
    best: "Growing teams",
    highlight: true,
    features: [
      "Everything in Starter",
      "Google Maps API & Firecrawl Business Finder",
      "Broadcasts with approved templates",
      "Multi-step drip flows",
      "Deal pipelines & payment status sync",
      "Analytics: response & resolution metrics",
      "Webhooks & REST API access",
    ],
  },
  {
    id: "agency",
    name: "Agency",
    blurb: "For agencies managing several brands with strict separation.",
    best: "Multiple brand workspaces",
    features: [
      "Everything in Growth",
      "Multiple brand workspaces",
      "Owner / Admin / Agent roles",
      "Per-brand reporting",
      "MCP endpoint for AI tooling",
      "Brand approval workflows (Planned)",
    ],
  },
];

const COMPARISON: Array<{ label: string; values: [boolean | string, boolean | string, boolean | string] }> = [
  { label: "Brand workspaces", values: ["1", "1", "Multiple"] },
  { label: "Shared team inbox", values: [true, true, true] },
  { label: "Contact CRM & tags", values: [true, true, true] },
  { label: "Comment-to-DM automation", values: [true, true, true] },
  { label: "Razorpay payment links", values: [true, true, true] },
  { label: "Google Maps API & Firecrawl Finder", values: [false, true, true] },
  { label: "Broadcasts (approved templates)", values: [false, true, true] },
  { label: "Automated drip flows", values: [false, true, true] },
  { label: "Analytics dashboards", values: [false, true, true] },
  { label: "Webhooks & REST API", values: [false, true, true] },
  { label: "Claude MCP endpoint", values: [false, false, true] },
  { label: "Role-based access control", values: [false, false, true] },
  { label: "Brand approval workflows (Planned)", values: [false, false, true] },
];

function Cell({ value }: { value: boolean | string }) {
  if (typeof value === "string") {
    return <span className="text-sm font-medium tabular-nums text-stone-700 dark:text-[#eef0f5]">{value}</span>;
  }
  return value ? (
    <CheckIcon size={16} className="mx-auto text-emerald-600 dark:text-[#4cc38a]" />
  ) : (
    <CloseIcon size={15} className="mx-auto text-stone-300 dark:text-[#7a8296]/50" />
  );
}

export default function Pricing() {
  const breadcrumbs = [{ name: "Pricing", path: "/pricing" }];

  usePageMeta({
    title: "GTMSip Pricing: Transparent Plans for Teams & Agencies",
    description:
      "Explore GTMSip pricing plans: Starter, Growth, and Agency tiers. Transparent pricing for WhatsApp CRM, AI workflows, broadcasts, and deal pipeline management.",
    canonicalUrl: "/pricing",
    jsonLd: [
      buildBreadcrumbsSchema(breadcrumbs),
      buildFaqSchema(PRICING_FAQ),
      SOFTWARE_APPLICATION_SCHEMA,
    ],
  });

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <PageHeader
        eyebrow="Pricing"
        title={
          <>
            Simple tiers,{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              honest placeholders
            </span>
          </>
        }
        description="Final packaging for GTMSip is still being finalised — so we show [Price TBD] instead of inventing numbers. Every plan below starts with a conversation."
      >
        <Link to="/about#book-demo" className="btn-primary">
          Talk to us
        </Link>
        <a href="#compare" className="btn-secondary">
          Compare features
        </a>
        <Link to="/tools/whatsapp-window-calculator" className="btn-ghost">
          WhatsApp API cost calculator →
        </Link>
      </PageHeader>

      {/* Placeholder honesty notice */}
      <div className="container-x pt-8" role="note">
        <InfoDisclosure
          label="Placeholder pricing"
          summary="All prices show [Price TBD] on purpose — confirmed rates are shared before any agreement."
        >
          <p className="text-xs leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
            Final packaging for GTMSip is still being finalised, so we show honest <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">[Price TBD]</strong> placeholders instead of invented rates. Confirmed pricing, seats, and volume limits are shared during your onboarding conversation.
          </p>
        </InfoDisclosure>
      </div>

      {/* Tiers */}
      <section className="section" aria-label="Pricing tiers">
        <div className="container-x">
          <div className="grid gap-6 lg:grid-cols-3">
            {TIERS.map((tier) => (
              <article
                key={tier.id}
                className={`card relative flex min-w-0 flex-col p-6 ${tier.highlight
                    ? "border-stone-400 dark:border-[#eef0f5]/25"
                    : ""
                  }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <h2 className="text-lg font-medium">{tier.name}</h2>
                  {tier.highlight && (
                    <span className="rounded-md border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] font-medium text-stone-700 dark:border-[#eef0f5]/[0.12] dark:bg-[#1a1e28] dark:text-[#eef0f5]">
                      Recommended
                    </span>
                  )}
                </div>
                <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                  {tier.blurb}
                </p>

                <p className="mt-6">
                  <span className="block font-mono text-2xl font-medium tracking-tight tabular-nums text-stone-900 dark:text-[#eef0f5]">
                    [Price TBD]
                  </span>
                  <span className="mt-1 block text-xs text-stone-500 dark:text-[#7a8296]">
                    per month · billing confirmed at launch
                  </span>
                </p>

                <Link
                  to="/about#book-demo"
                  className={`mt-6 ${tier.highlight ? "btn-primary" : "btn-secondary"}`}
                >
                  Request early access
                </Link>

                <p className="mt-6 font-mono text-xs text-stone-500 dark:text-[#7a8296]">
                  Best for · {tier.best}
                </p>
                <ul className="mt-3 flex-1 space-y-2.5">
                  {tier.features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-2.5 text-[13px] text-stone-700 dark:text-[#eef0f5]/90"
                    >
                      <CheckIcon size={15} className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Comparison */}
      <section
        id="compare"
        className="section scroll-mt-24 border-t border-stone-200 dark:border-[#eef0f5]/[0.08]"
        aria-labelledby="compare-title"
      >
        <div className="container-x">
          <div className="flex items-center justify-between">
            <h2 id="compare-title" className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              Tier comparison
            </h2>
            <span className="inline-flex items-center gap-1 font-mono text-xs text-stone-500 sm:hidden dark:text-[#7a8296]">
              Scroll horizontally →
            </span>
          </div>
          <div className="relative mt-7">
            <div className="overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
              <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">
                Feature comparison between Starter, Growth and Agency tiers
              </caption>
              <thead className="border-b border-stone-200 bg-stone-50 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
                <tr>
                  <th scope="col" className="px-5 py-3.5 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    Feature
                  </th>
                  {TIERS.map((tier) => (
                    <th
                      key={tier.id}
                      scope="col"
                      className="px-5 py-3.5 text-center text-sm font-medium text-stone-900 dark:text-[#eef0f5]"
                    >
                      {tier.name}
                      <span className="mt-0.5 block font-mono text-[11px] font-normal text-stone-500 dark:text-[#7a8296]">
                        [Price TBD]
                      </span>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 dark:divide-[#eef0f5]/[0.06]">
                {COMPARISON.map((row) => (
                  <tr key={row.label} className="hover:bg-stone-50/70 dark:hover:bg-white/[0.02]">
                    <th
                      scope="row"
                      className="px-5 py-3.5 text-[13px] font-medium text-stone-700 dark:text-[#a3a9b8]"
                    >
                      {row.label}
                    </th>
                    {row.values.map((value, index) => (
                      <td key={`${row.label}-${index}`} className="px-5 py-3.5 text-center">
                        <Cell value={value} />
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
          <p className="mt-3 text-xs text-stone-500 dark:text-[#7a8296]">
            Planned features are labelled as such. Exact limits (seats, volume)
            are confirmed with you during the demo.
          </p>
          <div className="mt-5 flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-5 sm:flex-row sm:items-center sm:justify-between dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
            <div className="max-w-xl">
              <h3 className="text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                Estimating direct Meta WhatsApp API messaging spend?
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                Meta per-message fees are billed separately from GTMSip software plans. Model
                your recipient markets, 1,000 free monthly Service messages, and Free Entry
                Point windows with our public estimator.
              </p>
            </div>
            <Link
              to="/tools/whatsapp-window-calculator"
              className="btn-secondary shrink-0"
            >
              Open cost calculator
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="section border-t border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="pricing-faq-title">
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">Pricing FAQ</span>
            <h2 id="pricing-faq-title" className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              Before you ask
            </h2>
          </div>
          <Accordion
            items={PRICING_FAQ.map((item) => ({
              id: item.id,
              question: item.question,
              answer: item.answer,
            }))}
          />
        </div>
      </section>

      <CtaBand
        title="Join the early-access waitlist"
        body="Tell us about your team and channels. We share confirmed packaging and tier limits directly during onboarding conversations."
        primaryLabel="Join the waitlist"
      />
    </>
  );
}
