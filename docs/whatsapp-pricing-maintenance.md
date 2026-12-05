# WhatsApp Pricing Rate-Card Maintenance

`src/data/whatsappPricing.json` powers the public calculator at `/tools/whatsapp-window-calculator`. It is generated directly from Meta's official published per-message rate cards and volume-tier spreadsheets.

## Official Sources

- **Canonical Developer Documentation & Downloads:** <https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing>
- **WhatsApp Business Platform Overview:** <https://whatsappbusiness.com/products/platform-pricing/>
- **Volume Tiers Documentation:** <https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/volume-tiers>
- **Authentication-International Rates:** <https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/authentication-international-rates>

## Verification & Update Workflow

Meta publishes rate cards ahead of each pricing calendar effective date (for example, October 1, 2026, with upcoming currency FX adjustments already published for January 1, 2027).

1. Download all 16 official `*_list_rates.csv` and 16 `*_volume_tiers.csv` spreadsheets from Meta's rate-card table on the official developer pricing page into a local folder (note: Meta's CDN currently serves `.xlsx` workbooks under `.csv` filenames; `scripts/sync-whatsapp-pricing.py` reads the `.xlsx` XML directly).
2. Run a dry check against the repository dataset:
   ```bash
   python3 scripts/sync-whatsapp-pricing.py /path/to/downloaded_csvs --check
   ```
3. Review the printed rate diffs and verify policy changes (monthly free Service allowance, FEP window duration/eligibility, Utility-in-CSW billing status, and Meta Business Agent token pricing).
4. Once verified, regenerate `src/data/whatsappPricing.json` with the new effective date and today's verification date:
   ```bash
   python3 scripts/sync-whatsapp-pricing.py /path/to/downloaded_csvs \
     --effective-date YYYY-MM-DD \
     --verified-date YYYY-MM-DD
   ```
5. Re-run the calculator scenario checks and build:
   ```bash
   node --experimental-strip-types scripts/verify-whatsapp-calculator.mjs
   npx tsc --noEmit && npm run build
   ```

> Never bump `lastVerifiedDate` or `rateCardEffectiveDate` without inspecting the actual downloaded Meta rate tables first.
