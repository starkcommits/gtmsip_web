import { Link } from "react-router-dom";
import { usePageMeta, buildBreadcrumbsSchema } from "../lib/seo";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CtaBand, PageHeader } from "../components/ui";
import { ArrowRightIcon } from "../components/icons";

const CONTROLS = [
  {
    status: "Implemented in architecture",
    title: "Row-level tenant isolation",
    body: "Every record — conversation, contact, deal, event — carries its workspace ID and queries are scoped to it. One tenant's data is never reachable from another's context.",
  },
  {
    status: "Implemented in architecture",
    title: "Encrypted tokens & connections",
    body: "Channel credentials and API tokens are encrypted at rest, shown only at creation, and rotatable from workspace settings.",
  },
  {
    status: "Implemented in architecture",
    title: "Webhook signature verification",
    body: "Every outbound webhook carries an HMAC signature so your endpoint can verify authenticity and reject tampered or replayed payloads.",
  },
  {
    status: "Implemented in architecture",
    title: "Messaging-window & opt-out enforcement",
    body: "The 24-hour window state is tracked per conversation, template rules are enforced before sends, and opt-outs are recorded and honoured automatically.",
  },
  {
    status: "Implemented in architecture",
    title: "Role-based access",
    body: "Owner, Admin and Agent roles keep permissions legible, and removing a member revokes their access immediately.",
  },
  {
    status: "Implemented in architecture",
    title: "Scoped Claude MCP access",
    body: "MCP endpoints authenticate with workspace-scoped, revocable tokens so AI assistants can only read or trigger actions explicitly enabled for that workspace.",
  },
  {
    status: "Implemented in architecture",
    title: "Human-in-the-loop outreach approval",
    body: "AI drafts contextual replies in the shared inbox for teammate review by default instead of sending unsupervised outbound messages to buyers.",
  },
  {
    status: "Implemented in architecture",
    title: "Least-privilege integrations",
    body: "API keys are workspace-scoped with explicit scopes, and Meta permissions are requested only for the features you switch on.",
  },
  {
    status: "Planned",
    title: "Brand approval workflows & scheduled calendar",
    body: "Pre-publish client approval queues for draft campaign replies and social schedules are currently in development under Plan & Publish.",
  },
];

export default function Security() {
  const breadcrumbs = [{ name: "Security & Trust", path: "/security" }];

  usePageMeta({
    title: "Security & Architecture Overview — GTMSip",
    description:
      "Inspect GTMSip security architecture: workspace-scoped data isolation, encrypted channel tokens at rest, HMAC-signed webhooks, and Meta messaging-window & opt-out checks.",
    canonicalUrl: "/security",
    jsonLd: [buildBreadcrumbsSchema(breadcrumbs)],
  });

  return (
    <>
      <Breadcrumbs items={breadcrumbs} />
      <PageHeader
        eyebrow="Security & trust"
        title={
          <>
            Guardrails you can{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              actually inspect
            </span>
          </>
        }
        description="This page describes how GTMSip is built and how platform rules are enforced in the product. It explains our engineering architecture — not formal third-party certifications or legal guarantees."
      >
        <Link to="/legal/meta-data-use" className="btn-primary">
          Meta Data Use statement
        </Link>
        <Link to="/legal/data-deletion" className="btn-secondary">
          Data deletion instructions
        </Link>
      </PageHeader>

      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="pillars-title">
        <div className="container-x">
          <h2 id="pillars-title" className="text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
            Technical controls &amp; availability
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-stone-600 dark:text-[#a3a9b8]">
            Clear breakdown of product-level security controls and planned workflow governance features.
          </p>

          <div className="mt-7 overflow-x-auto rounded-2xl border border-stone-200 bg-white dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">
                GTMSip technical security controls and status
              </caption>
              <thead className="border-b border-stone-200 bg-stone-50 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
                <tr>
                  <th scope="col" className="w-1/4 px-6 py-3.5 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    Control
                  </th>
                  <th scope="col" className="w-1/5 px-6 py-3.5 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    Status
                  </th>
                  <th scope="col" className="px-6 py-3.5 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                    Implementation detail
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-200 text-sm dark:divide-[#eef0f5]/[0.06]">
                {CONTROLS.map((control) => (
                  <tr key={control.title}>
                    <th scope="row" className="px-6 py-4 align-top font-medium text-stone-900 dark:text-[#eef0f5]">
                      {control.title}
                    </th>
                    <td className="px-6 py-4 align-top">
                      {control.status === "Planned" ? (
                        <span className="badge-soon">Planned</span>
                      ) : (
                        <span className="inline-flex shrink-0 whitespace-nowrap items-center gap-1.5 text-xs font-medium text-stone-700 dark:text-[#eef0f5]">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
                          Architected
                        </span>
                      )}
                    </td>
                    <td className="px-6 py-4 align-top text-stone-600 dark:text-[#a3a9b8]">
                      {control.body}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="meta-rules-title">
        <div className="container-x grid gap-8 lg:grid-cols-2">
          <div>
            <span className="eyebrow">Platform enforcement</span>
            <h2 id="meta-rules-title" className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              How Meta's messaging rules show up in the product
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              GTMSip operates on official WhatsApp and Instagram business APIs,
              which come with rules we do not work around. The product surfaces
              and enforces them in daily workflows.
            </p>
            <ul className="mt-6 space-y-4 border-t border-stone-200 pt-6 dark:border-[#eef0f5]/[0.08]">
              {[
                {
                  title: "24-hour window tracking",
                  body: "Each thread shows the remaining window; template requirements appear before any out-of-window send.",
                },
                {
                  title: "Approved templates only",
                  body: "Only templates approved and active in your Meta account are available for broadcasts and out-of-window messages.",
                },
                {
                  title: "One private reply per comment",
                  body: "Comment-to-DM automation sends exactly the single private reply Instagram permits per comment.",
                },
                {
                  title: "Automatic opt-out handling",
                  body: "Opt-out signals are recorded on the contact and block further automated sends to them.",
                },
              ].map((item) => (
                <li key={item.title}>
                  <p className="text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[13px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
                    {item.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="card h-fit p-6">
            <h3 className="text-base font-medium">Read the source documents</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              Our legal documentation details what data is processed, why, and
              how to request deletion or revoke access.
            </p>
            <ul className="mt-4 divide-y divide-stone-200 rounded-[10px] border border-stone-200 dark:divide-[#eef0f5]/[0.08] dark:border-[#eef0f5]/[0.08]">
              {[
                { to: "/legal/meta-data-use", label: "Meta Data Use Statement" },
                { to: "/legal/privacy", label: "Privacy Policy" },
                { to: "/legal/data-deletion", label: "Data Deletion Instructions" },
                { to: "/legal/cookies", label: "Cookie Notice" },
              ].map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="group flex items-center justify-between gap-3 px-4 py-3 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 hover:text-stone-900 dark:text-[#eef0f5] dark:hover:bg-white/[0.03]"
                  >
                    {link.label}
                    <ArrowRightIcon
                      size={15}
                      className="text-stone-400 transition-transform duration-150 group-hover:translate-x-0.5 dark:text-[#7a8296]"
                    />
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-xs leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
                Honest note:
              </strong>{" "}
              This page describes how the product is architected. It is not a
              formal SOC 2 or ISO audit certification, legal guarantee, or SLA —
              any formal SLA would come from a written customer agreement.
            </p>
          </div>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
