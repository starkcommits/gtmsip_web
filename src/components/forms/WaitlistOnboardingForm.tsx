import { useState, type FormEvent } from "react";
import { Field, Honeypot } from "../Field";
import { AlertIcon, CheckCircleIcon } from "../icons";
import { saveWaitlistEntry } from "../../lib/waitlist";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const isValidPhone = (raw: string) => {
  const trimmed = raw.trim();
  if (!/^[+\d][\d\s().-]{6,22}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 7 && digits.length <= 15;
};

interface FormValues {
  fullName: string;
  phoneNumber: string;
  email: string;
  organization: string;
  honeypot: string;
}

const INITIAL: FormValues = {
  fullName: "",
  phoneNumber: "",
  email: "",
  organization: "",
  honeypot: "",
};

export function WaitlistOnboardingForm({
  onSuccess,
  compact = false,
}: {
  onSuccess?: (spotNumber: number) => void;
  compact?: boolean;
}) {
  const [values, setValues] = useState<FormValues>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof FormValues, string>>>({});
  const [status, setStatus] = useState<"idle" | "submitting" | "success">("idle");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [persistedRemotely, setPersistedRemotely] = useState(true);

  const set =
    (key: keyof FormValues) =>
      (event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        setValues((prev) => ({ ...prev, [key]: event.target.value }));
        setErrors((prev) => ({ ...prev, [key]: undefined }));
        if (submitError) setSubmitError(null);
      };

  const validate = () => {
    const next: Partial<Record<keyof FormValues, string>> = {};
    if (!values.fullName.trim()) {
      next.fullName = "Please enter your full name.";
    }
    if (!values.phoneNumber.trim()) {
      next.phoneNumber = "Please enter your phone number.";
    } else if (!isValidPhone(values.phoneNumber)) {
      next.phoneNumber = "Please enter a valid phone number (e.g. +1 (555) 012-3456).";
    }
    if (!values.email.trim()) {
      next.email = "Please enter your email address.";
    } else if (!EMAIL_RE.test(values.email.trim())) {
      next.email = "That doesn't look like a valid email address.";
    }
    if (!values.organization.trim()) {
      next.organization = "Please enter your organization or brand.";
    }
    return next;
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();
    if (values.honeypot) return;
    const nextErrors = validate();
    setErrors(nextErrors);
    setSubmitError(null);
    if (Object.keys(nextErrors).length > 0) {
      const firstKey = Object.keys(nextErrors)[0];
      const formEl = event.currentTarget as HTMLFormElement;
      formEl.querySelector<HTMLElement>(`[name="${firstKey}"]`)?.focus();
      return;
    }

    setStatus("submitting");
    try {
      const result = await saveWaitlistEntry({
        fullName: values.fullName.trim(),
        phoneNumber: values.phoneNumber.trim(),
        email: values.email.trim(),
        organization: values.organization.trim(),
      });
      setPersistedRemotely(result.persistedRemotely);
      setStatus("success");
      onSuccess?.(result.spotNumber);
    } catch (err) {
      setStatus("idle");
      setSubmitError(
        err instanceof Error && err.message
          ? err.message
          : "We couldn't save your waitlist entry right now. Please try again.",
      );
    }
  };

  if (status === "success") {
    if (!persistedRemotely) {
      return (
        <div
          role="status"
          aria-live="polite"
          aria-atomic="true"
          className="card flex flex-col items-center text-center p-6 sm:p-10"
        >
          <span className="flex h-14 w-14 items-center justify-center rounded-full bg-amber-100 text-amber-700 dark:bg-amber-400/20 dark:text-amber-300">
            <AlertIcon size={28} />
          </span>

          <h3 className="mt-4 text-xl font-medium tracking-tight text-stone-900 dark:text-[#eef0f5] sm:text-2xl">
            Waitlist backend not connected on this static build
          </h3>

          <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-300">
            Your details were validated locally, but <code className="rounded bg-stone-100 px-1.5 py-0.5 text-xs dark:bg-white/10">/api/waitlist</code> is unreachable in this static preview, so no server-side reservation was saved.
          </p>

          <a
            href={`mailto:support@gtmsip.com?subject=${encodeURIComponent("GTMSip Waitlist Request")}&body=${encodeURIComponent(`Name: ${values.fullName.trim()}\nOrganization: ${values.organization.trim()}\nEmail: ${values.email.trim()}\nPhone: ${values.phoneNumber.trim()}`)}`}
            className="btn-primary mt-5"
          >
            Email support@gtmsip.com directly
          </a>
        </div>
      );
    }

    return (
      <div
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="card flex flex-col items-center text-center p-6 sm:p-10"
      >
        <span className="flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-emerald-600 dark:bg-emerald-400/20 dark:text-emerald-400">
          <CheckCircleIcon size={32} />
        </span>

        <h3 className="mt-4 text-2xl font-medium tracking-tight text-stone-900 dark:text-[#eef0f5] sm:text-3xl">
          Waitlist request received
        </h3>

        <p className="mt-3 max-w-md text-sm leading-relaxed text-stone-600 dark:text-stone-300">
          Thank you, <strong className="text-stone-900 dark:text-white">{values.fullName.trim()}</strong>.
          We recorded early access interest for <strong className="text-stone-900 dark:text-white">{values.organization.trim()}</strong>.
        </p>

        <div className="mt-5 w-full max-w-sm rounded-xl border border-stone-200 bg-stone-50 p-4 text-left text-xs text-stone-600 dark:border-white/10 dark:bg-white/[0.04] dark:text-stone-400">
          <div className="flex justify-between py-1">
            <span className="text-stone-500">Organization:</span>
            <span className="font-bold text-stone-900 dark:text-white truncate max-w-[180px]">{values.organization.trim()}</span>
          </div>
          <div className="flex justify-between py-1">
            <span className="text-stone-500">Updates sent to:</span>
            <span className="font-medium text-stone-900 dark:text-white truncate max-w-[180px]">{values.email.trim()}</span>
          </div>
        </div>

        <p className="mt-6 text-xs text-stone-500 dark:text-stone-400">
          We will reach out by email when your workspace cohort opens for onboarding.
        </p>
      </div>
    );
  }

  return (
    <div className={`card overflow-hidden p-5 sm:p-8 ${compact ? "" : "max-w-xl mx-auto"}`}>
      <div className="mb-6 rounded-[10px] border border-stone-200 bg-stone-50 p-4 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
        <p className="font-mono text-xs font-medium text-stone-700 dark:text-[#eef0f5]">
          Early access waitlist
        </p>
        <p className="mt-1.5 text-xs leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
          Request early access for your team or agency. We onboard organizations in cohorts and follow up by email when your workspace slot opens.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate aria-label="Join the GTMSip waitlist">
        <Honeypot value={values.honeypot} onChange={set("honeypot")} />

        <div className="space-y-4">
          <Field
            label="Full Name"
            name="fullName"
            required
            autoComplete="name"
            placeholder="Sarah Jenkins"
            value={values.fullName}
            onChange={set("fullName")}
            error={errors.fullName}
          />

          <Field
            label="Phone Number"
            name="phoneNumber"
            type="tel"
            required
            autoComplete="tel"
            placeholder="+1 (555) 012-3456"
            value={values.phoneNumber}
            onChange={set("phoneNumber")}
            error={errors.phoneNumber}
          />

          <Field
            label="Work Email"
            name="email"
            type="email"
            required
            autoComplete="email"
            placeholder="sarah@bloomstudio.com"
            value={values.email}
            onChange={set("email")}
            error={errors.email}
          />

          <Field
            label="Organization / Company"
            name="organization"
            required
            autoComplete="organization"
            placeholder="Bloom Studio Inc."
            value={values.organization}
            onChange={set("organization")}
            error={errors.organization}
          />
        </div>

        {submitError && (
          <p role="alert" className="field-error mt-4">
            {submitError}
          </p>
        )}

        <button
          type="submit"
          disabled={status === "submitting"}
          className="btn-primary mt-6 w-full"
        >
          {status === "submitting" ? "Submitting request…" : "Join the waitlist"}
        </button>

        <p className="mt-3 text-center text-[11px] text-stone-600 dark:text-stone-400">
          No spam. We only notify you when early access opens for your organization.
        </p>
      </form>
    </div>
  );
}
