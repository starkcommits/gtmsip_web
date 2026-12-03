import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { Honeypot } from "../Field";
import { AlertIcon, CheckCircleIcon } from "../icons";
import { saveWaitlistEntry } from "../../lib/waitlist";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Inline waitlist signup for the COMING SOON "Plan & publish" module.
 * Client-side validation + honeypot + confirmation state.
 */
export function WaitlistForm({ compact = false }: { compact?: boolean }) {
  const [email, setEmail] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [status, setStatus] = useState<"idle" | "submitting" | "success">(
    "idle",
  );
  const [persistedRemotely, setPersistedRemotely] = useState(true);

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (honeypot) return;
    const value = email.trim();
    if (!value) {
      setError("Please enter your email address.");
      return;
    }
    if (!EMAIL_RE.test(value)) {
      setError("That doesn't look like a valid email address.");
      return;
    }
    setError(null);
    setStatus("submitting");
    try {
      const result = await saveWaitlistEntry({
        fullName: "Plan & Publish Subscriber",
        phoneNumber: "",
        email: value,
        organization: "Plan & Publish",
      });
      setPersistedRemotely(result.persistedRemotely);
      setStatus("success");
    } catch {
      setStatus("idle");
      setError("Unable to save right now. Please try again.");
    }
  };

  if (status === "success") {
    return (
      <div className="relative">
        <p
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-sm font-bold ${
            persistedRemotely
              ? "border-brand-300 bg-brand-50 text-brand-800 dark:border-brand-400/30 dark:bg-brand-400/10 dark:text-brand-200"
              : "border-amber-300 bg-amber-50 text-amber-900 dark:border-amber-400/30 dark:bg-amber-400/10 dark:text-amber-100"
          }`}
        >
          {persistedRemotely ? (
            <>
              <CheckCircleIcon size={18} className="shrink-0" />
              You're on the list — we'll email you when Plan &amp; Publish early access opens.
            </>
          ) : (
            <>
              <AlertIcon size={18} className="shrink-0" />
              <span>
                Waitlist API is unavailable in this static build. Please email{" "}
                <a
                  href={`mailto:support@gtmsip.com?subject=${encodeURIComponent("Plan & Publish Early Access")}&body=${encodeURIComponent(`Email: ${email.trim()}`)}`}
                  className="underline underline-offset-2"
                >
                  support@gtmsip.com
                </a>{" "}
                directly.
              </span>
            </>
          )}
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className={compact ? "" : "max-w-xl"}
      aria-label="Plan and Publish waitlist"
    >
      <div>
        <label htmlFor="waitlist-email-input" className="field-label mb-2 block">
          Email address <span className="text-red-500" aria-hidden="true">*</span>
        </label>
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center">
          <input
            id="waitlist-email-input"
            name="waitlistEmail"
            type="email"
            required
            autoComplete="email"
            placeholder="you@company.com"
            value={email}
            onChange={(event) => {
              setEmail(event.target.value);
              setError(null);
            }}
            aria-invalid={error ? true : undefined}
            aria-describedby={error ? "waitlist-email-error" : undefined}
            className={`field-input h-[46px] flex-1 ${
              error ? "border-red-500 focus:border-red-500 focus:ring-red-500/15 dark:border-red-400/60" : ""
            }`}
          />
          <button
            type="submit"
            disabled={status === "submitting"}
            className="btn-primary h-[46px] shrink-0"
          >
            {status === "submitting" ? "Joining…" : "Join the waitlist"}
          </button>
        </div>
        {error && (
          <p id="waitlist-email-error" role="alert" className="field-error mt-2">
            <AlertIcon size={14} className="mt-0.5 shrink-0" />
            <span>{error}</span>
          </p>
        )}
      </div>
      <Honeypot name="bot_field" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
      <p className="mt-2.5 text-xs text-stone-600 dark:text-stone-400">
        One email when it ships. Nothing else — see the{" "}
        <Link to="/legal/privacy" className="font-semibold underline underline-offset-2">
          Privacy Policy
        </Link>
        .
      </p>
    </form>
  );
}
