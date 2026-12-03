import { Link } from "react-router-dom";
import { ArrowRightIcon } from "../components/icons";
import { InfoDisclosure } from "../components/ui";

const STEPS = [
  {
    n: "01",
    label: "Comment arrives",
    summary: "A follower comments a keyword like “INFO” on your Reel or post.",
    sample: "bloomstudio: INFO",
    meta: "Rule matched · lookbook keyword",
  },
  {
    n: "02",
    label: "Public reply",
    summary: "GTMSip posts your public comment reply to keep post engagement visible.",
    sample: "Sent you the details in your DMs!",
    meta: "Public comment posted",
  },
  {
    n: "03",
    label: "Private DM",
    summary: "One compliant private DM delivers your link inside the 24-hour window.",
    sample: "Hey! Here's the lookbook and pricing link you asked for.",
    meta: "1 private reply per comment",
  },
  {
    n: "04",
    label: "Lead in CRM",
    summary: "Contact, keyword, and source post save as an assigned lead in the shared inbox.",
    sample: "Bloom Studio · Owner: Arjun M.",
    meta: "Stage: New lead",
  },
];

const GUARDRAILS = [
  {
    title: "One private reply per comment",
    body: "Instagram permits one automated private reply per comment; GTMSip enforces that exact boundary.",
  },
  {
    title: "24-hour messaging window",
    body: "Free-form replies run inside 24 hours of a user message; outside it, approved Meta templates apply.",
  },
  {
    title: "Automatic opt-out halt",
    body: "When a recipient opts out, GTMSip stops further automated sequences to that contact automatically.",
  },
];

export function CommentToDmWalkthrough() {
  return (
    <section
      id="walkthrough"
      className="section border-b border-stone-200 bg-stone-50/60 dark:border-white/10 dark:bg-white/[0.02]"
      aria-labelledby="walkthrough-title"
    >
      <div className="container-x">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <span className="eyebrow">Instagram Comment-to-DM Flow</span>
            <h2 id="walkthrough-title" className="mt-4 text-3xl font-extrabold sm:text-4xl">
              From “INFO” comment to{" "}
              <span className="font-serif italic font-normal text-brand-600 dark:text-brand-400">
                booked lead
              </span>{" "}
              in four steps.
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 sm:text-base dark:text-stone-400">
              Built strictly on official Meta Business APIs—capturing high-intent social engagement straight into your shared inbox and CRM.
            </p>
          </div>
          <Link
            to="/features/instagram-comment-to-dm"
            className="inline-flex shrink-0 items-center gap-1.5 text-sm font-extrabold text-brand-600 transition-all hover:gap-2.5 dark:text-brand-400"
          >
            Inspect Comment-to-DM specs
            <ArrowRightIcon size={15} />
          </Link>
        </div>

        {/* Horizontal 4-step editorial flow */}
        <ol className="mt-9 grid gap-4 sm:grid-cols-2 lg:grid-cols-4" aria-label="Comment-to-DM steps">
          {STEPS.map((step) => (
            <li
              key={step.n}
              className="flex flex-col justify-between rounded-2xl border border-stone-200 bg-white p-5 dark:border-white/10 dark:bg-[#151228]"
            >
              <div>
                <span className="font-mono text-xs font-extrabold text-brand-600 dark:text-brand-400">
                  {step.n}
                </span>
                <h3 className="mt-2 text-base font-extrabold text-stone-900 dark:text-white">
                  {step.label}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {step.summary}
                </p>
              </div>
              <div className="mt-4 rounded-xl border border-stone-200/80 bg-stone-50 p-3 dark:border-white/10 dark:bg-white/[0.04]">
                <p className="text-xs font-semibold text-stone-800 dark:text-stone-200">
                  {step.sample}
                </p>
                <p className="mt-1 font-mono text-[10px] text-stone-500 dark:text-stone-400">
                  {step.meta}
                </p>
              </div>
            </li>
          ))}
        </ol>

        {/* Honest Meta compliance guardrails */}
        <InfoDisclosure
          className="mt-6"
          label="How Meta rules apply"
          summary="1 private reply per comment · 24h messaging window · Automatic opt-out halt"
        >
          <dl className="grid gap-4 sm:grid-cols-3">
            {GUARDRAILS.map((item) => (
              <div key={item.title} className="min-w-0">
                <dt className="text-xs font-extrabold text-stone-900 dark:text-white">
                  {item.title}
                </dt>
                <dd className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-400">
                  {item.body}
                </dd>
              </div>
            ))}
          </dl>
        </InfoDisclosure>
      </div>
    </section>
  );
}
