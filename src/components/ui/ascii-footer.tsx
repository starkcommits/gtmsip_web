import React, {
  forwardRef,
  useCallback,
  useEffect,
  useId,
  useState,
} from "react";
import { Link } from "react-router-dom";
import { scrollToY } from "../../lib/lenis";

function cn(...classes: Array<string | undefined | null | false>): string {
  return classes.filter(Boolean).join(" ");
}

export interface FooterLinkItem {
  label: string;
  href: string;
  external?: boolean;
  staticFile?: boolean;
  onClick?: () => void;
}

export interface FooterMetaItem {
  label: string;
  value: string;
  href?: string;
}

export interface AsciiEditorialShowcaseProps
  extends React.HTMLAttributes<HTMLElement> {
  /** Brand name used in the architectural signature and copyright */
  brandName?: string;
  /** Short subtitle / product line */
  tagline?: string;
  /** Optional compliance or trademark disclaimer */
  disclaimer?: string;
  /** Copyright year */
  copyrightYear?: string;
  /** Primary site navigation links */
  siteLinks?: FooterLinkItem[];
  /** Social & contact links */
  connectLinks?: FooterLinkItem[];
  /** Legal & governance links (optional column/row) */
  legalLinks?: FooterLinkItem[];
  /** Agent-facing & technical endpoints */
  endpointLinks?: FooterLinkItem[];
  /** Compact technical stack / license metadata fields */
  systemMeta?: FooterMetaItem[];
  /** Color theme: "auto" follows document dark mode, or force "light" / "dark" */
  theme?: "auto" | "light" | "dark";
}

const DEFAULT_SITE_LINKS: FooterLinkItem[] = [
  { label: "Home", href: "/" },
  { label: "Features", href: "/features" },
  { label: "How it works", href: "/how-it-works" },
  { label: "Use cases", href: "/use-cases" },
  { label: "Pricing", href: "/pricing" },
  { label: "Blog", href: "/blog" },
];

const DEFAULT_CONNECT_LINKS: FooterLinkItem[] = [
  { label: "About & Contact", href: "/about" },
  { label: "Email", href: "mailto:support@gtmsip.com" },
];

const DEFAULT_ENDPOINT_LINKS: FooterLinkItem[] = [
  { label: "llms.txt", href: "/llms.txt", staticFile: true },
  { label: "rss.xml", href: "/rss.xml", staticFile: true },
  { label: "sitemap.xml", href: "/sitemap.xml", staticFile: true },
  { label: "robots.txt", href: "/robots.txt", staticFile: true },
];

const DEFAULT_SYSTEM_META: FooterMetaItem[] = [
  { label: "Messaging", value: "WhatsApp · Instagram API" },
  { label: "Workflows", value: "Firecrawl · Claude MCP" },
];

function isDocumentDarkMode(): boolean {
  if (typeof document === "undefined") return false;
  const root = document.documentElement;
  if (root.classList.contains("dark")) return true;
  if (root.getAttribute("data-theme") === "dark") return true;
  return root.style.colorScheme === "dark";
}

function useDocumentDarkMode(): boolean {
  const [detectedDark, setDetectedDark] = useState<boolean>(() => isDocumentDarkMode());

  useEffect(() => {
    if (typeof document === "undefined") return;
    setDetectedDark(isDocumentDarkMode());
    const observer = new MutationObserver(() => setDetectedDark(isDocumentDarkMode()));
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class", "data-theme", "style"],
    });
    return () => observer.disconnect();
  }, []);

  return detectedDark;
}

function FooterItemLink({
  item,
  linkClass,
}: {
  item: FooterLinkItem;
  linkClass: string;
}) {
  if (item.onClick) {
    return (
      <button type="button" onClick={item.onClick} className={linkClass}>
        {item.label}
      </button>
    );
  }

  if (item.external || item.staticFile || !item.href.startsWith("/")) {
    return (
      <a
        href={item.href}
        target={item.external ? "_blank" : undefined}
        rel={item.external ? "noreferrer noopener" : undefined}
        className={linkClass}
      >
        <span>{item.label}</span>
        {item.external && (
          <span aria-hidden="true" className="font-mono text-[10px] opacity-60">
            &#8599;
          </span>
        )}
      </a>
    );
  }

  return (
    <Link to={item.href} className={linkClass}>
      {item.label}
    </Link>
  );
}

export const AsciiEditorialShowcase = forwardRef<
  HTMLElement,
  AsciiEditorialShowcaseProps
>(function AsciiEditorialShowcase(
  {
    brandName = "GTMSip",
    tagline = "The AI-driven sales and social platform — Firecrawl lead scraping, Google plugins, Claude MCP and AI workflows, plus a shared WhatsApp & Instagram inbox.",
    disclaimer,
    copyrightYear = String(new Date().getFullYear()),
    siteLinks = DEFAULT_SITE_LINKS,
    connectLinks = DEFAULT_CONNECT_LINKS,
    legalLinks,
    endpointLinks = DEFAULT_ENDPOINT_LINKS,
    systemMeta = DEFAULT_SYSTEM_META,
    theme = "auto",
    className,
    style,
    ...rest
  },
  forwardedRef
) {
  const uid = useId().replace(/:/g, "");
  const [reducedMotion, setReducedMotion] = useState(false);
  const detectedDark = useDocumentDarkMode();

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  const handleScrollTop = useCallback(() => {
    scrollToY(0, reducedMotion);
  }, [reducedMotion]);

  const displayBrand = brandName.trim() || "GTMSip";
  const isDark = theme === "dark" ? true : theme === "light" ? false : detectedDark;

  const surfaceClass =
    theme === "dark"
      ? "bg-[#0a0912] text-white"
      : theme === "light"
        ? "bg-stone-50 text-stone-900"
        : "bg-stone-50 text-stone-900 dark:bg-[#0a0912] dark:text-white";

  const lineBorderClass =
    theme === "dark"
      ? "border-white/10"
      : theme === "light"
        ? "border-stone-200"
        : "border-stone-200 dark:border-white/10";

  const mutedTextClass =
    theme === "dark"
      ? "!text-stone-400"
      : theme === "light"
        ? "!text-stone-600"
        : "text-stone-600 dark:text-stone-400";

  const linkHoverClass =
    theme === "dark"
      ? "hover:text-white"
      : theme === "light"
        ? "hover:text-stone-950"
        : "hover:text-stone-950 dark:hover:text-white";

  const hoverBgClass =
    theme === "dark"
      ? "hover:bg-white/[0.06]"
      : theme === "light"
        ? "hover:bg-stone-200/70"
        : "hover:bg-stone-200/70 dark:hover:bg-white/[0.06]";

  const baseLinkClass = cn(
    "inline-flex items-center gap-1 rounded-sm text-left transition-colors duration-150 hover:underline underline-offset-4 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60 max-md:py-1",
    mutedTextClass,
    linkHoverClass
  );

  const stripeColor = isDark
    ? "rgba(255,255,255,0.06)"
    : "rgba(24,24,27,0.07)";

  return (
    <footer
      ref={forwardedRef}
      id={`site-footer-cad-${uid}`}
      aria-label={`${displayBrand} site footer`}
      style={style}
      className={cn(
        "relative w-full overflow-x-clip px-2 antialiased transition-colors duration-200 sm:px-4",
        surfaceClass,
        className
      )}
      {...rest}
    >
      {/* FULL-BLEED TOP SCREEN RULE + STRIPED ARCHITECTURAL RAIL */}
      <div className={cn("w-full border-t", lineBorderClass)}>
        <div
          aria-hidden="true"
          className={cn("mx-auto h-5 w-full max-w-7xl border-x", lineBorderClass)}
          style={{
            backgroundImage: `repeating-linear-gradient(-45deg, ${stripeColor} 0, ${stripeColor} 1px, transparent 1px, transparent 10px)`,
          }}
        />
      </div>

      {/* ARCHITECTURAL 2-COL (MOBILE) -> 4-COL (MD+) FIELD GRID */}
      <div className={cn("w-full border-t", lineBorderClass)}>
        <div
          className={cn(
            "mx-auto grid w-full max-w-7xl grid-cols-2 border-x md:grid-cols-4",
            lineBorderClass
          )}
        >
          {/* Field 01: Platform Navigation */}
          <div
            className={cn(
              "flex flex-col gap-3 border-r border-b p-4 sm:p-5 md:border-b-0",
              lineBorderClass
            )}
          >
            <h2
              className={cn(
                "font-mono text-[0.625rem] leading-4 font-medium uppercase tracking-wider",
                mutedTextClass
              )}
            >
              Index
            </h2>
            <nav aria-label="Footer navigation">
              <ul className="space-y-1.5 text-sm">
                {siteLinks.map((item) => (
                  <li key={item.label}>
                    <FooterItemLink item={item} linkClass={baseLinkClass} />
                  </li>
                ))}
              </ul>
            </nav>
          </div>

          {/* Field 02: Connect */}
          <div
            className={cn(
              "flex flex-col gap-3 border-b p-4 sm:p-5 md:border-r md:border-b-0",
              lineBorderClass
            )}
          >
            <h2
              className={cn(
                "font-mono text-[0.625rem] leading-4 font-medium uppercase tracking-wider",
                mutedTextClass
              )}
            >
              Connect
            </h2>
            <ul className="space-y-1.5 text-sm">
              {connectLinks.map((item) => (
                <li key={item.label}>
                  <FooterItemLink item={item} linkClass={baseLinkClass} />
                </li>
              ))}
            </ul>
          </div>

          {/* Field 03: Governance / Legal */}
          <div
            className={cn(
              "flex flex-col gap-3 border-r p-4 sm:p-5",
              lineBorderClass
            )}
          >
            {legalLinks && legalLinks.length > 0 ? (
              <>
                <h2
                  className={cn(
                    "font-mono text-[0.625rem] leading-4 font-medium uppercase tracking-wider",
                    mutedTextClass
                  )}
                >
                  Governance
                </h2>
                <nav aria-label="Legal and compliance">
                  <ul className="space-y-1.5 text-sm">
                    {legalLinks.map((item) => (
                      <li key={item.label}>
                        <FooterItemLink item={item} linkClass={baseLinkClass} />
                      </li>
                    ))}
                  </ul>
                </nav>
              </>
            ) : (
              <>
                <h2
                  className={cn(
                    "font-mono text-[0.625rem] leading-4 font-medium uppercase tracking-wider",
                    mutedTextClass
                  )}
                >
                  System
                </h2>
                <dl className="space-y-2">
                  {systemMeta.map((meta) => (
                    <div key={meta.label} className="flex flex-col">
                      <dt
                        className={cn(
                          "font-mono text-[0.625rem] leading-[0.875rem] uppercase tracking-wider opacity-75",
                          mutedTextClass
                        )}
                      >
                        {meta.label}
                      </dt>
                      <dd className="font-mono text-xs leading-5 tracking-tight">
                        {meta.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </>
            )}
          </div>

          {/* Field 04: Technical System Specs & Endpoints */}
          <div className="flex flex-col gap-4 p-4 sm:p-5">
            {legalLinks && legalLinks.length > 0 && systemMeta.length > 0 && (
              <div>
                <h2
                  className={cn(
                    "mb-2 font-mono text-[0.625rem] leading-4 font-medium uppercase tracking-wider",
                    mutedTextClass
                  )}
                >
                  System
                </h2>
                <dl className="space-y-1.5">
                  {systemMeta.map((meta) => (
                    <div key={meta.label} className="flex flex-col">
                      <dt
                        className={cn(
                          "font-mono text-[0.625rem] leading-[0.875rem] uppercase tracking-wider opacity-75",
                          mutedTextClass
                        )}
                      >
                        {meta.label}
                      </dt>
                      <dd className="font-mono text-xs leading-5 tracking-tight">
                        {meta.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}

            <div>
              <h2
                className={cn(
                  "mb-2 font-mono text-[0.625rem] leading-4 font-medium uppercase tracking-wider",
                  mutedTextClass
                )}
              >
                Endpoints
              </h2>
              <ul className="space-y-1 font-mono text-xs leading-5">
                {endpointLinks.map((item) => (
                  <li key={item.label}>
                    <FooterItemLink
                      item={{
                        ...item,
                        label: `/${item.label.replace(/^\//, "")}`,
                      }}
                      linkClass={baseLinkClass}
                    />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </div>

      {/* COMPLIANCE DISCLAIMER BAR */}
      {disclaimer && (
        <div className={cn("w-full border-t", lineBorderClass)}>
          <div
            className={cn(
              "mx-auto w-full max-w-7xl border-x px-4 py-3 sm:px-5",
              lineBorderClass
            )}
          >
            <p className={cn("max-w-4xl text-xs leading-relaxed", mutedTextClass)}>
              {disclaimer}
            </p>
          </div>
        </div>
      )}

      {/* RULED TAGLINE & BACK-TO-TOP CONTROL BAR */}
      <div className={cn("w-full border-t", lineBorderClass)}>
        <div
          className={cn(
            "mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-2 border-x px-4 py-3 sm:px-5",
            lineBorderClass
          )}
        >
          <p className={cn("max-w-xl text-xs text-pretty", mutedTextClass)}>
            {tagline}
          </p>

          <div className="flex flex-wrap items-center gap-3 font-mono text-[11px]">
            <span className={cn("tabular-nums", mutedTextClass)}>
              &copy; {copyrightYear} {displayBrand}
            </span>

            <button
              type="button"
              onClick={handleScrollTop}
              aria-label="Scroll back to top"
              title="Back to top"
              className={cn(
                "inline-flex h-7 items-center justify-center rounded-md border px-2.5 font-mono text-[10px] uppercase tracking-wider transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500/60",
                lineBorderClass,
                hoverBgClass
              )}
            >
              Top &uarr;
            </button>
          </div>
        </div>
      </div>

      {/* ARCHITECTURAL OUTLINED BRAND SIGNATURE STAGE */}
      <div className={cn("w-full border-t border-b", lineBorderClass)}>
        <div
          className={cn(
            "relative mx-auto w-full max-w-7xl overflow-hidden border-x py-6 sm:py-8",
            lineBorderClass
          )}
        >
          <div
            aria-hidden="true"
            className="pointer-events-none flex w-full items-center justify-center px-4 select-none"
          >
            <span
              className="font-sans text-[clamp(3.25rem,12vw,7.5rem)] font-semibold uppercase leading-none tracking-[-0.04em] text-stone-900 opacity-15 dark:text-white dark:opacity-20"
              style={{
                WebkitTextFillColor: "transparent",
                WebkitTextStroke: "1.25px currentColor",
              }}
            >
              {displayBrand}
            </span>
          </div>
        </div>
      </div>

      {/* BOTTOM SAFE-AREA SPACER */}
      <div aria-hidden="true" className="h-4" />
    </footer>
  );
});

AsciiEditorialShowcase.displayName = "AsciiEditorialShowcase";

export { AsciiEditorialShowcase as component, AsciiEditorialShowcase as Component };
export default AsciiEditorialShowcase;
