import { usePageMeta, buildBreadcrumbsSchema } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CtaBand, PageHeader } from "../components/ui";
import { WaitlistOnboardingForm } from "../components/forms/WaitlistOnboardingForm";
import { SOCIAL_CHANNELS } from "../data/social";
import { CheckIcon } from "../components/icons";

export default function About() {
  const breadcrumbs = [{ name: "About & Contact", path: "/about" }];

  usePageMeta({
    title: "About GTMSip — Building the Modern AI Sales Workspace",
    description:
      "Meet the team behind GTMSip. We are building the unified AI sales platform connecting lead scraping, Claude MCP workflows, and Meta business messaging.",
    canonicalUrl: "/about",
    jsonLd: [buildBreadcrumbsSchema(breadcrumbs)],
  });

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <PageHeader
        eyebrow="About GTMSip"
        title={
          <>
            The inbox your team{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              stops fighting
            </span>
          </>
        }
        description="GTMSip exists because customer conversations got scattered — across personal phones, comment sections and DMs — while the tools meant to fix that became another tab to manage."
      />

      {/* Story */}
      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="story-title">
        <div className="container-x grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="prose-legal text-[15px]">
            <h2 id="story-title" className="!mt-0">What GTMSip is</h2>
            <p>
              GTMSip is an integrated business growth platform connecting
              discovery through conversion: Google Maps (Places API New) and
              Firecrawl-powered lead discovery with Google Sheets &amp; Drive sync,
              a shared WhatsApp and Instagram inbox with contact CRM, broadcast
              and comment-to-DM automation, Claude MCP AI sales workflows, deal
              pipelines with Razorpay payment links, and Meta Ads intelligence.
            </p>
            <p>
              It's designed for two kinds of teams: businesses that run lead
              generation, sales, and support inside WhatsApp and Instagram every
              day, and agencies managing multiple client brands that need strict
              workspace isolation without data ever bleeding together.
            </p>
            <h2>How we work</h2>
            <ul>
              <li>
                <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">Official APIs only.</strong> GTMSip connects through
                Meta's official business APIs — no unofficial automation that
                puts accounts at risk.
              </li>
              <li>
                <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">No invented claims.</strong> You won't find fake
                customer counts, fake logos or fake certifications on this site.
                If a number matters, we'll show it from your own workspace.
              </li>
              <li>
                <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">Platform rules, surfaced honestly.</strong> The
                24-hour window, one-private-reply-per-comment and opt-out rules
                are constraints of the platforms — we explain them instead of
                hiding them.
              </li>
              <li>
                <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">Placeholders stay placeholders.</strong> Pricing is
                marked [Price TBD] until it's real.
              </li>
            </ul>
          </div>

          <aside className="card h-fit p-6">
            <h2 className="text-base font-medium">Who it's for</h2>
            <ul className="mt-4 space-y-3 text-sm text-stone-600 dark:text-[#a3a9b8]">
              {[
                "D2C & e-commerce teams answering comments and DMs at volume",
                "Agencies running multiple brand inboxes with strict separation",
                "Education & webinar operators turning keywords into registrants",
                "Service businesses that can't afford a missed warm lead",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <CheckIcon size={15} className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-t border-stone-200 pt-5 dark:border-[#eef0f5]/[0.08]">
              <p className="text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                Contact email
              </p>
              <p className="mt-1 text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                <a href="mailto:support@gtmsip.com" className="underline underline-offset-2 hover:text-brand-600 dark:hover:text-brand-300">
                  support@gtmsip.com
                </a>
              </p>
              <p className="mt-4 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                Registered address
              </p>
              <p className="mt-1 text-sm text-stone-600 dark:text-[#a3a9b8]">
                Noida Sector 16, Uttar Pradesh, India, 201301
              </p>
              <p className="mt-4 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                Connect on social
              </p>
              <div className="mt-2.5 flex items-center gap-2">
                {SOCIAL_CHANNELS.map((item) => (
                  <a
                    key={item.name}
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={item.label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-stone-200 bg-white text-stone-600 transition-colors hover:border-stone-300 hover:text-stone-900 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#a3a9b8] dark:hover:border-[#eef0f5]/[0.2] dark:hover:text-[#eef0f5]"
                  >
                    <item.icon size={item.id === "x" ? 13 : 15} />
                  </a>
                ))}
              </div>
            </div>
          </aside>
        </div>
      </section>

      {/* Waitlist Onboarding */}
      <section
        id="waitlist"
        className="section scroll-mt-20 border-b border-stone-200 dark:border-[#eef0f5]/[0.08]"
        aria-labelledby="waitlist-title"
      >
        <div className="container-x grid items-start gap-10 lg:grid-cols-[1fr_1.1fr]">
          <div id="book-demo" className="min-w-0 scroll-mt-24">
            <span className="eyebrow">Early access waitlist</span>
            <h2 id="waitlist-title" className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl lg:text-4xl">
              Request early access for your team
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              We are onboarding early teams and agencies in waves. Share your workspace details to receive setup updates for WhatsApp, Instagram, Google Maps &amp; Firecrawl, and Claude MCP workflows.
            </p>
            <ul className="mt-6 space-y-3">
              {[
                "Priority cohort invitations as onboarding capacity opens",
                "Guided channel setup on official Meta Business APIs",
                "Transparent pricing confirmation before any agreement",
                "Direct input into upcoming roadmap features like Plan & Publish",
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-[#eef0f5]/90">
                  <CheckIcon size={15} className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]" />
                  {item}
                </li>
              ))}
            </ul>
            <p className="mt-6 text-xs leading-relaxed text-stone-500 dark:text-[#7a8296]">
              Invitations are sent in order of review based on team channels and workspace requirements.
            </p>
          </div>

          <WaitlistOnboardingForm />
        </div>
      </section>

      {/* Contact */}
      <section
        id="contact"
        className="section scroll-mt-20"
        aria-labelledby="contact-title"
      >
        <div className="container-x">
          <div className="flex flex-col items-start gap-5 border-t border-stone-200 pt-8 dark:border-[#eef0f5]/[0.08] sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h2 id="contact-title" className="text-xl font-medium">
                Prefer to write directly
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                Send your question to <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">support@gtmsip.com</strong>{" "}
                or use the waitlist form above — either reaches the same team.
                Grievance contact: <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">Grievance Officer (support@gtmsip.com)</strong>.
              </p>
            </div>
            <a href="mailto:support@gtmsip.com" className="btn-primary shrink-0">
              Email the team
            </a>
          </div>
        </div>
      </section>

      <CtaBand
        title="Prefer a quick tour first?"
        body="See the three-step onboarding and daily workflow before booking anything."
        primaryLabel="See how it works"
        primaryTo="/how-it-works"
        secondaryLabel="View pricing"
        secondaryTo="/pricing"
      />
    </>
  );
}
