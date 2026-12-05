import assert from "node:assert/strict";
import {
  calculateWhatsAppCosts,
  DEFAULT_CALCULATOR_INPUT,
  WHATSAPP_PRICING_DATA,
  type WhatsAppCalculatorInput,
} from "../src/lib/whatsappCalculator";

function baseInput(
  overrides: Partial<WhatsAppCalculatorInput> = {},
): WhatsAppCalculatorInput {
  return {
    ...DEFAULT_CALCULATOR_INPUT,
    categories: {
      marketing: { total: 0, fepExempt: 0 },
      utility: { total: 0, fepExempt: 0 },
      authentication: { total: 0, fepExempt: 0 },
      service: { total: 0, fepExempt: 0 },
    },
    metaBusinessAgent: { enabled: false, messages: 0, tokensPerMessage: 22500 },
    optionalEstimates: {
      includeProviderMarkup: false,
      providerMarkupMode: "percent",
      providerMarkupValue: 0,
      includeTax: false,
      taxPercent: 18,
    },
    ...overrides,
  };
}

// 1. Metadata & coverage checks
assert.equal(WHATSAPP_PRICING_DATA.markets.length, 47);
assert.equal(WHATSAPP_PRICING_DATA.currencies.length, 16);
assert.equal(WHATSAPP_PRICING_DATA.rateCardEffectiveDate, "2026-10-01");
assert.equal(WHATSAPP_PRICING_DATA.lastVerifiedDate, "2026-12-05");

// 2. Service messages BELOW monthly free allowance (<= 1,000) -> $0
{
  const res = calculateWhatsAppCosts(
    baseInput({
      market: "India",
      currency: "INR",
      phoneNumbers: 1,
      categories: {
        marketing: { total: 0, fepExempt: 0 },
        utility: { total: 0, fepExempt: 0 },
        authentication: { total: 0, fepExempt: 0 },
        service: { total: 850, fepExempt: 0 },
      },
    }),
  );
  assert.equal(res.categories.service.freeTierUsed, 850);
  assert.equal(res.categories.service.billableCount, 0);
  assert.equal(res.categories.service.subtotal, 0);
  assert.equal(res.metaCoreSubtotal, 0);
}

// 3. Service messages ABOVE monthly free allowance (> 1,000) -> 1,001st onward billed
{
  const resInr = calculateWhatsAppCosts(
    baseInput({
      market: "India",
      currency: "INR",
      phoneNumbers: 1,
      categories: {
        marketing: { total: 0, fepExempt: 0 },
        utility: { total: 0, fepExempt: 0 },
        authentication: { total: 0, fepExempt: 0 },
        service: { total: 2500, fepExempt: 0 },
      },
    }),
  );
  assert.equal(resInr.monthlyServiceAllowanceTotal, 1000);
  assert.equal(resInr.categories.service.freeTierUsed, 1000);
  assert.equal(resInr.categories.service.billableCount, 1500);
  assert.ok(Math.abs(resInr.categories.service.subtotal - 1500 * 0.115) < 1e-6);

  // Same 2,500 service messages split across 3 phone numbers (allowance = 3,000) -> 0 billed
  const res3Phones = calculateWhatsAppCosts(
    baseInput({
      market: "India",
      currency: "INR",
      phoneNumbers: 3,
      categories: {
        marketing: { total: 0, fepExempt: 0 },
        utility: { total: 0, fepExempt: 0 },
        authentication: { total: 0, fepExempt: 0 },
        service: { total: 2500, fepExempt: 0 },
      },
    }),
  );
  assert.equal(res3Phones.monthlyServiceAllowanceTotal, 3000);
  assert.equal(res3Phones.categories.service.billableCount, 0);
  assert.equal(res3Phones.categories.service.subtotal, 0);
}

// 4. Qualifying Free Entry Point (FEP) window across Marketing, Utility, Service + Meta Business Agent stays billed
{
  const res = calculateWhatsAppCosts(
    baseInput({
      market: "India",
      currency: "USD",
      phoneNumbers: 1,
      categories: {
        marketing: { total: 4000, fepExempt: 2500 },
        utility: { total: 2000, fepExempt: 1200 },
        authentication: { total: 500, fepExempt: 0 },
        service: { total: 1800, fepExempt: 800 },
      },
      metaBusinessAgent: { enabled: true, messages: 500, tokensPerMessage: 20000 },
    }),
  );
  assert.equal(res.categories.marketing.billableCount, 1500);
  assert.equal(res.categories.utility.billableCount, 800);
  assert.equal(res.categories.authentication.billableCount, 500);
  // 1800 service - 800 FEP = 1000 outside FEP -> fully absorbed by 1,000/mo free service allowance!
  assert.equal(res.categories.service.freeTierUsed, 1000);
  assert.equal(res.categories.service.billableCount, 0);
  const expectedCore = 1500 * 0.0118 + 800 * 0.0014 + 500 * 0.0014;
  assert.ok(Math.abs(res.metaCoreSubtotal - expectedCore) < 1e-6);
  // Meta Business Agent: 500 * 20,000 = 10M tokens @ $2/1M = $20.00 USD (not free in FEP!)
  assert.equal(res.metaBusinessAgent.included, true);
  assert.ok(Math.abs(res.metaBusinessAgent.subtotalUsd - 20) < 1e-6);
}

// 5. Recipient market vs billing currency separation
{
  const naInr = calculateWhatsAppCosts(
    baseInput({
      market: "North America",
      currency: "INR",
      categories: {
        marketing: { total: 1000, fepExempt: 0 },
        utility: { total: 0, fepExempt: 0 },
        authentication: { total: 0, fepExempt: 0 },
        service: { total: 0, fepExempt: 0 },
      },
    }),
  );
  assert.ok(Math.abs(naInr.categories.marketing.subtotal - 1000 * 1.8313) < 1e-6);

  const indiaUsd = calculateWhatsAppCosts(
    baseInput({
      market: "India",
      currency: "USD",
      categories: {
        marketing: { total: 1000, fepExempt: 0 },
        utility: { total: 0, fepExempt: 0 },
        authentication: { total: 0, fepExempt: 0 },
        service: { total: 0, fepExempt: 0 },
      },
    }),
  );
  assert.ok(Math.abs(indiaUsd.categories.marketing.subtotal - 1000 * 0.0118) < 1e-6);
}

// 6. Marginal volume tiers vs List-rate-only + Auth-International fallback
{
  const tiered = calculateWhatsAppCosts(
    baseInput({
      market: "North America",
      currency: "USD",
      applyVolumeTiers: true,
      useAuthInternational: true, // N/A for North America -> fallback to standard
      categories: {
        marketing: { total: 0, fepExempt: 0 },
        utility: { total: 250000, fepExempt: 0 },
        authentication: { total: 1000, fepExempt: 0 },
        service: { total: 0, fepExempt: 0 },
      },
    }),
  );
  const listOnly = calculateWhatsAppCosts(
    baseInput({
      market: "North America",
      currency: "USD",
      applyVolumeTiers: false,
      categories: {
        marketing: { total: 0, fepExempt: 0 },
        utility: { total: 250000, fepExempt: 0 },
        authentication: { total: 1000, fepExempt: 0 },
        service: { total: 0, fepExempt: 0 },
      },
    }),
  );
  assert.equal(tiered.authInternationalApplied, false);
  assert.ok(tiered.categories.utility.tierSlices.length >= 2);
  assert.ok(tiered.categories.utility.subtotal < listOnly.categories.utility.subtotal);
}

// 7. Provider markup & taxes OFF by default, separated when enabled
{
  const off = calculateWhatsAppCosts(DEFAULT_CALCULATOR_INPUT);
  assert.equal(off.optionalEstimates.includeProviderMarkup, false);
  assert.equal(off.optionalEstimates.includeTax, false);
  assert.equal(off.optionalEstimates.providerMarkupAmount, 0);
  assert.equal(off.optionalEstimates.taxAmount, 0);
  assert.equal(off.estimatedTotalWithAddons, off.metaCoreSubtotal);

  const on = calculateWhatsAppCosts({
    ...DEFAULT_CALCULATOR_INPUT,
    optionalEstimates: {
      includeProviderMarkup: true,
      providerMarkupMode: "percent",
      providerMarkupValue: 10,
      includeTax: true,
      taxPercent: 18,
    },
  });
  const expectedMarkup = on.metaCoreSubtotal * 0.1;
  const expectedTax = (on.metaCoreSubtotal + expectedMarkup) * 0.18;
  assert.ok(Math.abs(on.optionalEstimates.providerMarkupAmount - expectedMarkup) < 1e-6);
  assert.ok(Math.abs(on.optionalEstimates.taxAmount - expectedTax) < 1e-6);
  assert.ok(
    Math.abs(
      on.estimatedTotalWithAddons - (on.metaCoreSubtotal + expectedMarkup + expectedTax),
    ) < 1e-6,
  );
}

console.log("ALL_WHATSAPP_CALCULATOR_SCENARIOS_PASSED (7/7 groups)");
