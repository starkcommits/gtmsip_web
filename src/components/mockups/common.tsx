import type { ReactNode } from "react";

/** App-window frame used by all product mockups */
export function MockFrame({
  title = "app.gtmsip.com",
  children,
  className = "",
  bare = false,
}: {
  title?: string;
  children: ReactNode;
  className?: string;
  bare?: boolean;
}) {
  return (
    <div
      className={`h-full flex flex-col overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-[0_8px_24px_rgba(0,0,0,0.06)] dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c] dark:shadow-none ${className}`}
    >
      <div className="flex shrink-0 items-center gap-2 border-b border-stone-200 bg-stone-50 px-3.5 py-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]">
        <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-white/15" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-white/15" aria-hidden="true" />
        <span className="h-2 w-2 rounded-full bg-stone-300 dark:bg-white/15" aria-hidden="true" />
        <span className="ml-1.5 truncate rounded-md border border-stone-200/80 bg-white px-2.5 py-0.5 font-mono text-[11px] font-medium text-stone-600 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28] dark:text-[#a3a9b8]">
          {title}
        </span>
        <span className="ml-auto shrink-0 whitespace-nowrap font-mono text-[11px] font-normal text-stone-500 dark:text-[#7a8296]">
          <span className="sm:hidden">Sample</span>
          <span className="hidden sm:inline">Sample preview</span>
        </span>
      </div>
      <div className={`flex-1 overflow-hidden ${bare ? "" : "p-4 sm:p-5"}`}>{children}</div>
    </div>
  );
}

export function Avatar({
  initials,
  tone = "brand",
  size = "md",
}: {
  initials: string;
  tone?: "brand" | "amber" | "sky" | "violet" | "rose";
  size?: "sm" | "md";
}) {
  const tones = {
    brand: "bg-stone-100 text-stone-700 border border-stone-200 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#eef0f5]",
    amber: "bg-amber-50 text-amber-800 border border-amber-200/70 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
    sky: "bg-sky-50 text-sky-800 border border-sky-200/70 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300",
    violet: "bg-brand-50 text-brand-700 border border-brand-200/70 dark:border-brand-400/20 dark:bg-brand-400/10 dark:text-brand-300",
    rose: "bg-rose-50 text-rose-800 border border-rose-200/70 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300",
  };
  return (
    <span
      aria-hidden="true"
      className={`flex shrink-0 items-center justify-center rounded-full font-medium tabular-nums ${
        size === "sm" ? "h-7 w-7 text-[11px]" : "h-9 w-9 text-xs"
      } ${tones[tone]}`}
    >
      {initials}
    </span>
  );
}

/** Channel badge — quiet monospace tag, never an official platform logo */
export function ChannelBadge({ channel }: { channel: "WhatsApp" | "Instagram" }) {
  const style =
    channel === "WhatsApp"
      ? "bg-emerald-50 text-emerald-700 border-emerald-200/80 dark:bg-emerald-400/10 dark:text-[#4cc38a] dark:border-emerald-400/20"
      : "bg-stone-100 text-stone-700 border-stone-200 dark:bg-[#1a1e28] dark:text-[#a3a9b8] dark:border-[#eef0f5]/[0.1]";
  return (
    <span className={`inline-flex items-center rounded border px-1.5 py-px font-mono text-[10px] font-medium ${style}`}>
      {channel === "WhatsApp" ? "WA" : "IG"}
    </span>
  );
}

export function Pill({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "green" | "amber" | "blue" | "red";
}) {
  const tones = {
    neutral:
      "border-stone-200 bg-stone-50 text-stone-600 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#a3a9b8]",
    green: "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-400/10 dark:text-[#4cc38a]",
    amber: "border-amber-200 bg-amber-50 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300",
    blue: "border-sky-200 bg-sky-50 text-sky-700 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300",
    red: "border-rose-200 bg-rose-50 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-[#e5484d]",
  };
  return (
    <span
      className={`inline-flex items-center gap-1 whitespace-nowrap rounded-md border px-2 py-0.5 text-[11px] font-medium tabular-nums ${tones[tone]}`}
    >
      {children}
    </span>
  );
}
