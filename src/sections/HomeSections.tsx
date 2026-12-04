import { Link } from "react-router-dom";
import { WaitlistForm } from "../components/forms/WaitlistForm";
import { ComingSoon } from "../components/ui";
import { Accordion } from "../components/Accordion";
import { HOME_FAQ } from "../data/faq";
import {
  ArrowRightIcon,
  CheckIcon,
  LockIcon,
  MailIcon,
  ShieldIcon,
} from "../components/icons";

/* ------------------------------------------------------------------ */
/* Plan & Publish teaser (Compact Planned Roadmap Callout)            */
/* ------------------------------------------------------------------ */
export function PlanTeaser() {
  return (
    <section
      id="plan"
      className="border-b border-stone-200 py-14 sm:py-16 dark:border-[#eef0f5]/[0.08]"
      aria-labelledby="plan-teaser-title"
    >
      <div className="container-x">
        <div className="grid items-center gap-8 rounded-2xl border border-stone-200 bg-white p-6 sm:p-8 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-3">
              <span className="eyebrow">Roadmap</span>
              <ComingSoon />
            </div>
            <h2 id="plan-teaser-title" className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl">
              Plan &amp; Publish — shared content calendar in development
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              A multi-channel calendar and client approval queue for Instagram posts and WhatsApp broadcasts is next on the roadmap.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-stone-700 dark:text-[#a3a9b8]">
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon size={14} className="text-stone-500 dark:text-[#7a8296]" />
                Unified IG &amp; WA schedule
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon size={14} className="text-stone-500 dark:text-[#7a8296]" />
                Client approval queue
              </span>
              <Link
                to="/features/plan-publish"
                className="inline-flex items-center gap-1 font-medium text-stone-900 underline underline-offset-4 hover:text-brand-600 dark:text-[#eef0f5] dark:hover:text-brand-300"
              >
                Preview module →
              </Link>
            </div>
          </div>

          <div className="min-w-0 rounded-[10px] border border-stone-200 bg-stone-50 p-5 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
            <p className="mb-2.5 text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
              Get notified when Plan &amp; Publish ships
            </p>
            <WaitlistForm compact />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Workspaces & Availability overview (Available vs Planned)           */
/* ------------------------------------------------------------------ */
export function TeamsBento() {
  return (
    <section id="teams" className="section relative border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="teams-title">
      <div className="container-x">
        <div className="max-w-2xl">
          <p className="eyebrow">Workspaces &amp; governance</p>
          <h2 id="teams-title" className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl lg:text-[2.25rem]">
            One login per teammate,{" "}
            <span className="text-stone-500 dark:text-[#a3a9b8]">
              clear boundaries per brand
            </span>
          </h2>
          <p className="mt-3 text-[15px] leading-relaxed text-stone-600 sm:text-base dark:text-[#a3a9b8]">
            Designed for multi-brand businesses and agencies with clear separation between available workspace controls and upcoming approval features.
          </p>
          <Link
            to="/features/teams-roles-workspaces"
            className="group mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-stone-900 transition-colors hover:text-brand-600 dark:text-[#eef0f5] dark:hover:text-brand-300"
          >
            Explore workspaces &amp; roles{" "}
            <ArrowRightIcon
              size={14}
              className="transition-transform duration-150 group-hover:translate-x-0.5"
            />
          </Link>
        </div>

        <div className="mt-8 grid gap-4 lg:grid-cols-3">
          {/* Multi-tenant orgs (Available) */}
          <article className="card p-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Available
            </span>
            <h3 className="mt-3 text-lg font-medium text-stone-900 dark:text-[#eef0f5]">
              Isolated brand workspaces
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              Each brand maintains its own channels, contacts, pipelines, and reporting scoped by workspace ID so client records do not mix.
            </p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {["Bloom Studio (sample)", "Northwind (sample)"].map((brand) => (
                <li key={brand} className="chip">
                  {brand}
                </li>
              ))}
            </ul>
          </article>

          {/* Roles (Available) */}
          <article className="card p-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
              Available
            </span>
            <h3 className="mt-3 text-lg font-medium text-stone-900 dark:text-[#eef0f5]">
              Role-based access
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              Three straightforward roles per workspace without complex permission matrices.
            </p>
            <dl className="mt-4 space-y-2 text-sm">
              {[
                { role: "Owner", desc: "billing & members" },
                { role: "Admin", desc: "channels & automations" },
                { role: "Agent", desc: "works conversations" },
              ].map((item) => (
                <div
                  key={item.role}
                  className="flex items-center justify-between gap-2 rounded-[8px] bg-stone-50 px-3 py-2 dark:bg-[#1a1e28]"
                >
                  <dt className="text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                    {item.role}
                  </dt>
                  <dd className="text-xs text-stone-500 dark:text-[#a3a9b8]">
                    {item.desc}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          {/* Planned */}
          <article className="card p-6">
            <span className="inline-flex items-center gap-2 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-400" aria-hidden="true" />
              Planned
            </span>
            <h3 className="mt-3 text-lg font-medium text-stone-900 dark:text-[#eef0f5]">
              Brand approval workflows
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              Client review and sign-off queues for scheduled campaigns and draft replies — currently in development alongside Plan &amp; Publish.
            </p>
          </article>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Security summary card (honest architectural controls, no fake certs)*/
/* ------------------------------------------------------------------ */
export function SecuritySummary() {
  const points = [
    {
      icon: LockIcon,
      title: "Workspace-scoped data isolation",
      body: "Application queries are scoped to the active workspace ID.",
    },
    {
      icon: ShieldIcon,
      title: "Encrypted tokens at rest",
      body: "Channel credentials and API keys are stored encrypted.",
    },
    {
      icon: CheckIcon,
      title: "HMAC-signed webhooks",
      body: "Outbound webhook payloads carry HMAC signatures for verification.",
    },
    {
      icon: MailIcon,
      title: "Messaging window & opt-out checks",
      body: "24-hour Meta session windows and opt-out flags are enforced before sends.",
    },
  ];

  return (
    <section id="security" className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="security-title">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-2xl border border-stone-800/80 bg-[#111827] p-6 text-white sm:p-10 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <p className="inline-flex items-center gap-2 font-mono text-xs font-medium text-stone-300 dark:text-[#a3a9b8]">
                <ShieldIcon size={15} className="text-stone-400 dark:text-[#7a8296]" />
                Architecture &amp; compliance controls
              </p>
              <h2 id="security-title" className="mt-3 text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl lg:text-[2.25rem] dark:text-[#eef0f5]">
                Built with guardrails, not promises
              </h2>
              <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-300 dark:text-[#a3a9b8]">
                GTMSip is engineered with workspace-scoped access controls, encrypted token storage, signed webhooks, and automated Meta messaging-window checks. These describe our product architecture — not third-party certifications.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/security"
                  className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-white px-5 text-sm font-medium text-[#0b0d14] transition-colors duration-150 hover:bg-stone-100 active:scale-[0.98] dark:bg-[#eef0f5] dark:hover:bg-white"
                >
                  Security &amp; trust
                  <ArrowRightIcon size={15} />
                </Link>
                <Link
                  to="/legal/meta-data-use"
                  className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-white/20 px-5 text-sm font-medium text-white transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.06] dark:border-[#eef0f5]/[0.12] dark:text-[#eef0f5]"
                >
                  Meta Data Use statement
                </Link>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {points.map((point) => (
                <li
                  key={point.title}
                  className="rounded-[10px] border border-white/10 bg-white/[0.04] p-4 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]"
                >
                  <point.icon size={16} className="text-stone-400 dark:text-[#a3a9b8]" />
                  <p className="mt-2.5 text-sm font-medium text-white dark:text-[#eef0f5]">
                    {point.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-300 dark:text-[#a3a9b8]">
                    {point.body}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* FAQ                                                                  */
/* ------------------------------------------------------------------ */
export function HomeFaq() {
  return (
    <section id="faq" className="section border-b border-stone-200 dark:border-[#eef0f5]/[0.08]" aria-labelledby="faq-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <p className="eyebrow">Questions</p>
            <h2 id="faq-title" className="mt-2.5 text-2xl font-medium tracking-[-0.02em] sm:text-3xl lg:text-[2.25rem]">
              Practical answers,
              <br />
              <span className="text-stone-500 dark:text-[#a3a9b8]">
                no hand-waving
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              Including the platform rules we follow and the ones we can't
              change. Need more detail?{" "}
              <Link to="/about#contact" className="font-medium text-stone-900 underline underline-offset-2 hover:text-brand-600 dark:text-[#eef0f5] dark:hover:text-brand-300">
                Ask us directly
              </Link>
              .
            </p>
          </div>
          <Accordion
            items={HOME_FAQ.map((item) => ({
              id: item.id,
              question: item.question,
              answer: item.answer,
            }))}
          />
        </div>
      </div>
    </section>
  );
}
