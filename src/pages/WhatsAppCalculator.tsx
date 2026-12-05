import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { Breadcrumbs } from "../components/Breadcrumbs";
import { CtaBand, InfoDisclosure, PageHeader } from "../components/ui";
import { CheckIcon, InfoIcon } from "../components/icons";
import {
  buildBreadcrumbsSchema,
  buildFaqSchema,
  usePageMeta,
} from "../lib/seo";
import {
  calculateWhatsAppCosts,
  DEFAULT_CALCULATOR_INPUT,
  formatCurrencyAmount,
  WHATSAPP_PRICING_DATA,
  type CategoryEstimateBreakdown,
  type WhatsAppCalculatorInput,
} from "../lib/whatsappCalculator";

const FAQ_ITEMS = [
  {
    question:
      "Does being inside the 24-hour customer service window make all Service messages free?",
    answer:
      "No. Effective October 1, 2026, Meta resumed charging for Service messages after a monthly free allowance of 1,000 delivered Service messages per business phone number. You still need an open 24-hour customer service window to send non-template Service replies, and unused free messages do not roll over across months.",
  },
  {
    question:
      "What is the difference between the 24-hour CSW and a Free Entry Point (FEP) window?",
    answer:
      "A standard 24-hour Customer Service Window opens whenever a user messages or calls your business and allows non-template Service replies. A Free Entry Point window opens only when a user messages from an Ad that Clicks to WhatsApp (Android or iOS app; desktop and web are excluded) or a Facebook Page CTA button and you reply inside the initial 24-hour window. The resulting FEP window lasts up to 7 days and exempts Marketing, Utility, Authentication, and Service messages (Meta Business Agent stays billed).",
  },
  {
    question:
      "Are Utility templates inside an open 24-hour customer service window still free?",
    answer:
      "No. Per Meta's developer pricing documentation effective October 1, 2026, Utility messages sent inside an open customer service window changed from free_customer_service to regular billing. They are only uncharged when delivered inside an active Free Entry Point window.",
  },
  {
    question:
      "How does Meta Business Agent pricing work compared to the other four categories?",
    answer:
      "Introduced July 1, 2026, Meta Business Agent is billed per delivered message based on input and output token consumption at a global USD rate of $2.00 per 1 million tokens (cache tokens are free; typical responses use 20,000–25,000 tokens, or roughly 4–5 cents USD). It does not receive volume tier discounts and remains billed even inside Free Entry Point windows.",
  },
];

const CALCULATOR_SCHEMA = {
  "@context": "https://schema.org",
  "@type": "WebApplication",
  name: "GTMSip WhatsApp Window & Meta Cloud API Cost Calculator",
  url: "https://gtmsip.com/tools/whatsapp-window-calculator",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Any",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "USD",
  },
  description:
    "Public client-side Meta WhatsApp Business Platform pricing estimator across 47 recipient markets and 16 billing currencies.",
};

function parseNonNegInt(value: string): number {
  const n = Number.parseInt(value.replace(/[^\d]/g, ""), 10);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

function parseNonNegFloat(value: string): number {
  const n = Number.parseFloat(value);
  return Number.isFinite(n) && n >= 0 ? n : 0;
}

export default function WhatsAppCalculator() {
  usePageMeta({
    title: "WhatsApp Window & Meta Cloud API Cost Calculator",
    description:
      "Calculate WhatsApp Business Platform costs across 47 markets and 16 currencies using Meta's official Oct 2026 rates, 1,000 free monthly Service messages, FEP windows, and volume tiers.",
    canonicalUrl: "/tools/whatsapp-window-calculator",
    jsonLd: [
      CALCULATOR_SCHEMA,
      buildBreadcrumbsSchema([
        { name: "Pricing", path: "/pricing" },
        {
          name: "WhatsApp Cost Calculator",
          path: "/tools/whatsapp-window-calculator",
        },
      ]),
      buildFaqSchema(FAQ_ITEMS),
    ],
  });

  const [input, setInput] = useState<WhatsAppCalculatorInput>(
    DEFAULT_CALCULATOR_INPUT,
  );

  const result = useMemo(() => calculateWhatsAppCosts(input), [input]);

  const namedMarkets = useMemo(
    () => WHATSAPP_PRICING_DATA.markets.filter((m) => m.group === "country"),
    [],
  );
  const regionalMarkets = useMemo(
    () => WHATSAPP_PRICING_DATA.markets.filter((m) => m.group === "regional"),
    [],
  );

  const selectedListRates =
    WHATSAPP_PRICING_DATA.listRates[result.currencyMeta.code][
      result.marketMeta.name
    ];
  const hasAuthInternational =
    selectedListRates.authenticationInternational !== null;

  const updateCategoryField = (
    cat: "marketing" | "utility" | "authentication" | "service",
    field: "total" | "fepExempt",
    raw: number,
  ) => {
    setInput((prev) => {
      const current = prev.categories[cat];
      const nextTotal = field === "total" ? Math.max(0, raw) : current.total;
      const nextFep =
        field === "fepExempt"
          ? Math.min(nextTotal, Math.max(0, raw))
          : Math.min(nextTotal, current.fepExempt);
      return {
        ...prev,
        categories: {
          ...prev.categories,
          [cat]: {
            total: nextTotal,
            fepExempt: nextFep,
          },
        },
      };
    });
  };

  const applyPreset = (
    preset:
      | "service_under"
      | "service_over"
      | "fep_ctwa"
      | "us_tiers"
      | "reset",
  ) => {
    if (preset === "reset") {
      setInput(DEFAULT_CALCULATOR_INPUT);
      return;
    }
    if (preset === "service_under") {
      setInput((prev) => ({
        ...prev,
        market: "India",
        currency: "INR",
        phoneNumbers: 1,
        categories: {
          marketing: { total: 0, fepExempt: 0 },
          utility: { total: 0, fepExempt: 0 },
          authentication: { total: 0, fepExempt: 0 },
          service: { total: 850, fepExempt: 0 },
        },
      }));
      return;
    }
    if (preset === "service_over") {
      setInput((prev) => ({
        ...prev,
        market: "India",
        currency: "INR",
        phoneNumbers: 1,
        categories: {
          marketing: { total: 1000, fepExempt: 0 },
          utility: { total: 500, fepExempt: 0 },
          authentication: { total: 200, fepExempt: 0 },
          service: { total: 2500, fepExempt: 0 },
        },
      }));
      return;
    }
    if (preset === "fep_ctwa") {
      setInput((prev) => ({
        ...prev,
        market: "India",
        currency: "USD",
        phoneNumbers: 1,
        categories: {
          marketing: { total: 4000, fepExempt: 2500 },
          utility: { total: 2000, fepExempt: 1200 },
          authentication: { total: 500, fepExempt: 0 },
          service: { total: 1800, fepExempt: 800 },
        },
      }));
      return;
    }
    setInput((prev) => ({
      ...prev,
      market: "North America",
      currency: "USD",
      phoneNumbers: 2,
      applyVolumeTiers: true,
      categories: {
        marketing: { total: 10000, fepExempt: 0 },
        utility: { total: 250000, fepExempt: 0 },
        authentication: { total: 150000, fepExempt: 0 },
        service: { total: 4500, fepExempt: 0 },
      },
    }));
  };

  const fmt = (amount: number, decimals?: number) =>
    formatCurrencyAmount(amount, result.currencyMeta.code, decimals);

  const categoryConfigs: Array<{
    key: "marketing" | "utility" | "authentication" | "service";
    title: string;
    subtitle: string;
    rateLabel: string;
    breakdown: CategoryEstimateBreakdown;
  }> = [
    {
      key: "marketing",
      title: "1. Marketing",
      subtitle: "Template · Promotions, offers, cart reminders & newsletters",
      rateLabel: fmt(selectedListRates.marketing, 4),
      breakdown: result.categories.marketing,
    },
    {
      key: "utility",
      title: "2. Utility",
      subtitle:
        "Template · Order updates & alerts (billed even inside 24h CSW since Oct 1, 2026)",
      rateLabel: fmt(selectedListRates.utility, 4),
      breakdown: result.categories.utility,
    },
    {
      key: "authentication",
      title:
        result.authInternationalApplied
          ? "3. Authentication (International)"
          : "3. Authentication",
      subtitle: "Template · OTPs, login verification & identity checks",
      rateLabel: fmt(result.categories.authentication.listUnitRate, 4),
      breakdown: result.categories.authentication,
    },
    {
      key: "service",
      title: "4. Service",
      subtitle:
        "Non-template inside 24h CSW · First 1,000 non-FEP msgs/mo per phone number free",
      rateLabel: fmt(selectedListRates.service, 4),
      breakdown: result.categories.service,
    },
  ];

  return (
    <>
      <Breadcrumbs
        items={[
          { name: "Pricing", path: "/pricing" },
          {
            name: "WhatsApp Cost Calculator",
            path: "/tools/whatsapp-window-calculator",
          },
        ]}
      />

      <PageHeader
        eyebrow="Free WhatsApp Pricing Tool · No login required"
        title="WhatsApp Window & Meta Cloud API Cost Calculator"
        description="Estimate monthly WhatsApp Business Platform charges across all 47 Meta pricing markets and 16 billing currencies — including the 1,000/month free Service allowance per phone number, qualifying Free Entry Point (FEP) windows, and Utility/Authentication volume tiers."
      >
        <a
          href="#calculator"
          className="btn-primary"
        >
          Configure volumes
        </a>
        <a
          href={WHATSAPP_PRICING_DATA.sourceUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-secondary"
        >
          Meta official rate docs
        </a>
      </PageHeader>

      {/* Provenance & live policy notice */}
      <section className="border-b border-stone-200 bg-stone-50/70 py-5 dark:border-[#eef0f5]/[0.08] dark:bg-[#0f101a]">
        <div className="container-x">
          <div className="flex flex-col gap-3 rounded-2xl border border-stone-200 bg-white p-4 sm:flex-row sm:items-start sm:justify-between sm:p-5 dark:border-[#eef0f5]/[0.08] dark:bg-[#11121c]">
            <div className="flex items-start gap-3">
              <InfoIcon
                size={18}
                className="mt-0.5 shrink-0 text-stone-600 dark:text-[#8b93a8]"
              />
              <div className="space-y-1 text-xs leading-relaxed text-stone-600 sm:text-[13px] dark:text-[#a3a9b8]">
                <p className="font-medium text-stone-900 dark:text-[#eef0f5]">
                  Estimate based on Meta’s official rates, effective{" "}
                  <time dateTime={WHATSAPP_PRICING_DATA.rateCardEffectiveDate}>
                    October 1, 2026
                  </time>{" "}
                  and verified{" "}
                  <time dateTime={WHATSAPP_PRICING_DATA.lastVerifiedDate}>
                    December 5, 2026
                  </time>
                  . Excludes provider markups and taxes unless selected.
                </p>
                <p>
                  Actual charges depend on Meta’s current pricing rules, your{" "}
                  <span className="font-mono text-[11px] text-stone-800 dark:text-[#d7dce8]">
                    Billing Hub
                  </span>{" "}
                  currency, Messaging account timezone, and phone number configuration.{" "}
                  <a
                    href={WHATSAPP_PRICING_DATA.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-stone-400 underline-offset-2 hover:text-stone-950 dark:hover:text-white"
                  >
                    Meta Developer Pricing Docs
                  </a>{" "}
                  ·{" "}
                  <a
                    href={WHATSAPP_PRICING_DATA.secondarySources.platformPricingPage}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-stone-400 underline-offset-2 hover:text-stone-950 dark:hover:text-white"
                  >
                    WhatsApp Business Pricing Overview
                  </a>{" "}
                  ·{" "}
                  <a
                    href={WHATSAPP_PRICING_DATA.secondarySources.volumeTiersDoc}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline decoration-stone-400 underline-offset-2 hover:text-stone-950 dark:hover:text-white"
                  >
                    Volume Tiers Rules
                  </a>
                </p>
              </div>
            </div>
            <span className="inline-flex shrink-0 items-center self-start rounded-full border border-stone-200 bg-stone-50 px-2.5 py-1 font-mono text-[11px] text-stone-700 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#a3a9b8]">
              47 markets · 16 currencies · 5 categories
            </span>
          </div>
        </div>
      </section>

      {/* Main interactive calculator */}
      <section
        id="calculator"
        className="section scroll-mt-24"
        aria-labelledby="calculator-heading"
      >
        <div className="container-x">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <span className="eyebrow">Interactive estimator</span>
              <h2
                id="calculator-heading"
                className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl"
              >
                Model monthly message costs &amp; free windows
              </h2>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="font-mono text-[11px] text-stone-500 dark:text-[#7a8296]">
                Scenarios:
              </span>
              <button
                type="button"
                onClick={() => applyPreset("service_under")}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-[#eef0f5]/[0.1] dark:bg-[#141522] dark:text-[#d0d5e2] dark:hover:bg-[#1a1c2d]"
              >
                &le;1k Service (Free)
              </button>
              <button
                type="button"
                onClick={() => applyPreset("service_over")}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-[#eef0f5]/[0.1] dark:bg-[#141522] dark:text-[#d0d5e2] dark:hover:bg-[#1a1c2d]"
              >
                &gt;1k Service (2,500)
              </button>
              <button
                type="button"
                onClick={() => applyPreset("fep_ctwa")}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-[#eef0f5]/[0.1] dark:bg-[#141522] dark:text-[#d0d5e2] dark:hover:bg-[#1a1c2d]"
              >
                CTWA FEP Window
              </button>
              <button
                type="button"
                onClick={() => applyPreset("us_tiers")}
                className="rounded-lg border border-stone-200 bg-white px-2.5 py-1 text-xs font-medium text-stone-700 transition-colors hover:border-stone-300 hover:bg-stone-50 dark:border-[#eef0f5]/[0.1] dark:bg-[#141522] dark:text-[#d0d5e2] dark:hover:bg-[#1a1c2d]"
              >
                US High-Volume Tiers
              </button>
              <button
                type="button"
                onClick={() => applyPreset("reset")}
                className="rounded-lg px-2 py-1 text-xs font-medium text-stone-500 underline-offset-2 hover:text-stone-900 hover:underline dark:text-[#8b93a8] dark:hover:text-white"
              >
                Reset
              </button>
            </div>
          </div>

          <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
            {/* Left column: Configuration */}
            <div className="space-y-6">
              {/* Market, Currency & Phone numbers */}
              <div className="card p-5 sm:p-6">
                <h3 className="text-base font-medium text-stone-900 dark:text-[#eef0f5]">
                  Recipient market, currency &amp; phone numbers
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-[#8b93a8]">
                  Meta determines per-message rates from the recipient phone number’s country
                  calling code, billed in your Messaging account currency.
                </p>

                <div className="mt-4 grid gap-4 sm:grid-cols-3">
                  <div className="sm:col-span-1">
                    <label
                      htmlFor="calc-market"
                      className="block text-xs font-medium text-stone-700 dark:text-[#c7ccd8]"
                    >
                      Recipient market
                    </label>
                    <select
                      id="calc-market"
                      value={result.marketMeta.name}
                      onChange={(e) =>
                        setInput((prev) => ({ ...prev, market: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5] dark:focus:border-[#eef0f5]/40"
                    >
                      <optgroup label="Named Markets (39)">
                        {namedMarkets.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name} ({m.callingCodeHint})
                          </option>
                        ))}
                      </optgroup>
                      <optgroup label="Regional Rate Groups (8)">
                        {regionalMarkets.map((m) => (
                          <option key={m.id} value={m.name}>
                            {m.name}
                          </option>
                        ))}
                      </optgroup>
                    </select>
                    <p className="mt-1.5 text-[11px] text-stone-500 dark:text-[#7a8296]">
                      {result.marketMeta.callingCodeHint}
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-currency"
                      className="block text-xs font-medium text-stone-700 dark:text-[#c7ccd8]"
                    >
                      Display &amp; billing currency
                    </label>
                    <select
                      id="calc-currency"
                      value={result.currencyMeta.code}
                      onChange={(e) =>
                        setInput((prev) => ({ ...prev, currency: e.target.value }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm text-stone-900 focus:border-stone-900 focus:outline-none dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5] dark:focus:border-[#eef0f5]/40"
                    >
                      {WHATSAPP_PRICING_DATA.currencies.map((c) => (
                        <option key={c.code} value={c.code}>
                          {c.code} ({c.symbol.trim()})
                        </option>
                      ))}
                    </select>
                    <p className="mt-1.5 text-[11px] text-stone-500 dark:text-[#7a8296]">
                      Independent of recipient market
                    </p>
                  </div>

                  <div>
                    <label
                      htmlFor="calc-phone-numbers"
                      className="block text-xs font-medium text-stone-700 dark:text-[#c7ccd8]"
                    >
                      Business phone numbers
                    </label>
                    <input
                      id="calc-phone-numbers"
                      type="number"
                      min={1}
                      max={1000}
                      step={1}
                      value={input.phoneNumbers}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          phoneNumbers: Math.max(1, parseNonNegInt(e.target.value)),
                        }))
                      }
                      className="mt-1.5 w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm tabular-nums text-stone-900 focus:border-stone-900 focus:outline-none dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5] dark:focus:border-[#eef0f5]/40"
                    />
                    <p className="mt-1.5 font-mono text-[11px] text-stone-500 dark:text-[#7a8296]">
                      Free Service: {result.monthlyServiceAllowanceTotal.toLocaleString()}/mo
                    </p>
                  </div>
                </div>
              </div>

              {/* Core 4 Per-Message Categories */}
              <div className="card p-5 sm:p-6">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                  <div>
                    <h3 className="text-base font-medium text-stone-900 dark:text-[#eef0f5]">
                      Monthly delivered messages by category
                    </h3>
                    <p className="mt-1 text-xs text-stone-500 dark:text-[#8b93a8]">
                      Enter delivered message volume and any subset sent inside a qualifying
                      up-to-7-day Free Entry Point (FEP) window.
                    </p>
                  </div>
                </div>

                <div className="mt-5 space-y-4">
                  {categoryConfigs.map((cfg) => {
                    const catInput = input.categories[cfg.key];
                    return (
                      <div
                        key={cfg.key}
                        className="rounded-xl border border-stone-200 bg-stone-50/60 p-4 dark:border-[#eef0f5]/[0.08] dark:bg-[#0b0d14]/70"
                      >
                        <div className="flex flex-wrap items-start justify-between gap-2">
                          <div>
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="text-sm font-medium text-stone-900 dark:text-[#eef0f5]">
                                {cfg.title}
                              </span>
                              <span className="rounded-md border border-stone-200 bg-white px-2 py-0.5 font-mono text-[11px] tabular-nums text-stone-700 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#d0d5e2]">
                                List rate: {cfg.rateLabel}
                              </span>
                            </div>
                            <p className="mt-0.5 text-xs text-stone-500 dark:text-[#8b93a8]">
                              {cfg.subtitle}
                            </p>
                          </div>
                          <span className="font-mono text-sm font-medium tabular-nums text-stone-900 dark:text-[#eef0f5]">
                            {fmt(cfg.breakdown.subtotal)}
                          </span>
                        </div>

                        <div className="mt-3 grid gap-3 sm:grid-cols-2">
                          <div>
                            <label
                              htmlFor={`calc-${cfg.key}-total`}
                              className="block text-[11px] font-medium text-stone-600 dark:text-[#a3a9b8]"
                            >
                              Total delivered / month
                            </label>
                            <input
                              id={`calc-${cfg.key}-total`}
                              type="number"
                              min={0}
                              step={50}
                              value={catInput.total}
                              onChange={(e) =>
                                updateCategoryField(
                                  cfg.key,
                                  "total",
                                  parseNonNegInt(e.target.value),
                                )
                              }
                              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm tabular-nums text-stone-900 focus:border-stone-900 focus:outline-none dark:border-[#eef0f5]/[0.14] dark:bg-[#11121c] dark:text-[#eef0f5]"
                            />
                          </div>

                          <div>
                            <label
                              htmlFor={`calc-${cfg.key}-fep`}
                              className="block text-[11px] font-medium text-stone-600 dark:text-[#a3a9b8]"
                            >
                              Inside Free Entry Point (FEP) window
                            </label>
                            <input
                              id={`calc-${cfg.key}-fep`}
                              type="number"
                              min={0}
                              max={catInput.total}
                              step={50}
                              value={catInput.fepExempt}
                              onChange={(e) =>
                                updateCategoryField(
                                  cfg.key,
                                  "fepExempt",
                                  parseNonNegInt(e.target.value),
                                )
                              }
                              className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm tabular-nums text-stone-900 focus:border-stone-900 focus:outline-none dark:border-[#eef0f5]/[0.14] dark:bg-[#11121c] dark:text-[#eef0f5]"
                            />
                          </div>
                        </div>

                        {cfg.key === "authentication" && (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-2.5 dark:border-[#eef0f5]/[0.06]">
                            <label className="inline-flex cursor-pointer items-center gap-2 text-xs text-stone-700 dark:text-[#c7ccd8]">
                              <input
                                type="checkbox"
                                checked={input.useAuthInternational}
                                onChange={(e) =>
                                  setInput((prev) => ({
                                    ...prev,
                                    useAuthInternational: e.target.checked,
                                  }))
                                }
                                className="h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                              />
                              Use Authentication-International rate
                            </label>
                            <span className="font-mono text-[11px] text-stone-500 dark:text-[#7a8296]">
                              {hasAuthInternational &&
                              selectedListRates.authenticationInternational !== null
                                ? `Intl list rate: ${fmt(selectedListRates.authenticationInternational, 4)}`
                                : `N/A for ${result.marketMeta.name} (standard rate applies)`}
                            </span>
                          </div>
                        )}

                        {cfg.key === "service" && (
                          <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200/80 pt-2.5 text-[11px] text-stone-600 dark:border-[#eef0f5]/[0.06] dark:text-[#8b93a8]">
                            <span>
                              Free monthly tier used:{" "}
                              <strong className="font-mono text-stone-900 dark:text-[#eef0f5]">
                                {cfg.breakdown.freeTierUsed.toLocaleString()} /{" "}
                                {result.monthlyServiceAllowanceTotal.toLocaleString()}
                              </strong>
                            </span>
                            <span>
                              Billable (1,001+ per number):{" "}
                              <strong className="font-mono text-stone-900 dark:text-[#eef0f5]">
                                {cfg.breakdown.billableCount.toLocaleString()}
                              </strong>
                            </span>
                          </div>
                        )}
                      </div>
                    );
                  })}
                </div>

                {/* Volume tiers toggle */}
                <div className="mt-5 flex flex-col gap-2 rounded-xl border border-stone-200 bg-stone-50 p-3.5 sm:flex-row sm:items-center sm:justify-between dark:border-[#eef0f5]/[0.08] dark:bg-[#141522]">
                  <label className="inline-flex cursor-pointer items-start gap-2.5 text-xs text-stone-700 dark:text-[#d0d5e2]">
                    <input
                      id="calc-volume-tiers"
                      type="checkbox"
                      checked={input.applyVolumeTiers}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          applyVolumeTiers: e.target.checked,
                        }))
                      }
                      className="mt-0.5 h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                    />
                    <span>
                      <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
                        Apply Meta monthly Utility &amp; Authentication volume tiers
                      </strong>
                      <span className="mt-0.5 block text-[11px] text-stone-500 dark:text-[#8b93a8]">
                        Uses marginal portfolio brackets from Meta’s official CSVs (FEP
                        messages excluded). Uncheck to force strictly list-rate calculations.
                      </span>
                    </span>
                  </label>
                </div>
              </div>

              {/* Category 5: Meta Business Agent */}
              <div className="card p-5 sm:p-6">
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-base font-medium text-stone-900 dark:text-[#eef0f5]">
                        5. Meta Business Agent (Optional token estimator)
                      </h3>
                      <span className="rounded-full border border-stone-200 bg-stone-50 px-2 py-0.5 font-mono text-[11px] text-stone-700 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#a3a9b8]">
                        $2.00 USD / 1M tokens
                      </span>
                    </div>
                    <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-[#8b93a8]">
                      Meta’s fifth category (introduced July 1, 2026) bills per delivered AI
                      agent message on input + output tokens (~20,000–25,000 tokens ≈ 4–5¢ USD).
                      Exempt from volume tiers and <strong className="font-medium text-stone-700 dark:text-[#c7ccd8]">remains billed inside FEP windows</strong>. Reported strictly in USD without guessed FX rates.
                    </p>
                  </div>

                  <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-stone-800 dark:text-[#eef0f5]">
                    <input
                      id="calc-mba-enabled"
                      type="checkbox"
                      checked={input.metaBusinessAgent.enabled}
                      onChange={(e) =>
                        setInput((prev) => ({
                          ...prev,
                          metaBusinessAgent: {
                            ...prev.metaBusinessAgent,
                            enabled: e.target.checked,
                            messages:
                              e.target.checked && prev.metaBusinessAgent.messages === 0
                                ? 500
                                : prev.metaBusinessAgent.messages,
                          },
                        }))
                      }
                      className="h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                    />
                    Include in estimate
                  </label>
                </div>

                {input.metaBusinessAgent.enabled && (
                  <div className="mt-4 grid gap-3 border-t border-stone-200 pt-4 sm:grid-cols-2 dark:border-[#eef0f5]/[0.08]">
                    <div>
                      <label
                        htmlFor="calc-mba-messages"
                        className="block text-xs font-medium text-stone-700 dark:text-[#c7ccd8]"
                      >
                        Delivered AI agent messages / mo
                      </label>
                      <input
                        id="calc-mba-messages"
                        type="number"
                        min={0}
                        step={100}
                        value={input.metaBusinessAgent.messages}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            metaBusinessAgent: {
                              ...prev.metaBusinessAgent,
                              messages: parseNonNegInt(e.target.value),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm tabular-nums text-stone-900 focus:border-stone-900 focus:outline-none dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5]"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="calc-mba-tokens"
                        className="block text-xs font-medium text-stone-700 dark:text-[#c7ccd8]"
                      >
                        Avg. input + output tokens / message
                      </label>
                      <input
                        id="calc-mba-tokens"
                        type="number"
                        min={0}
                        step={1000}
                        value={input.metaBusinessAgent.tokensPerMessage}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            metaBusinessAgent: {
                              ...prev.metaBusinessAgent,
                              tokensPerMessage: parseNonNegInt(e.target.value),
                            },
                          }))
                        }
                        className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm tabular-nums text-stone-900 focus:border-stone-900 focus:outline-none dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5]"
                      />
                    </div>
                  </div>
                )}
              </div>

              {/* Optional Provider Markup & Taxes (OFF by default) */}
              <div className="card p-5 sm:p-6">
                <h3 className="text-base font-medium text-stone-900 dark:text-[#eef0f5]">
                  Optional non-Meta estimates (off by default)
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-stone-500 dark:text-[#8b93a8]">
                  Separated cleanly from Meta’s official rates. Enable only if you want to model
                  a BSP/provider markup or local indirect tax (such as GST or VAT).
                </p>

                <div className="mt-4 space-y-4">
                  <div className="rounded-xl border border-stone-200 p-3.5 dark:border-[#eef0f5]/[0.08]">
                    <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-stone-800 dark:text-[#eef0f5]">
                      <input
                        id="calc-markup-enabled"
                        type="checkbox"
                        checked={input.optionalEstimates.includeProviderMarkup}
                        onChange={(e) =>
                          setInput((prev) => ({
                            ...prev,
                            optionalEstimates: {
                              ...prev.optionalEstimates,
                              includeProviderMarkup: e.target.checked,
                            },
                          }))
                        }
                        className="h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                      />
                      Include BSP / provider markup estimate
                    </label>

                    {input.optionalEstimates.includeProviderMarkup && (
                      <div className="mt-3 grid gap-3 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="calc-markup-mode"
                            className="block text-[11px] font-medium text-stone-600 dark:text-[#a3a9b8]"
                          >
                            Markup basis
                          </label>
                          <select
                            id="calc-markup-mode"
                            value={input.optionalEstimates.providerMarkupMode}
                            onChange={(e) =>
                              setInput((prev) => ({
                                ...prev,
                                optionalEstimates: {
                                  ...prev.optionalEstimates,
                                  providerMarkupMode: e.target.value as
                                    | "percent"
                                    | "per_message",
                                },
                              }))
                            }
                            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-2.5 py-1.5 text-xs text-stone-900 dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5]"
                          >
                            <option value="percent">% of Meta base spend</option>
                            <option value="per_message">
                              Flat fee per delivered msg ({result.currencyMeta.code})
                            </option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="calc-markup-value"
                            className="block text-[11px] font-medium text-stone-600 dark:text-[#a3a9b8]"
                          >
                            {input.optionalEstimates.providerMarkupMode === "percent"
                              ? "Markup (%)"
                              : `Fee / msg (${result.currencyMeta.code})`}
                          </label>
                          <input
                            id="calc-markup-value"
                            type="number"
                            min={0}
                            step={
                              input.optionalEstimates.providerMarkupMode === "percent"
                                ? 1
                                : 0.01
                            }
                            value={input.optionalEstimates.providerMarkupValue}
                            onChange={(e) =>
                              setInput((prev) => ({
                                ...prev,
                                optionalEstimates: {
                                  ...prev.optionalEstimates,
                                  providerMarkupValue: parseNonNegFloat(e.target.value),
                                },
                              }))
                            }
                            className="mt-1 w-full rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm tabular-nums text-stone-900 dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5]"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="rounded-xl border border-stone-200 p-3.5 dark:border-[#eef0f5]/[0.08]">
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <label className="inline-flex cursor-pointer items-center gap-2 text-xs font-medium text-stone-800 dark:text-[#eef0f5]">
                        <input
                          id="calc-tax-enabled"
                          type="checkbox"
                          checked={input.optionalEstimates.includeTax}
                          onChange={(e) =>
                            setInput((prev) => ({
                              ...prev,
                              optionalEstimates: {
                                ...prev.optionalEstimates,
                                includeTax: e.target.checked,
                              },
                            }))
                          }
                          className="h-4 w-4 rounded border-stone-300 text-stone-900 focus:ring-stone-900"
                        />
                        Include estimated tax (GST / VAT)
                      </label>

                      {input.optionalEstimates.includeTax && (
                        <div className="flex items-center gap-2">
                          <label
                            htmlFor="calc-tax-percent"
                            className="text-[11px] text-stone-600 dark:text-[#a3a9b8]"
                          >
                            Tax rate (%)
                          </label>
                          <input
                            id="calc-tax-percent"
                            type="number"
                            min={0}
                            max={100}
                            step={0.5}
                            value={input.optionalEstimates.taxPercent}
                            onChange={(e) =>
                              setInput((prev) => ({
                                ...prev,
                                optionalEstimates: {
                                  ...prev.optionalEstimates,
                                  taxPercent: parseNonNegFloat(e.target.value),
                                },
                              }))
                            }
                            className="w-20 rounded-lg border border-stone-300 bg-white px-2.5 py-1 text-right text-sm tabular-nums text-stone-900 dark:border-[#eef0f5]/[0.14] dark:bg-[#0b0d14] dark:text-[#eef0f5]"
                          />
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right column: Sticky Itemized Estimate */}
            <aside
              aria-live="polite"
              aria-label="Itemized Meta cost estimate"
              className="space-y-4 lg:sticky lg:top-24"
            >
              <div className="card p-5 sm:p-6">
                <div className="flex items-center justify-between gap-2">
                  <span className="eyebrow">Meta official base estimate</span>
                  <span className="rounded-full border border-stone-200 bg-stone-50 px-2.5 py-0.5 font-mono text-[11px] text-stone-700 dark:border-[#eef0f5]/[0.1] dark:bg-[#1a1e28] dark:text-[#a3a9b8]">
                    {result.applyVolumeTiers ? "Volume tiers active" : "List-rate only"}
                  </span>
                </div>

                <p className="mt-3 text-3xl font-medium tracking-[-0.02em] tabular-nums text-stone-950 sm:text-4xl dark:text-[#eef0f5]">
                  {fmt(result.metaCoreSubtotal)}
                </p>
                <p className="mt-1 text-xs text-stone-500 dark:text-[#8b93a8]">
                  {result.marketMeta.name} rates billed in {result.currencyMeta.code} ·{" "}
                  {result.totalDeliveredFourCategories.toLocaleString()} delivered (
                  {result.totalBillableFourCategories.toLocaleString()} billable)
                </p>

                {/* Category rows */}
                <div className="mt-6 space-y-3 border-t border-stone-200 pt-4 dark:border-[#eef0f5]/[0.08]">
                  {categoryConfigs.map((cfg) => {
                    const b = cfg.breakdown;
                    return (
                      <div
                        key={cfg.key}
                        className="rounded-xl border border-stone-200/80 bg-stone-50/50 p-3 dark:border-[#eef0f5]/[0.06] dark:bg-[#0b0d14]/60"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-stone-800 dark:text-[#eef0f5]">
                            {b.label}
                          </span>
                          <span className="font-mono text-xs font-medium tabular-nums text-stone-900 dark:text-[#eef0f5]">
                            {fmt(b.subtotal)}
                          </span>
                        </div>
                        <div className="mt-1 flex flex-wrap gap-x-3 gap-y-0.5 font-mono text-[11px] text-stone-500 dark:text-[#8b93a8]">
                          <span>Delivered: {b.totalDelivered.toLocaleString()}</span>
                          {b.fepExemptCount > 0 && (
                            <span className="text-emerald-700 dark:text-[#4cc38a]">
                              FEP free: {b.fepExemptCount.toLocaleString()}
                            </span>
                          )}
                          {b.freeTierUsed > 0 && (
                            <span className="text-emerald-700 dark:text-[#4cc38a]">
                              1k free tier: {b.freeTierUsed.toLocaleString()}
                            </span>
                          )}
                          <span>Billable: {b.billableCount.toLocaleString()}</span>
                        </div>

                        {b.tierSlices.length > 1 && (
                          <div className="mt-2 space-y-1 border-t border-stone-200/70 pt-2 dark:border-[#eef0f5]/[0.06]">
                            {b.tierSlices.map((s) => (
                              <div
                                key={`${cfg.key}-t-${s.tierIndex}`}
                                className="flex items-center justify-between font-mono text-[10px] text-stone-500 dark:text-[#7a8296]"
                              >
                                <span>
                                  {s.tierIndex === 0
                                    ? "List tier"
                                    : `Tier ${s.tierIndex} (-${s.discountPct}%)`}
                                  : {s.count.toLocaleString()} × {fmt(s.unitRate, 4)}
                                </span>
                                <span className="tabular-nums">{fmt(s.subtotal)}</span>
                              </div>
                            ))}
                          </div>
                        )}
                      </div>
                    );
                  })}

                  {/* Category 5 status row */}
                  <div className="rounded-xl border border-stone-200/80 bg-stone-50/50 p-3 dark:border-[#eef0f5]/[0.06] dark:bg-[#0b0d14]/60">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium text-stone-800 dark:text-[#eef0f5]">
                        5. Meta Business Agent (USD tokens)
                      </span>
                      <span className="font-mono text-xs font-medium tabular-nums text-stone-900 dark:text-[#eef0f5]">
                        {result.metaBusinessAgent.included
                          ? formatCurrencyAmount(
                              result.metaBusinessAgent.subtotalUsd,
                              "USD",
                            )
                          : "Excluded ($0.00 USD)"}
                      </span>
                    </div>
                    <p className="mt-1 font-mono text-[11px] text-stone-500 dark:text-[#8b93a8]">
                      {result.metaBusinessAgent.included
                        ? `${result.metaBusinessAgent.messages.toLocaleString()} msgs · ${result.metaBusinessAgent.totalTokens.toLocaleString()} tokens @ $2.00 USD / 1M`
                        : "Separate $2.00 USD / 1M token category — enable on left to estimate."}
                    </p>
                  </div>
                </div>

                {/* Optional add-ons separation */}
                <div className="mt-4 space-y-2 border-t border-stone-200 pt-4 text-xs dark:border-[#eef0f5]/[0.08]">
                  <div className="flex items-center justify-between text-stone-600 dark:text-[#a3a9b8]">
                    <span>BSP / provider markup</span>
                    <span className="font-mono tabular-nums">
                      {result.optionalEstimates.includeProviderMarkup
                        ? fmt(result.optionalEstimates.providerMarkupAmount)
                        : "Off (excluded)"}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-stone-600 dark:text-[#a3a9b8]">
                    <span>Estimated tax (GST / VAT)</span>
                    <span className="font-mono tabular-nums">
                      {result.optionalEstimates.includeTax
                        ? `${fmt(result.optionalEstimates.taxAmount)} (${result.optionalEstimates.taxPercent}%)`
                        : "Off (excluded)"}
                    </span>
                  </div>

                  {(result.optionalEstimates.includeProviderMarkup ||
                    result.optionalEstimates.includeTax) && (
                    <div className="flex items-center justify-between border-t border-stone-200 pt-2.5 text-sm font-medium text-stone-950 dark:border-[#eef0f5]/[0.08] dark:text-[#eef0f5]">
                      <span>
                        Estimated fixed-category total ({result.currencyMeta.code})
                        {result.metaBusinessAgent.included ? " · excl. AI agent tokens" : ""}
                      </span>
                      <span className="font-mono tabular-nums">
                        {fmt(result.estimatedTotalWithAddons)}
                      </span>
                    </div>
                  )}
                </div>

                <div className="mt-5">
                  <InfoDisclosure
                    compact
                    label="What GTMSip pricing covers vs Meta API fees"
                    summary="GTMSip software plans exclude Meta's direct WhatsApp Business Platform API charges."
                  >
                    <p>
                      Meta bills per delivered message directly through your Meta Billing Hub
                      or chosen Solution Provider. See{" "}
                      <Link
                        to="/pricing"
                        className="underline underline-offset-2 hover:text-stone-900 dark:hover:text-white"
                      >
                        GTMSip software plans
                      </Link>{" "}
                      or{" "}
                      <Link
                        to="/solutions/whatsapp-marketing"
                        className="underline underline-offset-2 hover:text-stone-900 dark:hover:text-white"
                      >
                        WhatsApp Marketing workflows
                      </Link>
                      .
                    </p>
                  </InfoDisclosure>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* CSW vs FEP Window Explainer */}
      <section
        className="section border-t border-stone-200 dark:border-[#eef0f5]/[0.08]"
        aria-labelledby="windows-title"
      >
        <div className="container-x">
          <div className="max-w-2xl">
            <span className="eyebrow">Window mechanics</span>
            <h2
              id="windows-title"
              className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl"
            >
              24-hour Customer Service Window vs Free Entry Point Window
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              Many calculators still mix up Meta’s two messaging windows or carry over stale
              pre-October 2026 rules. Here is how they work today:
            </p>
          </div>

          <div className="mt-8 grid gap-6 md:grid-cols-2">
            <article className="card p-6">
              <span className="font-mono text-xs text-stone-500 dark:text-[#7a8296]">
                STANDARD WINDOW · 24 HOURS
              </span>
              <h3 className="mt-2 text-lg font-medium text-stone-900 dark:text-[#eef0f5]">
                24-Hour Customer Service Window (CSW)
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-[#a3a9b8]">
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    size={15}
                    className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]"
                  />
                  Opens (and resets to 24h) whenever a WhatsApp user messages or calls you.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    size={15}
                    className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]"
                  />
                  Required in order to send free-form non-template <strong>Service</strong>{" "}
                  messages.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    size={15}
                    className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]"
                  />
                  <strong>Does not make messages automatically free:</strong> Since Oct 1,
                  2026, only the first <strong>1,000 delivered Service messages/month per business
                  phone number</strong> are free; the 1,001st+ are billed, and Utility templates
                  in CSW are billed as regular Utility.
                </li>
              </ul>
            </article>

            <article className="card p-6">
              <span className="font-mono text-xs text-stone-500 dark:text-[#7a8296]">
                ENTRY POINT WINDOW · UP TO 7 DAYS
              </span>
              <h3 className="mt-2 text-lg font-medium text-stone-900 dark:text-[#eef0f5]">
                Free Entry Point (FEP) Window
              </h3>
              <ul className="mt-4 space-y-2.5 text-sm text-stone-600 dark:text-[#a3a9b8]">
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    size={15}
                    className="mt-0.5 shrink-0 text-emerald-600 dark:text-[#4cc38a]"
                  />
                  Opens when a user messages via an <strong>Ad that Clicks to WhatsApp</strong>{" "}
                  (Android or iOS app; desktop &amp; web excluded) or a{" "}
                  <strong>Facebook Page CTA button</strong>, and your business replies inside
                  the initial 24h CSW.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    size={15}
                    className="mt-0.5 shrink-0 text-emerald-600 dark:text-[#4cc38a]"
                  />
                  The opening reply and all <strong>Marketing, Utility, Authentication, and
                  Service</strong> messages sent while the FEP window is open (up to 7 days)
                  are uncharged.
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckIcon
                    size={15}
                    className="mt-0.5 shrink-0 text-stone-500 dark:text-[#7a8296]"
                  />
                  <strong>Meta Business Agent</strong> messages remain billed in FEP windows,
                  and free FEP deliveries do not accrue Utility/Authentication volume tiers.
                </li>
              </ul>
            </article>
          </div>
        </div>
      </section>

      {/* Assumptions & Methodology */}
      <section
        className="section border-t border-stone-200 dark:border-[#eef0f5]/[0.08]"
        aria-labelledby="assumptions-title"
      >
        <div className="container-x grid gap-10 lg:grid-cols-[0.8fr_1.2fr]">
          <div>
            <span className="eyebrow">Methodology &amp; assumptions</span>
            <h2
              id="assumptions-title"
              className="mt-2 text-2xl font-medium tracking-[-0.02em] sm:text-3xl"
            >
              How this estimate is calculated
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
              Every figure comes directly from Meta’s official October 1, 2026 rate-card and
              volume-tier spreadsheets, without third-party guesses or currency conversions.
            </p>
          </div>

          <ul className="space-y-3 text-sm leading-relaxed text-stone-600 dark:text-[#a3a9b8]">
            <li>
              <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
                Per-delivered-message billing:
              </strong>{" "}
              Meta charges per delivered business-to-user message; user-to-business messages
              are never charged.
            </li>
            <li>
              <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
                Monthly resets by Messaging account timezone:
              </strong>{" "}
              Both the 1,000-message free Service allowance (per phone number) and Utility /
              Authentication volume tier counters reset at 12:00 AM on the 1st of each month
              without rollover.
            </li>
            <li>
              <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
                Verified government &amp; non-profit exemptions:
              </strong>{" "}
              Eligible organizations flagged{" "}
              <span className="font-mono text-xs text-stone-800 dark:text-[#d0d5e2]">
                PAID_EXEMPT
              </span>{" "}
              by Meta remain exempt from Service charges beyond 1,000/month through Dec 31,
              2027; standard commercial accounts do not qualify.
            </li>
            <li>
              <strong className="font-medium text-stone-900 dark:text-[#eef0f5]">
                Upcoming rate update notice:
              </strong>{" "}
              {WHATSAPP_PRICING_DATA.upcomingUpdateNote}
            </li>
          </ul>
        </div>
      </section>

      <CtaBand
        title="Ready to run compliant WhatsApp workflows?"
        body="Explore GTMSip's official Meta Cloud API shared inbox, opt-in compliant broadcasts, and CRM pipelines."
        primaryLabel="Join the waitlist"
        secondaryLabel="Explore WhatsApp Marketing"
        secondaryTo="/solutions/whatsapp-marketing"
      />
    </>
  );
}
