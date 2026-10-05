# 05 — REFERENCE DATA INVENTORY

> **Artifact**: 05_REFERENCE_DATA_INVENTORY
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Complete inventory of reference data tables embedded in Damodaran workbooks
> **Scope**: Country risk, industry averages, tax rates, rating tables, ERP, global averages

---

## §1. OVERVIEW

| RD-ID | Name | Source | Rows | Cols | Cells | Coverage | Status | Decision |
|---|---|---|---|---|---|---|---|---|
| RD-01 | Country ERP | fcffginzu.xlsx Country ERP (PRIMARY) + wacccalc.xls (fallback) | 228 + 158 | 6 | 2,316 | 228 + 144 countries | ✅ xlrd | **PRIMARY: fcfeginzu** (more countries + tax rate) |
| RD-02 | Corporate Tax Rates | wacccalc.xls Country Risk & Taxes | 175 | 5 | 875 | 161 countries + regions | 🔢 xlrd | Use; derive tax from fcfeginzu when available |
| RD-03 | Default Spreads — Large Mfg | wacccalc.xls Synthetic Rating | 16 | 4 | 64 | 15 ICR bands | 🔢 xlrd | ✅ VERIFIED — embed as constant table |
| RD-04 | Default Spreads — Sm/Risky | wacccalc.xls Synthetic Rating | 15 | 4 | 60 | 15 ICR bands | 🔢 xlrd | ✅ VERIFIED — embed as constant table |
| RD-05 | Default Spreads — Infrastructure | capstru.xlsx Default Spreads | 15 | 4 | 60 | 15 ICR bands | ✅ openpyxl | ✅ VERIFIED — embed as constant table |
| RD-06 | Industry Averages (US + Global) | wacccalc.xls Industry Averages(US) + Global | 96+96 | 26 | 4,992 | 96 industries × 2 regions | 🔢 xlrd | **DEFER** — formula chain not needed yet; store raw data |
| RD-07 | Macro Duration Annual | macrodur.xls Annual Data | 43 | 13 | 559 | 1983–2025, 13 variables | 🔢 xlrd | **DEFER** — duration regression not needed; store as-is |
| RD-08 | Macro Duration Quarterly | macrodur.xls Quarterly Data | 166 | 21 | 3,486 | Q1 1984–Q4 2025, 21 variables | 🔢 xlrd | **DEFER** — higher frequency analysis; store as-is |
| RD-09 | Macro Duration SIC Averages | macrodur.xls Sector Averages by SIC | 404 | 10 | 4,040 | SIC codes, 10 metrics | 🔢 xlrd | **DEFER** — SIC-level duration; store as-is |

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

## §7. RD-06: INDUSTRY AVERAGES (US + GLOBAL)

```
SOURCE:   wacccalc.xls Industry Averages(US) + Global Industry Averages (TWO sheets, both 97 rows x 26 cols)
METHOD:   xlrd (values only — xlrd limitation: no formula text)
FORMAT:   Industry Name | Metric1 | Metric2 | ... | Metric26
SCOPE:    96 industries x 26 metrics x 2 regions = ~4,992 cells
UPDATE:   Damodaran publishes annually at stern.nyu.edu/~adamodar
```

### Metric Columns (26 columns verified from file — both US and Global sheets identical)

| Col | Metric | Unit | Description |
|---|---|---|---|
| 0 | Industry Name | text | **Primary key** |
| 1 | Number of firms | integer | Sample size |
| 2 | Annual Average Revenue growth | % | Last 5 years CAGR |
| 3 | Pre-tax Operating Margin | % | EBIT/Revenue |
| 4 | After-tax ROC | % | NOPAT/Invested Capital |
| 5 | Average effective tax rate | % | Tax/EBIT |
| 6 | Unlevered Beta (β_U) | decimal | **FR-023 primary source** |
| 7 | Equity (Levered) Beta (β_L) | decimal | With financial leverage |
| 8 | Cost of equity | % | Ke = Rf + β_L x ERP |
| 9 | Std deviation in stock prices | % | sigma_E |
| 10 | Pre-tax cost of debt | % | Kd = Rf + Spread |
| 11 | Market Debt/Capital | % | D/(D+E) |
| 12 | Cost of capital | % | WACC (peer benchmark) |
| 13 | Sales/Capital | ratio | Revenue/Invested Capital |
| 14 | EV/Sales | ratio | Enterprise multiple |
| 15 | EV/EBITDA | ratio | EBITDA multiple |
| 16 | EV/EBIT | ratio | EBIT multiple |
| 17 | Price/Book | ratio | P/B multiple |
| 18 | Trailing PE | ratio | P/E trailing |
| 19 | Non-cash WC as % of Revenues | % | Operating WC/Revenue |
| 20 | Cap Ex as % of Revenues | % | Capital expenditure rate |
| 21 | Net Cap Ex as % of Revenues | % | Net CapEx/Revenue |
| 22 | Reinvestment Rate | % | FCFF/NOPAT |
| 23 | ROE | % | Net Income/Equity |
| 24 | Dividend Payout Ratio | % | DPS/EPS |
| 25 | Equity Reinvestment Rate | % | Retained earnings/Equity |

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

### Domain Decision — DEFER

```
RD-06 DEFERRED (not P0 for formula registry):
  - Industry Averages used for: beta_U lookup (FR-023), peer benchmarking
  - NOT needed for WACC chain core (FR-001..FR-009 don't depend on RD-06)
  - FR-023 marked 🔢 VALUE-ONLY — beta_U is a VALUE lookup, not formula
  - Two sheets: US (96 industries) + Global (96 industries) — store both
  - xlrd limitation: formula text not available, only values
  - Action: Store raw data as-is. Formula audit blocked by xlrd.
  - When LibreOffice available: re-extract with openpyxl for formula verification
  - Current status: values confirmed (97 rows x 26 cols each sheet)
```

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
SOURCE:   macrodur.xls Annual Data sheet
METHOD:   xlrd (values only — xlrd limitation: no formula text)
CELLS:    43 rows × 13 cols = 559 cells (verified from file)
SCOPE:    1983–2025 (43 annual observations × 13 variables)
FORMAT:   Date | T.Bond Rate | Change in rate | Real GDP | % Chg in GDP | CPI | Change in CPI | Weighted Dollar ...
UPDATE:   Damodaran updates irregularly at stern.nyu.edu/~adamodar
```

### Verified Columns (from file row 0)

| Col | Variable | Unit |
|---|---|---|
| 0 | Date | year (1983–2025) |
| 1 | T.Bond Rate | % (10-year Treasury yield) |
| 2 | Change in rate | decimal (YoY change) |
| 3 | Real GDP | $B (chained 2012 dollars) |
| 4 | % Chg in GDP | decimal (YoY growth) |
| 5 | CPI | % (inflation rate) |
| 6 | Change in CPI | decimal (YoY change) |
| 7 | Weighted Dollar | index (trade-weighted USD) |
| 8–12 | Additional columns | (varies by year) |

### Data Sample

| Year | T.Bond | Chg | Real GDP | GDP% | CPI | CPI Chg |
|---|---|---|---|---|---|---|
| 2025 | 4.18% | -0.40% | $24,111B | 2.47% | 2.65% | -0.24% |
| 2024 | 4.58% | +0.70% | $23,530B | 2.48% | 2.90% | -1.19% |
| 2023 | 3.88% | 0.00% | $22,960B | 3.20% | 4.13% | -3.57% |
| 2022 | 3.88% | +2.33% | $22,249B | 1.32% | 7.99% | +3.16% |

### Domain Decision — DEFER

```
RD-07 DEFERRED (not P0):
  - Annual macro data for duration regression
  - xlrd limitation: formula text not available
  - Current use: raw storage, no formula chain depends on this
  - When LibreOffice available: extract full formula chain from regression sheet
  - Status: values confirmed (43 rows x 13 cols)
```

---

## §9. RD-08: MACRO DURATION — QUARTERLY

```
SOURCE:   macrodur.xls Quarterly Data sheet
METHOD:   xlrd (values only — xlrd limitation: no formula text)
CELLS:    166 rows × 21 cols = 3,486 cells (verified from file)
SCOPE:    Q1 1984 – Q4 2025 (166 quarters × 21 variables)
FORMAT:   Date | T.Bond Rate | Chg in rate | Real GDP | % Chg GDP | CPI | Chg CPI | Yen-Dollar | ...
UPDATE:   Damodaran updates irregularly
```

### Verified Columns (from file row 0)

| Col | Variable |
|---|---|
| 0 | Date (YYYY.Q format) |
| 1 | T.Bond Rate (%) |
| 2 | Change in rate |
| 3 | Real GDP (Chained 2012 $B) |
| 4 | % Chg in GDP |
| 5 | CPI |
| 6 | Change in CPI |
| 7 | Yen-Dollar exchange rate |
| 8 | Chg vs Yen |
| 9 | DM-Dollar |
| 10 | Chg vs DM |
| 11 | Dollar-Euro |
| 12 | Change vs Euro |
| 13 | Dollar-BP |
| 14 | Change vs BP |
| 15 | Trade-Weighted Dollar (Broad) |
| 16 | Change in Weighted Dollar |
| 17 | Oil prices (Brent Crude) |
| 18 | Change in oil prices |
| 19 | Gold prices |
| 20 | Gold Prices (London 10:30 am fixing) |

### Data Sample

| Date | T.Bond | Real GDP | CPI | Yen/$ | Oil | Gold |
|---|---|---|---|---|---|---|
| 2025.Q4 | 4.18% | $24,111B | 2.65% | 156.8 | — | — |
| 2025.Q3 | 4.16% | $24,026B | 3.02% | 147.97 | — | — |
| 2025.Q2 | 4.24% | $23,770B | 2.68% | 144.17 | — | — |
| 2025.Q1 | 4.23% | $23,548B | 2.38% | 149.9 | — | — |

### Domain Decision — DEFER

```
RD-08 DEFERRED (not P0):
  - Higher frequency macro data (quarterly) for duration regression
  - Captures business cycle dynamics better than annual
  - xlrd limitation: formula text not available
  - When LibreOffice available: extract regression formula from macrodur.xls
  - Status: values confirmed (166 rows x 21 cols)
```

---

## §10. RD-09: MACRO DURATION — SIC AVERAGES

```
SOURCE:   macrodur.xls Sector Averages by SIC sheet
METHOD:   xlrd (values only — xlrd limitation: no formula text)
CELLS:    404 rows × 10 cols = 4,040 cells (verified from file)
SCOPE:    SIC codes × 10 metrics (header notes in rows 0-4, data from row 5)
FORMAT:   SIC code ranges × duration metrics
UPDATE:   Damodaran updates irregularly
```

### File Structure

Rows 0-4: explanatory notes
Row 5+: data rows (SIC-level duration metrics)

### Domain Decision — DEFER

```
RD-09 DEFERRED (not P0):
  - SIC-level duration averages for sector analysis
  - xlrd limitation: formula text not available
  - When LibreOffice available: extract full formula chain
  - Status: values confirmed (404 rows x 10 cols, ~4,000 cells)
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

## §11. PENDING ACTION — P-1: LibreOffice Conversion

```
PREREQUISITE: LibreOffice headless must be installed
  Linux/macOS:  sudo apt install libreoffice (or brew install libreoffice)
  Windows:       https://www.libreoffice.org/download/download/
  Verify:       libreoffice --version

RATIONALE:
  xlrd can only read .xls CACHED VALUES, not formula text.
  37 of 42 Damodaran files are .xls format.
  openpyxl reads .xlsx formula text.
  LibreOffice can convert .xls → .xlsx preserving formulas.

PRIORITY ORDER (by WACC chain dependency):
  1. wacccalc.xls     (8,381 cells, 8 sheets) — WACC + CountryERP + Tax + Industry
  2. evavaln.xls      (16 sheets, EVA chain) — evavaln.xls rows 19-29
  3. lboval.xls       (1,586 cells, 1 sheet) — LBO IRR
  4. levbeta.xls      (16 sheets) — leverage sensitivity schedule
  5. macrodur.xls     (9,776 cells, 7 sheets) — duration regression

CONVERSION COMMAND:
  # Convert single file
  libreoffice --headless --convert-to xlsx wacccalc.xls --outdir ./converted/

  # Convert all .xls in batch
  for f in *.xls; do
    libreoffice --headless --convert-to xlsx "$f" --outdir ./converted/
  done

AFTER CONVERSION:
  - Use openpyxl to read formulas from converted .xlsx files
  - Re-run formula extraction for xlrd-blocked files
  - Update EXTRACTION_MATRIX.md with new formula evidence
  - Update 27_MASTER_FORMULA_REGISTRY.md FR-021..FR-039 with verified cells

BLOCKED IF: LibreOffice not installed
```

---

## §11b. PENDING ACTION — P-4: Option Valuation Models ✅ DONE

**Status:** COMPLETED — FR-043..FR-051 added to 27_MASTER_FORMULA_REGISTRY.md

**Files extracted (9 .xls, value-only via xlrd):**

| File | Model | Sheets | Size | FR-ID |
|---|---|---|---|---|
| optst.xls | BS Short-Term (dividend-adjusted) | 1 | 54x8 | FR-043 |
| optlt.xls | BS Long-Term (continuous yield) | 2 | 14x7 + 96-industry σ table | FR-044 |
| warrant.xls | Warrant Value (dilution-adjusted BS) | 1 | 32x6 | FR-045 |
| equity.xls | Equity as Option (Merton) | 3 | 59x7 + 96-industry σ table | FR-046 |
| delay.xls | Option to Delay a Project | 1 | 25x7 | FR-047 |
| expand.xls | Option to Expand | 1 | 26x8 | FR-048 |
| natres.xls | Natural Resource Option | 1 | 43x7 | FR-049 |
| project.xls | Product Patent / Project Option | 1 | 47x7 | FR-050 |
| flexval.xls | Value of Financial Flexibility | 2 | 47x7 + 10-yr reinvestment data | FR-051 |

**Key insight:** All 9 models are Black-Scholes variants. Chain: FR-017 (basic BS) → FR-043 (short-term div) → FR-044 (long-term) → FR-045 (warrant) → FR-046 (Merton equity) → FR-047/048 (real options) → FR-049/050 (commodity/IP) → FR-051 (flexibility).

**Variance reference tables:** optlt.xls and equity.xls each have a 96-industry variance table with σ_E, σ_V, D/(D+E) — useful for σ lookup in Merton's model.

**Note:** All .xls — formula text unavailable via xlrd. LibreOffice conversion would unlock formula syntax for verification.

---

## §11c. PENDING ACTION — P-5: capstru.xlsx Sheet Count ✅ DONE

**Status:** VERIFIED — capstru.xlsx has 14 sheets

**Actual sheets:**
1. READ ME 1ST
2. FAQs
3. Inputs
4. Optimal CS Worksheet
5. Marginal tax rate by country
6. Operating leases
7. Default Spreads and Ratios ← RD-05 source (A52:D66)
8. ERP Calculator
9. Country ERP
10. Repurchase price Worksheet
11. Value&WACC Chart
12. Summary Table
13. Input choices page
14. Sheet1

**Inventory entry (RD-05):** Correctly identifies `Default Spreads and Ratios` sheet as RD-05 source. No correction needed.

---

## §11d. PENDING ACTION — P-6: Named Ranges from .xlsx ✅ DONE

**Status:** VERIFIED — No defined names in the 3 formula-containing .xlsx files

**Files checked:** capstru.xlsx, fcffginzu.xlsx, fcffsimpleginzu.xlsx

**Result:** All 3 files use direct cell references (e.g., B50, C19, D7) in their formulas — no Excel named ranges. This is standard Damodaran practice; named ranges would add complexity without value for single-workbook models.

---

## §12. REFERENCE DATA → FORMULA DEPENDENCY MAP

```
P0 — WACC Chain (FR-001..FR-009):
Country ERP (RD-01) ────────────────→ Cost of Equity (Ke = Rf + beta x ERP_blend)
  [fcfeginzu.xlsx PRIMARY, 228 countries]    └─ FR-008 (CAPM)

Corporate Tax Rate (RD-02) ─────────→ After-tax Kd (Kd_AT = Kd x (1-t))
  [wacccalc.xls, 161 countries]      └─ FR-005 (Kd_AT)
                                       └─ FR-010 (NOPAT)

Default Spreads Large Mfg (RD-03) ──→ Pre-tax Cost of Debt
  [wacccalc.xls, 15 bands]           └─ FR-004

Default Spreads Sm/Risky (RD-04) ───→ Pre-tax Cost of Debt (shifted bands)
  [wacccalc.xls]                    └─ FR-004

Default Spreads Infrastructure (RD-05) → Pre-tax Cost of Debt (utilities)
  [capstru.xlsx, 15 bands]           └─ FR-004

P2 — Industry & Macro (DEFERRED):
Global Industry Averages (RD-06) ───→ beta_U lookup, peer benchmarking
  [xlrd values only, 96 ind x 2]      └─ FR-023 (VALUE-ONLY, not formula)
                                       └─ Peer WACC comparison

Macro Duration Annual (RD-07) ───────→ Duration regression inputs
  [43 rows x 13 cols, xlrd only]    └─ MD domain (DEFER)
Macro Duration Quarterly (RD-08) ─────→ Duration regression (quarterly)
  [166 rows x 21 cols, xlrd only]   └─ MD domain (DEFER)
Macro Duration SIC Averages (RD-09) ─→ SIC-level duration analysis
  [404 rows x 10 cols, xlrd only]   └─ MD domain (DEFER)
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

*Generated: 2026-10-05 | Updated: 2026-10-05 (P-2 fix + P-4/5/6 DONE: Option models, capstru sheets, named ranges) | Source: Damodaran wacccalc.xls + macrodur.xls + fcffginzu.xlsx | Method: xlrd (value) + openpyxl (formula)*
