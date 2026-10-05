# 20 — DEPENDENCY GRAPH

> **Artifact**: 20_DEPENDENCY_GRAPH
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: Full dependency chain from raw inputs to final valuation outputs
> **Scope**: All 25+ mechanisms, their inputs, intermediate calculations, and outputs

---

## §1. PURPOSE

Shows the complete dependency tree from raw accounting inputs through intermediate
calculations to final valuation outputs. Every node links to a Damodaran source cell.

---

## §2. NOTATION

```
[INPUT]       → Raw accounting data
[CALC]        → Intermediate calculation
[OUTPUT]      → Final output
[REF-DATA]   → Reference data lookup
[INVARIANT]  → Constraint check

Arrows: dependency direction (A → B means A is needed to compute B)
```

---

## §3. COMPLETE WACC CHAIN

```
[INPUT: EBIT]
  │
  └→ [CALC: Interest Coverage Ratio]
        │ Formula: EBIT / Interest
        │ Source: capstru.xlsx D7
        │ Output: ICR (ratio)
        │
        ├→ [CALC: Synthetic Rating]
        │     Formula: VLOOKUP(ICR, rating_table, 3)
        │     Source: capstru.xlsx D8
        │     Input: ICR, firm_type (LargeMfg|SmRisky|Infrastructure)
        │     Output: "Aaa/AAA" ... "C/C"
        │     Ref: rating_table (3 variants × 15 bands)
        │
        ├→ [CALC: Default Spread]
        │     Formula: VLOOKUP(ICR, rating_table, 4)
        │     Source: capstru.xlsx D9
        │     Output: 0.004 ... 0.200 (decimal)
        │     Ref: rating_table (3 variants × 15 bands)
        │
        └→ [CALC: Pre-tax Cost of Debt]
              Formula: Rf + Default_Spread + Country_Spread
              Source: capstru.xlsx D10
              Output: Kd (decimal)
              │
              ├→ [REF-DATA: Risk-Free Rate]
              │     Source: 10Y government bond yield
              │     Output: e.g., 0.045 (4.5%)
              │
              ├→ [CALC: Default Spread] ←─┐
              │     (from above)         │
              │                          │
              └→ [CALC: After-tax Cost of Debt]
                    Formula: Kd × (1 − Tax)
                    Source: capstru.xlsx D11
                    Output: Kd_AT (decimal)
                    │
                    ├→ [CALC: Pre-tax Kd] ←───────┘
                    │
                    └→ [REF-DATA: Tax Rate]
                          Source: wacccalc.xls Tax Rates
                          Vietnam: 0.20, US: 0.21, Ireland: 0.125
```

---

## §4. BETA CHAIN

```
[INPUT: Market Beta (β_L)]
  │
  ├→ [INPUT: D/E Ratio]
  │     Market values of debt and equity
  │
  ├→ [REF-DATA: Tax Rate]
  │     Source: wacccalc.xls Tax Rates
  │
  └→ [CALC: Unlevered Beta (Hamada)]
        Formula: β_U = β_L / (1 + D/E × (1 − t))
        Source: capstru.xlsx B50
        Output: β_U (business risk only)
        │
        ├→ [INPUT: Levered Beta] ←─┐
        │                         │
        ├→ [INPUT: D/E]  ←─────────┤
        │                         │
        └→ [REF-DATA: Tax] ←───────┘
              │
              └→ [CALC: Levered Beta (Hamada — inverse)]
                    Formula: β_L = β_U × (1 + D/E × (1 − t))
                    Output: β_L (financial + business risk)
                    Used in: CAPM Ke

[REF-DATA: Unlevered Beta by Industry]
  Source: wacccalc.xls Global Industry Averages
  Output: β_U for 96 industries
  │
  └→ [CALC: Levered Beta — Industry Method]
        Formula: β_L = β_U × (1 + D/E_target × (1 − t))
        Output: β_L using industry β_U
```

---

## §5. COST OF EQUITY CHAIN

```
[REF-DATA: Risk-Free Rate]
  │
  ├→ [CALC: Cost of Equity (CAPM)]
  │     Formula: Ke = Rf + β_L × ERP
  │     Source: capstru.xlsx B26
  │     Output: Ke (decimal)
  │     │
  │     ├→ [REF-DATA: Rf]
  │     │     Output: e.g., 0.040 (VGB) or 0.045 (US Treasury)
  │     │
  │     ├→ [CALC: Levered Beta] ←──────────────┐
  │     │     (from Beta Chain)                │
  │     │                                       │
  │     └→ [REF-DATA: Equity Risk Premium] ──────┘
  │           Source: wacccalc.xls Country ERP
  │           Vietnam: 0.125, US: 0.055, UK: 0.060
```

---

## §6. WACC AGGREGATION

```
[CALC: After-tax Cost of Debt]
  │
  └→ [CALC: WACC]
        Formula: WACC = E/V × Ke + D/V × Kd_AT
        Source: wacccalc.xls M column, capstru.xlsx C19
        Output: WACC (decimal)
        │
        ├→ [INPUT: Equity Weight (E/V)]
        │     E/V = Market Value Equity / Total Capital
        │
        ├→ [CALC: Cost of Equity] ←──────────────────────┐
        │     (from Ke Chain)                           │
        │                                                 │
        ├→ [INPUT: Debt Weight (D/V)]                     │
        │     D/V = Market Value Debt / Total Capital    │
        │                                                 │
        └→ [CALC: After-tax Cost of Debt] ←─────────────┘
              (from Kd Chain)

[INVARIANT: WACC Constraints]
  - Kd_AT ≤ WACC ≤ Ke
  - WACC > 0
  - WACC > Terminal Growth Rate (for DCF convergence)
```

---

## §7. FCFF CHAIN

```
[INPUT: EBIT]
  │
  ├→ [REF-DATA: Tax Rate]
  │     Source: wacccalc.xls Tax Rates
  │     Output: e.g., 0.20 (Vietnam)
  │
  └→ [CALC: NOPAT]
        Formula: NOPAT = EBIT × (1 − Tax)
        Source: fcffginzu.xlsx
        Output: NOPAT ($M)
        │
        ├→ [INPUT: EBIT] ←───────┐
        │                        │
        └→ [REF-DATA: Tax] ←─────┘
              │
              ├→ [CALC: FCFF]
              │     Formula: FCFF = NOPAT + D&A − ΔNWC − CapEx
              │     Source: fcffginzu.xlsx
              │     Output: FCFF ($M)
              │     │
              │     ├→ [CALC: NOPAT] ←─┐
              │     │                   │
              │     ├→ [INPUT: D&A]     │
              │     ├→ [INPUT: ΔNWC]    │
              │     └→ [INPUT: CapEx]    │
              │                         │
              └→ [REF-DATA: WACC]
                    Source: wacccalc.xls M column
                    Output: WACC (decimal)
                    │
                    └→ [CALC: PV of FCFF]
                          Formula: PV(FCFF) = Σ FCFF_t / (1+WACC)^t
                          Source: fcffginzu.xlsx
                          Output: PV of FCFF ($M)
                          │
                          └→ [CALC: Terminal Value]
                                Formula: TV = FCFF_n × (1+g) / (WACC − g)
                                Source: fcffginzu.xlsx
                                Output: TV ($M)
                                │
                                ├→ [INPUT: FCFF_last]
                                │     FCFF in last explicit forecast year
                                │
                                ├→ [INPUT: Terminal Growth Rate (g)]
                                │     e.g., 0.025 (2.5%)
                                │
                                └→ [CALC: PV of Terminal Value]
                                      Formula: PV(TV) = TV / (1+WACC)^n
                                      Source: fcffginzu.xlsx
                                      Output: PV(TV) ($M)
                                      │
                                      └→ [CALC: Enterprise Value]
                                            Formula: EV = PV(FCFF) + PV(TV)
                                            Source: fcffginzu.xlsx
                                            Output: EV ($M)
                                            │
                                            ├→ [CALC: PV(FCFF)] ←─┐
                                            │                     │
                                            └→ [CALC: PV(TV)] ←──┘
                                                  │
                                                  └→ [CALC: Equity Value]
                                                        Formula: Equity = EV − Debt + Cash − MinInt
                                                        Source: fcffginzu.xlsx
                                                        Output: Equity Value ($M)
                                                        │
                                                        ├→ [INPUT: MV Debt]
                                                        ├→ [INPUT: Cash]
                                                        └→ [INPUT: Minority Interest]
```

---

## §8. BLACK-SCHOLES CHAIN

```
[INPUT: Firm Value (S)]
  │
  ├→ [INPUT: Face Value of Debt (K)]
  │     Strike price in Merton model
  │
  ├→ [REF-DATA: Risk-Free Rate (r)]
  │     e.g., 0.045 (4.5%)
  │
  ├→ [INPUT: Asset Yield / Dividend (q)]
  │     e.g., 0.030 (3.0%)
  │
  ├→ [INPUT: Firm Value Volatility (σ)]
  │     e.g., 0.250 (25%)
  │
  └→ [INPUT: Time to Maturity (T)]
        e.g., 3.0 (years)
        │
        └→ [CALC: d1]
              Formula: d1 = [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)
              Source: fcffginzu.xlsx B20
              Output: d1 (dimensionless)
              │
              ├→ [INPUT: S] ←─┐
              ├→ [INPUT: K]   │
              ├→ [INPUT: r]  │
              ├→ [INPUT: q]   │
              ├→ [INPUT: σ]   │
              └→ [INPUT: T] ←─┘
                    │
                    └→ [CALC: d2]
                          Formula: d2 = d1 − σ × √T
                          Source: fcffginzu.xlsx B23
                          Output: d2 (dimensionless)
                          │
                          ├→ [CALC: d1] ←─┐
                          ├→ [INPUT: σ]   │
                          └→ [INPUT: T] ←─┘
                                │
                                ├→ [CALC: N(d1)]
                                │     Formula: N(d1) = NORMSDIST(d1)
                                │     Source: fcffginzu.xlsx B21
                                │     Output: probability [0,1]
                                │
                                ├→ [CALC: N(d2)]
                                │     Formula: N(d2) = NORMSDIST(d2)
                                │     Source: fcffginzu.xlsx B24
                                │     Output: probability [0,1]
                                │
                                └→ [CALC: Call Value (Merton)]
                                      Formula: C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
                                      Source: fcffginzu.xlsx C26
                                      Output: Call Value / Equity ($M)
                                      │
                                      ├→ [INPUT: S] ←─────────────┐
                                      ├→ [INPUT: K]               │
                                      ├→ [INPUT: r]               │
                                      ├→ [INPUT: q]               │
                                      ├→ [INPUT: T]               │
                                      ├→ [CALC: N(d1)] ←──────────┤
                                      └→ [CALC: N(d2)] ←──────────┘

[INVARIANT: Call Value Constraints]
  - C ≥ 0 (limited liability)
  - C ≤ S (equity cannot exceed firm value)
```

---

## §9. OPERATING LEASE CHAIN

```
[INPUT: Annual Lease Payments [CF_1, CF_2, ..., CF_n]]
  │
  ├→ [REF-DATA: Pre-tax Cost of Debt]
  │     Source: capstru.xlsx D10
  │     Output: Kd (used as discount rate)
  │
  └→ [CALC: PV of Operating Leases]
        Formula: PV = Σ CF_t / (1+Kd)^t
        Source: wacccalc.xls C28, capstru.xlsx C33, fcffginzu.xlsx C30
        Output: PV of Leases ($M)
        │
        ├→ [INPUT: CF array] ←─┐
        │                       │
        └→ [REF-DATA: Kd] ←───┘
              │
              └→ [AGGREGATE: Capital Structure Debt]
                    PV(Leases) added to market value of debt
                    Used in: WACC calculation
```

---

## §10. COUNTRY RISK CHAIN

```
[INPUT: Revenue by Country [Rev_i]]
  │
  ├→ [REF-DATA: Country ERP [ERP_i]]
  │     Source: wacccalc.xls Country ERP
  │     144 countries + 11 regional
  │
  └→ [CALC: Weighted ERP]
        Formula: ERP_blend = Σ (Rev_i / Total_Rev) × ERP_i
        Source: fcffginzu.xlsx K5: =IF(J5=0,0,I5*J5)
        Output: Blended ERP (decimal)
        │
        ├→ [INPUT: Rev_i] ←─┐
        └→ [REF-DATA: ERP_i] ←─┘
              │
              └→ [CALC: Cost of Equity]
                    Formula: Ke = Rf + β_L × ERP_blend
                    Source: fcffginzu.xlsx
                    Output: Blended Ke for multinational

[KEY ERP VALUES]
  Vietnam: 12.5%
  United States: 5.5%
  United Kingdom: 6.0%
  Germany: 6.5%
  Brazil: 14.5%
```

---

## §11. FULL DEPENDENCY SUMMARY

```
Level 0 — RAW INPUTS
  EBIT, Interest, D/A, ΔNWC, CapEx, S, K, r, q, σ, T
  Debt, Equity, Cash, Minority Interest
  Revenue by country, FCFF_last, Terminal growth rate

Level 1 — DIRECT CALCULATIONS
  ICR = EBIT / Interest
  NOPAT = EBIT × (1 − t)
  d1 = [ln(S/K) + (r+q+σ²/2)×T] / (σ√T)
  d2 = d1 − σ√T

Level 2 — RATING CHAIN
  Rating = VLOOKUP(ICR, table, 3)
  Spread = VLOOKUP(ICR, table, 4)
  Kd = Rf + Spread

Level 3 — COST OF CAPITAL
  Kd_AT = Kd × (1 − t)
  β_U = β_L / (1 + D/E × (1 − t))
  β_L = β_U × (1 + D/E × (1 − t))
  Ke = Rf + β_L × ERP
  ERP_blend = Σ w_i × ERP_i

Level 4 — WACC
  WACC = E/V × Ke + D/V × Kd_AT

Level 5 — CASH FLOWS
  FCFF = NOPAT + D&A − ΔNWC − CapEx
  PV(FCFF) = Σ FCFF_t / (1+WACC)^t
  TV = FCFF_n × (1+g) / (WACC − g)
  PV(TV) = TV / (1+WACC)^n

Level 6 — VALUATION
  EV = PV(FCFF) + PV(TV)
  Equity = EV − Debt + Cash − MinInt
  C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)

Level 7 — ENTERPRISE OUTPUTS
  Equity Value per share = Equity / Shares Outstanding
```

---

## §12. CELL REFERENCE INDEX

| Cell | Formula | Level | Depends On |
|---|---|---|---|
| capstru.xlsx D7 | ICR | 1 | EBIT, Interest |
| capstru.xlsx D8 | Rating | 2 | ICR |
| capstru.xlsx D9 | Spread | 2 | ICR |
| capstru.xlsx D10 | Kd | 2 | Rf, Spread |
| capstru.xlsx D11 | Kd_AT | 3 | Kd, Tax |
| capstru.xlsx B50 | β_U | 3 | β_L, D/E, Tax |
| capstru.xlsx B26 | Ke | 3 | Rf, β_L, ERP |
| capstru.xlsx C19 | WACC | 4 | Ke, Kd_AT, E/V, D/V |
| fcffginzu.xlsx B20 | d1 | 1 | S, K, r, q, σ, T |
| fcffginzu.xlsx B23 | d2 | 1 | d1, σ, T |
| fcffginzu.xlsx B21 | N(d1) | 2 | d1 |
| fcffginzu.xlsx B24 | N(d2) | 2 | d2 |
| fcffginzu.xlsx C26 | Call | 3 | S, K, r, q, T, N(d1), N(d2) |
| fcffginzu.xlsx K5 | ERP_blend | 3 | Rev[], ERP[] |
| wacccalc.xlsx C28 | PV(Leases) | 2 | CF[], Kd |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
