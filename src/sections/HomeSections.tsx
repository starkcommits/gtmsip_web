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
      className="border-b border-stone-200 py-14 sm:py-16 dark:border-white/10"
      aria-labelledby="plan-teaser-title"
    >
      <div className="container-x">
        <div className="grid items-center gap-8 rounded-2xl border border-dashed border-stone-300 bg-white p-6 sm:p-8 dark:border-white/15 dark:bg-[#151228] lg:grid-cols-[1.1fr_0.9fr]">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="eyebrow">Roadmap · Planned</span>
              <ComingSoon />
            </div>
            <h2 id="plan-teaser-title" className="mt-4 text-2xl font-extrabold sm:text-3xl">
              Plan &amp; Publish — shared content calendar in development
            </h2>
            <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              A multi-channel calendar and client approval queue for Instagram posts and WhatsApp broadcasts is next on the roadmap.
            </p>
            <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-stone-700 dark:text-stone-300">
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon size={14} className="text-brand-500" />
                Unified IG &amp; WA schedule
              </span>
              <span className="inline-flex items-center gap-1.5">
                <CheckIcon size={14} className="text-brand-500" />
                Client approval queue
              </span>
              <Link
                to="/features/plan-publish"
                className="inline-flex items-center gap-1 font-bold text-brand-600 underline underline-offset-4 hover:text-brand-500 dark:text-brand-400"
              >
                Preview module →
              </Link>
            </div>
          </div>

          <div className="min-w-0 rounded-xl border border-stone-200 bg-stone-50/70 p-5 dark:border-white/10 dark:bg-white/[0.03]">
            <p className="mb-2.5 text-sm font-extrabold text-stone-800 dark:text-white">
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
    <section id="teams" className="section relative border-b border-stone-200 dark:border-white/10" aria-labelledby="teams-title">
      <div className="container-x">
        <div className="max-w-2xl">
          <span className="eyebrow">Workspaces &amp; Governance</span>
          <h2 id="teams-title" className="mt-5 text-3xl font-extrabold sm:text-4xl lg:text-5xl">
            One login per teammate.{" "}
            <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
              Clear boundaries per brand.
            </span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-stone-600 dark:text-stone-400">
            Designed for multi-brand businesses and agencies with clear separation between available workspace controls and upcoming approval features.
          </p>
          <Link
            to="/features/teams-roles-workspaces"
            className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-brand-600 transition-colors hover:text-brand-700 dark:text-brand-400 dark:hover:text-brand-300"
          >
            Explore workspaces &amp; roles <ArrowRightIcon size={14} />
          </Link>
        </div>

        <div className="mt-9 grid gap-5 lg:grid-cols-3">
          {/* Multi-tenant orgs (Available) */}
          <article className="card p-6">
            <span className="inline-flex items-center rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
              Available
            </span>
            <h3 className="mt-4 text-lg font-extrabold">Isolated brand workspaces</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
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
            <span className="inline-flex items-center rounded-full border border-emerald-300 bg-emerald-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-emerald-700 dark:border-emerald-400/30 dark:bg-emerald-400/10 dark:text-emerald-300">
              Available
            </span>
            <h3 className="mt-4 text-lg font-extrabold">Role-based access</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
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
                  className="flex items-center justify-between gap-2 rounded-lg bg-stone-50 px-3 py-2 dark:bg-white/[0.04]"
                >
                  <dt className="text-xs font-extrabold text-stone-800 dark:text-white">
                    {item.role}
                  </dt>
                  <dd className="text-[11px] font-semibold text-stone-600 dark:text-stone-300">
                    {item.desc}
                  </dd>
                </div>
              ))}
            </dl>
          </article>

          {/* Planned */}
          <article className="card border-dashed p-6 dark:border-white/20">
            <span className="badge-soon">Planned</span>
            <h3 className="mt-4 text-lg font-extrabold">Brand approval workflows</h3>
            <p className="mt-2 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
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
    <section id="security" className="section border-b border-stone-200 dark:border-white/10" aria-labelledby="security-title">
      <div className="container-x">
        <div className="relative overflow-hidden rounded-3xl border border-stone-800/80 bg-stone-900 p-6 text-white sm:p-10 dark:border-white/10 dark:bg-[#120f24]">
          <div className="relative grid gap-8 lg:grid-cols-[1fr_1.1fr]">
            <div>
              <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-300">
                <ShieldIcon size={14} />
                Architecture &amp; Compliance Controls
              </span>
              <h2 id="security-title" className="mt-5 text-3xl font-extrabold text-white sm:text-4xl">
                Built with guardrails, not just promises.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-stone-300">
                GTMSip is engineered with workspace-scoped access controls, encrypted token storage, signed webhooks, and automated Meta messaging-window checks. These describe our product architecture — not third-party certifications.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/security"
                  className="inline-flex items-center gap-2 rounded-full bg-brand-600 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-brand-500"
                >
                  Security &amp; Trust
                  <ArrowRightIcon size={15} />
                </Link>
                <Link
                  to="/legal/meta-data-use"
                  className="inline-flex items-center gap-2 rounded-full border border-white/30 px-5 py-2.5 text-sm font-bold text-white transition hover:bg-white/10"
                >
                  Meta Data Use Statement
                </Link>
              </div>
            </div>

            <ul className="grid gap-3 sm:grid-cols-2">
              {points.map((point) => (
                <li
                  key={point.title}
                  className="rounded-2xl border border-white/10 bg-white/[0.06] p-4"
                >
                  <point.icon size={18} className="text-cyan-400" />
                  <p className="mt-2.5 text-sm font-extrabold text-white">
                    {point.title}
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-stone-300">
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
    <section id="faq" className="section border-b border-stone-200 dark:border-white/10" aria-labelledby="faq-title">
      <div className="container-x">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">FAQ</span>
            <h2 id="faq-title" className="mt-5 text-3xl font-extrabold sm:text-4xl">
              Practical answers,
              <br />
              <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
                no hand-waving.
              </span>
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-stone-600 dark:text-stone-400">
              Including the platform rules we follow and the ones we can't
              change. Need more detail?{" "}
              <Link to="/about#contact" className="font-bold text-brand-600 underline underline-offset-2 dark:text-brand-400">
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
