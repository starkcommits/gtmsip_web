import { useId, useState, type ReactNode } from "react";
import { Link } from "react-router-dom";
import { openWaitlistModal } from "../lib/waitlist";
import { useTheme } from "../lib/theme";
import { ChevronDownIcon, InfoIcon } from "./icons";

/** Section wrapper with consistent vertical rhythm and container */
export function Section({
  children,
  className = "",
  id,
  as: Tag = "section",
}: {
  children: ReactNode;
  className?: string;
  id?: string;
  as?: "section" | "div";
}) {
  return (
    <Tag id={id} className={`section ${className}`}>
      <div className="container-x">{children}</div>
    </Tag>
  );
}

/** Brand mark — GTMSip network logo */
export function Logo({ className = "" }: { className?: string }) {
  const { resolved } = useTheme();
  return (
    <Link
      to="/"
      className={`inline-flex shrink-0 items-center gap-2.5 ${className}`}
      aria-label="GTMSip home"
    >
      <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-[8px] border border-stone-200 bg-white p-1 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28]">
        <picture>
          <source
            type="image/webp"
            srcSet={resolved === "dark" ? "/images/symbol-dark.webp" : "/images/symbol-light.webp"}
          />
          <img
            src={resolved === "dark" ? "/images/symbol-dark.webp" : "/images/symbol-light.webp"}
            alt="GTMSip Logo Symbol"
            width={32}
            height={32}
            decoding="async"
            className="h-full w-full object-contain"
          />
        </picture>
      </span>
      <img
        src={resolved === "dark" ? "/images/logo-dark.svg" : "/images/logo-light.svg"}
        alt="GTMSip"
        width={114}
        height={28}
        decoding="async"
        className="h-7 w-auto shrink-0"
      />
    </Link>
  );
}

export function ComingSoon({ className = "" }: { className?: string }) {
  return <span className={`badge-soon ${className}`}>Coming soon</span>;
}

/** Page hero header shared by all inner pages */
export function PageHeader({
  eyebrow,
  title,
  description,
  children,
  comingSoon = false,
}: {
  eyebrow: string;
  title: ReactNode;
  description: string;
  children?: ReactNode;
  comingSoon?: boolean;
}) {
  return (
    <header className="border-b border-stone-200 bg-white dark:border-white/10 dark:bg-[#0b0a14]">
      <div className="container-x py-12 sm:py-16 lg:py-20">
        <div className="max-w-3xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="eyebrow">{eyebrow}</span>
            {comingSoon && <ComingSoon />}
          </div>
          <h1 className="mt-3 text-3xl font-medium leading-[1.1] tracking-[-0.02em] sm:text-4xl lg:text-5xl">
            {title}
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-stone-600 sm:text-lg dark:text-stone-400">
            {description}
          </p>
          {children && <div className="mt-7 flex flex-wrap gap-3">{children}</div>}
        </div>
      </div>
    </header>
  );
}

/** High-contrast closing CTA band */
export function CtaBand({
  title = "Request early access to GTMSip",
  body = "Join the waitlist for early workspace invitations, onboarding guidance for your channels, and confirmed launch packaging before committing.",
  primaryLabel = "Join the waitlist",
  primaryTo = "/about#waitlist",
  secondaryLabel = "View pricing",
  secondaryTo = "/pricing",
  className = "",
}: {
  title?: string;
  body?: string;
  primaryLabel?: string;
  primaryTo?: string;
  secondaryLabel?: string;
  secondaryTo?: string;
  className?: string;
}) {
  return (
    <section id="cta" className={`relative pb-16 sm:pb-20 lg:pb-24 ${className}`}>
      <div className="container-x">
        <div className="rounded-2xl border border-stone-800/80 bg-[#111827] px-6 py-12 text-center sm:px-12 sm:py-14 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
          <div className="mx-auto max-w-2xl">
            <h2 className="text-2xl font-medium tracking-[-0.02em] text-white sm:text-3xl lg:text-4xl dark:text-[#eef0f5]">
              {title}
            </h2>
            <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-stone-300 sm:text-base dark:text-[#a3a9b8]">
              {body}
            </p>
            <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
              {primaryTo.includes("waitlist") ? (
                <button
                  type="button"
                  onClick={openWaitlistModal}
                  className="inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-white px-5 text-sm font-medium text-[#0b0d14] transition-colors duration-150 hover:bg-stone-100 active:scale-[0.98] dark:bg-[#eef0f5] dark:hover:bg-white sm:w-auto"
                >
                  {primaryLabel}
                </button>
              ) : (
                <Link
                  to={primaryTo}
                  className="inline-flex h-11 w-full items-center justify-center rounded-[10px] bg-white px-5 text-sm font-medium text-[#0b0d14] transition-colors duration-150 hover:bg-stone-100 active:scale-[0.98] dark:bg-[#eef0f5] dark:hover:bg-white sm:w-auto"
                >
                  {primaryLabel}
                </Link>
              )}
              <Link
                to={secondaryTo}
                className="inline-flex h-11 w-full items-center justify-center rounded-[10px] border border-white/20 px-5 text-sm font-medium text-white transition-colors duration-150 hover:border-white/35 hover:bg-white/[0.06] dark:border-[#eef0f5]/[0.12] dark:text-[#eef0f5] sm:w-auto"
              >
                {secondaryLabel}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Compact inline (i) disclosure for platform rules and informational notices */
export function InfoDisclosure({
  label,
  summary,
  children,
  defaultOpen = false,
  compact = false,
  headingId,
  className = "",
}: {
  label: string;
  summary: string;
  children?: ReactNode;
  defaultOpen?: boolean;
  compact?: boolean;
  headingId?: string;
  className?: string;
}) {
  const [open, setOpen] = useState(defaultOpen);
  const panelId = useId();

  return (
    <div
      className={`${
        compact ? "rounded-xl" : "rounded-2xl"
      } border border-stone-200 bg-white dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] ${className}`}
    >
      <button
        type="button"
        aria-expanded={open}
        aria-controls={children ? panelId : undefined}
        onClick={() => children && setOpen((prev) => !prev)}
        className={`group flex w-full items-start justify-between gap-3 text-left sm:items-center ${
          compact ? "px-3 py-2" : "px-4 py-3 sm:px-5 sm:py-3.5"
        }`}
      >
        <span className="flex min-w-0 items-start gap-2.5 sm:items-center">
          <InfoIcon
            size={compact ? 14 : 16}
            className="mt-0.5 shrink-0 text-stone-500 sm:mt-0 dark:text-[#a3a9b8]"
          />
          <span
            id={headingId}
            className={`min-w-0 leading-relaxed ${
              compact ? "text-[11px]" : "text-xs sm:text-[13px]"
            }`}
          >
            <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
              {label}:
            </strong>{" "}
            <span className="text-stone-600 dark:text-[#a3a9b8]">{summary}</span>
          </span>
        </span>
        {children ? (
          <span
            className={`inline-flex shrink-0 items-center gap-1 rounded-md border border-stone-200 bg-stone-50 font-mono font-medium text-stone-600 transition-colors group-hover:border-stone-300 group-hover:text-stone-900 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#a3a9b8] dark:group-hover:border-[#eef0f5]/[0.2] dark:group-hover:text-[#eef0f5] ${
              compact ? "px-2 py-0.5 text-[10px]" : "px-2.5 py-0.5 text-[11px]"
            }`}
          >
            {open ? "Hide" : "Details"}
            <ChevronDownIcon
              size={compact ? 11 : 12}
              className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
            />
          </span>
        ) : null}
      </button>

      {children && open ? (
        <div
          id={panelId}
          className={`border-t border-stone-200/80 dark:border-[#eef0f5]/[0.08] ${
            compact ? "px-3 py-2.5" : "px-4 py-4 sm:px-5"
          }`}
        >
          {children}
        </div>
      ) : null}
    </div>
  );
}
