import { Avatar, MockFrame, Pill } from "./common";
import { InfoDisclosure } from "../ui";

/* ------------------------------------------------------------------ */
/* Broadcasts + automated drip flows                                   */
/* ------------------------------------------------------------------ */
export function BroadcastMockup({ className = "" }: { className?: string }) {
  const campaigns = [
    { name: "Monsoon drop · segment", status: "Sent", size: "1,240", tone: "green" as const },
    { name: "Webinar reminder · day 1", status: "Scheduled", size: "318", tone: "blue" as const },
    { name: "Win-back · 30d inactive", status: "Draft", size: "—", tone: "neutral" as const },
  ];

  const flow = [
    { title: "Trigger · keyword “INFO”", meta: "Instagram comment or WhatsApp message", tone: "blue" as const },
    { title: "Send template · welcome_v3", meta: "Approved template · segment: new-leads", tone: "green" as const },
    { title: "Wait · 1 day", meta: "Skip if replied or opted out", tone: "neutral" as const },
    { title: "If no reply → follow_up_v2", meta: "Second approved template", tone: "amber" as const },
    { title: "If reply → assign to Agent", meta: "Enters shared inbox with source tag", tone: "green" as const },
  ];

  return (
    <MockFrame title="app.gtmsip.com/broadcasts" className={className}>
      <div className="grid gap-3 sm:grid-cols-[190px_1fr]">
        <div className="rounded-xl border border-stone-200/80 bg-stone-50 p-2.5 dark:border-[#eef0f5]/[0.06] dark:bg-[#0b0d14]">
          <p className="text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
            Broadcasts
          </p>
          <ul className="mt-2 space-y-2">
            {campaigns.map((c) => (
              <li
                key={c.name}
                className="rounded-[10px] border border-stone-200 bg-white p-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]"
              >
                <p className="truncate text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                  {c.name}
                </p>
                <p className="mt-1.5 flex items-center justify-between gap-1">
                  <Pill tone={c.tone}>{c.status}</Pill>
                  <span className="font-mono text-[10px] tabular-nums text-stone-500 dark:text-[#7a8296]">
                    {c.size}
                  </span>
                </p>
              </li>
            ))}
          </ul>
        </div>

        <div className="rounded-xl border border-stone-200 p-3 dark:border-[#eef0f5]/[0.08]">
          <p className="flex items-center justify-between text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
            Drip flow · new leads
            <Pill tone="green">Active</Pill>
          </p>
          <ol className="mt-2.5 space-y-0">
            {flow.map((node, index) => (
              <li key={node.title}>
                <div className="rounded-[10px] border border-stone-200 bg-white p-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
                  <p className="flex items-center gap-2 text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                    <span className="flex h-5 w-5 shrink-0 items-center justify-center rounded-md border border-stone-200 bg-stone-50 font-mono text-[11px] font-medium tabular-nums text-stone-600 dark:border-[#eef0f5]/[0.1] dark:bg-[#0b0d14] dark:text-[#a3a9b8]">
                      {index + 1}
                    </span>
                    {node.title}
                  </p>
                  <p className="ml-7 mt-0.5 text-[11px] text-stone-500 dark:text-[#7a8296]">
                    {node.meta}
                  </p>
                </div>
                {index < flow.length - 1 && (
                  <div
                    aria-hidden="true"
                    className="mx-auto h-3 w-px bg-stone-200 dark:bg-[#eef0f5]/[0.12]"
                  />
                )}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </MockFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Instagram comment → public reply → DM → CRM lead                    */
/* ------------------------------------------------------------------ */
export function CommentDmMockup({ className = "" }: { className?: string }) {
  const steps = [
    {
      n: "01",
      title: "Comment arrives",
      body: "Bloom Studio comments “INFO” on your Reel.",
      visual: (
        <div className="rounded-[8px] border border-stone-200/80 bg-white p-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]">
          <p className="text-[11px] font-medium text-stone-700 dark:text-[#a3a9b8]">
            Reel · Summer lookbook
          </p>
          <p className="mt-1.5 rounded-[8px] rounded-bl-sm bg-stone-100 px-2.5 py-1.5 text-[11px] font-medium text-stone-800 dark:bg-[#1a1e28] dark:text-[#eef0f5]">
            bloomstudio: INFO
          </p>
        </div>
      ),
    },
    {
      n: "02",
      title: "Instant public reply",
      body: "Your account replies under the comment automatically.",
      visual: (
        <div className="rounded-[8px] border border-stone-200/80 bg-white p-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]">
          <p className="text-[11px] font-medium text-stone-700 dark:text-[#a3a9b8]">
            Reel · Summer lookbook
          </p>
          <p className="mt-1.5 rounded-[8px] rounded-bl-sm bg-stone-100 px-2.5 py-1.5 text-[11px] font-medium text-stone-800 dark:bg-[#1a1e28] dark:text-[#eef0f5]">
            bloomstudio: INFO
          </p>
          <p className="mt-1.5 rounded-[8px] rounded-br-sm bg-[#111827] px-2.5 py-1.5 text-[11px] font-medium text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]">
            GTMSip: Check your DMs for the details
          </p>
        </div>
      ),
    },
    {
      n: "03",
      title: "Automated private DM",
      body: "The single allowed private reply continues with your link.",
      visual: (
        <div className="rounded-[8px] border border-stone-200/80 bg-white p-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]">
          <p className="font-mono text-[10px] font-medium text-stone-500 dark:text-[#7a8296]">
            Direct message · 1 of 1
          </p>
          <p className="mt-1.5 rounded-[8px] rounded-bl-sm bg-stone-100 px-2.5 py-1.5 text-[11px] text-stone-800 dark:bg-[#1a1e28] dark:text-[#eef0f5]">
            Hi! Here's the lookbook + pricing:
          </p>
          <p className="mt-1.5 block break-all rounded-[8px] rounded-br-sm bg-[#111827] px-2.5 py-1.5 font-mono text-[10px] font-medium text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]">
            gtmsip.com/bloom-lookbook
          </p>
          <p className="mt-1.5 text-[10.5px] font-medium text-emerald-600 dark:text-[#4cc38a]">
            ✓ Delivered · 24h window open
          </p>
        </div>
      ),
    },
    {
      n: "04",
      title: "Lead in CRM",
      body: "Contact, keyword and source post save as a lead.",
      visual: (
        <div className="rounded-[8px] border border-stone-200/80 bg-white p-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
          <p className="flex items-center gap-2">
            <Avatar initials="BS" tone="violet" size="sm" />
            <span className="min-w-0">
              <span className="block truncate text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                Bloom Studio
              </span>
              <span className="block truncate text-[10.5px] text-stone-500 dark:text-[#7a8296]">
                Lead · IG comment
              </span>
            </span>
          </p>
          <p className="mt-2 flex flex-wrap gap-1">
            <Pill tone="blue">keyword: INFO</Pill>
            <Pill tone="green">Owner: Arjun</Pill>
          </p>
        </div>
      ),
    },
  ];

  return (
    <MockFrame title="app.gtmsip.com/automations" className={className}>
      <ol className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
        {steps.map((step) => (
          <li
            key={step.n}
            className="rounded-xl border border-stone-200 bg-stone-50 p-3 transition-colors hover:border-stone-300 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]/60 dark:hover:border-[#eef0f5]/[0.16]"
          >
            <span className="flex items-center gap-2">
              <span className="flex h-5 w-5 items-center justify-center rounded-md border border-stone-200 bg-white font-mono text-[10px] font-medium tabular-nums text-stone-600 dark:border-[#eef0f5]/[0.1] dark:bg-[#0b0d14] dark:text-[#a3a9b8]">
                {step.n}
              </span>
              <span className="text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                {step.title}
              </span>
            </span>
            <p className="mt-1.5 text-[11px] leading-snug text-stone-500 dark:text-[#a3a9b8]">
              {step.body}
            </p>
            <div className="mt-2.5">{step.visual}</div>
          </li>
        ))}
      </ol>
      <InfoDisclosure
        compact
        className="mt-3"
        label="Meta rule"
        summary="1 private reply per comment · free-form DMs inside 24h window"
      >
        <p className="text-[11px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
          Instagram allows one automated private reply per comment. Free-form follow-up replies are possible only inside the 24-hour window after the recipient messages you.
        </p>
      </InfoDisclosure>
    </MockFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Plan & Publish calendar (coming soon)                               */
/* ------------------------------------------------------------------ */
export function CalendarMockup({ className = "" }: { className?: string }) {
  const days = ["Mon 12", "Tue 13", "Wed 14", "Thu 15", "Fri 16"];
  const slots: Record<string, Array<{ label: string; channel: string; tone: string }>> = {
    "Mon 12": [{ label: "Reel · Summer drop", channel: "IG", tone: "bg-brand-50 text-brand-700 dark:bg-brand-400/15 dark:text-brand-300" }],
    "Tue 13": [
      { label: "Story · Poll", channel: "IG", tone: "bg-stone-100 text-stone-700 dark:bg-white/[0.06] dark:text-[#a3a9b8]" },
      { label: "Broadcast · restock", channel: "WA", tone: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-[#4cc38a]" },
    ],
    "Wed 14": [{ label: "Carousel · FAQ", channel: "IG", tone: "bg-brand-50 text-brand-700 dark:bg-brand-400/15 dark:text-brand-300" }],
    "Thu 15": [{ label: "Broadcast · webinar", channel: "WA", tone: "bg-emerald-50 text-emerald-700 dark:bg-emerald-400/10 dark:text-[#4cc38a]" }],
    "Fri 16": [{ label: "Reel · BTS", channel: "IG", tone: "bg-sky-50 text-sky-700 dark:bg-sky-400/10 dark:text-sky-300" }],
  };

  const queue = [
    { label: "Reel · Summer drop", by: "Sara K." },
    { label: "Broadcast · restock", by: "Arjun M." },
    { label: "Carousel · FAQ", by: "Sara K." },
  ];

  return (
    <MockFrame title="app.gtmsip.com/plan-publish" className={className}>
      <div className="relative">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 flex items-start justify-center bg-white/55 pt-16 backdrop-blur-[2px] dark:bg-[#07060F]/55"
        >
          <span className="badge-soon scale-110">Coming soon · in development</span>
        </div>
        <div className="grid gap-3 lg:grid-cols-[1fr_200px]">
          <div className="min-w-0 rounded-xl border border-stone-200 p-2.5 dark:border-[#eef0f5]/[0.08]">
            <p className="flex items-center justify-between pb-2 text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              Content calendar · November
              <Pill>Week</Pill>
            </p>
            <div className="grid grid-cols-2 gap-1.5 sm:grid-cols-5">
              {days.map((day) => (
                <div
                  key={day}
                  className="min-w-0 min-h-[110px] rounded-[8px] bg-stone-50 p-1.5 dark:bg-[#0b0d14]"
                >
                  <p className="font-mono text-[10px] font-medium text-stone-500 dark:text-[#7a8296]">
                    {day}
                  </p>
                  <div className="mt-1.5 space-y-1.5">
                    {(slots[day] ?? []).map((slot) => (
                      <div
                        key={slot.label}
                        className={`rounded-md px-1.5 py-1 text-[10px] font-medium leading-tight ${slot.tone}`}
                      >
                        <span className="block font-mono opacity-75">{slot.channel}</span>
                        {slot.label}
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="rounded-xl border border-stone-200 p-2.5 dark:border-[#eef0f5]/[0.08]">
            <p className="text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              Approval queue
            </p>
            <ul className="mt-2 space-y-2">
              {queue.map((item) => (
                <li
                  key={item.label}
                  className="rounded-[8px] border border-stone-200 bg-white p-2 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]"
                >
                  <p className="truncate text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                    {item.label}
                  </p>
                  <p className="mt-1 flex items-center justify-between gap-1">
                    <span className="text-[10.5px] text-stone-500 dark:text-[#7a8296]">
                      by {item.by}
                    </span>
                    <span className="flex gap-1">
                      <span className="rounded bg-[#111827] px-1.5 py-px text-[10px] font-medium text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]">
                        Approve
                      </span>
                      <span className="rounded border border-stone-200 px-1.5 py-px text-[10px] font-medium text-stone-500 dark:border-[#eef0f5]/[0.12] dark:text-[#a3a9b8]">
                        Reject
                      </span>
                    </span>
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}
