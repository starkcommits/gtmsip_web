import { Link, useLocation } from "react-router-dom";
import { usePageMeta } from "../lib/seo";
import { ArrowRightIcon } from "../components/icons";

const QUICK_DESTINATIONS = [
  {
    title: "Pricing",
    description: "Compare Starter, Growth, and Agency plans",
    to: "/pricing",
  },
  {
    title: "WhatsApp Cost Calculator",
    description: "Estimate Meta Cloud API per-message rates",
    to: "/tools/whatsapp-window-calculator",
  },
  {
    title: "Blog & Playbooks",
    description: "WhatsApp compliance and AI sales workflows",
    to: "/blog",
  },
  {
    title: "About & Contact",
    description: "Request early access or reach support",
    to: "/about",
  },
];

export default function NotFound() {
  const { pathname } = useLocation();

  usePageMeta({
    title: "404: Page Not Found — GTMSip",
    description: "The page you're looking for doesn't exist on the GTMSip site.",
    noindex: true,
  });

  return (
    <section className="section">
      <div className="container-x">
        <div className="mx-auto max-w-2xl">
          <div className="card p-7 sm:p-10">
            <p className="eyebrow">HTTP 404 · PAGE NOT FOUND</p>
            <h1 className="mt-3 text-3xl font-medium tracking-[-0.02em] sm:text-4xl">
              Page not found
            </h1>
            <p className="mt-3.5 text-[15px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              This URL does not exist or may have moved. You can return to the
              GTMSip homepage or jump directly to one of our core pages below.
            </p>

            {pathname && pathname !== "/" && (
              <p className="mt-4 inline-flex max-w-full items-center break-all rounded-lg border border-stone-200 bg-stone-50 px-3 py-1.5 font-mono text-xs text-stone-600 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14] dark:text-[#a3a9b8]">
                Requested path: {pathname}
              </p>
            )}

            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/" className="btn-primary">
                Back to home
                <ArrowRightIcon size={16} />
              </Link>
              <Link to="/features" className="btn-secondary">
                Browse all features
              </Link>
            </div>

            <nav
              aria-label="Popular destinations"
              className="mt-8 grid gap-3 border-t border-stone-200 pt-6 sm:grid-cols-2 dark:border-[#eef0f5]/[0.08]"
            >
              {QUICK_DESTINATIONS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="flex flex-col gap-1 rounded-xl border border-stone-200 bg-stone-50/60 px-4 py-3.5 transition-colors hover:border-stone-300 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]/70 dark:hover:border-[#eef0f5]/[0.18]"
                >
                  <span className="text-[13px] font-medium text-stone-900 dark:text-[#eef0f5]">
                    {item.title}
                  </span>
                  <span className="text-xs text-stone-500 dark:text-[#7a8296]">
                    {item.description}
                  </span>
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </div>
    </section>
  );
}
