import { useEffect, useRef, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { FEATURES } from "../data/features";
import { SOLUTIONS } from "../data/solutions";
import { useTheme } from "../lib/theme";
import { ComingSoon, Logo } from "./ui";
import { openWaitlistModal } from "../lib/waitlist";
import {
  ChevronDownIcon,
  CloseIcon,
  MenuIcon,
  MoonIcon,
  SunIcon,
} from "./icons";

const PRIMARY_LINKS = [
  { to: "/how-it-works", label: "How it works" },
  { to: "/use-cases", label: "Use cases" },
  { to: "/blog", label: "Blog" },
  { to: "/pricing", label: "Pricing" },
  { to: "/security", label: "Security" },
  { to: "/about", label: "About" },
];

const FEATURE_GROUPS: Array<{ title: string; slugs: string[] }> = [
  {
    title: "Find & Automate Leads",
    slugs: ["lead-scraping-firecrawl", "ai-workflows-mcp", "instagram-comment-to-dm"],
  },
  {
    title: "Converse & Convert",
    slugs: ["whatsapp-crm-inbox", "broadcasts-drip-flows", "leads-pipelines-payments"],
  },
  {
    title: "Scale & Govern",
    slugs: ["analytics-meta-ads", "teams-roles-workspaces", "integrations-api", "plan-publish"],
  },
];

function ThemeToggle() {
  const { resolved, toggle } = useTheme();
  const next = resolved === "dark" ? "light" : "dark";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={`Switch to ${next} mode`}
      title={`Switch to ${next} mode`}
      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-600 transition hover:border-brand-400 hover:text-brand-600 dark:border-white/10 dark:bg-white/5 dark:text-stone-300 dark:hover:border-brand-400/50 dark:hover:text-brand-300"
    >
      {resolved === "dark" ? <SunIcon size={17} /> : <MoonIcon size={17} />}
    </button>
  );
}

function useDropdownMenu() {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => setOpen(false), [location.pathname]);

  useEffect(() => {
    if (!open) return;
    const onDocClick = (event: MouseEvent) => {
      if (!containerRef.current?.contains(event.target as Node)) {
        setOpen(false);
      }
    };
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  return { open, setOpen, containerRef };
}

function FeatureMenu({ onNavigate }: { onNavigate?: () => void }) {
  const { open, setOpen, containerRef } = useDropdownMenu();

  const handleLinkClick = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition ${
          open
            ? "bg-stone-100 text-stone-900 dark:bg-white/10 dark:text-white"
            : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/10 dark:hover:text-white"
        }`}
      >
        Features
        <ChevronDownIcon
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,740px)] overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 shadow-xl dark:border-white/10 dark:bg-[#151228]">
          <Link
            to="/features"
            onClick={handleLinkClick}
            className="flex items-center justify-between gap-3 rounded-xl bg-stone-50 px-4 py-2.5 transition-colors hover:bg-stone-100 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
          >
            <span className="text-sm font-bold text-stone-900 dark:text-white">
              All 10 platform features
            </span>
            <span className="text-xs font-semibold text-brand-600 dark:text-brand-400">
              Overview →
            </span>
          </Link>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FEATURE_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-2.5 pb-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                  {group.title}
                </p>
                <div className="space-y-0.5">
                  {group.slugs.map((slug) => {
                    const feature = FEATURES.find((f) => f.slug === slug);
                    if (!feature) return null;
                    return (
                      <Link
                        key={feature.slug}
                        to={`/features/${feature.slug}`}
                        onClick={handleLinkClick}
                        className="flex items-center justify-between gap-2 rounded-xl px-2.5 py-2 text-[13px] font-semibold text-stone-700 transition-colors hover:bg-stone-50 hover:text-stone-900 dark:text-stone-200 dark:hover:bg-white/[0.06] dark:hover:text-white"
                      >
                        <span className="leading-snug">{feature.navLabel}</span>
                        {feature.status === "soon" && <ComingSoon />}
                      </Link>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function SolutionsMenu({ onNavigate }: { onNavigate?: () => void }) {
  const { open, setOpen, containerRef } = useDropdownMenu();

  const handleLinkClick = () => {
    setOpen(false);
    onNavigate?.();
  };

  return (
    <div ref={containerRef} className="relative shrink-0">
      <button
        type="button"
        aria-expanded={open}
        aria-haspopup="true"
        onClick={() => setOpen((v) => !v)}
        className={`inline-flex items-center gap-1 whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition ${
          open
            ? "bg-stone-100 text-stone-900 dark:bg-white/10 dark:text-white"
            : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/10 dark:hover:text-white"
        }`}
      >
        Solutions
        <ChevronDownIcon
          size={15}
          className={`transition-transform duration-200 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,420px)] overflow-hidden rounded-2xl border border-stone-200 bg-white p-2 shadow-xl dark:border-white/10 dark:bg-[#151228]">
          <div className="grid grid-cols-1 gap-0.5">
            {SOLUTIONS.map((solution) => (
              <Link
                key={solution.slug}
                to={`/solutions/${solution.slug}`}
                onClick={handleLinkClick}
                className="block rounded-xl px-3.5 py-2.5 transition-colors hover:bg-stone-50 dark:hover:bg-white/[0.06]"
              >
                <p className="text-sm font-bold text-stone-900 dark:text-white">
                  {solution.eyebrow}
                </p>
                <p className="mt-0.5 text-xs text-stone-600 dark:text-stone-400 line-clamp-1">
                  {solution.heroHeadline}
                </p>
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => setMobileOpen(false), [location.pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      document.removeEventListener("keydown", onKey);
    };
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur-md dark:border-white/10 dark:bg-[#0b0a14]/90">
      <nav
        aria-label="Main"
        className="container-x flex h-16 items-center justify-between gap-2 sm:gap-4"
      >
        <Logo />

        {/* Desktop links (xl+ prevents wrapping/collision at 1024px) */}
        <div className="hidden items-center gap-0.5 xl:flex">
          <FeatureMenu />
          <SolutionsMenu />
          {PRIMARY_LINKS.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `whitespace-nowrap rounded-full px-3.5 py-2 text-sm font-semibold transition ${
                  isActive
                    ? "bg-stone-100 text-stone-900 dark:bg-white/10 dark:text-white"
                    : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-stone-300 dark:hover:bg-white/10 dark:hover:text-white"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2.5">
          <ThemeToggle />
          <button
            type="button"
            onClick={openWaitlistModal}
            className="hidden shrink-0 whitespace-nowrap sm:inline-flex items-center rounded-full border border-brand-500/30 bg-brand-600 px-4 py-2 text-sm font-bold text-white shadow-sm transition hover:bg-brand-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            Join the waitlist
          </button>
          <button
            type="button"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-stone-200 bg-white text-stone-700 transition hover:border-brand-400 xl:hidden dark:border-white/10 dark:bg-white/5 dark:text-stone-200"
            aria-expanded={mobileOpen}
            aria-controls={mobileOpen ? "mobile-menu" : undefined}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((v) => !v)}
          >
            {mobileOpen ? <CloseIcon size={18} /> : <MenuIcon size={18} />}
          </button>
        </div>
      </nav>

      {/* Mobile & tablet panel */}
      {mobileOpen && (
        <div
          id="mobile-menu"
          className="border-t border-stone-200 bg-white xl:hidden dark:border-white/10 dark:bg-[#0b0a14]"
        >
          <div className="container-x max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain py-4">
            <div className="mb-4 border-b border-stone-100 pb-3 dark:border-white/5">
              <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                {PRIMARY_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-xl px-3 py-2 text-sm font-bold text-stone-800 transition hover:bg-stone-50 dark:text-stone-100 dark:hover:bg-white/5"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <p className="px-1 pb-2 font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
              Solutions
            </p>
            <div className="mb-4 grid grid-cols-1 gap-1 border-b border-stone-100 pb-4 sm:grid-cols-2 dark:border-white/5">
              {SOLUTIONS.map((solution) => (
                <Link
                  key={solution.slug}
                  to={`/solutions/${solution.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-stone-800 transition hover:bg-stone-50 dark:text-stone-100 dark:hover:bg-white/5"
                >
                  <span>{solution.eyebrow}</span>
                  <span className="text-xs text-brand-600 dark:text-brand-400">→</span>
                </Link>
              ))}
            </div>

            <div className="flex items-center justify-between px-1 pb-2">
              <p className="font-mono text-[11px] font-bold uppercase tracking-wider text-stone-500 dark:text-stone-400">
                Features
              </p>
              <Link
                to="/features"
                onClick={() => setMobileOpen(false)}
                className="text-xs font-bold text-brand-600 dark:text-brand-400"
              >
                All features →
              </Link>
            </div>
            <div className="grid grid-cols-1 gap-1 sm:grid-cols-2">
              {FEATURES.map((feature) => (
                <Link
                  key={feature.slug}
                  to={`/features/${feature.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-xl px-3 py-2 text-sm font-semibold text-stone-700 transition hover:bg-stone-50 dark:text-stone-200 dark:hover:bg-white/5"
                >
                  <span className="flex items-center gap-2">
                    {feature.navLabel}
                    {feature.status === "soon" && <ComingSoon />}
                  </span>
                  <span className="text-xs text-stone-400">→</span>
                </Link>
              ))}
            </div>

            <div className="mt-5 px-1 pb-2 sm:hidden">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  openWaitlistModal();
                }}
                className="flex w-full items-center justify-center rounded-full bg-brand-600 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-brand-500"
              >
                Join the waitlist
              </button>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
