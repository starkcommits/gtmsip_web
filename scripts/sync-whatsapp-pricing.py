#!/usr/bin/env python3
"""Parse Meta's downloaded WhatsApp Business Platform rate-card & volume-tier workbooks
into versioned JSON (`src/data/whatsappPricing.json`) and report any rate diffs.

Usage:
  python3 scripts/sync-whatsapp-pricing.py <dir-with-downloaded-meta-files> [--effective-date 2026-10-01] [--verified-date 2026-12-05]
"""

from __future__ import annotations

import argparse
import glob
import json
import os
import re
import sys
import xml.etree.ElementTree as ET
import zipfile
from typing import Any

OUTPUT_PATH = os.path.join(
    os.path.dirname(os.path.dirname(os.path.abspath(__file__))),
    "src",
    "data",
    "whatsappPricing.json",
)

CURRENCY_ORDER = [
    "USD",
    "INR",
    "EUR",
    "GBP",
    "AED",
    "ARS",
    "AUD",
    "BRL",
    "CLP",
    "COP",
    "IDR",
    "MXN",
    "MYR",
    "PEN",
    "SAR",
    "SGD",
]

CURRENCY_SYMBOLS: dict[str, str] = {
    "USD": "$",
    "INR": "₹",
    "EUR": "€",
    "GBP": "£",
    "AED": "AED ",
    "ARS": "ARS ",
    "AUD": "A$",
    "BRL": "R$",
    "CLP": "CLP ",
    "COP": "COP ",
    "IDR": "Rp ",
    "MXN": "MX$",
    "MYR": "RM ",
    "PEN": "S/ ",
    "SAR": "SAR ",
    "SGD": "S$",
}

REGIONAL_GROUPS = {
    "North America",
    "Rest of Africa",
    "Rest of Asia Pacific",
    "Rest of Central & Eastern Europe",
    "Rest of Latin America",
    "Rest of Middle East",
    "Rest of Western Europe",
    "Other",
}

MARKET_CALLING_CODES: dict[str, str] = {
    "Argentina": "+54",
    "Bangladesh": "+880",
    "Brazil": "+55",
    "Chile": "+56",
    "Colombia": "+57",
    "Egypt": "+20",
    "France": "+33",
    "Germany": "+49",
    "Hong Kong": "+852",
    "Hungary": "+36",
    "India": "+91",
    "Indonesia": "+62",
    "Iraq": "+964",
    "Israel": "+972",
    "Italy": "+39",
    "Kazakhstan": "+7",
    "Kuwait": "+965",
    "Malaysia": "+60",
    "Mexico": "+52",
    "Morocco": "+212",
    "Nepal": "+977",
    "Netherlands": "+31",
    "Nigeria": "+234",
    "Oman": "+968",
    "Pakistan": "+92",
    "Peru": "+51",
    "Poland": "+48",
    "Qatar": "+974",
    "Romania": "+40",
    "Russia": "+7",
    "Saudi Arabia": "+966",
    "Singapore": "+65",
    "South Africa": "+27",
    "Spain": "+34",
    "Sri Lanka": "+94",
    "Turkey": "+90",
    "Ukraine": "+380",
    "United Arab Emirates": "+971",
    "United Kingdom": "+44",
    "North America": "+1 (US, Canada)",
    "Rest of Africa": "40 African countries (incl. Kenya +254, Ghana +233)",
    "Rest of Asia Pacific": "16 APAC markets (incl. Australia +61, Japan +81, Philippines +63)",
    "Rest of Central & Eastern Europe": "16 CEE markets (incl. Greece +30, Czechia +420, Bulgaria +359)",
    "Rest of Latin America": "15 LATAM markets (incl. Ecuador +593, Uruguay +598, Dominican Rep.)",
    "Rest of Middle East": "4 Middle East markets (Bahrain +973, Jordan +962, Lebanon +961, Yemen +967)",
    "Rest of Western Europe": "9 Western European markets (incl. Switzerland +41, Sweden +46, Ireland +353)",
    "Other": "All other country calling codes",
}


def read_xlsx_cells(path: str) -> dict[str, list[dict[str, str]]]:
    with zipfile.ZipFile(path) as z:
        shared: list[str] = []
        if "xl/sharedStrings.xml" in z.namelist():
            root = ET.fromstring(z.read("xl/sharedStrings.xml"))
            ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
            for si in root.findall("m:si", ns):
                shared.append(
                    "".join(
                        t.text or ""
                        for t in si.iter(
                            "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"
                        )
                    )
                )
        wb = ET.fromstring(z.read("xl/workbook.xml"))
        ns = {"m": "http://schemas.openxmlformats.org/spreadsheetml/2006/main"}
        rels = ET.fromstring(z.read("xl/_rels/workbook.xml.rels"))
        rmap = {r.attrib["Id"]: r.attrib["Target"] for r in rels}
        out: dict[str, list[dict[str, str]]] = {}
        for sh in wb.findall(".//m:sheet", ns):
            name = sh.attrib["name"]
            rid = sh.attrib[
                "{http://schemas.openxmlformats.org/officeDocument/2006/relationships}id"
            ]
            target = rmap[rid].lstrip("/")
            if not target.startswith("xl/"):
                target = "xl/" + target
            sroot = ET.fromstring(z.read(target))
            rows: list[dict[str, str]] = []
            for row in sroot.findall(".//m:sheetData/m:row", ns):
                cells: dict[str, str] = {}
                for c in row.findall("m:c", ns):
                    ref = c.attrib.get("r", "")
                    col = "".join(ch for ch in ref if ch.isalpha())
                    t = c.attrib.get("t")
                    v = c.find("m:v", ns)
                    is_el = c.find("m:is", ns)
                    if v is not None and v.text is not None:
                        cells[col] = shared[int(v.text)] if t == "s" else v.text
                    elif is_el is not None:
                        cells[col] = "".join(
                            el.text or ""
                            for el in is_el.iter(
                                "{http://schemas.openxmlformats.org/spreadsheetml/2006/main}t"
                            )
                        )
                if cells:
                    rows.append(cells)
            out[name] = rows
        return out


def parse_num(raw: str | None) -> float | None:
    if raw is None:
        return None
    s = raw.strip()
    if not s or s.lower() == "n/a" or s == "--":
        return None
    # Preserve clean precision without float artifacts
    val = float(s)
    return round(val, 6)


def parse_int_bound(raw: str | None) -> int | None:
    if raw is None:
        return None
    s = raw.strip()
    if not s or s.lower() == "n/a" or s == "--":
        return None
    return int(round(float(s)))


def slugify_market(name: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", name.lower()).strip("-")


def build_data(
    source_dir: str,
    effective_date: str,
    verified_date: str,
) -> dict[str, Any]:
    list_files = sorted(glob.glob(os.path.join(source_dir, "*_list_rates.csv")))
    if len(list_files) != 16:
        raise RuntimeError(
            f"Expected 16 *_list_rates.csv workbooks in {source_dir}, found {len(list_files)}"
        )

    markets_meta: list[dict[str, Any]] = []
    list_rates: dict[str, dict[str, dict[str, float | None]]] = {}
    volume_tiers: dict[str, dict[str, dict[str, list[dict[str, Any]] | None]]] = {}

    for lf in list_files:
        cur = os.path.basename(lf).split("_")[0]
        sheets = read_xlsx_cells(lf)
        rows = sheets["List rates"]
        header_idx = next(
            i for i, r in enumerate(rows) if r.get("A") == "Market" and r.get("B") == "Currency"
        )
        cur_rates: dict[str, dict[str, float | None]] = {}
        ordered_markets: list[str] = []
        for r in rows[header_idx + 1 :]:
            market = r.get("A", "").strip()
            if not market:
                continue
            ordered_markets.append(market)
            cur_rates[market] = {
                "marketing": parse_num(r.get("C")),
                "utility": parse_num(r.get("D")),
                "authentication": parse_num(r.get("E")),
                "authenticationInternational": parse_num(r.get("F")),
                "service": parse_num(r.get("G")),
            }
        if not markets_meta:
            for m in ordered_markets:
                markets_meta.append(
                    {
                        "id": slugify_market(m),
                        "name": m,
                        "group": "regional" if m in REGIONAL_GROUPS else "country",
                        "callingCodeHint": MARKET_CALLING_CODES.get(m, ""),
                    }
                )
        list_rates[cur] = cur_rates

        vt_path = os.path.join(source_dir, f"{cur}_volume_tiers.csv")
        if not os.path.exists(vt_path):
            raise RuntimeError(f"Missing volume tier file: {vt_path}")
        vt_rows = read_xlsx_cells(vt_path)["Volume tiers"]
        header_vt = next(
            i
            for i, r in enumerate(vt_rows)
            if r.get("B") == "Currency" and r.get("C") == "From"
        )
        cur_tiers: dict[str, dict[str, list[dict[str, Any]] | None]] = {}
        current_market: str | None = None
        for r in vt_rows[header_vt + 1 :]:
            if r.get("A"):
                current_market = r["A"].strip()
                cur_tiers[current_market] = {
                    "utility": [],
                    "authentication": [],
                    "authenticationInternational": [],
                }
            if not current_market:
                continue

            def append_tier(key: str, c_from: str, c_to: str, c_rate: str, c_disc: str) -> None:
                rate = parse_num(r.get(c_rate))
                if rate is None:
                    return
                from_val = parse_int_bound(r.get(c_from))
                to_val = parse_int_bound(r.get(c_to))
                disc_val = parse_num(r.get(c_disc)) or 0.0
                target_list = cur_tiers[current_market][key]
                assert target_list is not None
                target_list.append(
                    {
                        "from": from_val if from_val is not None else 0,
                        "to": to_val,
                        "rate": rate,
                        "discountPct": round(abs(disc_val) * 100, 2),
                    }
                )

            append_tier("utility", "C", "D", "F", "G")
            append_tier("authentication", "H", "I", "K", "L")
            append_tier("authenticationInternational", "M", "N", "P", "Q")

        for m, cats in cur_tiers.items():
            if not cats["authenticationInternational"]:
                cats["authenticationInternational"] = None

        volume_tiers[cur] = cur_tiers

    currencies_meta = [
        {"code": c, "symbol": CURRENCY_SYMBOLS.get(c, c)}
        for c in CURRENCY_ORDER
        if c in list_rates
    ]

    return {
        "schemaVersion": 1,
        "sourceUrl": "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing",
        "secondarySources": {
            "platformPricingPage": "https://whatsappbusiness.com/products/platform-pricing/",
            "volumeTiersDoc": "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/volume-tiers",
            "authInternationalDoc": "https://developers.facebook.com/documentation/business-messaging/whatsapp/pricing/authentication-international-rates",
        },
        "rateCardEffectiveDate": effective_date,
        "lastVerifiedDate": verified_date,
        "upcomingUpdateNote": "Meta has published scheduled rate updates effective January 1, 2027 (USD decreases for India & Indonesia; INR unchanged for India and higher for other markets; IDR & Colombia changes).",
        "rules": {
            "freeServiceMonthlyAllowancePerPhoneNumber": 1000,
            "freeEntryPointWindowMaxHours": 168,
            "customerServiceWindowHours": 24,
            "utilityInCswBilledAsRegularSince": "2026-10-01",
            "serviceChargedAfterAllowanceSince": "2026-10-01",
            "metaBusinessAgent": {
                "introducedDate": "2026-07-01",
                "usdPerMillionTokens": 2.0,
                "typicalTokensPerMessageMin": 20000,
                "typicalTokensPerMessageMax": 25000,
                "typicalUsdPerMessageMin": 0.04,
                "typicalUsdPerMessageMax": 0.05,
                "exemptInFreeEntryPointWindow": False,
                "eligibleForVolumeTiers": False,
            },
        },
        "currencies": currencies_meta,
        "markets": markets_meta,
        "listRates": {c: list_rates[c] for c in CURRENCY_ORDER if c in list_rates},
        "volumeTiers": {c: volume_tiers[c] for c in CURRENCY_ORDER if c in volume_tiers},
    }


def summarize_diff(old: dict[str, Any], new: dict[str, Any]) -> list[str]:
    diffs: list[str] = []
    if old.get("rateCardEffectiveDate") != new.get("rateCardEffectiveDate"):
        diffs.append(
            f"effectiveDate: {old.get('rateCardEffectiveDate')} -> {new.get('rateCardEffectiveDate')}"
        )
    for cur, markets in new["listRates"].items():
        old_cur = old.get("listRates", {}).get(cur, {})
        for m, cats in markets.items():
            old_m = old_cur.get(m, {})
            for k, v in cats.items():
                if old_m.get(k) != v:
                    diffs.append(f"listRates[{cur}][{m}].{k}: {old_m.get(k)} -> {v}")
    return diffs


def main() -> int:
    parser = argparse.ArgumentParser()
    parser.add_argument("source_dir", help="Directory containing downloaded Meta rate-card files")
    parser.add_argument("--effective-date", default="2026-10-01")
    parser.add_argument("--verified-date", default="2026-12-05")
    parser.add_argument("--check", action="store_true", help="Exit 1 if output would change without writing")
    args = parser.parse_args()

    new_data = build_data(args.source_dir, args.effective_date, args.verified_date)
    if os.path.exists(OUTPUT_PATH):
        with open(OUTPUT_PATH, "r", encoding="utf-8") as f:
            old_data = json.load(f)
        diffs = summarize_diff(old_data, new_data)
        print(f"Found {len(diffs)} list-rate changes compared to existing JSON.")
        for d in diffs[:30]:
            print(" ", d)
        if args.check:
            return 1 if diffs else 0
    else:
        print(f"Creating new file at {OUTPUT_PATH}")

    os.makedirs(os.path.dirname(OUTPUT_PATH), exist_ok=True)
    with open(OUTPUT_PATH, "w", encoding="utf-8") as f:
        json.dump(new_data, f, indent=2)
        f.write("\n")
    print(
        f"Wrote {OUTPUT_PATH} ({len(new_data['currencies'])} currencies, {len(new_data['markets'])} markets)."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
