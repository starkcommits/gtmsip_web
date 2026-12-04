import { Link, Navigate, useParams } from "react-router-dom";
import { usePageMeta, buildBreadcrumbsSchema, buildFaqSchema } from "../lib/seo";
import { FEATURES, getFeature } from "../data/features";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { ComingSoon, CtaBand, InfoDisclosure, PageHeader } from "../components/ui";
import { Mockup } from "../components/mockups";
import { Accordion } from "../components/Accordion";
import { WaitlistForm } from "../components/forms/WaitlistForm";
import { openWaitlistModal } from "../lib/waitlist";
import { ArrowRightIcon } from "../components/icons";

export default function FeatureDetail() {
  const { slug = "" } = useParams();
  const feature = getFeature(slug);

  const breadcrumbs = [
    { name: "Features", path: "/features" },
    { name: feature?.navLabel ?? "Feature", path: `/features/${slug}` },
  ];

  usePageMeta({
    title: feature
      ? (feature.metaTitle ?? `${feature.title} — GTMSip`)
      : "Feature not found — GTMSip",
    description: feature
      ? (feature.metaDescription ?? feature.summary)
      : "This GTMSip feature page could not be found.",
    canonicalUrl: `/features/${slug}`,
    jsonLd: feature
      ? [
        buildBreadcrumbsSchema(breadcrumbs),
        {
          "@context": "https://schema.org",
          "@type": "SoftwareApplication",
          name: `GTMSip — ${feature.title}`,
          applicationCategory: "BusinessApplication",
          description: feature.metaDescription ?? feature.summary,
          operatingSystem: "Web",
        },
        ...(feature.faqs && feature.faqs.length > 0
          ? [buildFaqSchema(feature.faqs)]
          : []),
      ]
      : undefined,
  });

  if (!feature) return <Navigate to="/features" replace />;

  const index = FEATURES.findIndex((item) => item.slug === feature.slug);
  const next = FEATURES[(index + 1) % FEATURES.length];
  const isSoon = feature.status === "soon";

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />

      <PageHeader
        eyebrow="Feature"
        comingSoon={isSoon}
        title={feature.h1Heading ?? feature.title}
        description={feature.tagline}
      >
        <button type="button" onClick={openWaitlistModal} className="btn-primary">
          Join the waitlist
        </button>
        <Link to="/features" className="btn-secondary">
          All features
        </Link>
      </PageHeader>

      {/* Intro + mockup */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-label="Overview">
        <div className="container-x grid items-start gap-10 lg:grid-cols-[0.9fr_1.3fr]">
          <div className="min-w-0">
            <div className="prose-legal text-[15px]">
              {feature.intro.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {isSoon ? (
              <div id="waitlist" className="mt-6 scroll-mt-24 rounded-2xl border border-stone-200 bg-stone-50 p-5 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
                <p className="flex items-center gap-2 text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                  <ComingSoon /> This module is in development
                </p>
                <p className="mt-2 text-xs leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                  Join the waitlist and we'll email you once, when early access
                  opens.
                </p>
                <div className="mt-4">
                  <WaitlistForm compact />
                </div>
              </div>
            ) : null}
          </div>
          <div className="min-w-0">
            <Mockup name={feature.preview} />
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="capabilities-title">
        <div className="container-x">
          <h2 id="capabilities-title" className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
            What you get
          </h2>
          <ul
            className={`mt-8 grid gap-x-8 gap-y-8 border-t border-stone-200 pt-8 dark:border-[#eef0f5]/[0.08] sm:grid-cols-2 ${
              feature.capabilities.length === 4 ? "" : "lg:grid-cols-3"
            }`}
          >
            {feature.capabilities.map((capability, idx) => (
              <li key={capability.title} className="min-w-0">
                <span className="font-mono text-xs font-medium tabular-nums text-stone-500 dark:text-[#7a8296]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="mt-2 text-base font-medium text-stone-900 dark:text-[#eef0f5]">
                  {capability.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                  {capability.description}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* How it works (steps) */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="steps-title">
        <div className="container-x">
          <h2 id="steps-title" className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
            How it works
          </h2>
          <ol
            className={`mt-8 grid divide-y divide-stone-200 border-y border-stone-200 dark:divide-[#eef0f5]/[0.08] dark:border-[#eef0f5]/[0.08] ${
              feature.steps.length === 3
                ? "md:grid-cols-3 md:divide-x md:divide-y-0"
                : "sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x"
            }`}
          >
            {feature.steps.map((step, idx) => (
              <li
                key={step.title}
                className={`min-w-0 py-5 ${
                  feature.steps.length === 3
                    ? "md:px-6 md:first:pl-0 md:last:pr-0"
                    : "lg:px-6 lg:first:pl-0 lg:last:pr-0"
                }`}
              >
                <span className="font-mono text-xs font-medium tabular-nums text-stone-500 dark:text-[#7a8296]">
                  Step 0{idx + 1}
                </span>
                <h3 className="mt-2 text-sm font-medium text-stone-900 dark:text-[#eef0f5]">{step.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                  {step.description}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Platform rules / honesty block */}
      {feature.platformNotes && feature.platformNotes.length > 0 && (
        <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="rules-title">
          <div className="container-x">
            <h2 id="rules-title" className="sr-only">
              Platform boundaries we design around
            </h2>
            <InfoDisclosure
              label="Platform boundaries"
              summary={feature.platformNotes.map((n) => n.title).join(" · ")}
            >
              <p className="mb-4 text-xs text-stone-500 dark:text-[#a3a9b8]">
                GTMSip follows official platform rules so your connected numbers, accounts, and workspace records stay compliant.
              </p>
              <ul
                className={`grid gap-4 ${
                  feature.platformNotes.length === 3
                    ? "sm:grid-cols-2 lg:grid-cols-3"
                    : feature.platformNotes.length === 1
                      ? ""
                      : "sm:grid-cols-2"
                }`}
              >
                {feature.platformNotes.map((note) => (
                  <li key={note.title} className="min-w-0">
                    <p className="text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                      {note.title}
                    </p>
                    <p className="mt-1 text-[13px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                      {note.body}
                    </p>
                  </li>
                ))}
              </ul>
            </InfoDisclosure>
          </div>
        </section>
      )}

      {/* Frequently Asked Questions (FAQ) */}
      {feature.faqs && feature.faqs.length > 0 && (
        <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="faq-title">
          <div className="container-x max-w-4xl">
            <span className="eyebrow">
              Frequently asked questions
            </span>
            <h2 id="faq-title" className="mt-2 text-2xl font-medium tracking-[-0.02em] text-stone-900 dark:text-[#eef0f5] sm:text-3xl">
              Questions about {feature.title.toLowerCase()}
            </h2>
            <p className="mt-2 text-sm text-stone-600 dark:text-[#a3a9b8]">
              Detailed technical answers regarding Meta compliance, API boundaries, and workflow integration.
            </p>
            <div className="mt-8">
              <Accordion items={feature.faqs} />
            </div>
          </div>
        </section>
      )}

      {/* Related Solutions & Strategic Guides (Topic Cluster) */}
      {feature.relatedLinks && feature.relatedLinks.length > 0 && (
        <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="related-links-title">
          <div className="container-x">
            <div className="max-w-2xl">
              <span className="eyebrow">
                Connected solutions &amp; playbooks
              </span>
              <h2 id="related-links-title" className="mt-2 text-2xl font-medium tracking-[-0.02em] text-stone-900 dark:text-[#eef0f5] sm:text-3xl">
                Explore related workflows
              </h2>
              <p className="mt-2 text-sm text-stone-600 dark:text-[#a3a9b8]">
                See how {feature.title.toLowerCase()} integrates into broader business automation architectures.
              </p>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {feature.relatedLinks.map((link) => (
                <Link
                  key={link.href}
                  to={link.href}
                  className="card card-hover group min-w-0 p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="text-base font-medium text-stone-900 transition-colors group-hover:text-brand-600 dark:text-[#eef0f5] dark:group-hover:text-brand-300">
                      {link.title}
                    </h3>
                    <ArrowRightIcon
                      size={16}
                      className="shrink-0 text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 dark:text-[#7a8296]"
                    />
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                    {link.description}
                  </p>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Next feature */}
      <section className="section" aria-label="Next feature">
        <div className="container-x flex flex-wrap items-center justify-between gap-4">
          <Link
            to="/features"
            className="text-sm font-medium text-stone-500 transition-colors hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:text-[#eef0f5]"
          >
            ← Back to all features
          </Link>
          <Link
            to={`/features/${next.slug}`}
            className="group inline-flex items-center gap-2 text-sm font-medium text-stone-900 transition-colors hover:text-brand-600 dark:text-[#eef0f5] dark:hover:text-brand-300"
          >
            Next: {next.navLabel}
            <ArrowRightIcon
              size={16}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
