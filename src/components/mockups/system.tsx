import { Avatar, MockFrame, Pill } from "./common";
import { InfoDisclosure } from "../ui";
import { CheckIcon } from "../icons";

/* ------------------------------------------------------------------ */
/* Teams, roles & multi-brand workspaces                               */
/* ------------------------------------------------------------------ */
export function TeamMockup({ className = "" }: { className?: string }) {
  const members = [
    { name: "Priya Kapoor", email: "priya@bloomstudio.example", role: "Owner", tone: "brand" as const, initials: "PK", status: "Active" },
    { name: "Arjun Mehta", email: "arjun@bloomstudio.example", role: "Admin", tone: "sky" as const, initials: "AM", status: "Active" },
    { name: "Sara Khan", email: "sara@bloomstudio.example", role: "Agent", tone: "violet" as const, initials: "SK", status: "Active" },
    { name: "Tom Dsouza", email: "tom@bloomstudio.example", role: "Agent", tone: "amber" as const, initials: "TD", status: "Invited" },
  ];

  return (
    <MockFrame title="app.gtmsip.com/team" className={className}>
      <div className="grid gap-3 lg:grid-cols-[1fr_210px]">
        <div className="min-w-0 rounded-xl border border-stone-200 dark:border-[#eef0f5]/[0.08]">
          <div className="flex items-center justify-between border-b border-stone-200 px-3 py-2.5 dark:border-[#eef0f5]/[0.08]">
            <span className="text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
              Members · Bloom Studio workspace
            </span>
            <Pill tone="green">+ Invite</Pill>
          </div>
          <ul className="divide-y divide-stone-100 dark:divide-[#eef0f5]/[0.06]">
            {members.map((m) => (
              <li
                key={m.email}
                className="flex items-center gap-2.5 px-3 py-2.5"
              >
                <Avatar initials={m.initials} tone={m.tone} size="sm" />
                <span className="min-w-0 flex-1">
                  <span className="block truncate text-xs font-medium text-stone-900 dark:text-[#eef0f5]">
                    {m.name}
                  </span>
                  <span className="block truncate text-[11px] text-stone-500 dark:text-[#7a8296]">
                    {m.email}
                  </span>
                </span>
                <Pill tone={m.role === "Owner" ? "green" : m.role === "Admin" ? "blue" : "neutral"}>
                  {m.role}
                </Pill>
                <span className="inline-flex w-14 items-center justify-end gap-1.5 text-[11px] font-medium tabular-nums text-stone-600 dark:text-[#a3a9b8]">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      m.status === "Active" ? "bg-emerald-500" : "bg-amber-400"
                    }`}
                    aria-hidden="true"
                  />
                  {m.status}
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 space-y-2.5">
          <div className="rounded-xl border border-stone-200 p-3 dark:border-[#eef0f5]/[0.08]">
            <p className="text-xs font-medium text-stone-500 dark:text-[#7a8296]">
              Workspaces
            </p>
            <ul className="mt-2 space-y-1">
              {[
                { name: "Bloom Studio", active: true },
                { name: "Northwind Agency", active: false },
                { name: "EduWebinar", active: false },
              ].map((w) => (
                <li
                  key={w.name}
                  className={`flex items-center justify-between rounded-[8px] px-2.5 py-1.5 text-xs font-medium ${
                    w.active
                      ? "bg-stone-100 text-stone-900 dark:bg-[#1a1e28] dark:text-[#eef0f5]"
                      : "text-stone-500 dark:text-[#7a8296]"
                  }`}
                >
                  {w.name}
                  {w.active && <span className="font-mono text-[10px] text-stone-500 dark:text-[#a3a9b8]">active</span>}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-xl border border-stone-200 p-3 dark:border-[#eef0f5]/[0.08]">
            <p className="text-xs font-medium text-stone-500 dark:text-[#7a8296]">
              Assignment
            </p>
            <p className="mt-2 flex items-center gap-2 text-xs font-medium text-stone-800 dark:text-[#eef0f5]">
              <Avatar initials="RV" tone="sky" size="sm" />
              Rahul Verma → Sara K.
            </p>
            <p className="mt-1.5 text-[11px] text-stone-500 dark:text-[#7a8296]">
              Rule: tag “support” · round-robin
            </p>
          </div>

          <div className="rounded-xl border border-stone-200 bg-stone-50/70 p-3 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]/60">
            <p className="flex items-center justify-between gap-1.5 text-xs font-medium text-stone-800 dark:text-[#eef0f5]">
              Brand approvals
              <span className="badge-soon">Planned</span>
            </p>
            <p className="mt-1 text-[11px] leading-relaxed text-stone-500 dark:text-[#a3a9b8]">
              Client approver signs off on replies &amp; posts before send.
            </p>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Webhooks, API & MCP                                                 */
/* ------------------------------------------------------------------ */
export function IntegrationsMockup({ className = "" }: { className?: string }) {
  const events = [
    { name: "message.received", code: "200", tone: "green" as const, time: "12:04:11" },
    { name: "lead.created", code: "200", tone: "green" as const, time: "12:04:09" },
    { name: "payment.paid", code: "200", tone: "green" as const, time: "11:58:47" },
    { name: "deal.stage_changed", code: "retry", tone: "amber" as const, time: "11:57:02" },
    { name: "message.delivered", code: "200", tone: "green" as const, time: "11:55:30" },
  ];

  return (
    <MockFrame title="app.gtmsip.com/developers" className={className}>
      <div className="grid gap-3 lg:grid-cols-2">
        <div className="min-w-0 rounded-xl border border-stone-200 p-3 dark:border-[#eef0f5]/[0.08]">
          <p className="flex flex-wrap items-center justify-between gap-1 text-xs font-medium text-stone-600 dark:text-[#a3a9b8]">
            <span>Webhook deliveries</span>
            <Pill>Illustrative log</Pill>
          </p>
          <ul className="mt-2.5 space-y-1.5">
            {events.map((event) => (
              <li
                key={event.name + event.time}
                className="flex items-center justify-between gap-2 rounded-[8px] bg-stone-50 px-2.5 py-1.5 dark:bg-[#1a1e28]"
              >
                <span className="flex items-center gap-2">
                  <span
                    className={`h-1.5 w-1.5 rounded-full ${
                      event.tone === "green" ? "bg-emerald-500" : "bg-amber-400"
                    }`}
                  />
                  <span className="font-mono text-[11px] font-medium text-stone-800 dark:text-[#eef0f5]">
                    {event.name}
                  </span>
                </span>
                <span className="flex items-center gap-2 font-mono text-[11px] tabular-nums text-stone-500 dark:text-[#7a8296]">
                  {event.time}
                  <span
                    className={
                      event.code === "200"
                        ? "text-emerald-600 dark:text-[#4cc38a]"
                        : "text-amber-600 dark:text-amber-300"
                    }
                  >
                    {event.code}
                  </span>
                </span>
              </li>
            ))}
          </ul>
        </div>

        <div className="min-w-0 space-y-2.5">
          <pre className="overflow-x-auto rounded-xl border border-stone-800 bg-[#0b0d14] p-3 text-[11px] leading-relaxed text-[#eef0f5]/90 dark:border-[#eef0f5]/[0.08]">
            <code>{`POST /your-endpoint
X-GTMSip-Signature: sha256=8f2a…

{
  "event": "payment.paid",
  "workspace": "bloom-studio",
  "data": {
    "deal_id": "deal_4821",
    "contact": "Aarav Sharma",
    "amount": 2400,
    "currency": "INR"
  }
}`}</code>
          </pre>
          <div className="flex flex-wrap items-center gap-2">
            <Pill>API key · gtmsip_sample_••••8f2a</Pill>
            <Pill tone="blue">MCP preview · assistant</Pill>
            <Pill tone="green">HMAC-signed payload</Pill>
          </div>
        </div>
      </div>
    </MockFrame>
  );
}

/* ------------------------------------------------------------------ */
/* Business Finder: Google Maps Places API + Firecrawl scraper        */
/* ------------------------------------------------------------------ */
export function ScraperMockup({ className = "" }: { className?: string }) {
  const niches = ["Dentists", "Real Estate Agents", "Gyms & Fitness", "Digital Agencies"];

  return (
    <MockFrame title="app.gtmsip.com/business-finder" className={className}>
      <div className="space-y-3">
        {/* Module Header */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-[13px] font-medium text-stone-900 dark:text-[#eef0f5]">
              Business Finder
            </p>
            <p className="text-xs text-stone-500 dark:text-[#a3a9b8]">
              Official Google Places API (New) directory search &amp; Firecrawl web scraper
            </p>
          </div>
          <Pill tone="green">Saved prospects · 28</Pill>
        </div>

        {/* Source tabs */}
        <div className="flex flex-wrap items-center gap-2 border-b border-stone-200 pb-2.5 dark:border-[#eef0f5]/[0.08]">
          <span className="inline-flex h-8 items-center gap-1.5 rounded-[8px] bg-[#111827] px-2.5 text-xs font-medium text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]">
            Google Maps
            <span className="rounded bg-white/15 px-1.5 py-px font-mono text-[10px] dark:bg-[#0b0d14]/10">
              Directory
            </span>
          </span>
          <span className="inline-flex h-8 items-center gap-1.5 rounded-[8px] border border-stone-200 bg-stone-50 px-2.5 text-xs font-medium text-stone-600 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28] dark:text-[#a3a9b8]">
            Web Scraper
            <span className="rounded bg-stone-200/70 px-1.5 py-px font-mono text-[10px] text-stone-600 dark:bg-white/10 dark:text-[#a3a9b8]">
              Firecrawl
            </span>
          </span>
        </div>

        {/* Compliance & Messaging Notice */}
        <InfoDisclosure
          compact
          label="Compliance notice"
          summary='Directory contacts start as "unconfirmed" until opt-in'
        >
          <p className="text-[11px] leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
            Business details found online in public directories do not constitute opt-in consent under Meta policies or telecommunication regulations. Found contacts enter with consent status{" "}
            <code className="rounded bg-stone-100 px-1 font-mono text-[10px] text-stone-800 dark:bg-[#1a1e28] dark:text-[#eef0f5]">
              &quot;unconfirmed&quot;
            </code>{" "}
            and outbound WhatsApp marketing stays blocked until opt-in is confirmed.
          </p>
        </InfoDisclosure>

        {/* Query controls */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
          {[
            { label: "Business niche", value: "Dentists, Gyms" },
            { label: "Target city", value: "Austin, TX" },
            { label: "Radius", value: "15 km" },
            { label: "Max leads", value: "10" },
          ].map((field) => (
            <div
              key={field.label}
              className="min-w-0 rounded-[10px] border border-stone-200 bg-stone-50 px-2.5 py-2 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28]"
            >
              <p className="truncate text-[11px] font-normal text-stone-500 dark:text-[#7a8296]">
                {field.label}
              </p>
              <p className="mt-0.5 truncate text-xs font-medium tabular-nums text-stone-900 dark:text-[#eef0f5]">
                {field.value}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Niches & Enrichment row */}
        <div className="flex flex-wrap items-center justify-between gap-2 pt-0.5">
          <div className="flex flex-wrap items-center gap-1.5">
            {niches.map((niche) => (
              <span
                key={niche}
                className="rounded-md border border-stone-200 bg-stone-50 px-2 py-1 text-[11px] font-medium text-stone-600 dark:border-[#eef0f5]/[0.08] dark:bg-[#1a1e28] dark:text-[#a3a9b8]"
              >
                {niche}
              </span>
            ))}
          </div>
          <span className="inline-flex h-8 shrink-0 items-center rounded-[8px] bg-[#111827] px-3 text-xs font-medium text-white dark:bg-[#eef0f5] dark:text-[#0b0d14]">
            Find businesses
          </span>
        </div>

        <p className="flex items-center gap-2 border-t border-stone-200/80 pt-2.5 text-xs text-stone-600 dark:border-[#eef0f5]/[0.08] dark:text-[#a3a9b8]">
          <CheckIcon size={14} className="shrink-0 text-stone-500 dark:text-[#7a8296]" />
          <span>Enrich websites for business emails (via Firecrawl) · Syncs to Google Sheets &amp; CRM</span>
        </p>
      </div>
    </MockFrame>
  );
}
