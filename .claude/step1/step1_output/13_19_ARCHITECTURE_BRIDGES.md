# 19 — ARCHITECTURE BRIDGES

> **Artifact**: 19_ARCHITECTURE_BRIDGES
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: How Damodaran financial mechanisms map to domain architecture
> **Scope**: Bounded Context mapping, Entity derivation, Calculation service mapping

---

## §1. MAPPING FRAMEWORK

```
Damodaran Mechanism
    ↓ DOMAIN EXTRACTION
Domain Concept (Entity/VO/Service)
    ↓ ARCHITECTURE
Bounded Context (from investment-architecture)
    ↓ IMPLEMENTATION
API Contract + Screen Mapping
```

---

## §2. WACC CHAIN → DOMAIN ARCHITECTURE

### 2.1 ICR → Capital Structure Context

```
Damodaran:
  Cell: capstru.xlsx D7
  Formula: =IF(F4>0,F3/F4,10000000)
  Meaning: EBIT / Interest Expense

Domain Mapping:
  Entity: InterestCoverageRatio (VO)
  Aggregate: CapitalStructure
  Bounded Context: BC-14 (Capital Structure)
  Service: calculateICR(ebit, interestExpense)
  Input: EBIT ($M), Interest Expense ($M)
  Output: ratio (dimensionless)
  Invariant: ICR > 0 → operating profit; ICR = 0 → no profit
```

### 2.2 Synthetic Rating → Credit Risk Context

```
Damodaran:
  Cells: capstru.xlsx D8, D9
  Formulas: VLOOKUP(D7, table, 3) and VLOOKUP(D7, table, 4)
  Meaning: ICR → Rating grade → Default Spread

Domain Mapping:
  Entity: CreditRating (VO)
  Aggregate: CapitalStructure
  Bounded Context: BC-14 (Capital Structure)
  Service: lookupSyntheticRating(icr, firmType)
  Input: ICR, firmType (LargeMfg | SmRisky | Infrastructure)
  Output: CreditRating { grade: string, spread: decimal }
  Reference Data: RatingBandTable (3 variants × 15 bands)

Three Rating Tables:
  - Large Manufacturing: industrial firms, 15 bands
  - Smaller/Risky: financial institutions, 15 bands (shifted)
  - Infrastructure: regulated utilities, 15 bands
```

### 2.3 Cost of Debt → Funding Context

```
Damodaran:
  Cell: capstru.xlsx D10
  Formula: =F5+D9
  Meaning: Rf + Default Spread

Domain Mapping:
  Entity: CostOfDebt (VO)
  Aggregate: CapitalStructure
  Bounded Context: BC-14 (Capital Structure)
  Service: calculatePreTaxCostOfDebt(riskFree, creditSpread, countrySpread)
  Input: RiskFreeRate, DefaultSpread, CountrySpread
  Output: Kd (decimal)
  Invariant: Kd ≥ 0.005 (Damodaran floor)

After-tax adjustment:
  Cell: capstru.xlsx D11
  Formula: =D10*(1-F6)
  Meaning: Kd × (1 − Tax Rate)
  Service: calculateAfterTaxCostOfDebt(kd, taxRate)
```

### 2.4 Hamada Beta → Risk Context

```
Damodaran:
  Cell: capstru.xlsx B50 = β_U (unlevered beta at 0% D/C) / (1 + D/E × (1−t))

Domain Mapping:
  Entity: Beta (VO)
  Aggregate: CapitalStructure
  Bounded Context: BC-14 (Capital Structure)
  Service: hamadaUnlever(beta, deRatio, taxRate)
  Input: β_L, D/E ratio, tax rate
  Output: β_U (unlevered beta)

Relever:
  Formula: β_L = β_U × (1 + D/E × (1−t))
  Service: hamadaRelever(beta, deRatio, taxRate)
  Input: β_U, target D/E ratio, tax rate
  Output: β_L (relevered beta)

Reference Data:
  Industry beta table → wacccalc.xls (96 industries × 26 metrics)
```

### 2.5 Cost of Equity → Risk Context

```
Damodaran:
  Cell: capstru.xlsx Optimal CS Worksheet B51
  Formula: =$F$7+B50*$C$8
  Meaning: Ke = Rf + β_U × ERP

Domain Mapping:
  Entity: CostOfEquity (VO)
  Aggregate: CapitalStructure
  Bounded Context: BC-14 (Capital Structure)
  Service: calculateCostOfEquity(riskFree, beta, equityRiskPremium)
  Input: Rf, β_L, ERP
  Output: Ke (decimal)

Reference Data:
  ERP table: wacccalc.xls Country ERP sheet
  Vietnam: 12.5%
  US: 5.5%
  UK: 6.0%
```

### 2.6 WACC → Valuation Context

```
Damodaran:
  Cell: capstru.xlsx C19
  Formula: =B63*B64+C63*C64+D63*D64
  Meaning: E/V × Ke + D/V × Kd_AT

Domain Mapping:
  Entity: WACC (VO)
  Aggregate: DiscountRate (in Valuation BC)
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: calculateWACC(equityWeight, equityCost, debtWeight, debtCost)
  Input: E/V, Ke, D/V, Kd_AT
  Output: WACC (decimal)

Full WACC Chain:
  EBIT → ICR → Rating → Spread → Kd → Kd_AT
       → β_U → β_L → Ke → WACC

Invariant:
  Kd_AT ≤ WACC ≤ Ke
  WACC > Terminal Growth Rate
  WACC > 0
```

---

## §3. FCFF CHAIN → DOMAIN ARCHITECTURE

### 3.1 NOPAT → Cash Flow Context

```
Damodaran:
  Meaning: EBIT × (1 − Tax Rate)

Domain Mapping:
  Entity: NOPAT (VO)
  Aggregate: FreeCashFlow
  Bounded Context: BC-7 (Cash & Liquidity)
  Service: calculateNOPAT(ebit, taxRate)
  Input: EBIT ($M), tax rate
  Output: NOPAT ($M)
```

### 3.2 FCFF → Cash Flow Context

```
Damodaran:
  Meaning: NOPAT + D&A − ΔNWC − CapEx

Domain Mapping:
  Entity: FreeCashFlowToFirm (VO)
  Aggregate: FreeCashFlow
  Bounded Context: BC-7 (Cash & Liquidity)
  Service: calculateFCFF(nopat, da, deltaNwc, capex)
  Input: NOPAT, D&A, ΔNWC, CapEx
  Output: FCFF ($M)

Cash Flow Direction:
  + EBIT × (1−t)  → After-tax operating earnings
  + D&A            → Non-cash add-back
  − ΔNWC           → Working capital investment
  − CapEx          → Fixed asset investment
  = FCFF           → Available to all capital providers
```

### 3.3 PV of FCFF → Valuation Context

```
Damodaran:
  Meaning: Σ FCFF_t / (1+WACC)^t

Domain Mapping:
  Entity: DiscountedCashFlow (VO)
  Aggregate: DiscountRate
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: pvFCFF(fcff[], wacc, years)
  Input: FCFF array, WACC, number of years
  Output: PV of FCFF ($M)
```

### 3.4 Terminal Value → Valuation Context

```
Damodaran:
  Meaning: FCFF_n × (1+g) / (WACC − g)

Domain Mapping:
  Entity: TerminalValue (VO)
  Aggregate: DiscountRate
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: terminalValueGordan(fcffLast, wacc, growthRate)
  Input: FCFF in last year, WACC, terminal growth rate
  Output: Terminal Value ($M)

Invariant:
  WACC > growth rate (required for convergence)
  Growth rate < GDP growth (sustainability)
```

### 3.5 Enterprise Value → Valuation Context

```
Damodaran:
  Meaning: PV(FCFF) + PV(Terminal Value)

Domain Mapping:
  Entity: EnterpriseValue (VO)
  Aggregate: ValuationResult
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: enterpriseValue(pvFCFF, pvTerminalValue, initialInvestment)
  Input: PV(FCFF), PV(TV), initial investment
  Output: EV ($M)
```

### 3.6 Equity Value → Valuation Context

```
Damodaran:
  Meaning: EV − Debt + Cash − Minority Interest

Domain Mapping:
  Entity: EquityValue (VO)
  Aggregate: ValuationResult
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: equityValue(ev, debt, cash, minorityInterest)
  Input: EV, MV Debt, Cash, Minority Interest
  Output: Equity Value ($M)
```

---

## §4. BLACK-SCHOLES CHAIN → DOMAIN ARCHITECTURE

### 4.1 d1 → Option Pricing Context

```
Damodaran:
  Cell: fcffginzu.xlsx B20
  Formula: [ln(S/K) + (r + q + σ²/2) × T] / (σ × √T)

Domain Mapping:
  Entity: BlackScholesD1 (VO)
  Aggregate: OptionPricing
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: blackScholesD1(spot, strike, riskFree, dividend, volatility, time)
  Input: S, K, r, q, σ, T
  Output: d1 (dimensionless)
```

### 4.2 d2 → Option Pricing Context

```
Damodaran:
  Cell: fcffginzu.xlsx B23
  Formula: d1 − σ × √T

Domain Mapping:
  Entity: BlackScholesD2 (VO)
  Aggregate: OptionPricing
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: blackScholesD2(d1, volatility, time)
  Input: d1, σ, T
  Output: d2 (dimensionless)
```

### 4.3 Call Value (Merton) → Option Pricing Context

```
Damodaran:
  Cell: fcffginzu.xlsx C26
  Formula: S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)

Domain Mapping:
  Entity: CallOptionValue (VO)
  Aggregate: OptionPricing
  Bounded Context: BC-6 (Analytics/Valuation)
  Service: mertonCall(firmValue, debtFace, riskFree, dividend, volatility, time)
  Input: S (firm value), K (debt face), r, q, σ, T
  Output: Call Value ($M)

Merton Model Interpretation:
  Equity = Call option on firm value
  S = Firm value (V)
  K = Face value of debt (strike price)
  When V > D: Equity holders own the excess
  When V < D: Equity holders default, walk away
  Maximum loss = initial investment (limited liability)
```

---

## §5. REFERENCE DATA → DOMAIN ARCHITECTURE

### 5.1 Country ERP → Reference Data Context

```
Damodaran:
  Source: wacccalc.xls Country ERP sheet
  Rows: 158 (144 countries + 11 regional + 3 header/totals)

Domain Mapping:
  Entity: CountryERP (Reference Data)
  Aggregate: MarketDataReference
  Bounded Context: BC-6 (Analytics/Valuation) — Supporting
  Service: countryERP(countryName)
  Input: Country name string
  Output: ERP as decimal (e.g., 0.125 for Vietnam)

Key Values:
  Vietnam: 0.125 (12.5%)
  US: 0.055 (5.5%)
  UK: 0.060 (6.0%)
  Germany: 0.065 (6.5%)
  Brazil: 0.145 (14.5%)

Update Frequency: Quarterly (Damodaran updates)
```

### 5.2 Corporate Tax Rate → Reference Data Context

```
Damodaran:
  Source: wacccalc.xls Tax Rates sheet
  Rows: 175 (161 countries + 14 header/totals)

Domain Mapping:
  Entity: CorporateTaxRate (Reference Data)
  Aggregate: TaxReference
  Bounded Context: BC-14 (Tax) — Supporting
  Service: taxRate(countryName)
  Input: Country name string
  Output: Tax rate as decimal

Key Values:
  Vietnam: 0.20 (20%)
  US: 0.21 (21%)
  Ireland: 0.125 (12.5%)
  Germany: 0.299 (29.9%)
  UK: 0.25 (25%)
```

### 5.3 Industry Averages → Reference Data Context

```
Damodaran:
  Source: wacccalc.xls Global Industry Averages
  Rows: 96 industries × 26 metrics

Domain Mapping:
  Entity: IndustryAverage (Reference Data)
  Aggregate: MarketDataReference
  Bounded Context: BC-6 (Analytics/Valuation) — Supporting
  Service: industryAverages(industryCode)
  Input: Industry code (SIC or name)
  Output: IndustryAverage { beta, dOverE, costOfEquity, ... }

Metrics per industry:
  - Levered beta (β_L)
  - Debt to equity ratio
  - Pre-tax cost of debt
  - After-tax cost of debt (raw)
  - Cost of equity
  - Standard deviation
  - EV/EBITDA, P/E, P/B, etc.
```

---

## §6. BOUNDED CONTEXT MAP

```
┌─────────────────────────────────────────────────────────────┐
│ BC-6: Analytics/Valuation (Core)                          │
│  ├── WACC (VO)                                           │
│  ├── EnterpriseValue (VO)                                  │
│  ├── EquityValue (VO)                                     │
│  ├── TerminalValue (VO)                                    │
│  ├── DiscountRate aggregate                                 │
│  │   ├── WACC service                                     │
│  │   ├── PV(FCFF) service                                 │
│  │   └── Terminal value service                            │
│  ├── OptionPricing aggregate                                │
│  │   ├── BlackScholesD1 (VO)                             │
│  │   ├── BlackScholesD2 (VO)                             │
│  │   ├── CallOptionValue (VO)                             │
│  │   └── Merton call service                               │
│  └── MarketDataReference (Supporting)                       │
│      ├── CountryERP                                        │
│      └── IndustryAverage                                   │
└─────────────────────────────────────────────────────────────┘
                         ↓ uses
┌─────────────────────────────────────────────────────────────┐
│ BC-14: Capital Structure (Core)                            │
│  ├── CapitalStructure aggregate                             │
│  │   ├── InterestCoverageRatio (VO)                       │
│  │   ├── CreditRating (VO)                                │
│  │   ├── CostOfDebt (VO)                                  │
│  │   ├── CostOfEquity (VO)                                │
│  │   ├── Beta (VO)                                        │
│  │   └── RatingBandTable (Reference Data)                  │
│  ├── Services:                                             │
│  │   ├── calculateICR()                                   │
│  │   ├── lookupSyntheticRating()                          │
│  │   ├── calculateCostOfDebt()                            │
│  │   ├── hamadaUnlever()                                  │
│  │   ├── hamadaRelever()                                  │
│  │   └── calculateCostOfEquity()                          │
│  └── TaxReference (Supporting)                             │
│      └── CorporateTaxRate                                  │
└─────────────────────────────────────────────────────────────┘
                         ↓ feeds
┌─────────────────────────────────────────────────────────────┐
│ BC-7: Cash & Liquidity (Core)                            │
│  ├── FreeCashFlow aggregate                                 │
│  │   ├── NOPAT (VO)                                      │
│  │   ├── FreeCashFlowToFirm (VO)                          │
│  │   └── ΔWorkingCapital (VO)                             │
│  └── Services:                                             │
│      ├── calculateNOPAT()                                 │
│      └── calculateFCFF()                                  │
└─────────────────────────────────────────────────────────────┘
```

---

## §7. CALCULATION MECHANISM → ENTITY MAP

| Damodaran Mechanism | Domain Entity | BC | Service |
|---|---|---|---|
| ICR | InterestCoverageRatio (VO) | BC-14 | calculateICR() |
| Synthetic Rating | CreditRating (VO) | BC-14 | lookupSyntheticRating() |
| Default Spread | DefaultSpread (VO) | BC-14 | lookupSyntheticRating() |
| Pre-tax Kd | CostOfDebt (VO) | BC-14 | calculatePreTaxCostOfDebt() |
| After-tax Kd | AfterTaxCostOfDebt (VO) | BC-14 | calculateAfterTaxCostOfDebt() |
| Unlevered Beta | Beta (VO) | BC-14 | hamadaUnlever() |
| Levered Beta | Beta (VO) | BC-14 | hamadaRelever() |
| CAPM Ke | CostOfEquity (VO) | BC-14 | calculateCostOfEquity() |
| WACC | WACC (VO) | BC-6 | calculateWACC() |
| NOPAT | NOPAT (VO) | BC-7 | calculateNOPAT() |
| FCFF | FreeCashFlowToFirm (VO) | BC-7 | calculateFCFF() |
| PV(FCFF) | DiscountedCashFlow (VO) | BC-6 | pvFCFF() |
| Terminal Value | TerminalValue (VO) | BC-6 | terminalValueGordan() |
| Enterprise Value | EnterpriseValue (VO) | BC-6 | enterpriseValue() |
| Equity Value | EquityValue (VO) | BC-6 | equityValue() |
| d1 | BlackScholesD1 (VO) | BC-6 | blackScholesD1() |
| d2 | BlackScholesD2 (VO) | BC-6 | blackScholesD2() |
| Call Value | CallOptionValue (VO) | BC-6 | mertonCall() |
| Country ERP | CountryERP (Ref Data) | BC-6 | countryERP() |
| Tax Rate | CorporateTaxRate (Ref Data) | BC-14 | taxRate() |
| Industry Beta | IndustryAverage (Ref Data) | BC-6 | industryAverages() |

---

*Generated: 2026-10-05 | Source: Damodaran workbooks*
