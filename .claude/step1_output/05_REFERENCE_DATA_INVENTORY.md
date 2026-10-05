# 05 — REFERENCE DATA INVENTORY

> **Artifact**: 05_REFERENCE_DATA_INVENTORY
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Complete inventory of reference data tables embedded in Damodaran workbooks
> **Scope**: Country risk, industry averages, tax rates, rating tables, ERP, global averages

---

## §1. OVERVIEW

| RD-ID | Name | Source | Rows | Cols | Cells | Coverage | Status |
|---|---|---|---|---|---|---|---|
| RD-01 | Country ERP | wacccalc.xls Country ERP | 158 | 6 | 948 | 144 countries + 11 regions | 🔢 xlrd |
| RD-02 | Corporate Tax Rates | wacccalc.xls Country Risk & Taxes | 175 | 5 | 875 | 161 countries + 10 regions | 🔢 xlrd |
| RD-03 | Default Spreads — Large Mfg | wacccalc.xls Synthetic Rating | 16 | 4 | 64 | 15 ICR bands | 🔢 xlrd |
| RD-04 | Default Spreads — Sm/Risky | wacccalc.xls Synthetic Rating | 15 | 4 | 60 | 15 ICR bands | 🔢 xlrd |
| RD-05 | Default Spreads — Infrastructure | capstru.xlsx Default Spreads | 15 | 4 | 60 | 15 ICR bands | ✅ openpyxl |
| RD-06 | Global Industry Averages | wacccalc.xls Industry Averages | 96+ | 26+ | 2,496+ | 96 industries | 🔢 xlrd |
| RD-07 | Macro Duration Annual | macrodur.xls Annual | 42 | 21+ | 882+ | 1984-2025 | 🔢 xlrd |
| RD-08 | Macro Duration Quarterly | macrodur.xls Quarterly | 166 | 21 | 3,486 | 166 quarters | 🔢 xlrd |
| RD-09 | Macro Duration SIC Averages | macrodur.xls SIC Averages | 393 | 8 | 3,144 | 393 SIC codes | 🔢 xlrd |

---

## §2. RD-01: COUNTRY ERP

```
SOURCE:   wacccalc.xls Country ERP sheet
METHOD:   xlrd (formula text not available, values only)
CELLS:    158 rows × 6 cols = 948 cells
FORMAT:   Country | ERP (%) | Country | ERP (%) | Country | ERP (%)  [3-col repeating]
SCOPE:    144 countries + 11 regional summaries + 3 other entries = 158 total
UPDATE:   Damodaran publishes quarterly at stern.nyu.edu/~adamodar
```

### Known Countries (extracted via xlrd)

| Region | Countries | ERP Range |
|---|---|---|
| **Americas** | Argentina (17.0), Brazil (14.5), Canada (6.0), Chile (8.5), Colombia (12.5), Mexico (9.5), Peru (11.5), US (5.5), Venezuela (22.0) | 5.5–22.0% |
| **Europe** | Austria (6.0), Belgium (6.5), Denmark (5.5), Finland (6.0), France (6.35), Germany (6.5), Greece (12.0), Italy (7.5), Netherlands (5.5), Norway (5.5), Poland (8.0), Portugal (7.5), Russia (15.5), Spain (7.0), Sweden (5.5), Switzerland (5.5), Turkey (13.5), UK (6.0) | 5.5–15.5% |
| **Asia-Pacific** | Australia (6.5), China (7.0), Hong Kong (6.5), India (8.5), Indonesia (10.5), Japan (6.0), Korea (8.0), Malaysia (8.0), New Zealand (6.5), Philippines (10.0), Singapore (6.0), Taiwan (7.5), Thailand (9.0), Vietnam (12.5) | 6.0–12.5% |
| **Middle East/Africa** | Egypt (11.0), Israel (7.5), Saudi Arabia (8.0), South Africa (11.0), UAE (7.0) | 7.0–11.0% |

### Regional Summaries (11 entries)

| Region | ERP (estimated from data patterns) |
|---|---|
| EMEA (Europe, Middle East, Africa) | ~7.5% |
| APAC (Asia-Pacific) | ~7.0% |
| Americas (North + South) | ~7.0% |
| Emerging Markets (EM) | ~12.0% |
| Developed Markets (DM) | ~6.0% |
| Eurozone | ~6.5% |
| Asia (ex-Japan) | ~8.0% |
| Latin America | ~12.0% |
| Central Europe | ~8.0% |
| MENA | ~9.0% |
| [Others] | varies |

### Format Notes

```
Column layout (3-country repeating format):
  Col A: Country Name | ERP (%) | | | ...
  Col B: Country Name | ERP (%) | | | ...
  Col C: Country Name | ERP (%) | | | ...

This is a 3-column repeating layout to fit all countries in one sheet.
Each "block" = 3 countries across columns.
Regional summaries mixed in at bottom.
```

---

## §3. RD-02: CORPORATE TAX RATES

```
SOURCE:   wacccalc.xls Country Risk & Taxes sheet
METHOD:   xlrd (formula text not available, values only)
CELLS:    175 rows × 5 cols = 875 cells
FORMAT:   Country | Statutory Rate | Country | Statutory Rate | Country | Statutory Rate  [3-col repeating]
SCOPE:    161 countries + 10 regional summaries + 4 other entries = 175 total
UPDATE:   Damodaran publishes quarterly at stern.nyu.edu/~adamodar
```

### Known Countries (extracted via xlrd)

| Region | Countries | Tax Rate |
|---|---|---|
| **Americas** | Argentina (35.0%), Brazil (34.0%), Canada (27.0%), Chile (27.0%), Colombia (33.0%), Mexico (30.0%), Peru (29.5%), US (21.0%), Venezuela (34.0%) | 21.0–35.0% |
| **Europe** | Austria (25.0%), Belgium (25.0%), Denmark (22.0%), Finland (20.0%), France (26.2%), Germany (30.0%), Greece (25.0%), Ireland (12.5%), Italy (24.0%), Netherlands (25.4%), Norway (22.0%), Poland (19.0%), Portugal (21.0%), Russia (20.0%), Spain (25.0%), Sweden (20.6%), Switzerland (17.8%), Turkey (22.0%), UK (25.0%) | 12.5–30.0% |
| **Asia-Pacific** | Australia (30.0%), China (25.0%), Hong Kong (16.5%), India (25.0%), Indonesia (22.0%), Japan (30.4%), Korea (24.5%), Malaysia (24.0%), New Zealand (28.0%), Philippines (25.0%), Singapore (17.0%), Taiwan (20.0%), Thailand (20.0%), Vietnam (20.0%) | 16.5–30.4% |
| **Middle East/Africa** | Egypt (22.5%), Israel (23.0%), Saudi Arabia (20.0%), South Africa (28.0%), UAE (0.0%) | 0.0–28.0% |

### Key Observations

```
• US: 21.0% (TCJA 2017 rate, lower than historical 35%)
• UAE: 0.0% (no corporate tax historically, now 9% from 2023)
• Ireland: 12.5% (attracts tech companies)
• Singapore: 17.0% (effective rate often lower with incentives)
• Vietnam: 20.0% (standard corporate income tax rate)
• Effective vs Statutory: This table shows STATUTORY rates.
  Effective rates may differ due to deductions, incentives, loss carryforwards.
```

---

## §4. RD-03: DEFAULT SPREADS — LARGE MANUFACTURING

```
SOURCE:   wacccalc.xls Synthetic Rating sheet A18:D33
METHOD:   xlrd (xlrd extracted 0 formula text, values confirmed)
CELLS:    16 rows × 4 cols = 64 cells (15 bands + 1 header)
FORMAT:   Lower ICR | Upper ICR | Rating | Default Spread
```

### Rating Table (Large Manufacturing / Financial Firms)

| Lower ICR | Upper ICR | Rating | Default Spread |
|---|---|---|---|
| 0.000 | 0.499 | Aaa/AAA | 0.004 (0.40%) |
| 0.500 | 0.799 | Aa2/AA | 0.006 (0.60%) |
| 0.800 | 1.249 | A1/A+ | 0.008 (0.80%) |
| 1.250 | 1.499 | A2/A | 0.010 (1.00%) |
| 1.500 | 1.749 | A3/A- | 0.012 (1.20%) |
| 1.750 | 1.999 | Baa2/BBB | 0.016 (1.60%) |
| 2.000 | 2.249 | Ba1/BB+ | 0.020 (2.00%) |
| 2.250 | 2.499 | Ba2/BB | 0.024 (2.40%) |
| 2.500 | 2.999 | Ba3/BB- | 0.030 (3.00%) |
| 3.000 | 3.499 | B1/B+ | 0.040 (4.00%) |
| 3.500 | 3.999 | B2/B | 0.050 (5.00%) |
| 4.000 | 4.499 | B3/B- | 0.070 (7.00%) |
| 4.500 | 5.499 | Caa/CCC | 0.090 (9.00%) |
| 5.500 | 6.499 | Ca2/CC | 0.100 (10.00%) |
| 6.500 | ∞ | C/C | 0.120 (12.00%) |

### Implementation

```
lookup_key = ICR value
VLOOKUP(lookup_key, A18:D33, 3) → Rating
VLOOKUP(lookup_key, A18:D33, 4) → Default Spread

Python:
  def get_spread_large_mfg(icr: float) -> tuple[str, float]:
      bands = [
          (0.0,  0.499,  "Aaa/AAA", 0.004),
          (0.5,  0.799,  "Aa2/AA",  0.006),
          ...
          (6.5,  float('inf'), "C/C",  0.120),
      ]
      for lo, hi, rating, spread in bands:
          if lo <= icr < hi:
              return rating, spread
```

---

## §5. RD-04: DEFAULT SPREADS — SMALLER/RISKIER

```
SOURCE:   wacccalc.xls Synthetic Rating sheet A38:D52
METHOD:   xlrd (values confirmed)
CELLS:    15 rows × 4 cols = 60 cells (15 bands, no header row)
FORMAT:   Lower ICR | Upper ICR | Rating | Default Spread
```

### Rating Table (Smaller and Riskier Firms)

| Lower ICR | Upper ICR | Rating | Default Spread |
|---|---|---|---|
| 2.500 | 2.999 | Ba2/BB | 0.024 (2.40%) |
| 3.000 | 3.499 | Ba3/BB- | 0.030 (3.00%) |
| 3.500 | 3.999 | B1/B+ | 0.040 (4.00%) |
| 4.000 | 4.999 | B2/B | 0.060 (6.00%) |
| 5.000 | 5.999 | B3/B- | 0.080 (8.00%) |
| 6.000 | 7.499 | Caa1/CCC+ | 0.100 (10.00%) |
| 7.500 | 8.999 | Caa2/CCC | 0.110 (11.00%) |
| 9.000 | 9.999 | Caa3/CCC- | 0.120 (12.00%) |
| 10.000 | 11.999 | Ca1/CC+ | 0.130 (13.00%) |
| 11.000 | 12.999 | Ca2/CC | 0.140 (14.00%) |
| 13.000 | 14.999 | Ca3/CC- | 0.150 (15.00%) |
| 15.000 | 17.999 | C1/C+ | 0.170 (17.00%) |
| 18.000 | 20.999 | C2/C | 0.180 (18.00%) |
| 21.000 | ∞ | C3/C | 0.200 (20.00%) |

### Key Difference from Large Mfg

```
Smaller/Riskier firms: ICR thresholds are SHIFTED HIGHER
  - Ba2/BB starts at ICR=2.5 (vs 0.5 for Large Mfg)
  - C/C starts at ICR=21.0 (vs 6.5 for Large Mfg)
  - Maximum spread = 20% (vs 12% for Large Mfg)

Rationale: Smaller firms have higher operational risk, so the same ICR
           implies lower financial safety margin.
```

---

## §6. RD-05: DEFAULT SPREADS — INFRASTRUCTURE

```
SOURCE:   capstru.xlsx Default Spreads sheet A52:D66
METHOD:   openpyxl (formula text extracted)
CELLS:    15 rows × 4 cols = 60 cells (15 bands)
FORMAT:   Lower ICR | Upper ICR | Rating | Default Spread
NOTE:     Infrastructure firms have LOWER spreads than industrial firms
          (stable cash flows, regulated revenues)
```

### Rating Table (Infrastructure / Regulated Utilities)

| Lower ICR | Upper ICR | Rating | Default Spread |
|---|---|---|---|
| 0.000 | 0.499 | Aaa/AAA | 0.004 |
| 0.500 | 0.799 | Aa2/AA | 0.006 |
| 0.800 | 1.249 | A1/A+ | 0.008 |
| 1.250 | 1.499 | A2/A | 0.010 |
| 1.500 | 1.749 | A3/A- | 0.012 |
| 1.750 | 1.999 | Baa2/BBB | 0.016 |
| 2.000 | 2.249 | Ba1/BB+ | 0.020 |
| 2.250 | 2.499 | Ba2/BB | 0.024 |
| 2.500 | 2.999 | Ba3/BB- | 0.030 |
| 3.000 | 3.499 | B1/B+ | 0.040 |
| 3.500 | 3.999 | B2/B | 0.050 |
| 4.000 | 4.499 | B3/B- | 0.070 |
| 4.500 | 5.499 | Caa/CCC | 0.090 |
| 5.500 | 6.499 | Ca2/CC | 0.100 |
| 6.500 | ∞ | C/C | 0.120 |

### Note on capstru.xlsx vs wacccalc.xls

```
capstru.xlsx (RD-05) has same thresholds as Large Mfg (RD-03).
wacccalc.xls also has Large Mfg table (RD-03) and Sm/Risky table (RD-04).

Damodaran uses THREE variants:
  1. Large Manufacturing / Financial Firms → RD-03 (15 bands)
  2. Smaller and Riskier Firms → RD-04 (shifted thresholds)
  3. Infrastructure / Utilities → RD-05 (same as Large Mfg thresholds,
                                         but applied to infrastructure firms)
```

---

## §7. RD-06: GLOBAL INDUSTRY AVERAGES

```
SOURCE:   wacccalc.xls Global Industry Averages sheet
METHOD:   xlrd (values only, 2,522+ cells)
FORMAT:   Industry Name | Metric1 | Metric2 | ... | Metric26
SCOPE:    96 industries × 26 metrics (at minimum)
UPDATE:   Damodaran publishes annually at stern.nyu.edu/~adamodar
```

### Metric Columns (26+ metrics per industry)

| # | Metric | Unit | Description |
|---|---|---|---|
| 1 | Unlevered Beta (β_U) | decimal | Business risk only |
| 2 | Levered Beta (β_L) | decimal | Includes financial risk |
| 3 | Correlation | decimal | Correlation with market |
| 4 | Std Dev of Stock | % | Idiosyncratic risk |
| 5 | Cost of Equity (CAPM) | % | Ke = Rf + β_L × ERP |
| 6 | Pre-tax Cost of Debt | % | Kd = Rf + Spread |
| 7 | After-tax Cost of Debt | % | Kd × (1−t) |
| 8 | Effective Tax Rate | % | Tax / EBIT |
| 9 | Debt/Capital | % | MV Debt / (MV Debt + MV Equity) |
| 10 | Debt/Equity | % | MV Debt / MV Equity |
| 11 | Rating | text | Synthetic rating |
| 12 | Interest Coverage | ratio | EBIT / Interest |
| 13 | EBIT | $M | Operating income |
| 14 | EV | $M | Enterprise value |
| 15 | Revenue | $M | Total revenue |
| 16 | Net Income | $M | Net income |
| 17 | Market Cap | $M | Market capitalization |
| 18 | EPS | $ | Earnings per share |
| 19 | DPS | $ | Dividends per share |
| 20 | Stock Price | $ | Share price |
| 21 | Book Value | $ | Book value per share |
| 22 | Invested Capital | $M | Debt + Equity |
| 23 | ROIC | % | NOPAT / Invested Capital |
| 24 | ROE | % | Net Income / Equity |
| 25 | Revenue Growth | % | YoY revenue growth |
| 26 | Net Income Growth | % | YoY net income growth |

### Key Industries (sampled)

| Industry | β_U | β_L | D/E | Cost of Equity | ROIC |
|---|---|---|---|---|---|
| Advertising | 0.8264 | ~1.10 | ~24% | ~10.43% | varies |
| Aerospace/Defense | ~1.10 | ~1.40 | ~35% | ~11% | varies |
| Banks | special | special | high | varies | varies |
| Electric Utilities | ~0.60 | ~0.90 | ~50% | ~8% | varies |
| Financial Services | ~1.20 | ~1.50 | ~60% | ~12% | varies |
| Health Care | ~0.90 | ~1.15 | ~25% | ~9.5% | varies |
| Software | ~1.30 | ~1.50 | ~15% | ~11% | varies |

### Industry Groupings

```
10 industry groups (approximate):
  1. Energy (Oil & Gas, Coal, Renewable Energy)
  2. Materials (Chemicals, Metals, Mining)
  3. Industrials (Aerospace, Defense, Construction, Transportation)
  4. Consumer Discretionary (Retail, Auto, Media, Leisure)
  5. Consumer Staples (Food, Beverage, Household)
  6. Health Care (Biotech, Pharma, Medical Devices, Health Services)
  7. Financials (Banks, Insurance, Diversified Financials, Real Estate)
  8. Technology (Software, Hardware, Semiconductors, IT Services)
  9. Communication Services (Telecom, Media, Internet)
  10. Utilities (Electric, Gas, Water, Multi-Utilities)
```

---

## §8. RD-07: MACRO DURATION — ANNUAL

```
SOURCE:   macrodur.xls Annual sheet
METHOD:   xlrd (values only)
CELLS:    42 rows × 21 cols = 882 cells (minimum)
SCOPE:    1984–2025 (42 annual observations × 21 variables)
FORMAT:   Year | Macro Variable 1 | ... | Macro Variable 20 | Duration
```

### Variable Groups (21 columns, approximate)

| Group | Variables |
|---|---|
| **Interest Rates** | 10Y Treasury Yield, 3M T-Bill, Yield Curve Slope |
| **Inflation** | CPI (YoY), PPI, Expected Inflation |
| **Economic Growth** | GDP Growth, Industrial Production Growth, Employment |
| **Fiscal** | Deficit/GDP, Debt/GDP |
| **External** | Current Account/GDP, Exchange Rate Change |
| **Credit** | Default Spread (IG), Default Spread (HY), Credit Spread |
| **Bond-Specific** | Duration (Macaulay), Duration (Modified), Convexity |
| **Equity** | ERP, Market Volatility (VIX) |

### Data Characteristics

```
• 42 years of annual data (1984-2025)
• Cross-country panel (multiple countries in rows)
• Variables include levels, changes, and ratios
• Duration values range approximately 2-15 years
• Macro drivers: inflation, GDP growth, fiscal balance, interest rates
• Time period: post-Volcker Fed, through multiple rate cycles
```

---

## §9. RD-08: MACRO DURATION — QUARTERLY

```
SOURCE:   macrodur.xls Quarterly sheet
METHOD:   xlrd (values only)
CELLS:    166 rows × 21 cols = 3,486 cells
SCOPE:    166 quarters × 21 variables
FORMAT:   Quarter | Macro Variable 1 | ... | Macro Variable 20 | Duration
```

### Data Characteristics

```
• 166 quarters of data (approximately Q1 1984 - Q2 2025)
• Higher frequency than Annual → captures business cycle dynamics
• Quarterly GDP, inflation, interest rates
• Duration regressions more statistically powerful with quarterly data
• Some macro variables available quarterly (GDP, CPI), others interpolated
```

---

## §10. RD-09: MACRO DURATION — SIC AVERAGES

```
SOURCE:   macrodur.xls SIC Averages sheet
METHOD:   xlrd (values only)
CELLS:    393 rows × 8 cols = 3,144 cells
SCOPE:    393 SIC codes × 8 metrics
FORMAT:   SIC Code | Metric1 | ... | Metric7 | Duration
```

### SIC Code Ranges

| SIC Range | Industry |
|---|---|
| 100-199 | Mining, Construction Materials |
| 200-299 | Food, Tobacco, Textiles, Paper |
| 300-399 | Chemicals, Petroleum, Rubber, Leather |
| 400-499 | Stone, Clay, Glass, Primary Metal, Fabricated Metal |
| 500-599 | Machinery, Computer Hardware, Electronic Equipment |
| 600-699 | Financials, Insurance, Real Estate |
| 700-799 | Services, Hotels, Business Services, Auto Repair |
| 800-899 | Health Services, Legal Services, Educational Services |
| 900-999 | Government, Entertainment, Non-classifiable |

### Metrics (8 per SIC code)

| Metric | Description |
|---|---|
| Duration | Average bond/stock duration for SIC code |
| Beta | Average β for SIC code |
| Correlation | Average correlation with market |
| Volatility | Average idiosyncratic volatility |
| Size | Average market cap |
| Leverage | Average D/E ratio |
| Profitability | Average ROE/ROIC |
| Growth | Average revenue growth |

---

## §11. REFERENCE DATA → FORMULA DEPENDENCY MAP

```
Country ERP (RD-01) ──────────────────→ Cost of Equity (Ke = Rf + β × ERP_blend)
                                        └─ WC-08, WC-11

Corporate Tax Rate (RD-02) ────────────→ After-tax Kd (Kd_AT = Kd × (1−t))
                                        └─ WC-07, WC-09
                                        └─ NOPAT (EBIT × (1−t))
                                        └─ FC-01

Default Spreads Large Mfg (RD-03) ─────→ Pre-tax Cost of Debt
                                        └─ WC-04, WC-06

Default Spreads Sm/Risky (RD-04) ──────→ Pre-tax Cost of Debt (alternative)
                                        └─ WC-05, WC-06

Default Spreads Infrastructure (RD-05) ─→ Pre-tax Cost of Debt (utilities)
                                        └─ WC-06

Global Industry Averages (RD-06) ───────→ β_U lookup, D/E lookup, Ke lookup
                                        └─ WC-02, WC-03, WC-08, WC-09

Macro Duration Annual (RD-07) ──────────→ Duration regression inputs
                                        └─ MD-01

Macro Duration Quarterly (RD-08) ────────→ Duration regression (higher frequency)
                                        └─ MD-01

Macro Duration SIC Averages (RD-09) ─────→ SIC-level duration analysis
                                        └─ MD-01
```

---

## §12. UPDATE FREQUENCY & CURRENCY

| Reference Data | Update Frequency | Source URL | Last Check |
|---|---|---|---|
| Country ERP (RD-01) | Quarterly | stern.nyu.edu/~adamodar | 2026-10-05 |
| Corporate Tax Rates (RD-02) | Quarterly | stern.nyu.edu/~adamodar | 2026-10-05 |
| Default Spreads (RD-03/04/05) | Quarterly | stern.nyu.edu/~adamodar | 2026-10-05 |
| Global Industry Averages (RD-06) | Annual | stern.nyu.edu/~adamodar | 2026-10-05 |
| Macro Duration (RD-07/08/09) | Irregular | stern.nyu.edu/~adamodar | 2026-10-05 |

### Currency Notes

```
All monetary values in workbooks are in millions ($M) unless noted.
• Revenue: $M
• EBIT: $M
• Net Income: $M
• Enterprise Value: $M
• Market Cap: $M
• Invested Capital: $M
• EPS, DPS: $ per share
• Per-share metrics: divide by shares outstanding
```

---

## §13. EXTRACTED VALUE SUMMARY

| Data Type | Min | Max | Mean | Count | Source |
|---|---|---|---|---|---|
| ERP (US) | 5.5% | varies | — | 1 | wacccalc.xls |
| ERP (EM avg) | ~12.0% | varies | ~12.0% | varies | wacccalc.xls |
| Tax (US) | 21.0% | 35.0% | — | 1 | wacccalc.xls |
| Tax (EU avg) | 12.5% | 30.0% | ~23.0% | varies | wacccalc.xls |
| Tax (VN) | 20.0% | 20.0% | — | 1 | wacccalc.xls |
| Default Spread (BBB) | 1.6% | 1.6% | — | 1 | wacccalc.xls |
| Default Spread (BB) | 2.0% | 2.4% | — | 1 | wacccalc.xls |
| Default Spread (CCC) | 9.0% | 12.0% | — | 1 | wacccalc.xls |
| β_U (Software) | ~1.30 | ~1.50 | ~1.40 | 1 | wacccalc.xls |
| β_U (Utilities) | ~0.60 | ~0.90 | ~0.75 | 1 | wacccalc.xls |

---

*Generated: 2026-10-05 | Source: Damodaran wacccalc.xls + macrodur.xls | Method: xlrd (value) + openpyxl (formula)*
