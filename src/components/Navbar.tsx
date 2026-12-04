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
    title: "Find & automate leads",
    slugs: ["lead-scraping-firecrawl", "ai-workflows-mcp", "instagram-comment-to-dm"],
  },
  {
    title: "Converse & convert",
    slugs: ["whatsapp-crm-inbox", "broadcasts-drip-flows", "leads-pipelines-payments"],
  },
  {
    title: "Scale & govern",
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
      className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-stone-200 bg-white text-stone-600 transition-colors duration-150 hover:border-stone-300 hover:text-stone-900 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#a3a9b8] dark:hover:border-[#eef0f5]/[0.2] dark:hover:text-[#eef0f5]"
    >
      {resolved === "dark" ? <SunIcon size={16} /> : <MoonIcon size={16} />}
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
        className={`inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-[8px] px-3 text-sm font-medium transition-colors duration-150 ${
          open
            ? "bg-stone-100 text-stone-900 dark:bg-white/[0.08] dark:text-[#eef0f5]"
            : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:bg-white/[0.06] dark:hover:text-[#eef0f5]"
        }`}
      >
        Features
        <ChevronDownIcon
          size={15}
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,740px)] overflow-hidden rounded-2xl border border-stone-200 bg-white p-3 shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:border-[#eef0f5]/[0.1] dark:bg-[#11121c] dark:shadow-none">
          <Link
            to="/features"
            onClick={handleLinkClick}
            className="flex items-center justify-between gap-3 rounded-[10px] bg-stone-50 px-4 py-2.5 transition-colors hover:bg-stone-100 dark:bg-white/[0.04] dark:hover:bg-white/[0.08]"
          >
            <span className="text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
              All 10 platform features
            </span>
            <span className="text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              Overview →
            </span>
          </Link>
          <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {FEATURE_GROUPS.map((group) => (
              <div key={group.title}>
                <p className="px-2.5 pb-1.5 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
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
                        className="flex items-center justify-between gap-2 rounded-[8px] px-2.5 py-2 text-[13px] font-medium text-stone-700 transition-colors hover:bg-stone-50 hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:bg-white/[0.06] dark:hover:text-[#eef0f5]"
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
        className={`inline-flex h-9 items-center gap-1 whitespace-nowrap rounded-[8px] px-3 text-sm font-medium transition-colors duration-150 ${
          open
            ? "bg-stone-100 text-stone-900 dark:bg-white/[0.08] dark:text-[#eef0f5]"
            : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:bg-white/[0.06] dark:hover:text-[#eef0f5]"
        }`}
      >
        Solutions
        <ChevronDownIcon
          size={15}
          className={`transition-transform duration-150 ${open ? "rotate-180" : ""}`}
        />
      </button>
      {open && (
        <div className="absolute left-0 top-full z-50 mt-2 w-[min(92vw,420px)] overflow-hidden rounded-2xl border border-stone-200 bg-white p-2 shadow-[0_8px_24px_rgba(0,0,0,0.08)] dark:border-[#eef0f5]/[0.1] dark:bg-[#11121c] dark:shadow-none">
          <div className="grid grid-cols-1 gap-0.5">
            {SOLUTIONS.map((solution) => (
              <Link
                key={solution.slug}
                to={`/solutions/${solution.slug}`}
                onClick={handleLinkClick}
                className="block rounded-[10px] px-3.5 py-2.5 transition-colors hover:bg-stone-50 dark:hover:bg-white/[0.06]"
              >
                <p className="text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                  {solution.eyebrow}
                </p>
                <p className="mt-0.5 text-xs text-stone-500 dark:text-[#a3a9b8] line-clamp-1">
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
    <header className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur-md dark:border-[#eef0f5]/[0.08] dark:bg-[#07060F]/90">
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
                `inline-flex h-9 items-center whitespace-nowrap rounded-[8px] px-3 text-sm font-medium transition-colors duration-150 ${
                  isActive
                    ? "bg-stone-100 text-stone-900 dark:bg-white/[0.08] dark:text-[#eef0f5]"
                    : "text-stone-600 hover:bg-stone-100 hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:bg-white/[0.06] dark:hover:text-[#eef0f5]"
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            onClick={openWaitlistModal}
            className="hidden h-9 shrink-0 whitespace-nowrap sm:inline-flex items-center rounded-[10px] bg-[#111827] px-4 text-sm font-medium text-white shadow-[0_1px_2px_rgba(0,0,0,0.08)] transition-[background-color,transform] duration-150 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#1f2937] active:scale-[0.98] dark:bg-[#eef0f5] dark:text-[#0b0d14] dark:shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] dark:hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-500 focus-visible:ring-offset-2"
          >
            Join the waitlist
          </button>
          <button
            type="button"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-stone-200 bg-white text-stone-700 transition-colors hover:border-stone-300 xl:hidden dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#eef0f5]"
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
          className="border-t border-stone-200 bg-white xl:hidden dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]"
        >
          <div className="container-x max-h-[calc(100svh-4rem)] overflow-y-auto overscroll-contain py-4">
            <div className="mb-4 border-b border-stone-100 pb-3 dark:border-white/[0.06]">
              <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
                {PRIMARY_LINKS.map((link) => (
                  <Link
                    key={link.to}
                    to={link.to}
                    onClick={() => setMobileOpen(false)}
                    className="block rounded-[8px] px-3 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 dark:text-[#eef0f5] dark:hover:bg-white/[0.06]"
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            </div>

            <p className="px-1 pb-2 text-xs font-medium text-stone-500 dark:text-[#7a8296]">
              Solutions
            </p>
            <div className="mb-4 grid grid-cols-1 gap-1 border-b border-stone-100 pb-4 sm:grid-cols-2 dark:border-white/[0.06]">
              {SOLUTIONS.map((solution) => (
                <Link
                  key={solution.slug}
                  to={`/solutions/${solution.slug}`}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between rounded-[8px] px-3 py-2 text-sm font-medium text-stone-800 transition-colors hover:bg-stone-50 dark:text-[#eef0f5] dark:hover:bg-white/[0.06]"
                >
                  <span>{solution.eyebrow}</span>
                  <span className="text-xs text-stone-400 dark:text-[#7a8296]">→</span>
                </Link>
              ))}
            </div>

            <div className="flex items-center justify-between px-1 pb-2">
              <p className="text-xs font-medium text-stone-500 dark:text-[#7a8296]">
                Features
              </p>
              <Link
                to="/features"
                onClick={() => setMobileOpen(false)}
                className="text-xs font-medium text-stone-700 hover:text-stone-900 dark:text-[#a3a9b8] dark:hover:text-[#eef0f5]"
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
                  className="flex items-center justify-between rounded-[8px] px-3 py-2 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50 dark:text-[#a3a9b8] dark:hover:bg-white/[0.06] dark:hover:text-[#eef0f5]"
                >
                  <span className="flex items-center gap-2">
                    {feature.navLabel}
                    {feature.status === "soon" && <ComingSoon />}
                  </span>
                  <span className="text-xs text-stone-400 dark:text-[#7a8296]">→</span>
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
                className="btn-primary w-full"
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
