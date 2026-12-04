import { Avatar, ChannelBadge, MockFrame, Pill } from "./common";

/* ------------------------------------------------------------------ */
/* Unified WhatsApp + Instagram inbox with CRM context                 */
/* ------------------------------------------------------------------ */
export function InboxMockup({ className = "" }: { className?: string }) {
  const conversations = [
    {
      name: "Tinkal Kumar",
      channel: "WhatsApp" as const,
      preview: "Can I get the invoice for Order #4821?",
      time: "2m",
      active: true,
      unread: true,
      tone: "brand" as const,
      initials: "TK",
    },
    {
      name: "Bloom Studio",
      channel: "Instagram" as const,
      preview: "Commented “INFO” on Reel · auto-DM sent",
      time: "14m",
      unread: true,
      tone: "violet" as const,
      initials: "BS",
    },
    {
      name: "Neha Iyer",
      channel: "WhatsApp" as const,
      preview: "Thanks, the payment went through!",
      time: "1h",
      tone: "amber" as const,
      initials: "NI",
    },
    {
      name: "Babita",
      channel: "Instagram" as const,
      preview: "Is the workshop recording available?",
      time: "3h",
      tone: "sky" as const,
      initials: "BA",
    },
    {
      name: "Kabir Malhotra",
      channel: "WhatsApp" as const,
      preview: "Template: order_update_v2 · delivered",
      time: "5h",
      tone: "rose" as const,
      initials: "KM",
    },
  ];

  return (
    <MockFrame title="app.gtmsip.com/inbox" className={className} bare>
      <div className="grid grid-cols-1 sm:grid-cols-[210px_1fr] lg:grid-cols-[210px_1fr_200px]">
        {/* Conversation list */}
        <aside
          aria-label="Demo conversation list"
          className="border-b border-stone-200 sm:border-b-0 sm:border-r dark:border-[#eef0f5]/[0.08]"
        >
          <div className="flex items-center justify-between px-3 py-2.5">
            <span className="text-xs font-medium tabular-nums text-stone-600 dark:text-[#a3a9b8]">
              Inbox · 38 open
            </span>
            <Pill tone="green">All</Pill>
          </div>
          <ul className="space-y-0.5 pb-2">
            {conversations.map((c) => (
              <li
                key={c.name}
                className={`flex cursor-default items-start gap-2 px-3 py-2 transition-colors ${c.active
                  ? "bg-stone-100 dark:bg-[#1a1e28]"
                  : "hover:bg-stone-50 dark:hover:bg-white/[0.03]"
                  }`}
              >
                <Avatar initials={c.initials} tone={c.tone} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center justify-between gap-1.5">
                    <span className="flex items-center gap-1.5 truncate text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                      {c.name}
                      <ChannelBadge channel={c.channel} />
                    </span>
                    <span className="shrink-0 font-mono text-[10px] tabular-nums text-stone-500 dark:text-[#7a8296]">
                      {c.time}
                    </span>
                  </span>
                  <span className="mt-0.5 block truncate text-[11px] text-stone-500 dark:text-[#7a8296]">
                    {c.preview}
                  </span>
                </span>
                {c.unread && (
                  <>
                    <span
                      aria-hidden="true"
                      className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-brand-500"
                    />
                    <span className="sr-only">Unread</span>
                  </>
                )}
              </li>
            ))}
          </ul>
        </aside>

        {/* Thread */}
        <section
          aria-label="Demo conversation thread"
          className="min-w-0 border-b border-stone-200 sm:border-b-0 sm:border-r dark:border-[#eef0f5]/[0.08]"
        >
          <header className="flex flex-wrap items-center justify-between gap-2 border-b border-stone-200 px-4 py-2.5 dark:border-[#eef0f5]/[0.08]">
            <span className="flex min-w-0 items-center gap-2">
              <Avatar initials="TK" size="sm" />
              <span className="min-w-0">
                <span className="block truncate text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                  Tinkal Kumar
                </span>
                <span className="block whitespace-nowrap text-[11px] font-medium tabular-nums text-emerald-600 dark:text-[#4cc38a]">
                  24h window · 19h left
                </span>
              </span>
            </span>
            <span className="flex shrink-0 gap-1.5">
              <Pill>Assign</Pill>
              <Pill tone="green">Resolve</Pill>
            </span>
          </header>

          <div className="space-y-2.5 px-4 py-3.5 text-xs">
            <p className="max-w-[85%] rounded-[10px] rounded-bl-sm bg-stone-100 px-3 py-2 text-stone-800 dark:bg-[#1a1e28] dark:text-[#eef0f5]">
              Hi! Can I get the invoice for Order #4821?
            </p>
            <div className="ml-auto max-w-[85%] rounded-[10px] rounded-br-sm bg-[#111827] px-3 py-2 text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]">
              Absolutely — sending it right now, Tinkal.
              <span className="mt-1 block text-[10px] text-white/70 dark:text-[#0b0d14]/70">
                Priya K. · delivered
              </span>
            </div>

            {/* Payment card inside the thread */}
            <div className="ml-auto max-w-[90%] rounded-[10px] border border-stone-200 bg-white p-2.5 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]">
              <span className="flex items-center justify-between gap-2">
                <span className="flex items-center gap-1.5 text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                  Razorpay Payment Link
                  <Pill tone="green">Paid</Pill>
                </span>
                <span className="font-mono text-[11px] font-medium tabular-nums text-stone-500 dark:text-[#7a8296]">
                  #4821
                </span>
              </span>
              <span className="mt-1 block text-[11px] tabular-nums text-stone-500 dark:text-[#a3a9b8]">
                ₹2,400 · Invoice INV-0912 · synced to deal “Tinkal — Renewal”
              </span>
            </div>

            <p className="max-w-[85%] rounded-[10px] rounded-bl-sm bg-stone-100 px-3 py-2 text-stone-800 dark:bg-[#1a1e28] dark:text-[#eef0f5]">
              Perfect, received it.
            </p>
          </div>

          <div className="flex items-center gap-2 border-t border-stone-200 px-4 py-2.5 dark:border-[#eef0f5]/[0.08]">
            <span className="flex-1 rounded-[8px] border border-stone-200 bg-stone-50 px-3 py-1.5 text-xs text-stone-500 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28] dark:text-[#7a8296]">
              Reply within the 24-hour window
            </span>
            <span className="flex h-7 w-7 items-center justify-center rounded-[8px] bg-[#111827] text-xs font-medium text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]">
              ↑
            </span>
          </div>
        </section>

        {/* CRM panel */}
        <aside
          aria-label="Demo contact panel"
          className="hidden px-3.5 py-3 lg:block"
        >
          <p className="text-xs font-medium text-stone-500 dark:text-[#7a8296]">
            Contact CRM
          </p>
          <p className="mt-2 text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
            Tinkal Kumar
          </p>
          <p className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-[#7a8296]">
            +91 98••• ••210
          </p>
          <div className="mt-2 flex flex-wrap gap-1">
            <Pill tone="green">VIP</Pill>
            <Pill tone="blue">D2C</Pill>
            <Pill>Renewal</Pill>
          </div>
          <dl className="mt-3 space-y-2 text-[11px]">
            <div className="flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-[#7a8296]">Owner</dt>
              <dd className="font-medium text-stone-800 dark:text-[#eef0f5]">
                Priya K.
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-[#7a8296]">Deal</dt>
              <dd className="font-medium text-stone-800 dark:text-[#eef0f5]">
                Renewal · Proposal
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-[#7a8296]">Orders</dt>
              <dd className="font-medium tabular-nums text-stone-800 dark:text-[#eef0f5]">
                3 · last paid
              </dd>
            </div>
            <div className="flex justify-between gap-2">
              <dt className="text-stone-500 dark:text-[#7a8296]">Source</dt>
              <dd className="font-medium text-stone-800 dark:text-[#eef0f5]">
                Instagram comment
              </dd>
            </div>
          </dl>
          <div className="mt-3 rounded-[8px] border border-amber-200/80 bg-amber-50 p-2 text-[11px] leading-snug text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/[0.06] dark:text-amber-300">
            Internal note: asked for GST invoice — attach before 6pm.
          </div>
        </aside>
      </div>
    </MockFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Deal pipeline with payment status                                   */
/* ------------------------------------------------------------------ */
interface PipelineCardItem {
  name: string;
  value: string;
  source: string;
  tone: "brand" | "amber" | "sky" | "violet" | "rose";
  initials: string;
  paid?: boolean;
}

export function PipelineMockup({ className = "" }: { className?: string }) {
  const columns: { stage: string; count: number; cards: PipelineCardItem[] }[] = [
    {
      stage: "New lead",
      count: 6,
      cards: [
        {
          name: "Bloom Studio",
          value: "₹18,500",
          source: "IG comment · INFO",
          tone: "violet" as const,
          initials: "BS",
        },
        {
          name: "Rahul Verma",
          value: "₹7,200",
          source: "WhatsApp inbound",
          tone: "sky" as const,
          initials: "RV",
        },
      ],
    },
    {
      stage: "Qualified",
      count: 4,
      cards: [
        {
          name: "Neha Iyer",
          value: "₹24,000",
          source: "Drip flow · day 3",
          tone: "amber" as const,
          initials: "NI",
        },
      ],
    },
    {
      stage: "Proposal sent",
      count: 3,
      cards: [
        {
          name: "Tinkal Kumar",
          value: "₹42,000",
          source: "Renewal",
          tone: "brand" as const,
          initials: "TK",
          paid: false,
        },
      ],
    },
    {
      stage: "Won",
      count: 2,
      cards: [
        {
          name: "Kabir Malhotra",
          value: "₹15,000",
          source: "Payment link paid",
          tone: "rose" as const,
          initials: "KM",
          paid: true,
        },
      ],
    },
  ];

  return (
    <MockFrame title="app.gtmsip.com/pipeline" className={className}>
      <div className="grid grid-cols-1 gap-2.5 overflow-x-auto sm:grid-cols-2 lg:grid-cols-4">
        {columns.map((col) => (
          <div
            key={col.stage}
            className="rounded-xl border border-stone-200/80 bg-stone-50 p-2.5 dark:border-[#eef0f5]/[0.06] dark:bg-[#0b0d14]"
          >
            <p className="flex items-center justify-between px-1 pb-2 text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              {col.stage}
              <span className="font-mono text-[11px] tabular-nums text-stone-500 dark:text-[#7a8296]">
                {col.count}
              </span>
            </p>
            <ul className="space-y-2">
              {col.cards.map((card) => (
                <li
                  key={card.name}
                  className="rounded-[10px] border border-stone-200 bg-white p-2.5 transition-colors hover:border-stone-300 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28] dark:hover:border-[#eef0f5]/[0.16]"
                >
                  <span className="flex items-center gap-2">
                    <Avatar initials={card.initials} tone={card.tone} size="sm" />
                    <span className="truncate text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                      {card.name}
                    </span>
                  </span>
                  <span className="mt-2 flex items-center justify-between gap-1">
                    <span className="font-mono text-xs font-medium tabular-nums text-stone-800 dark:text-[#eef0f5]">
                      {card.value}
                    </span>
                    {card.paid && <Pill tone="green">Paid</Pill>}
                  </span>
                  <span className="mt-1 block truncate text-[11px] text-stone-500 dark:text-[#7a8296]">
                    {card.source}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <p className="mt-3 text-xs text-stone-500 dark:text-[#7a8296]">
        Sample deal “Tinkal Kumar — Renewal” · Razorpay link status: viewed
      </p>
    </MockFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Analytics + Meta ads attribution                                   */
/* ------------------------------------------------------------------ */
export function AnalyticsMockup({ className = "" }: { className?: string }) {
  const bars = [42, 58, 35, 72, 64, 88, 76];
  const peak = Math.max(...bars);
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const rows = [
    {
      campaign: "Monsoon Sale · Reel",
      comments: "214",
      dms: "38",
      leads: "17",
      status: "Active",
    },
    {
      campaign: "Webinar Promo · Feed",
      comments: "96",
      dms: "21",
      leads: "11",
      status: "Active",
    },
    {
      campaign: "Always-on · Boost",
      comments: "58",
      dms: "9",
      leads: "4",
      status: "Ended",
    },
  ];

  return (
    <MockFrame title="app.gtmsip.com/analytics" className={className}>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-2.5">
        {[
          { label: "Avg. first response", value: "1m 12s" },
          { label: "Resolved today", value: "27" },
          { label: "Open backlog", value: "38" },
        ].map((kpi) => (
          <div
            key={kpi.label}
            className="rounded-xl border border-stone-200 bg-stone-50 p-3 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]"
          >
            <p className="text-[11px] text-stone-500 dark:text-[#7a8296]">
              {kpi.label}
            </p>
            <p className="mt-1 text-xl font-medium tabular-nums text-stone-900 dark:text-[#eef0f5]">
              {kpi.value}
            </p>
          </div>
        ))}
      </div>

      <div className="mt-3 rounded-xl border border-stone-200 p-3 dark:border-[#eef0f5]/[0.08]">
        <p className="text-xs font-medium text-stone-500 dark:text-[#7a8296]">
          Sample metric trend · illustrative week
        </p>
        <div
          className="relative mt-3 flex h-24 items-end gap-2 border-b border-stone-200/80 pb-1 dark:border-[#eef0f5]/[0.08]"
          role="img"
          aria-label="Bar chart of demo conversation volume Monday through Sunday"
        >
          {bars.map((value, index) => {
            const isPeak = value === peak;
            return (
              <div key={days[index]} className="flex h-full flex-1 flex-col items-center gap-1.5">
                <div className="flex w-full flex-1 items-end">
                  <div
                    className={`w-full rounded-t-[4px] ${
                      isPeak
                        ? "bg-brand-600 dark:bg-brand-500"
                        : "bg-stone-300 dark:bg-[#2a3040]"
                    }`}
                    style={{ height: `${value}%` }}
                  />
                </div>
                <span className="font-mono text-[10px] text-stone-500 dark:text-[#7a8296]">
                  {days[index]}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div className="mt-3 overflow-x-auto rounded-xl border border-stone-200 dark:border-[#eef0f5]/[0.08]">
        <table className="w-full min-w-[340px] text-left text-xs">
          <caption className="sr-only">Demo Meta ads attribution table</caption>
          <thead className="bg-stone-50 text-stone-500 dark:bg-[#1a1e28] dark:text-[#7a8296]">
            <tr>
              <th scope="col" className="px-3 py-2 font-medium">
                Campaign
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                Comments
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                DM leads
              </th>
              <th scope="col" className="px-3 py-2 text-right font-medium">
                CRM leads
              </th>
              <th scope="col" className="px-3 py-2 font-medium">
                Status
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-stone-600 dark:divide-[#eef0f5]/[0.06] dark:text-[#a3a9b8]">
            {rows.map((row) => (
              <tr key={row.campaign}>
                <td className="px-3 py-2 font-medium text-stone-900 dark:text-[#eef0f5]">
                  {row.campaign}
                </td>
                <td className="px-3 py-2 text-right font-mono tabular-nums">{row.comments}</td>
                <td className="px-3 py-2 text-right font-mono tabular-nums">{row.dms}</td>
                <td className="px-3 py-2 text-right font-mono tabular-nums">{row.leads}</td>
                <td className="px-3 py-2">
                  <Pill tone={row.status === "Active" ? "green" : "neutral"}>
                    {row.status}
                  </Pill>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-2.5 text-[11px] text-stone-500 dark:text-[#7a8296]">
        Ad metrics shown only for accounts you connect and authorize.
      </p>
    </MockFrame>
  );
}
