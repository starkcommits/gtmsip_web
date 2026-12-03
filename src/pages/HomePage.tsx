import { lazy, Suspense } from "react";
import {
  usePageMeta,
  ORGANIZATION_SCHEMA,
  WEBSITE_SCHEMA,
  buildFaqSchema,
} from "../lib/seo";
import { Hero, TrustStrip } from "../sections/Hero";
import { CtaBand } from "../components/ui";
import { HOME_FAQ } from "../data/faq";

// Synchronous above-the-fold critical content (Hero + TrustStrip) guarantees instant LCP
// Lazy load below-the-fold sections to slice ~105 KB of JavaScript from initial main-thread execution
const FeaturePillars = lazy(() =>
  import("../sections/FeaturePillars").then((m) => ({ default: m.FeaturePillars })),
);
const CommentToDmWalkthrough = lazy(() =>
  import("../sections/Walkthrough").then((m) => ({ default: m.CommentToDmWalkthrough })),
);
const PlanTeaser = lazy(() =>
  import("../sections/HomeSections").then((m) => ({ default: m.PlanTeaser })),
);
const TeamsBento = lazy(() =>
  import("../sections/HomeSections").then((m) => ({ default: m.TeamsBento })),
);
const SecuritySummary = lazy(() =>
  import("../sections/HomeSections").then((m) => ({ default: m.SecuritySummary })),
);
const HomeFaq = lazy(() =>
  import("../sections/HomeSections").then((m) => ({ default: m.HomeFaq })),
);

export default function HomePage() {
  usePageMeta({
    title: "AI Sales & WhatsApp Marketing Automation Platform | GTMSip",
    description:
      "Automate AI sales, WhatsApp marketing & B2B lead generation with GTMSip. Firecrawl scraping, Claude MCP workflows, and a shared Instagram & WhatsApp CRM.",
    canonicalUrl: "/",
    jsonLd: [
      ORGANIZATION_SCHEMA,
      WEBSITE_SCHEMA,
      {
        "@context": "https://schema.org",
        "@type": "SoftwareApplication",
        name: "GTMSip",
        applicationCategory: "BusinessApplication",
        operatingSystem: "Web",
        description:
          "AI sales automation software and marketing automation platform with Business Finder (Google Maps Places API New & Firecrawl), Google Sheets & Drive sync, Claude MCP integration, AI workflows, and a shared WhatsApp and Instagram inbox built on official Meta business APIs.",
        offers: {
          "@type": "Offer",
          price: "0",
          priceCurrency: "USD",
          description: "Early access waitlist",
        },
        featureList: [
          "AI sales automation software with Claude MCP workflows",
          "Business Finder lead discovery powered by Official Google Places API (New) and Firecrawl",
          "WhatsApp marketing automation software with official Meta APIs",
          "Google plugins for storing leads and syncing data in Sheets and Drive",
          "Shared WhatsApp and Instagram team inbox with CRM tags",
          "Instagram comment-to-DM lead automation",
          "Broadcasts and automated multi-step drip flows",
          "Deal pipelines with in-chat Razorpay payment links",
          "Multi-brand workspaces and role-based access",
          "Signed webhooks, REST API and Claude MCP endpoint",
        ],
      },
      buildFaqSchema(HOME_FAQ),
    ],
  });

  return (
    <>
      <Hero />
      <TrustStrip />
      <Suspense fallback={<div className="min-h-[200px]" />}>
        <FeaturePillars />
        <CommentToDmWalkthrough />
        <PlanTeaser />
        <TeamsBento />
        <SecuritySummary />
        <HomeFaq />
        <CtaBand className="pt-16 sm:pt-20 lg:pt-28" />
      </Suspense>
    </>
  );
}
