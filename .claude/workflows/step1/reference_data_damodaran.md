# REFERENCE DATA — Damodaran Workbooks (Extracted 2026-10-06)

> **Source:** `wacccalc.xlsx` (converted from .xls) + `capstruo.xlsx` — `data_only=True` mode
> **JSON:** `.claude/step1/reference_data_damodaran.json`
> **Coverage:** 4 rating tables, 154 countries, 96 industries
> **Method:** openpyxl with cached cell values — data_only=True

---

## §1. SYNTHETIC RATING TABLES (ICR → Rating → Default Spread)

> **Firm type selector:** `type=1` (large manufacturing), `type=2` (small/risky), `type=3` (large financial), `type=4` (small financial)
> **Formula:** ICR = EBIT / Interest Expense → VLOOKUP → Rating → Spread → Kd = Rf + Spread

> **⚠️ CRITICAL:** "Type 1" means DIFFERENT firm types in DIFFERENT spreadsheets.
> - In `wacccalc`: Type 1 = Large Manufacturing / Non-Financial (D2/D → Aaa scale)
> - In `capstruo`: Type 1 = Large Financial Service Firm (D → AAA scale)
> - The system's 4-type system correctly distinguishes both.

### Type 1 — Large Manufacturing / Non-Financial Firms (wacccalc)

**Source:** `wacccalc.xlsx` "Synthetic rating" rows 18–34

| ICR > | ICR ≤ | Rating | Default Spread |
|---|---|---|---|
| -100,000 | 0.20 | D2/D | 12.00% |
| 0.20 | 0.65 | Caa/CCC | 10.00% |
| 0.65 | 0.80 | Ca2/CC | 8.00% |
| 0.80 | 1.25 | C2/C | 7.00% |
| 1.25 | 1.50 | B3/B- | 6.00% |
| 1.50 | 1.75 | B2/B | 5.00% |
| 1.75 | 2.00 | B1/B+ | 4.00% |
| 2.00 | 2.25 | Ba2/BB | 3.25% |
| 2.25 | 2.50 | Ba1/BB+ | 2.75% |
| 2.50 | 3.00 | Baa2/BBB | 1.75% |
| 3.00 | 4.25 | A3/A- | 1.20% |
| 4.25 | 5.50 | A2/A | 1.00% |
| 5.50 | 6.50 | A1/A+ | 0.90% |
| 6.50 | 8.50 | Aa2/AA | 0.70% |
| 8.50 | 100,000 | Aaa/AAA | 0.40% |

### Type 2 — Smaller and Riskier Non-Financial Firms (wacccalc)

**Source:** `wacccalc.xlsx` "Synthetic rating" rows 38–53

| ICR > | ICR ≤ | Rating | Default Spread |
|---|---|---|---|
| -100,000 | 0.50 | D2/D | 12.00% |
| 0.50 | 0.80 | Caa/CCC | 10.00% |
| 0.80 | 1.25 | Ca2/CC | 8.00% |
| 1.25 | 1.50 | C2/C | 7.00% |
| 1.50 | 2.00 | B3/B- | 6.00% |
| 2.00 | 2.50 | B2/B | 5.00% |
| 2.50 | 3.00 | B1/B+ | 4.00% |
| 3.00 | 3.50 | Ba2/BB | 3.25% |
| 3.50 | 4.00 | Ba1/BB+ | 2.75% |
| 4.00 | 4.50 | Baa2/BBB | 1.75% |
| 4.50 | 6.00 | A3/A- | 1.20% |
| 6.00 | 7.50 | A2/A | 1.00% |
| 7.50 | 9.50 | A1/A+ | 0.90% |
| 9.50 | 12.50 | Aa2/AA | 0.70% |
| 12.50 | 100,000 | Aaa/AAA | 0.40% |

### Type 3 — Large Financial Service Firms (capstruo)

**Source:** `capstruo.xlsx` "Default Spreads and Ratios" rows 15–29

| ICR > | ICR ≤ | Rating | Default Spread |
|---|---|---|---|
| -100,000 | 0.05 | D | 12.00% |
| 0.05 | 0.10 | C | 10.50% |
| 0.10 | 0.20 | CC | 9.50% |
| 0.20 | 0.30 | CCC | 8.75% |
| 0.30 | 0.40 | B- | 7.25% |
| 0.40 | 0.50 | B | 6.50% |
| 0.50 | 0.60 | B+ | 5.50% |
| 0.60 | 0.75 | BB | 4.00% |
| 0.75 | 0.90 | BB+ | 3.00% |
| 0.90 | 1.20 | BBB | 2.00% |
| 1.20 | 1.50 | A- | 1.30% |
| 1.50 | 2.00 | A | 1.00% |
| 2.00 | 2.50 | A+ | **0.85%** |
| 2.50 | 3.00 | AA | 0.70% |
| 3.00 | 100,000 | AAA | 0.40% |

### Type 4 — Smaller and Riskier Financial Service Firms (capstruo)

**Source:** `capstruo.xlsx` "Default Spreads and Ratios" rows 34–48

| ICR > | ICR ≤ | Rating | Default Spread |
|---|---|---|---|
| -100,000 | 0.05 | D | 12.00% |
| 0.05 | 0.10 | C | 10.50% |
| 0.10 | 0.20 | CC | 9.50% |
| 0.20 | 0.30 | CCC | 8.75% |
| 0.30 | 0.40 | B- | 7.25% |
| 0.40 | 0.55 | B | 6.50% |
| 0.55 | 0.70 | B+ | 5.50% |
| 0.70 | 1.00 | BB | 4.00% |
| 1.00 | 1.20 | BB+ | 3.00% |
| 1.00 | 1.50 | BBB | 2.00% |
| 1.50 | 2.00 | A- | 1.30% |
| 2.00 | 2.50 | A | 1.00% |
| 2.50 | 3.00 | A+ | 0.85% |
| 3.00 | 3.50 | AA | 0.70% |
| 3.50 | 100,000 | AAA | 0.40% |

---

## §2. COUNTRY RISK PREMIUM TABLE (154 countries)

**Source:** `wacccalc.xlsx` "Country equity risk premiums"
**Fields:** Country, GDP (billions USD), Adj. Default Spread, Total Risk Premium, Country Risk Premium (CRP)

**Sample — Top 20 by CRP:**

| Country | GDP (B USD) | Adj. Default Spread | Total Risk Premium | **CRP** |
|---|---|---|---|---|
| Argentina | 609.9 | 7.50% | 17.00% | 11.25% |
| Belize | 1.6 | 9.00% | 19.25% | 13.50% |
| Ecuador | — | 9.00% | 19.25% | 13.50% |
| Greece | 219.7 | 5.00% | 13.75% | 7.50% |
| Venezuela | — | 18.00% | 29.00% | 27.00% |
| Belarus | 71.7 | 6.50% | 15.50% | 9.75% |
| Barbados | 3.7 | 6.50% | 15.50% | 9.75% |
| Bosnia | — | 6.50% | 15.50% | 9.75% |
| Mongolia | 10.9 | 6.50% | 15.50% | 9.75% |
| Albania | 12.9 | 4.50% | 12.50% | 6.75% |
| Angola | 124.2 | 3.00% | 10.25% | 4.50% |
| Bolivia | 30.6 | 3.60% | 11.15% | 5.40% |
| Brazil | 1,920.1 | 1.90% | 8.60% | 2.85% |
| China | 17,734.1 | 1.15% | 7.15% | 1.73% |
| India | 3,385.0 | 1.90% | 8.60% | 2.85% |
| Indonesia | 1,319.0 | 1.80% | 8.30% | 2.70% |
| Vietnam | — | 2.80% | 10.10% | 4.20% |
| Thailand | 495.3 | 1.00% | 7.00% | 1.50% |
| Malaysia | 406.3 | 0.85% | 6.85% | 1.28% |
| Mexico | 1,293.0 | 1.90% | 8.60% | 2.85% |

**Zero-CRP countries (mature market ERP base):**
Australia, Austria, Belgium, Canada, Denmark, Finland, France, Germany, Hong Kong, Ireland, Israel, Italy, Japan, Netherlands, New Zealand, Norway, Singapore, South Korea, Spain, Sweden, Switzerland, UK, USA

**Full table:** `.claude/step1/reference_data_damodaran.json` → `countries[]`

---

## §3. INDUSTRY BETA TABLE (96 industries)

**Source:** `wacccalc.xlsx` "Global industry averages"
**Fields:** Industry Name, Number of Firms, Unlevered Beta (β_U), Levered Beta (β_L)

**Sample — Top 20 by Unlevered Beta:**

| Industry | Firms | β_U | β_L | Note |
|---|---|---|---|---|
| Bank (Money Center) | 604 | 0.3854 | 1.0239 | High leverage |
| Banks (Regional) | 911 | 0.4940 | 0.6559 | Lower leverage |
| Brokerage & Investment Banking | 551 | 0.4528 | 1.0481 | |
| Cable TV | 64 | 0.7052 | 0.9647 | |
| Drugs (Biotechnology) | 782 | 1.1204 | 1.1578 | High risk |
| Semiconductor | 627 | 1.2278 | 1.3304 | |
| Semiconductor Equip | 172 | 1.1718 | 1.2844 | |
| Retail (Building Supply) | 233 | 0.6681 | 0.7941 | |
| Tobacco | 41 | 0.4877 | 0.6303 | Defensive |
| Utility (General) | 306 | 0.2993 | 0.4301 | Low risk |
| Financial Services | 1,008 | 0.5533 | 0.9180 | |
| Advertising | 253 | 1.0965 | 1.2724 | High cyclicality |
| Air Transport | 158 | 0.6427 | 1.0884 | High leverage |
| Auto & Truck | 125 | 0.8388 | 1.2809 | |
| Insurance (Prop/Cas) | 607 | 0.5914 | 0.8088 | |
| Broadcasting | 138 | 1.0528 | 1.3481 | |
| Beverage (Alcoholic) | 216 | 0.6872 | 0.7906 | |

**Full table:** `.claude/step1/reference_data_damodaran.json` → `industries[]`

---

## §4. KEY FORMULA CHAIN

```
INPUTS
  EBIT                          → ICR = EBIT / Interest
  Interest Expense               ↗
  Risk-Free Rate (Rf)            → Kd = Rf + Default_Spread
  ERP + CRP                     → Ke = Rf + β_L × (ERP + CRP)
  β_U (industry lookup)          → β_L = β_U × (1 + (1-t) × D/E)
  Tax Rate                      → NOPAT = EBIT × (1-t)
  D/E ratio                     → Capital Structure

SYNTHETIC RATING CHAIN:
  ICR → Rating Table (by firm type) → Default Spread → Kd = Rf + Spread

COST OF CAPITAL:
  WACC = D/(D+E) × Kd × (1-t) + E/(D+E) × Ke

COST OF EQUITY:
  Ke = Rf + β_L × (ERP + CRP)
  [CRP = Country Risk Premium — lookup by country]
```

---

## §5. REFERENCE DATA → FORMULA MAPPING

| Reference Data | Consumed By | Formula # |
|---|---|---|
| Rating Table (type 1) | Kd (large non-financial) | G-06 |
| Rating Table (type 2) | Kd (small/risky non-financial) | G-06 |
| Rating Table (type 3) | Kd (large financial) | G-06 |
| Rating Table (type 4) | Kd (small financial) | G-06 |
| Default Spread | Kd = Rf + spread | G-06 |
| ICR | Rating lookup input | #405 |
| Country CRP | Ke = Rf + β × (ERP + CRP) | Leaf input |
| Industry β_U | β_L = β_U × (1 + (1-t) × D/E) | #89 |
| ERP | Ke = Rf + β × (ERP + CRP) | Leaf input |
| Rf | Ke, Kd | Leaf input |
| Tax Rate | NOPAT, WACC | Leaf input |

---

## §6. IMPLEMENTATION RECOMMENDATION

### Option A — Embed lookup tables as code constants (Recommended for P0)

```python
# Formula path: syntheticRating(type, icr) → {rating, spread}
LARGE_MFG_RATING_TABLE = [
    (0.20,   'D2/D',    0.12),
    (0.65,   'Caa/CCC', 0.10),
    ...
]

def synthetic_rating(icr: Decimal, firm_type: int) -> tuple[str, Decimal]:
    table = {1: LARGE_MFG_RATING_TABLE, 2: SMALL_RISKY_TABLE, ...}[firm_type]
    for (icr_max, rating, spread) in table:
        if icr <= icr_max:
            return rating, Decimal(spread)
    return table[-1][1], Decimal(table[-1][2])

def cost_of_debt_from_rating(icr: Decimal, rf: Decimal, firm_type: int) -> Decimal:
    _, spread = synthetic_rating(icr, firm_type)
    return rf + spread
```

### Option B — Load from reference_data_damodaran.json at runtime

```python
with open('reference_data_damodaran.json') as f:
    TABLES = json.load(f)
```

### Option C — Keep as Damodaran-only (no system integration)

The rating calculation remains in the Damodaran Excel. The system uses the computed Kd/Rating values as inputs.

**Recommendation: Option A** — tables are small enough (60 rows total) to embed as code constants. No external data dependency.

---

## §7. VALIDATION CHECKLIST

- [ ] Synthetic rating: 4 firm types × 15 bands = 60 rows → all extracted ✅
- [ ] Country CRP: 154 countries → all extracted ✅
- [ ] Industry β_U: 96 industries → all extracted ✅
- [ ] Rating → Kd chain: documented ✅
- [ ] WACC integration: documented ✅
- [ ] G-06 P0 gap: RESOLVED (reference data extracted, implementation option identified)
- [ ] G-07 lease→WACC: DATA gap (needs IFRS16 lease capitalization → add to debt)
- [ ] G-11 LBO schedule: DATA gap (needs amortization schedule formula)
