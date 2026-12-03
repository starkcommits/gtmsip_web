import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import {
  getAnalyticsConsent,
  setAnalyticsConsent,
  trackPageView,
  type ConsentStatus,
} from "../lib/analytics";

/**
 * Minimal, accessible Cookie & Analytics Consent banner.
 * Analytics scripts remain blocked/denied until user explicitly accepts.
 * Re-openable anytime from Footer "Cookie settings" to withdraw consent.
 */
export function CookieConsent() {
  const [saved, setSaved] = useState<ConsentStatus>(getAnalyticsConsent);
  const [open, setOpen] = useState(() => getAnalyticsConsent() === null);

  useEffect(() => {
    const onOpen = () => {
      setSaved(getAnalyticsConsent());
      setOpen(true);
    };
    window.addEventListener("gtmsip-open-cookie-settings", onOpen);
    return () => window.removeEventListener("gtmsip-open-cookie-settings", onOpen);
  }, []);

  if (!open) return null;

  const choose = (granted: boolean) => {
    setAnalyticsConsent(granted);
    setSaved(granted ? "granted" : "denied");
    setOpen(false);
    if (granted) {
      trackPageView(window.location.pathname, document.title);
    }
  };

  return (
    <aside
      role="region"
      aria-label="Cookie and analytics preferences"
      className="fixed bottom-4 left-4 right-4 z-[90] mx-auto max-w-xl rounded-2xl border border-stone-200 bg-white/95 p-4 shadow-xl backdrop-blur-md dark:border-white/15 dark:bg-[#121024]/95 sm:left-6 sm:right-auto sm:p-5"
    >
      <div className="flex flex-col gap-3">
        <div>
          <p className="text-sm font-extrabold text-stone-900 dark:text-white">
            Cookie &amp; privacy preferences
          </p>
          <p className="mt-1 text-xs leading-relaxed text-stone-600 dark:text-stone-300">
            Essential storage keeps your theme preference working. Optional
            analytics (GA4/GTM) help us improve performance and are off by
            default until you accept.{" "}
            <Link
              to="/legal/cookies"
              className="font-semibold text-brand-600 underline underline-offset-2 dark:text-brand-400"
            >
              Cookie Notice
            </Link>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => choose(true)}
            className="btn-primary !px-4 !py-2 !text-xs"
          >
            {saved === "granted" ? "Keep analytics enabled" : "Accept analytics"}
          </button>
          <button
            type="button"
            onClick={() => choose(false)}
            className="btn-secondary !px-4 !py-2 !text-xs"
          >
            {saved === "denied" ? "Keep essential only" : "Essential only"}
          </button>
        </div>
      </div>
    </aside>
  );
}
