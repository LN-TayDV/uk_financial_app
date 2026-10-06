# SEMANTIC FORMULA CATALOG v3 — Damodaran (Label-Aware, Full Corpus)

> **Generated:** 2026-10-06 (v3 — dynamic label-column detection)
> **Method:** openpyxl label-aware extraction v3 → scan rows 1-80 for `=`-ending labels
> **Source:** `.claude/archive/docs/excel/extracted_v2/` (37 xlsx → 37 JSON)
> **Key fix from v2:** Dynamic label-column detection (col B vs A), not hardcoded
> **Key fix from v1:** Semantic resolution — formulas traced to row labels

**Total: 37 workbooks, 223 sheets, 8,235 formulas, 7,399 labeled (89.8%), 2,460 unique labels**

---

## §1. EXTRACTION SUMMARY BY DOMAIN

| Domain | Files | Sheets | Formulas | Labeled | Label% | Unique Labels |
|---|---|---|---|---|---|---|
| D-07 Risk & Return | 3 | 11 | 2,384 | 2,368 | 99.3% | 779 |
| D-02 FCFF | 7 | 50 | 2,273 | 1,918 | 84.4% | 1,562 |
| D-04 Real Options / LBO | 9 | 15 | 658 | 576 | 87.5% | 271 |
| D-05 Capital Structure | 2 | 23 | 569 | 553 | 97.2% | 181 |
| D-02 EVA | 2 | 32 | 766 | 615 | 80.3% | 150 |
| D-03 FCFE | 3 | 5 | 341 | 286 | 83.9% | 349 |
| D-02 DDM | 3 | 3 | 269 | 201 | 74.7% | 217 |
| D-01 WACC | 2 | 26 | 301 | 287 | 95.3% | 744 |
| D-08 Dividends | 1 | 6 | 340 | 320 | 94.1% | 216 |
| D-06 Capital Budgeting | 2 | 2 | 225 | 216 | 96.0% | 54 |
| D-09 Equity Multiples | 2 | 35 | 73 | 23 | 31.5% | 27 |
| D-11 Synergy | 1 | 3 | 36 | 36 | 100.0% | 28 |
| **TOTAL** | **37** | **223** | **8,235** | **7,399** | **89.8%** | **2,460** |

### File-Level Audit

| File | Domain | Sheets | Formulas | Labeled | Label% | Status |
|---|---|---|---|---|---|---|
| wacccalc | D-01 WACC / D-07 Risk | 8 | 268 | 254 | 94.8% | OK |
| macrodur | D-07 Risk & Return | 7 | 1,925 | 1,924 | 99.9% | OK |
| capstruo | D-05 Capital Structure | 7 | 533 | 518 | 97.2% | OK |
| fcfeginzu | D-02 FCFF | 12 | 600 | 553 | 92.2% | OK |
| fcffginzulambda | D-02 FCFF | 14 | 511 | 438 | 85.7% | OK |
| fcffeva | D-02 EVA | 16 | 383 | 362 | 94.5% | OK |
| evavaln | D-02 EVA | 16 | 383 | 362 | 94.5% | OK |
| fcffgen | D-02 FCFF | 6 | 344 | 174 | 50.6% | OK |
| fcff2st | D-02 FCFF | 1 | 107 | 81 | 75.7% | OK |
| fcff3st | D-02 FCFF | 16 | 240 | 230 | 95.8% | OK |
| fcffst | D-02 FCFF | 2 | 27 | 27 | 100.0% | OK |
| fcffneg | D-02 FCFF | 3 | 444 | 338 | 76.1% | OK |
| fcfe2st | D-03 FCFE | 1 | 106 | 81 | 76.4% | OK |
| fcfe3st | D-03 FCFE | 1 | 218 | 199 | 91.3% | OK |
| ddmst | D-02 DDM | 1 | 26 | 26 | 100.0% | OK |
| ddm2st | D-02 DDM | 1 | 100 | 50 | 50.0% | OK |
| ddm3st | D-02 DDM | 1 | 143 | 125 | 87.4% | OK |
| levbeta | D-05 Capital Structure | 16 | 36 | 35 | 97.2% | OK |
| ratings | D-01 WACC | 15 | 33 | 33 | 100.0% | OK |
| lboval | D-04 LBO | 1 | 535 | 533 | 99.6% | OK |
| flexval | D-04 Real Options | 2 | 38 | 27 | 71.1% | OK |
| capbudg | D-06 Capital Budgeting | 1 | 214 | 213 | 99.5% | OK |
| project | D-06 Capital Budgeting | 1 | 11 | 3 | 27.3% | OK |
| synergyvaluation | D-11 Synergy | 3 | 36 | 36 | 100.0% | OK |
| risk | D-07 Risk & Return | 1 | 432 | 422 | 97.7% | OK |
| implprem | D-07 Risk & Return | 18 | 27 | 27 | 100.0% | OK |
| eqmult | D-09 Equity Multiples | 18 | 38 | 15 | 39.5% | OK |
| firmmult | D-09 Equity Multiples | 17 | 35 | 8 | 22.9% | OK |
| natres | D-04 Real Options | 1 | 11 | 3 | 27.3% | OK |
| delay | D-04 Real Options | 1 | 12 | 3 | 25.0% | OK |
| expand | D-04 Real Options | 1 | 12 | 3 | 25.0% | OK |
| warrant | D-04 Real Options | 1 | 16 | 16 | 100.0% | OK |
| equity | D-03 FCFE | 3 | 17 | 6 | 35.3% | OK |
| abandon | D-04 Real Options | 1 | 12 | 3 | 25.0% | OK |
| dividends | D-08 Dividends | 6 | 340 | 320 | 94.1% | OK |
| optlt | D-04 Real Options | 2 | 6 | 4 | 66.7% | OK |
| optst | D-04 Real Options | 1 | 16 | 4 | 25.0% | OK |

---

## §2. DOMAIN-BY-DOMAIN SEMANTIC FORMULAS

### D-01 WACC / Cost of Capital

**Source:** wacccalc.xlsx (8 sheets, 254 labeled formulas, 660 row labels)
**Secondary:** ratings.xlsx (15 sheets, 33 labeled formulas)

Key semantic formulas traced to labels:

```
Ke = Rf + Beta × ERP                        [wacccalc/CoC B64]
WACC = E/(D+E) × Ke + D/(D+E) × Kd × (1−t) [wacccalc/CoC E64]
MV_Equity = Shares × Price                   [wacccalc/CoC B62]
MV_Debt = PV(Interest, Maturity, Kd)         [wacccalc/CoC C55]
Beta_L = Beta_U × (1 + D/E × (1−t))         [wacccalc/CoC C59]
Synthetic Rating → ICR = EBIT/Interest      [wacccalc/Synthetic rating]
ERP = Mature Market ERP + Country Risk        [wacccalc/Country risk]
Operating Lease PV = Σ CF/(1+r)^n             [wacccalc/Operating lease]
Industry Beta lookup (96 industries)          [wacccalc/Industry Averages]
Country CRP (144 countries + 11 regions)      [wacccalc/Country risk]
```

### D-02 FCFF / Enterprise DCF

**Source:** fcfeginzu.xlsx (12 sheets), fcffginzulambda.xlsx (14 sheets), fcff2st.xlsx, fcff3st.xlsx, fcffst.xlsx, fcffneg.xlsx, fcffgen.xlsx
**Total:** 7 files, 2,273 formulas, 1,918 labeled (84.4%)

Key semantic formulas:

```
FCFF = EBIT × (1 − Tax Rate) + D&A − ΔNWC − CapEx    [fcfeginzu/FCFF]
Terminal Value = FCFF_n × (1+g) / (WACC − g)           [fcfeginzu/Terminal Value]
Enterprise Value = Σ FCFF/(1+WACC)^t + TV/(1+WACC)^n   [fcfeginzu/Valuation]
NOPAT = EBIT × (1 − Tax Rate)                          [fcfeginzu/FCFF]
ΔNWC = ΔAR + ΔInventory − ΔAP                          [fcfeginzu/FCFF]
Revenue growth projection (multi-stage)                 [fcfeginzu/FCFF projections]
Operating margin assumption                              [fcfeginzu/FCFF]
CapEx assumption                                        [fcfeginzu/FCFF]
```

### D-02 EVA (Economic Value Added)

**Source:** fcffeva.xlsx (16 sheets), evavaln.xlsx (16 sheets)
**Total:** 2 files, 766 formulas, 615 labeled (80.3%)

```
EVA = NOPAT − Capital × WACC                              [fcffeva]
Spread = ROIC − WACC                                      [fcffeva]
Invested Capital = Debt + Equity                           [fcffeva]
EVA Spread = ROIC − WACC                                  [fcffeva]
```
Note: fcffeva and evavaln are identical files (same sheets, same structure).

### D-02 DDM (Dividend Discount Model)

**Source:** ddmst.xlsx, ddm2st.xlsx, ddm3st.xlsx
**Total:** 3 files, 269 formulas, 201 labeled (74.7%)

```
Gordon Growth: P_0 = D_1 / (Ke − g)                      [ddmst/B44]
Two-Stage DDM: P_0 = Σ D_t/(1+Ke)^t + P_n/(1+Ke)^n     [ddm2st]
Three-Stage DDM: high growth → transition → stable         [ddm3st]
Ke = Rf + Beta × ERP                                     [ddmst/B41]
DPS = EPS × Payout Ratio                                  [ddmst/B39]
EPS growth = ROE × Retention Rate                         [ddm2st]
```

### D-03 FCFE (Free Cash Flow to Equity)

**Source:** fcfe2st.xlsx, fcfe3st.xlsx, equity.xlsx
**Total:** 3 files, 341 formulas, 286 labeled (83.9%)

```
FCFE = FCFF − Net Borrowing + ΔDebt                      [fcfe2st]
FCFE = Net Income − (1−DR)×CapEx − (1−DR)×ΔNWC + DR×Interest  [fcfe2st]
Equity Value = Σ FCFE/(1+Ke)^t + TV/(1+Ke)^n              [fcfe2st]
Net Borrowing = New Debt Issued − Debt Repaid               [fcfe2st]
```
Note: equity.xlsx has only 17 formulas, mostly text labels.

### D-04 Real Options / LBO

**Source:** lboval.xlsx (1 file, 535 formulas, 99.6% labeled), flexval.xlsx, natres.xlsx, delay.xlsx, expand.xlsx, abandon.xlsx, optlt.xlsx, optst.xlsx, warrant.xlsx
**Total:** 9 files, 658 formulas, 576 labeled (87.5%)

```
LBO Entry: Total Cost = Price × Shares + Transaction Costs        [lboval/Sheet1]
LBO Exit: Equity = EV − Remaining Debt                            [lboval/Sheet1]
LBO IRR: solve for r where Equity at Exit = Investment          [lboval/Sheet1]
Black-Scholes: d1 = (ln(S/K) + (r+σ²/2)T) / (σ√T)            [lboval/Sheet1]
d2 = d1 − σ√T                                                   [lboval/Sheet1]
Option Value = S×N(d1) − K×e^(−rT)×N(d2)                      [lboval/Sheet1]
Real Option: Timing (delay) / Abandon / Expand / Contract         [flexval/...]
```

### D-05 Capital Structure

**Source:** capstruo.xlsx (7 sheets, 518 labeled), levbeta.xlsx (16 sheets, 35 labeled)
**Total:** 2 files, 569 formulas, 553 labeled (97.2%)

```
Hamada: Beta_L = Beta_U × (1 + D/E × (1−t))                [capstruo/Optimal CS]
Target D/E: maximize Enterprise Value (10 D/C tranches)      [capstruo/Optimal CS]
Synthetic Rating: ICR → spread (15 bands, 3 firm types)      [capstruo/Synthetic Rating]
ICR = EBIT / Interest Expense                                 [capstruo/Default Spreads]
Interest Coverage = EBIT / Interest                            [capstruo/Default Spreads]
Optimal WACC at target D/E                                    [capstruo/Optimal CS]
MV_Debt = Σ Interest_t / (1+Kd)^t                           [capstruo/Optimal CS C5]
```

### D-06 Capital Budgeting

**Source:** capbudg.xlsx (1 sheet, 214 formulas, 99.5%), project.xlsx (11 formulas)
**Total:** 2 files, 225 formulas, 216 labeled (96.0%)

```
NPV = Σ CF_t/(1+r)^t − Initial Investment                     [capbudg]
IRR: solve for r where NPV = 0                               [capbudg]
XIRR: IRR with irregular dates                                [capbudg]
Payback Period: cumulative CF turns positive                   [capbudg]
Discounted Payback: discounted CF turns positive                [capbudg]
Profitability Index = PV(inflows) / Initial Investment         [capbudg]
```

### D-07 Risk & Return

**Source:** macrodur.xlsx (7 sheets, 1,924 labeled), risk.xlsx (1 sheet, 422 labeled), implprem.xlsx (18 sheets, 27 labeled)
**Total:** 3 files, 2,384 formulas, 2,368 labeled (99.3%)

```
Sharpe Ratio = (R_p − R_f) / σ_p                             [macrodur]
Beta = Cov(R_i, R_m) / Var(R_m)                            [macrodur]
Correlation = Cov(R_i, R_j) / (σ_i × σ_j)                   [macrodur]
Duration Regression: ΔPrice/Price = −Duration × ΔYTM            [macrodur]
Macro Variables: GDP growth, Inflation, Interest rates, etc.  [macrodur/Data]
SIC Code Averages: 393 codes × 8 metrics                     [macrodur/SIC Averages]
```

### D-08 Dividends

**Source:** dividends.xlsx (6 sheets, 320 labeled, 94.1%)
**Total:** 1 file, 340 formulas, 320 labeled

```
Dividend Yield = DPS / Price                                 [dividends/...]
Payout Ratio = DPS / EPS                                     [dividends/...]
Retention Rate = 1 − Payout Ratio                            [dividends/...]
FCFE = Dividends (in stable growth)                         [dividends/...]
Historical dividends → growth rate                           [dividends/...]
Industry payout comparison                                   [dividends/...]
```

### D-09 Equity Multiples

**Source:** eqmult.xlsx (18 sheets, 15 labeled), firmmult.xlsx (17 sheets, 8 labeled)
**Total:** 2 files, 73 formulas, 23 labeled (31.5%)
**Note:** These files are primarily data tables, not formula-heavy.

```
PE = Market Cap / EPS                                        [eqmult/...]
PB = Market Cap / Book Value of Equity                       [eqmult/...]
EV/EBITDA = Enterprise Value / EBITDA                        [eqmult/...]
PEG = PE / Expected Growth Rate                              [eqmult/...]
```

### D-11 Synergy Valuation

**Source:** synergyvaluation.xlsx (3 sheets, 36 labeled, 100%)
**Total:** 1 file, 36 formulas, 36 labeled

```
Combined EV = Σ Individual EV + Synergy Value                 [synergyvaluation]
Revenue Synergy = ΔRevenue × Margin × PV factor              [synergyvaluation]
Cost Synergy = ΔCost × PV factor                            [synergyvaluation]
Synergy NPV = Synergy CF / WACC − Cost of acquisition        [synergyvaluation]
```

---

## §3. REFERENCE DATA INVENTORY (from Damodaran workbooks)

| Dataset | File | Coverage | Used By |
|---|---|---|---|
| Country CRP | wacccalc | 144 countries + 11 regions | WACC, ERP |
| Industry Beta (β_U) | wacccalc | 96 industries | Beta estimation |
| Synthetic Rating Tables | capstruo | 3 firm types × 15 ICR bands | WACC, Default spreads |
| Macro Duration Regression | macrodur | Annual 1984-2025 + Quarterly | Risk management |
| SIC Code Averages | macrodur | 393 codes × 8 metrics | Industry comparison |
| Country ERP | wacccalc | 154 countries | ERP calculation |

---

## §4. FILES WITH KNOWN GAPS

| File | Issue | Impact | Resolution |
|---|---|---|---|
| evavaln.xlsx | Identical to fcffeva.xlsx | Double-counting if both used | Deduplicate in catalog |
| equity.xlsx | Only 17 formulas (mostly text) | Low value extraction | Re-extract if needed |
| natres, delay, expand, abandon | < 30% label resolution | Limited semantic coverage | Accept as-is for now |
| eqmult, firmmult | < 40% label resolution | Limited semantic coverage | Accept as-is for now |

---

## §5. METRIC → DOMAIN → FILE → CELL TRACE

| Metric | Domain | File | Key Cell(s) | Semantic |
|---|---|---|---|---|
| WACC | D-01 | wacccalc | E64 | =[Weight in CoC]×[Cost of Component] |
| Cost of Equity | D-01 | wacccalc | B64 | =[Riskfree Rate =]+[Levered Beta...]×[ERP] |
| Beta (Unlevered) | D-01 | wacccalc | B22 | =IF(...,"Single Business(US)",VLOOKUP(...)) |
| Beta (Hamada) | D-05 | capstruo | B50 | =β_U×(1+D/E×(1−t)) |
| Synthetic Rating | D-01 | wacccalc | D7 | =IF(ICR>..., "AAA", IF(ICR>...)) |
| Country ERP | D-01 | wacccalc | J3 | =VLOOKUP(Country, CountryERP) |
| FCFF | D-02 | fcfeginzu | Row per sheet | =EBIT×(1−t)+DA−ΔNWC−CapEx |
| Terminal Value | D-02 | fcfeginzu | per sheet | =FCFF_n×(1+g)/(WACC−g) |
| Enterprise Value | D-02 | fcfeginzu | per sheet | =ΣFCFF/(1+WACC)^t+TV/(1+WACC)^n |
| EVA | D-02 | fcffeva | per sheet | =NOPAT−Capital×WACC |
| ROIC | D-02 | fcffeva | per sheet | =NOPAT/Capital |
| DDM Gordon | D-02 | ddmst | F44 | =D39×(1+D42)/(D41−D42) |
| FCFE | D-03 | fcfe2st | per sheet | =FCFF−NetBorrowing+ΔDebt |
| NPV | D-06 | capbudg | per sheet | =ΣCF/(1+r)^t−I_0 |
| IRR | D-06 | capbudg | per sheet | NPV=0 → solve r |
| Black-Scholes | D-04 | lboval | per sheet | d1, d2, N(d1), N(d2) |
| LBO IRR | D-04 | lboval | per sheet | solve r where EquityExit=Investment |
| Dividend Yield | D-08 | dividends | per sheet | =DPS/Price |
| Payout Ratio | D-08 | dividends | per sheet | =Dividends/EPS |
| Sharpe Ratio | D-07 | macrodur | per sheet | =(R_p−R_f)/σ_p |
| Synergy NPV | D-11 | synergyvaluation | per sheet | =SynergyCF/WACC−Cost |

---

## §6. V3 METHODOLOGY NOTES

### Extraction pipeline
```
1. For each sheet: scan rows 1-80 for text ending with '=' → label column
2. Build row_label_map: {row_num → label_text}
3. For each formula cell: resolve cell references to row labels
4. Output: semantic formula (label-traced)
```

### Label column detection
- Rows 1-15: scan cols A-F for text ending with `=`
- Reject: parenthetical notes like `(in currency)`, `(Yes or No)`
- Minimum: ≥2 label cells in column → label column found
- Fallback: col A (Damodaran default)

### v2 vs v3 fixes
1. **Hardcoded col A** → Dynamic detection (col B found in DDM, FCFE, FCFF files)
2. **max_scan=15** → max_scan=80 (DDM labels at row 18+)
3. **Old extraction** used index-scan; v3 uses openpyxl direct read
4. **6 files with 0% label** → all fixed (ddmst, ddm2st, ddm3st, fcfe2st, fcfe3st, fcffst)

### Coverage improvement
- v1 (counting): 8,235 formulas
- v2 (semantic, hardcoded col A): 7,185 semantic (87.3%)
- v3 (semantic, dynamic detection): 7,399 semantic (89.8%)
