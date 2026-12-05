import { Link, Navigate, useParams } from "react-router-dom";
import { getSolution } from "../data/solutions";
import { usePageMeta, buildBreadcrumbsSchema, buildFaqSchema } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { PageHeader, CtaBand } from "../components/ui";
import { Mockup } from "../components/mockups";
import { Accordion } from "../components/Accordion";
import { openWaitlistModal } from "../lib/waitlist";
import { ArrowRightIcon } from "../components/icons";

export default function SolutionDetail() {
  const { slug = "" } = useParams();
  const solution = getSolution(slug);

  const breadcrumbs = [
    { name: "Features", path: "/features" },
    { name: solution?.eyebrow ?? "Solution", path: `/solutions/${slug}` },
  ];

  usePageMeta({
    title: solution ? solution.metaTitle : "Solution Not Found — GTMSip",
    description: solution ? solution.metaDescription : "GTMSip solution page could not be found.",
    canonicalUrl: `/solutions/${slug}`,
    jsonLd: solution
      ? [
          buildBreadcrumbsSchema(breadcrumbs),
          buildFaqSchema(solution.faqs),
          {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            name: `GTMSip — ${solution.title}`,
            applicationCategory: "BusinessApplication",
            operatingSystem: "Web",
            description: solution.metaDescription,
            offers: {
              "@type": "Offer",
              price: "0",
              priceCurrency: "USD",
              description: "Early access waitlist",
            },
          },
        ]
      : undefined,
  });

  if (!solution) {
    return <Navigate to="/features" replace />;
  }

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow={solution.eyebrow}
        title={
          <>
            <span className="block text-stone-900 dark:text-[#eef0f5]">{solution.title}</span>
            <span className="mt-2 block text-2xl font-normal text-stone-500 sm:text-3xl dark:text-[#a3a9b8]">
              {solution.heroHeadline}
            </span>
          </>
        }
        description={solution.heroTagline}
      >
        <button type="button" onClick={openWaitlistModal} className="btn-primary">
          Join the waitlist
          <ArrowRightIcon size={16} />
        </button>
        <Link to={`/features/${solution.relatedFeatureSlug}`} className="btn-secondary">
          Explore technical specs
        </Link>
        {solution.slug === "whatsapp-marketing" && (
          <Link to="/tools/whatsapp-window-calculator" className="btn-ghost">
            WhatsApp cost calculator →
          </Link>
        )}
      </PageHeader>

      {/* Overview & Mockup */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-label="Solution Overview">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.9fr_1.3fr]">
          <div className="min-w-0">
            <span className="eyebrow">Platform fit</span>
            <h2 className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              How it connects to your revenue pipeline
            </h2>
            <div className="prose-legal mt-4 space-y-4 text-[15px]">
              {solution.overview.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-2">
              <span className="py-1 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                Key workflows:
              </span>
              {solution.secondaryKeywords.map((kw) => (
                <span key={kw} className="chip">
                  {kw}
                </span>
              ))}
            </div>
          </div>

          <div className="min-w-0 lg:sticky lg:top-24">
            <Mockup name={solution.preview} />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="solution-capabilities">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Core capabilities</span>
            <h2 id="solution-capabilities" className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              How this solution solves the workflow bottleneck
            </h2>
            <p className="mt-3 text-sm text-stone-600 dark:text-[#a3a9b8]">
              Each capability removes manual handoffs and follows official API rules across your sales and messaging channels.
            </p>
          </div>

          <div
            className={`mt-10 grid gap-x-8 gap-y-8 border-t border-stone-200 pt-8 dark:border-[#eef0f5]/[0.08] sm:grid-cols-2 ${
              solution.capabilities.length === 4 ? "" : "lg:grid-cols-3"
            }`}
          >
            {solution.capabilities.map((cap, idx) => (
              <div key={cap.title} className="flex min-w-0 flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-medium tabular-nums text-stone-500 dark:text-[#7a8296]">
                    {String(idx + 1).padStart(2, "0")}
                  </span>
                  <h3 className="mt-2 text-base font-medium text-stone-900 dark:text-[#eef0f5]">{cap.title}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                    {cap.description}
                  </p>
                </div>
                <p className="mt-3 border-l-2 border-stone-300 pl-3 text-xs font-medium text-stone-700 dark:border-[#eef0f5]/[0.16] dark:text-[#a3a9b8]">
                  {cap.benefit}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Use Cases */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="solution-usecases">
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Team deployments</span>
            <h2 id="solution-usecases" className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              How teams deploy this workflow
            </h2>
          </div>

          <div
            className={`mt-8 grid gap-4 ${
              solution.useCases.length === 2 ? "md:grid-cols-2" : "md:grid-cols-3"
            }`}
          >
            {solution.useCases.map((uc) => (
              <article key={uc.title} className="card flex min-w-0 flex-col justify-between p-6">
                <div>
                  <span className="font-mono text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    {uc.target}
                  </span>
                  <h3 className="mt-2 text-lg font-medium text-stone-900 dark:text-[#eef0f5]">{uc.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                    {uc.workflow}
                  </p>
                </div>
                <p className="mt-4 border-t border-stone-200 pt-3 text-xs font-medium text-stone-700 dark:border-[#eef0f5]/[0.08] dark:text-[#a3a9b8]">
                  Outcome: {uc.result}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Tool link for WhatsApp Marketing */}
      {solution.slug === "whatsapp-marketing" && (
        <section className="border-b border-stone-200 bg-stone-50/70 py-10 dark:border-[#eef0f5]/[0.08] dark:bg-[#0f101a]">
          <div className="container-x">
            <div className="flex flex-col gap-4 rounded-2xl border border-stone-200 bg-white p-6 sm:flex-row sm:items-center sm:justify-between dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
              <div className="max-w-2xl">
                <span className="eyebrow">Free public tool</span>
                <h2 className="mt-1.5 text-lg font-medium text-stone-900 dark:text-[#eef0f5]">
                  Estimate your Meta Cloud API messaging budget before launching broadcasts
                </h2>
                <p className="mt-1 text-sm text-stone-600 dark:text-[#a3a9b8]">
                  Model recipient-market rates across 47 countries &amp; regions, the 1,000/month free
                  Service allowance, and up-to-7-day Click-to-WhatsApp Free Entry Point windows.
                </p>
              </div>
              <Link
                to="/tools/whatsapp-window-calculator"
                className="btn-primary shrink-0"
              >
                Open cost calculator
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* FAQs */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="solution-faqs">
        <div className="container-x max-w-3xl">
          <div className="text-center">
            <span className="eyebrow">Questions &amp; answers</span>
            <h2 id="solution-faqs" className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              Frequently asked questions
            </h2>
          </div>

          <div className="mt-8">
            <Accordion items={solution.faqs} />
          </div>
        </div>
      </section>

      <CtaBand className="pt-16 sm:pt-20 lg:pt-24" />
    </>
  );
}
