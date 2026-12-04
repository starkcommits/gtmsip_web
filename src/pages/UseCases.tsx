import { Link } from "react-router-dom";
import { usePageMeta, buildBreadcrumbsSchema } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CtaBand, PageHeader } from "../components/ui";
import { openWaitlistModal } from "../lib/waitlist";
import { ArrowRightIcon, CheckIcon } from "../components/icons";

const USE_CASES = [
  {
    id: "lead-gen",
    title: "Sales & Lead Gen",
    subtitle: "From web scraping to pipeline",
    problem: "Prospecting lists get stuck in disconnected scrapers and manual CSV spreadsheets before reps ever start outreach.",
    body: "Search local niches via the Official Google Places API (New), enrich business emails with Firecrawl, and sync to Google Sheets — with directory leads marked \"unconfirmed\" until opt-in.",
    points: [
      "Google Maps (Official Places API New) niche & city discovery",
      "Firecrawl website enrichment & AI research notes",
      "Google Sheets & Drive sync for live prospect tables",
      "Consent-gated CRM routing & Claude MCP assistant actions",
    ],
    example:
      "A scraped list lands in Sheets and the pipeline, an AI workflow scores accounts, and qualified replies continue in the shared inbox.",
    href: "/solutions/lead-generation-software",
    linkLabel: "Explore Lead Generation Software",
  },
  {
    id: "agencies",
    title: "Agencies",
    subtitle: "Multiple client brands, separated workspaces",
    problem: "Juggling shared logins and browser profiles across client accounts mixes contacts and metrics.",
    body: "Run every client's WhatsApp and Instagram presence from one GTMSip login, with a workspace per brand so contacts, conversations and reporting stay isolated.",
    points: [
      "Workspace-per-brand isolation for clean client boundaries",
      "Owner / Admin / Agent roles per workspace",
      "Per-brand response and pipeline reporting",
      "Brand approval workflows (Planned — in development)",
    ],
    example:
      "Northwind Agency runs Bloom Studio and EduWebinar — separate inboxes and reporting, one agency team.",
    href: "/features/teams-roles-workspaces",
    linkLabel: "Explore Teams, Roles & Workspaces",
  },
  {
    id: "d2c",
    title: "D2C & E-commerce",
    subtitle: "From Reel comment to paid order",
    problem: "Order enquiries get lost across Instagram DMs while support reps chase payment screenshots manually.",
    body: "Turn product Reels into conversations, answer order questions from a shared inbox, and attach Razorpay Payment Links directly inside deals.",
    points: [
      "Comment-to-DM automation for product launches and restocks",
      "Order questions handled by any available teammate",
      "Payment links attached to deals with webhook status sync",
      "Approved template win-back broadcasts to lapsed segments",
    ],
    example:
      "Order #4821 — Tinkal asks for an invoice, an agent replies in-thread, and the Razorpay link updates status on the deal.",
    href: "/solutions/whatsapp-marketing",
    linkLabel: "Explore WhatsApp Marketing",
  },
  {
    id: "education",
    title: "Education & Webinars",
    subtitle: "Turn post engagement into registrations",
    problem: "Manually replying to hundreds of comments asking for links slows conversion during webinar launches.",
    body: "Keyword comments like INFO or JOIN trigger public replies and single private DMs, then follow-up drips keep leads warm while respecting opt-outs.",
    points: [
      "Per-post keywords for each cohort or webinar",
      "Multi-step reminders with wait and branch rules",
      "Contacts tagged automatically by source post and topic",
      "Approved templates for schedule notices outside the 24h window",
    ],
    example:
      "A prospective student comments “JOIN” on a workshop Reel → public reply + private DM with link → CRM lead created with source tag.",
    href: "/solutions/instagram-automation",
    linkLabel: "Explore Instagram Automation",
  },
  {
    id: "services",
    title: "Service Businesses",
    subtitle: "Route warm enquiries fast",
    problem: "Unassigned inbound messages go stale when practitioners or consultants are in client meetings.",
    body: "Every enquiry lands in one shared queue with assignment rules, internal handover notes, and 24-hour window timers visible on each thread.",
    points: [
      "Round-robin assignment by tag or teammate availability",
      "Pipeline stages from first enquiry to confirmed booking",
      "Internal notes for context handovers between teammates",
      "Window countdown so replies stay inside active sessions",
    ],
    example:
      "Three enquiries arrive during a consultation — each is assigned, tagged, and answered before the window expires.",
    href: "/features/whatsapp-crm-inbox",
    linkLabel: "Explore WhatsApp CRM & Inbox",
  },
];

export default function UseCases() {
  const breadcrumbs = [{ name: "Use cases", path: "/use-cases" }];

  usePageMeta({
    title: "GTMSip Use Cases: Lead Gen, Agencies & D2C Sales Teams",
    description:
      "See how B2B sales teams, marketing agencies, D2C e-commerce, and education companies scale revenue with GTMSip AI lead scraping and WhatsApp automation.",
    canonicalUrl: "/use-cases",
    jsonLd: [buildBreadcrumbsSchema(breadcrumbs)],
  });

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <PageHeader
        eyebrow="Use cases"
        title={
          <>
            Built for teams that live{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              in the inbox
            </span>
          </>
        }
        description="Five practical ways teams structure GTMSip — pairing customer workflows with illustrative sample scenarios rather than invented claims."
      >
        <button type="button" onClick={openWaitlistModal} className="btn-primary">
          Join the waitlist
        </button>
        <Link to="/pricing" className="btn-secondary">
          View pricing
        </Link>
      </PageHeader>

      <section className="section" aria-label="Use case details">
        <div className="container-x">
          <nav
            aria-label="Jump to industry"
            className="mb-10 flex flex-wrap items-center gap-2 border-b border-stone-200 pb-6 dark:border-[#eef0f5]/[0.08]"
          >
            <span className="mr-1 font-mono text-xs text-stone-500 dark:text-[#7a8296]">
              Jump to:
            </span>
            {USE_CASES.map((useCase) => (
              <a
                key={useCase.id}
                href={`#${useCase.id}`}
                className="rounded-[8px] border border-stone-200 px-3 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:text-stone-900 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:text-[#a3a9b8] dark:hover:border-[#eef0f5]/[0.16] dark:hover:text-[#eef0f5]"
              >
                {useCase.title}
              </a>
            ))}
          </nav>

          <div className="divide-y divide-stone-200 dark:divide-[#eef0f5]/[0.08]">
            {USE_CASES.map((useCase, index) => (
              <article
                key={useCase.id}
                id={useCase.id}
                className={`scroll-mt-24 grid items-start gap-8 lg:grid-cols-[1.05fr_0.95fr] ${
                  index === 0 ? "pb-12" : "py-12"
                } ${index === USE_CASES.length - 1 ? "!pb-0" : ""}`}
              >
                <div className="min-w-0">
                  <p className="eyebrow tabular-nums">
                    {String(index + 1).padStart(2, "0")} · {useCase.subtitle}
                  </p>
                  <h2 className="mt-2 text-2xl font-medium tracking-[-0.015em]">{useCase.title}</h2>
                  <p className="mt-3 text-sm font-medium text-stone-800 dark:text-[#eef0f5]">
                    Problem: {useCase.problem}
                  </p>
                  <p className="mt-2 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                    {useCase.body}
                  </p>
                  <p className="mt-5 border-l-2 border-stone-300 pl-4 text-[13px] leading-relaxed text-stone-600 dark:border-[#eef0f5]/[0.16] dark:text-[#a3a9b8]">
                    <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
                      Sample scenario:
                    </strong>{" "}
                    {useCase.example}
                  </p>
                </div>

                <div className="min-w-0 rounded-2xl border border-stone-200 bg-stone-50 p-6 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
                  <p className="font-mono text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    Workflow capabilities
                  </p>
                  <ul className="mt-4 space-y-3">
                    {useCase.points.map((point) => (
                      <li
                        key={point}
                        className="flex items-start gap-2.5 text-sm text-stone-700 dark:text-[#eef0f5]/90"
                      >
                        <CheckIcon size={15} className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                  <Link
                    to={useCase.href}
                    className="group mt-5 inline-flex items-center gap-1.5 border-t border-stone-200 pt-4 text-xs font-medium text-stone-900 transition-colors hover:text-brand-600 dark:border-[#eef0f5]/[0.08] dark:text-[#eef0f5] dark:hover:text-brand-300"
                  >
                    {useCase.linkLabel}{" "}
                    <ArrowRightIcon
                      size={13}
                      className="transition-transform duration-150 group-hover:translate-x-0.5"
                    />
                  </Link>
                </div>
              </article>
            ))}
          </div>

          <p className="mt-10 pt-6 text-xs text-stone-500 dark:text-[#7a8296]">
            Note: Scenarios use synthetic sample names (Bloom Studio, Order #4821) to describe product workflow behavior rather than customer case studies.
          </p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
