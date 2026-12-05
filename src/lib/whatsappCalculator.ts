import pricingDataJson from "../data/whatsappPricing.json";

export interface CurrencyMeta {
  code: string;
  symbol: string;
}

export interface MarketMeta {
  id: string;
  name: string;
  group: "country" | "regional";
  callingCodeHint: string;
}

export interface MarketListRates {
  marketing: number;
  utility: number;
  authentication: number;
  authenticationInternational: number | null;
  service: number;
}

export interface VolumeTierBracket {
  from: number;
  to: number | null;
  rate: number;
  discountPct: number;
}

export interface MarketVolumeTiers {
  utility: VolumeTierBracket[];
  authentication: VolumeTierBracket[];
  authenticationInternational: VolumeTierBracket[] | null;
}

export interface WhatsAppPricingDataset {
  schemaVersion: number;
  sourceUrl: string;
  secondarySources: {
    platformPricingPage: string;
    volumeTiersDoc: string;
    authInternationalDoc: string;
  };
  rateCardEffectiveDate: string;
  lastVerifiedDate: string;
  upcomingUpdateNote: string;
  rules: {
    freeServiceMonthlyAllowancePerPhoneNumber: number;
    freeEntryPointWindowMaxHours: number;
    customerServiceWindowHours: number;
    utilityInCswBilledAsRegularSince: string;
    serviceChargedAfterAllowanceSince: string;
    metaBusinessAgent: {
      introducedDate: string;
      usdPerMillionTokens: number;
      typicalTokensPerMessageMin: number;
      typicalTokensPerMessageMax: number;
      typicalUsdPerMessageMin: number;
      typicalUsdPerMessageMax: number;
      exemptInFreeEntryPointWindow: boolean;
      eligibleForVolumeTiers: boolean;
    };
  };
  currencies: CurrencyMeta[];
  markets: MarketMeta[];
  listRates: Record<string, Record<string, MarketListRates>>;
  volumeTiers: Record<string, Record<string, MarketVolumeTiers>>;
}

export const WHATSAPP_PRICING_DATA = pricingDataJson as WhatsAppPricingDataset;

export interface CategoryVolumeInput {
  total: number;
  fepExempt: number;
}

export interface WhatsAppCalculatorInput {
  market: string;
  currency: string;
  phoneNumbers: number;
  useAuthInternational: boolean;
  applyVolumeTiers: boolean;
  categories: {
    marketing: CategoryVolumeInput;
    utility: CategoryVolumeInput;
    authentication: CategoryVolumeInput;
    service: CategoryVolumeInput;
  };
  metaBusinessAgent: {
    enabled: boolean;
    messages: number;
    tokensPerMessage: number;
  };
  optionalEstimates: {
    includeProviderMarkup: boolean;
    providerMarkupMode: "percent" | "per_message";
    providerMarkupValue: number;
    includeTax: boolean;
    taxPercent: number;
  };
}

export interface TierSliceBreakdown {
  tierIndex: number;
  from: number;
  to: number | null;
  count: number;
  unitRate: number;
  discountPct: number;
  subtotal: number;
}

export interface CategoryEstimateBreakdown {
  category: "marketing" | "utility" | "authentication" | "service";
  label: string;
  totalDelivered: number;
  fepExemptCount: number;
  freeTierUsed: number;
  billableCount: number;
  listUnitRate: number;
  effectiveUnitRate: number;
  subtotal: number;
  tierSlices: TierSliceBreakdown[];
  notes: string[];
}

export interface WhatsAppCalculatorResult {
  marketMeta: MarketMeta;
  currencyMeta: CurrencyMeta;
  authInternationalRequested: boolean;
  authInternationalApplied: boolean;
  applyVolumeTiers: boolean;
  monthlyServiceAllowanceTotal: number;
  monthlyServiceAllowanceRemaining: number;
  totalDeliveredFourCategories: number;
  totalFepExemptFourCategories: number;
  totalBillableFourCategories: number;
  categories: {
    marketing: CategoryEstimateBreakdown;
    utility: CategoryEstimateBreakdown;
    authentication: CategoryEstimateBreakdown;
    service: CategoryEstimateBreakdown;
  };
  metaCoreSubtotal: number;
  metaBusinessAgent: {
    included: boolean;
    messages: number;
    tokensPerMessage: number;
    totalTokens: number;
    usdPerMillionTokens: number;
    subtotalUsd: number;
  };
  optionalEstimates: {
    includeProviderMarkup: boolean;
    providerMarkupMode: "percent" | "per_message";
    providerMarkupValue: number;
    providerMarkupAmount: number;
    includeTax: boolean;
    taxPercent: number;
    taxAmount: number;
  };
  estimatedTotalWithAddons: number;
}

function clampNonNegativeInt(n: number): number {
  if (!Number.isFinite(n) || n <= 0) return 0;
  return Math.floor(n);
}

function clampNonNegativeFloat(n: number): number {
  if (!Number.isFinite(n) || n <= 0) return 0;
  return n;
}

export function roundMoney(n: number, decimals = 4): number {
  const factor = 10 ** decimals;
  return Math.round((n + Number.EPSILON) * factor) / factor;
}

export function calculateTieredCost(
  billableCount: number,
  brackets: VolumeTierBracket[],
  applyVolumeTiers: boolean,
): { subtotal: number; slices: TierSliceBreakdown[]; effectiveUnitRate: number } {
  if (billableCount <= 0 || brackets.length === 0) {
    const baseRate = brackets[0]?.rate ?? 0;
    return { subtotal: 0, slices: [], effectiveUnitRate: baseRate };
  }

  if (!applyVolumeTiers) {
    const listBracket = brackets[0];
    const subtotal = billableCount * listBracket.rate;
    return {
      subtotal,
      effectiveUnitRate: listBracket.rate,
      slices: [
        {
          tierIndex: 0,
          from: listBracket.from,
          to: listBracket.to,
          count: billableCount,
          unitRate: listBracket.rate,
          discountPct: 0,
          subtotal,
        },
      ],
    };
  }

  let remaining = billableCount;
  let subtotal = 0;
  const slices: TierSliceBreakdown[] = [];

  for (let i = 0; i < brackets.length && remaining > 0; i++) {
    const b = brackets[i];
    const startInclusive = b.from === 0 ? 1 : b.from;
    const capacity =
      b.to === null ? Number.POSITIVE_INFINITY : Math.max(0, b.to - startInclusive + 1);
    const inSlice = Math.min(remaining, capacity);
    if (inSlice <= 0) continue;

    const sliceSubtotal = inSlice * b.rate;
    slices.push({
      tierIndex: i,
      from: startInclusive,
      to: b.to,
      count: inSlice,
      unitRate: b.rate,
      discountPct: b.discountPct,
      subtotal: sliceSubtotal,
    });
    subtotal += sliceSubtotal;
    remaining -= inSlice;
  }

  return {
    subtotal,
    slices,
    effectiveUnitRate: billableCount > 0 ? subtotal / billableCount : brackets[0].rate,
  };
}

export function calculateWhatsAppCosts(
  input: WhatsAppCalculatorInput,
  dataset: WhatsAppPricingDataset = WHATSAPP_PRICING_DATA,
): WhatsAppCalculatorResult {
  const currencyMeta =
    dataset.currencies.find((c) => c.code === input.currency) ?? dataset.currencies[0];
  const marketMeta =
    dataset.markets.find((m) => m.name === input.market || m.id === input.market) ??
    dataset.markets.find((m) => m.name === "Other") ??
    dataset.markets[0];

  const listRates = dataset.listRates[currencyMeta.code][marketMeta.name];
  const volumeTiers = dataset.volumeTiers[currencyMeta.code][marketMeta.name];

  const phoneNumbers = Math.max(1, clampNonNegativeInt(input.phoneNumbers));
  const freeServiceAllowancePerNumber =
    dataset.rules.freeServiceMonthlyAllowancePerPhoneNumber;
  const monthlyServiceAllowanceTotal = phoneNumbers * freeServiceAllowancePerNumber;

  // Marketing (no volume tiers; FEP exempts)
  const mTotal = clampNonNegativeInt(input.categories.marketing.total);
  const mFep = Math.min(mTotal, clampNonNegativeInt(input.categories.marketing.fepExempt));
  const mBillable = mTotal - mFep;
  const mSubtotal = mBillable * listRates.marketing;
  const marketing: CategoryEstimateBreakdown = {
    category: "marketing",
    label: "Marketing",
    totalDelivered: mTotal,
    fepExemptCount: mFep,
    freeTierUsed: 0,
    billableCount: mBillable,
    listUnitRate: listRates.marketing,
    effectiveUnitRate: listRates.marketing,
    subtotal: mSubtotal,
    tierSlices:
      mBillable > 0
        ? [
            {
              tierIndex: 0,
              from: 1,
              to: null,
              count: mBillable,
              unitRate: listRates.marketing,
              discountPct: 0,
              subtotal: mSubtotal,
            },
          ]
        : [],
    notes: [
      "Per delivered template message; volume tiers do not apply.",
      ...(mFep > 0 ? ["FEP-window deliveries are $0 under Meta's Free Entry Point rule."] : []),
    ],
  };

  // Utility (volume tiers apply on paid messages; CSW does NOT make Utility free since Oct 1, 2026)
  const uTotal = clampNonNegativeInt(input.categories.utility.total);
  const uFep = Math.min(uTotal, clampNonNegativeInt(input.categories.utility.fepExempt));
  const uBillable = uTotal - uFep;
  const uTiered = calculateTieredCost(uBillable, volumeTiers.utility, input.applyVolumeTiers);
  const utility: CategoryEstimateBreakdown = {
    category: "utility",
    label: "Utility",
    totalDelivered: uTotal,
    fepExemptCount: uFep,
    freeTierUsed: 0,
    billableCount: uBillable,
    listUnitRate: listRates.utility,
    effectiveUnitRate: uTiered.effectiveUnitRate,
    subtotal: uTiered.subtotal,
    tierSlices: uTiered.slices,
    notes: [
      "As of Oct 1, 2026, Utility templates sent inside a standard 24h CSW are billed normally (regular).",
      ...(uFep > 0
        ? ["FEP-window Utility deliveries are free and do not accrue toward volume tiers."]
        : []),
    ],
  };

  // Authentication (standard vs Authentication-International + volume tiers on paid messages)
  const aTotal = clampNonNegativeInt(input.categories.authentication.total);
  const aFep = Math.min(aTotal, clampNonNegativeInt(input.categories.authentication.fepExempt));
  const aBillable = aTotal - aFep;
  const authIntlAvailable =
    listRates.authenticationInternational !== null &&
    volumeTiers.authenticationInternational !== null;
  const authIntlApplied = Boolean(input.useAuthInternational && authIntlAvailable);
  const authBrackets =
    authIntlApplied && volumeTiers.authenticationInternational
      ? volumeTiers.authenticationInternational
      : volumeTiers.authentication;
  const authListRate =
    authIntlApplied && listRates.authenticationInternational !== null
      ? listRates.authenticationInternational
      : listRates.authentication;
  const aTiered = calculateTieredCost(aBillable, authBrackets, input.applyVolumeTiers);
  const authentication: CategoryEstimateBreakdown = {
    category: "authentication",
    label: authIntlApplied ? "Authentication (International)" : "Authentication",
    totalDelivered: aTotal,
    fepExemptCount: aFep,
    freeTierUsed: 0,
    billableCount: aBillable,
    listUnitRate: authListRate,
    effectiveUnitRate: aTiered.effectiveUnitRate,
    subtotal: aTiered.subtotal,
    tierSlices: aTiered.slices,
    notes: [
      ...(input.useAuthInternational && !authIntlAvailable
        ? [`Authentication-International rates are N/A for ${marketMeta.name}; standard rate applied.`]
        : []),
      ...(aFep > 0
        ? ["FEP-window Authentication deliveries are free and excluded from tier accrual."]
        : []),
    ],
  };

  // Service (non-template replies inside CSW; FEP exempt first, then 1,000/mo free per phone number)
  const sTotal = clampNonNegativeInt(input.categories.service.total);
  const sFep = Math.min(sTotal, clampNonNegativeInt(input.categories.service.fepExempt));
  const sOutsideFep = sTotal - sFep;
  const sFreeTierUsed = Math.min(sOutsideFep, monthlyServiceAllowanceTotal);
  const sBillable = Math.max(0, sOutsideFep - monthlyServiceAllowanceTotal);
  const sSubtotal = sBillable * listRates.service;
  const service: CategoryEstimateBreakdown = {
    category: "service",
    label: "Service",
    totalDelivered: sTotal,
    fepExemptCount: sFep,
    freeTierUsed: sFreeTierUsed,
    billableCount: sBillable,
    listUnitRate: listRates.service,
    effectiveUnitRate: sBillable > 0 ? listRates.service : 0,
    subtotal: sSubtotal,
    tierSlices:
      sBillable > 0
        ? [
            {
              tierIndex: 0,
              from: 1,
              to: null,
              count: sBillable,
              unitRate: listRates.service,
              discountPct: 0,
              subtotal: sSubtotal,
            },
          ]
        : [],
    notes: [
      `Requires an open 24h Customer Service Window. First ${monthlyServiceAllowanceTotal.toLocaleString()} non-FEP delivered messages/mo (${phoneNumbers} number × 1,000) are free; 1,001st onward per number are billed.`,
    ],
  };

  const metaCoreSubtotal =
    marketing.subtotal + utility.subtotal + authentication.subtotal + service.subtotal;

  const totalDeliveredFourCategories = mTotal + uTotal + aTotal + sTotal;
  const totalFepExemptFourCategories = mFep + uFep + aFep + sFep;
  const totalBillableFourCategories = mBillable + uBillable + aBillable + sBillable;

  // Meta Business Agent (token-based in USD; NOT free in FEP; NOT eligible for volume tiers)
  const mbaMessages = input.metaBusinessAgent.enabled
    ? clampNonNegativeInt(input.metaBusinessAgent.messages)
    : 0;
  const mbaTokensPerMessage = clampNonNegativeInt(input.metaBusinessAgent.tokensPerMessage);
  const mbaTotalTokens = mbaMessages * mbaTokensPerMessage;
  const usdPerMillionTokens = dataset.rules.metaBusinessAgent.usdPerMillionTokens;
  const mbaSubtotalUsd = (mbaTotalTokens / 1_000_000) * usdPerMillionTokens;

  // Optional provider/BSP markup & tax estimates (OFF by default)
  const includeMarkup = Boolean(input.optionalEstimates.includeProviderMarkup);
  const markupValue = includeMarkup
    ? clampNonNegativeFloat(input.optionalEstimates.providerMarkupValue)
    : 0;
  const providerMarkupAmount = !includeMarkup
    ? 0
    : input.optionalEstimates.providerMarkupMode === "percent"
      ? metaCoreSubtotal * (markupValue / 100)
      : totalDeliveredFourCategories * markupValue;

  const includeTax = Boolean(input.optionalEstimates.includeTax);
  const taxPercent = includeTax ? clampNonNegativeFloat(input.optionalEstimates.taxPercent) : 0;
  const taxAmount = includeTax ? (metaCoreSubtotal + providerMarkupAmount) * (taxPercent / 100) : 0;

  return {
    marketMeta,
    currencyMeta,
    authInternationalRequested: input.useAuthInternational,
    authInternationalApplied: authIntlApplied,
    applyVolumeTiers: input.applyVolumeTiers,
    monthlyServiceAllowanceTotal,
    monthlyServiceAllowanceRemaining: monthlyServiceAllowanceTotal - sFreeTierUsed,
    totalDeliveredFourCategories,
    totalFepExemptFourCategories,
    totalBillableFourCategories,
    categories: {
      marketing,
      utility,
      authentication,
      service,
    },
    metaCoreSubtotal,
    metaBusinessAgent: {
      included: input.metaBusinessAgent.enabled && mbaMessages > 0,
      messages: mbaMessages,
      tokensPerMessage: mbaTokensPerMessage,
      totalTokens: mbaTotalTokens,
      usdPerMillionTokens,
      subtotalUsd: mbaSubtotalUsd,
    },
    optionalEstimates: {
      includeProviderMarkup: includeMarkup,
      providerMarkupMode: input.optionalEstimates.providerMarkupMode,
      providerMarkupValue: markupValue,
      providerMarkupAmount,
      includeTax,
      taxPercent,
      taxAmount,
    },
    estimatedTotalWithAddons: metaCoreSubtotal + providerMarkupAmount + taxAmount,
  };
}

export function formatCurrencyAmount(
  amount: number,
  currencyCode: string,
  decimals?: number,
): string {
  const zeroDecimal = currencyCode === "CLP" || currencyCode === "IDR";
  const maxDigits = decimals ?? (Math.abs(amount) > 0 && Math.abs(amount) < 1 ? 4 : zeroDecimal ? 0 : 2);
  const minDigits = decimals ?? (Math.abs(amount) > 0 && Math.abs(amount) < 1 ? 2 : zeroDecimal ? 0 : 2);
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency: currencyCode,
      minimumFractionDigits: minDigits,
      maximumFractionDigits: Math.max(minDigits, maxDigits),
    }).format(amount);
  } catch {
    return `${currencyCode} ${amount.toFixed(2)}`;
  }
}

export const DEFAULT_CALCULATOR_INPUT: WhatsAppCalculatorInput = {
  market: "India",
  currency: "INR",
  phoneNumbers: 1,
  useAuthInternational: false,
  applyVolumeTiers: true,
  categories: {
    marketing: { total: 5000, fepExempt: 0 },
    utility: { total: 3000, fepExempt: 0 },
    authentication: { total: 1000, fepExempt: 0 },
    service: { total: 1500, fepExempt: 0 },
  },
  metaBusinessAgent: {
    enabled: false,
    messages: 0,
    tokensPerMessage: 22500,
  },
  optionalEstimates: {
    includeProviderMarkup: false,
    providerMarkupMode: "percent",
    providerMarkupValue: 0,
    includeTax: false,
    taxPercent: 18,
  },
};
