# SEMANTIC FORMULA CATALOG — Damodaran v2 (Label-Aware)

> **Generated:** 2026-10-06 (v2 extraction)
> **Method:** Label-Aware Extraction v2 — openpyxl + index-scan semantic resolution
> **Source:** `.claude/archive/docs/excel/extracted_v2/` (37 .xlsx files → JSON)
> **Key Change:** Formulas traced to labels, NOT counted. Semantic resolution = cell→label.
>
> **Total:** 7,185 semantic formulas / 3,478 unique meaningful labels / 37 workbooks / 223 sheets

---

## §1. EXTRACTION SUMMARY

### Counts by Domain

| Domain | Workbooks | Formulas | % |
|---|---|---|---|
| D-07 Risk & Return | 2 | 2,346 | 32.7% |
| D-03 FCFE Valuation | 5 | 1,198 | 16.7% |
| D-02 EVA Valuation | 2 | 724 | 10.1% |
| D-02 FCFF Valuation | 6 | 715 | 10.0% |
| D-04 Real Options (LBO) | 1 | 533 | 7.4% |
| D-05 Capital Structure | 1 | 518 | 7.2% |
| D-01 Cost of Capital / WACC | 4 | 323 | 4.5% |
| D-08 Dividends | 1 | 320 | 4.5% |
| D-06 Capital Budgeting | 1 | 213 | 3.0% |
| D-02 DDM Valuation | 3 | 164 | 2.3% |
| D-11 Synergy Valuation | 1 | 36 | 0.5% |
| D-04 Real Options | 8 | 33 | 0.5% |
| D-04 Real Options (FlexVal) | 1 | 27 | 0.4% |
| D-09 Equity Multiples | 2 | 23 | 0.3% |
| D-04 Real Options (Merton) | 1 | 6 | 0.1% |
| D-04 Real Options (Natural Resources) | 1 | 3 | 0.0% |
| D-04 Real Options (Project) | 1 | 3 | 0.0% |
| **TOTAL** | **37** | **7,185** | **100%** |

### Top 40 Semantic Labels

| Count | Label | Domain |
|---|---|---|
| 326 | Revenues | D-02 FCFF/EVA |
| 317 | Length of high growth period | D-02/D-03 FCFF/FCFE |
| 214 | Mature Market ERP | D-01 WACC |
| 144 | Steps | D-07 Risk & Return |
| 105 | % of Revenues | D-02 EVA |
| 100 | EBIT | D-02/D-03 |
| 99 | Cost of Equity | D-01 WACC |
| 98 | Expiration (in years) | D-04 Real Options |
| 96 | Proportion of Equity | D-01 WACC |
| 95 | Net Income | D-08 Dividends |
| 93 | Tax Rate | D-01 WACC |
| 92 | Lifetime of the investment | D-06 Capital Budgeting |
| 89 | D/(D+E) | D-05 Capital Structure |
| 84 | - Capital Expenditures | D-02 FCFF |
| 84 | Cumulative WACC | D-02 EVA |
| 78 | Over how many years do you want to amortize R&D | D-02 FCFF |
| 77 | Lifetime Index | D-04 Real Options |
| 77 | + Depreciation | D-02 FCFF |
| 70 | Depreciation | D-02 FCFF |
| 70 | Enter the growth rate in revenues | D-02 FCFF |
| 64 | Strike Price | D-04 Real Options |
| 63 | Beta | D-01 WACC |
| 62 | Salvage Value at end of project | D-06 Capital Budgeting |
| 62 | Taxable Income | D-05 Capital Structure |
| 61 | Stock Price | D-04 Real Options |
| 61 | Debt Value of Operating leases | D-01 WACC |
| 60 | Proportion of Debt | D-01 WACC |
| 60 | Present Value | D-04 Real Options |
| 59 | Ordinary tax rate | D-05 Capital Structure |
| 56 | Initial Investment | D-06 Capital Budgeting |
| 53 | Cost of Capital | D-01 WACC |
| 49 | $ Debt | D-01 WACC |
| 49 | Equity | D-05 Capital Structure |
| 46 | - ∂ Working Capital | D-02 FCFF |
| 46 | Pfd. Div | D-04 LBO |
| 45 | Enter the growth rate in revenues for the next 5 years | D-02 FCFF |
| 45 | Do you want me to gradually adjust high growth inputs | D-03 FCFE |
| 42 | - (Cap. Exp - Depr) | D-02 FCFF |
| 42 | - ∂ Working Capital | D-02 FCFF |
| 40 | Value (perpetual growth) | D-02 FCFF |

---

## §2. DOMAIN-BY-DOMAIN SEMANTIC FORMULA EXAMPLES

### D-01 — Cost of Capital / WACC (323 formulas)

**Workbooks:** wacccalc, levbeta, ratings, implprem

Top labels: Unlevered Beta, Operating Countries ERP, Expected Dividends, Beta, Cost of Equity, Tax Rate, D/(D+E), Proportion of Equity

**Sample semantic formulas:**
```
wacccalc!F7:  =[Riskfree Rate = × @Cost of Capital worksheet]
wacccalc!F9:  =IF([Do you have operating leases? × @Cost of Capital worksheet]="Yes",
                   [The pre-tax operating income for the company = × @Cost of Capital worksheet]
                   +[Adjustment to Operating Earnings = × @Operating lease converter],
                   [The pre-tax operating income for the company = × @Cost of Capital worksheet])
wacccalc!F10: =IF([Do you have operating leases? × @Cost of Capital worksheet]="Yes",
                   [Interest Expense on Debt = × @Cost of Capital worksheet]
                   +[Debt Value of leases = × @Operating lease converter]
                   ×[Pre-tax Cost of Debt = × @Operating lease converter],
                   [Interest Expense on Debt = × @Cost of Capital worksheet])
wacccalc!F11: =[Pre-tax Cost of Debt = × @Cost of Capital worksheet]
wacccalc!B36: =IF([Operating Countries ERP calculator × Company]=[Company],
                   [Country × Abu Dhabi × @Country risk and taxes],
                   [Country × Abu Dhabi × @Country risk and taxes])

levbeta!B19:  =[Unlevered Beta for the firm (based upon average debt/equity ratios in the sector) =]
levbeta!B20:  =[Equity =]×([1]+[D/(D+E)]×(1-[Tax rate=]))
levbeta!B21:  =[Unlevered Beta for the firm (based upon average debt/equity ratios in the sector) =]
                ×([1]+[D/(D+E)]×(1-[Tax rate=]))
```

---

### D-02 — FCFF Valuation (1,603 formulas across FCFF + DDM + EVA sub-types)

**Workbooks:** fcffgen, fcffeva, evavaln, fcffneg, fcffst, fcff2st, fcff3st, fcffginzu, ddmst, ddm2st, ddm3st

Top labels: Revenues, EBIT, % of Revenues, Cost of Equity, + Depreciation, - Capital Expenditures, EBIT(1-t), Cumulative WACC, Length of high growth period

**Sample semantic formulas:**
```
fcffeva!G6:  =[Revenues]×(1+[Enter the growth rate in revenues =])-[Revenues]
fcffeva!G7:  =[EBIT]×(1+[Enter the growth rate in revenues =])-[EBIT]
fcffeva!G8:  =[EBIT (1-t)]×(1+[Enter the growth rate in revenues =])-[EBIT (1-t)]
fcffeva!G9:  =([EBIT]×(1+[Enter the growth rate in revenues =])-[EBIT])
               ×([% of Revenues]-[Capital Expenditures])
fcffeva!G10: =([EBIT]×(1+[Enter the growth rate in revenues =])-[EBIT])
               ×([% of Revenues]-[Capital Expenditures])
               -([EBIT]×(1+[Enter the growth rate in revenues =])-[EBIT])
               ×([% of Revenues]-[Capital Expenditures])
```

---

### D-03 — FCFE Valuation (1,198 formulas)

**Workbooks:** fcfeginzu, fcffginzulambda, fcfe2st, fcfe3st

Top labels: Length of high growth period, 0.0423 × Mature Market ERP, Gradual adjustment flags, EBIT, Total

**Sample semantic formulas:**
```
fcfeginzu!G8:  =[EBIT (1-t)]+[+ Depreciation]-[+ Capital Expenditures]
                 -[- ∂ Working Capital]-[Tax rate=]×([+ Capital Expenditures]-[- ∂ Working Capital])
fcfeginzu!G20: =[FCFF in high growth period =]/([Cost of Equity]-([0.0423 × Mature Market ERP +]
                 ×([Enter the growth rate in revenues for the next 5 years =]
                 -[0.0423 × Mature Market ERP]))/[1+[Cost of Equity]]^[Length of high growth period =])
fcfeginzu!G21: =[FCFF in stable period =]/([Cost of Equity]-[Enter the growth rate in revenues =])
                 /[1+[Cost of Equity]]^[Length of high growth period =]
```

---

### D-04 — Real Options (605 formulas)

**Sub-types:** Standard options, Merton, LBO, FlexVal, Natural Resources, Project

**Standard options (optst):**
```
optst!C19: =(LN([Stock Price=]/[Strike Price=])
             +([Stock Price=]+([Strike Price=]/2))×[Expiration (in years) =])
            /((([Strike Price=])^(0.5))×([Expiration (in years) =]^0.5))
optst!C20: =NORMSDIST([d1 =])
optst!C21: =NORMSDIST([d1 =]-([Expiration (in years) =]^0.5))
optst!C22: =[Stock Price=]×[N(d1) =]-[Strike Price=]×EXP((0-[Expiration (in years) =])×[Expiration (in years) =])
             ×[N(d2) =]
```

**LBO (lboval) — 533 formulas:**
```
lboval!B70:  =[+ Depreciation]-[+ Capital Expenditures]
lboval!B85:  =[CF to Equity]+[Pfd. Div]+[Prin. Rep:1]+[Prin. Rep:2]
lboval!B101: =IRR([CF to Equity]:[Prin. Rep:5])×[Steps =]
```

---

### D-05 — Capital Structure (518 formulas)

**Workbook:** capstruo

Top labels: Which spread/ratio table, D/(D+E), Pre-tax Int. cov, EBIT, Tax rate, Depreciation, Taxable Income, Debt Value of Operating leases

**Sample semantic formulas:**
```
capstruo!D7:  =IF([Pre-tax Int. cov]=[D/(D+E)],10000000,[Pre-tax Int. cov]/[Pre-tax Int. cov])
capstruo!D15: =IF(C2=1,VLOOKUP(D7,A15:D29,3),
                IF(C2=2,VLOOKUP(D7,A34:D48,3),VLOOKUP(D7,A52:D66,3)))
capstruo!D18: =IF([Taxable Income]=[EBIT],D15,D15)
capstruo!D19: =D18×(1-[Tax rate=])
```

---

### D-06 — Capital Budgeting (213 formulas)

**Workbook:** capbudg

Top labels: Revenues, Lifetime of the investment, EBIT, Book Value, EBIT(1-t), NATCF, Depreciation, EBITDA, Initial Investment

**Sample semantic formulas:**
```
capbudg!D11:  =IF([Initial Investment=]=1,[Opportunity cost (if any)=],
                  ([Salvage Value at end of project=]+[Lifetime of the investment]
                   ×[Deprec. method(1:St.line;2:DDB)=])
                  ×(1-[Tax Credit (if any )=])
                  +[Other invest.(non-depreciable)=]×(1-[Salvage Value at end of project=])
                  ×[Tax Credit (if any )=])
capbudg!G16:  =IF([EBIT(1-t)]<[Book Value (beginning)]/[Lifetime of the investment],
                  [EBIT(1-t)]-[Book Value (beginning)]/[Lifetime of the investment],
                  [EBIT(1-t)]+([Salvage Value at end of project=]-[Book Value (beginning)])
                  ×([Tax Credit (if any )=]/[Lifetime of the investment]))
capbudg!D20:  =[Revenues]-[Operating Expenses]
```

---

### D-07 — Risk & Return (2,346 formulas)

**Workbooks:** risk, macrodur

Top labels: Steps, Inputs ×, Firm, GENERAL MERCHANDISE STORES, 0.065 × Number of periods of data

**Sample semantic formulas:**
```
risk!B4:  =IF([Current riskfree rate = × 1]>[0.065 × Number of periods of data=],0,1)
risk!G5:  =(([0.065 × 2]×[Risk premium for stocks = × 2]-[0.065 × 1]
              +[2]×[Risk premium for stocks = × 2])/[0.065 × 1])
            ×[2]
risk!H5:  =([2]-[1])/[1]×[2]
macrodur!G16: =IF([Steps]=[Firm],B16+A16,[Steps])
```

---

### D-08 — Dividends (320 formulas)

**Workbook:** dividends

Top labels: How many years of historical data, Net Income, Dividends, ROE, Required rate of return, Returns on stock, Cash to Stockholders

**Sample semantic formulas:**
```
dividends!B28: =IF([Dividends]=[Net Income],0,([Dividends]-[Returns on stock])/[Required rate of return])
dividends!C31: =IF([ROE]>[Required rate of return],[Dividends]×(1-[ROE]-[Do you want to want to change this ratio to a target debt ratio? =]),
                  [Dividends]×(1-[ROE]))
dividends!D34: =IF([ROE]>[Required rate of return],
                  (1-[Do you want to want to change this ratio to a target debt ratio? =])×[Net Income],
                  [Net Income])
```

---

## §3. LABEL RESOLUTION STATISTICS

| Category | Count | % |
|---|---|---|
| Total formulas | 8,235 | 100% |
| Semantic (label-resolved) | 7,185 | 87.3% |
| Unresolved (no label match) | 1,050 | 12.7% |

**Unresolved breakdown:**
- Pure cell refs: `E40`, `D17`, `A62+1` — internal sheet references without explicit row labels
- Numeric constants: `0.5`, `1000000` — scalar values
- Function-only: `NORMSDIST(...)`, `EXP(...)` — no cell references

---

## §4. METHODOLOGY NOTES

### Label Resolution Algorithm

1. **Pass 1:** Build row label map (col A) + column label map (row 1) for every sheet
2. **Pass 2:** For each formula, scan left-to-right with index-based parsing:
   - Detect cross-sheet quoted: `'SheetName'!B37`
   - Detect cross-sheet unquoted: `SheetName!B37`
   - Detect bare: `B37` or `$B$37`
3. For each cell ref: resolve col → column header label, row → row label
4. Output: `[ColumnLabel × RowLabel]` or `[RowLabel]` or `[ColLabel]`

### Known Limitations

1. **Row labels with formula fragments:** Some row labels contain formula-like text (`=A62+1`, `0.0423 × Mature Market ERP +`) — these appear verbatim in semantic output
2. **Partial column resolution:** Formulas with large multi-column spans may have partial label coverage
3. **Cross-sheet refs to sheets with no row labels:** Resolve to bare cell ref (unresolved)

---

## §5. WORKBOOK → DOMAIN MAPPING

| Workbook | Domain | Sheets | Semantic |
|---|---|---|---|
| wacccalc | D-01 WACC | 8 | 228 |
| levbeta | D-01 WACC | 16 | 35 |
| ratings | D-01 WACC | 15 | 33 |
| implprem | D-01 WACC | 18 | 27 |
| capstruo | D-05 Capital Structure | 7 | 518 |
| capbudg | D-06 Capital Budgeting | 1 | 213 |
| ddmst | D-02 DDM | 1 | 9 |
| ddm2st | D-02 DDM | 1 | 42 |
| ddm3st | D-02 DDM | 1 | 113 |
| evavaln | D-02 EVA | 16 | 362 |
| fcffeva | D-02 EVA | 16 | 362 |
| fcffneg | D-02 FCFF | 3 | 249 |
| fcffgen | D-02 FCFF | 6 | 174 |
| fcffst | D-02 FCFF | 2 | 7 |
| fcff2st | D-02 FCFF | 1 | 55 |
| fcff3st | D-02 FCFF | 16 | 230 |
| fcffginzu | D-02 FCFF | 14 | 438 |
| fcfeginzu | D-03 FCFE | 12 | 549 |
| fcffginzulambda | D-03 FCFE | 14 | 438 |
| fcfe2st | D-03 FCFE | 1 | 55 |
| fcfe3st | D-03 FCFE | 1 | 156 |
| optst | D-04 Real Options | 1 | 4 |
| optlt | D-04 Real Options | 2 | 4 |
| equity | D-04 Real Options (Merton) | 3 | 6 |
| warrant | D-04 Real Options | 1 | 7 |
| natres | D-04 Real Options (Natural Resources) | 1 | 3 |
| project | D-04 Real Options (Project) | 1 | 3 |
| delay | D-04 Real Options | 1 | 3 |
| expand | D-04 Real Options | 1 | 3 |
| abandon | D-04 Real Options | 1 | 3 |
| flexval | D-04 Real Options (FlexVal) | 2 | 27 |
| lboval | D-04 Real Options (LBO) | 1 | 533 |
| risk | D-07 Risk & Return | 1 | 422 |
| macrodur | D-07 Risk & Return | 7 | 1924 |
| dividends | D-08 Dividends | 6 | 320 |
| eqmult | D-09 Equity Multiples | 18 | 15 |
| firmmult | D-09 Equity Multiples | 17 | 8 |
| synergyvaluation | D-11 Synergy Valuation | 3 | 36 |
