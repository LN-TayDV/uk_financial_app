# 23 — METHODOLOGY COMPARISON

> **Artifact**: 23_METHODOLOGY_COMPARISON
> **Source**: Damodaran workbook reverse-engineering, 2026-10-05
> **Purpose**: How Damodaran approaches differ from other financial frameworks (CFA, IFRS, Bloomberg)
> **Scope**: WACC, FCFF, Black-Scholes, Rating — four major methodologies compared

---

## §1. PURPOSE

Compare Damodaran's implementation of financial calculations against other authoritative
frameworks to identify where the application should reconcile, adapt, or choose a standard.

---

## §2. WACC METHODOLOGY COMPARISON

### 2.1 Interest Coverage Ratio

```
Damodaran:  ICR = EBIT / Interest Expense
CFA:        ICR = EBIT / Interest Expense (same)
IFRS:       EBIT = Operating profit per IAS 7/IAS 1
Bloomberg:  EBIT / Interest expense (same)
Vietnam:    EBIT = Lợi nhuận trước lãi vay và thuế (VAS)

DIFFERENCE: How to handle:
  - Capitalized interest: include or exclude?
  - Operating lease interest: include or exclude?
  - Financial firms: which interest to include?

Damodaran approach: Include implied operating lease interest
CFA approach: EBIT from continuing operations
IFRS approach: Operating profit per IAS 1
```

### 2.2 Synthetic Rating

```
Damodaran:  ICR → VLOOKUP → Rating → Spread
            Three separate tables (Large Mfg / Sm-Risky / Infrastructure)
            15 ICR bands per table

CFA:        Rating = ICR mapping (similar approach)
            S&P/ Moody's approach: qualitative + quantitative

Bloomberg:  Rating = rating agency grades (not synthetic)
            Also has ICR-based internal rating

IFRS 9:     ECL staging uses PD/LGD, not synthetic rating

KEY DIFFERENCE:
  Damodaran uses ICR-only approach (quantitative)
  Rating agencies use qualitative factors + quantitative
  Bloomberg uses agency grades + ICR fallback
```

### 2.3 Cost of Debt

```
Damodaran:  Kd = Rf + Default_Spread + Country_Spread
            Rf = 10Y government bond
            Spread = from synthetic rating

CFA:        Kd = Rf + Default_Spread + Maturity_Spread
            Maturity spread: long-term vs short-term debt

Bloomberg:  Kd = yield on comparable debt
            Uses actual market yields when available
            Synthetic rating as fallback

IFRS:       Effective interest method (EIR)
            Uses market rates at inception, not current rates

VIETNAM:    Kd = VGB yield + spread
            Use VGB (Vietnam Government Bond) as Rf
            Bank lending rate as market reference
```

### 2.4 Beta

```
Damodaran:  β_U = β_L / (1 + D/E × (1−t))
            Uses market D/E (not book)
            Industry betas from 96-industry database

CFA:        β = Cov(Ri, Rm) / Var(Rm)
            Same formula, same Hamada adjustment
            Use 2-year monthly data for regression

Bloomberg:  β = raw regression + Blume adjustment
            β_adjusted = 2/3 × β_raw + 1/3 × 1
            Also provides 5-year weekly options

IFRS:       No specific beta requirement
            Fair value measurement under IFRS 13

KEY DIFFERENCE:
  Damodaran: uses industry averages + Hamada
  Bloomberg: uses raw beta + Blume + industry adjustment
  CFA: uses raw beta + Hamada
```

### 2.5 Equity Risk Premium

```
Damodaran:  ERP = historical (S&P 500)
            5.5% for US (typical)
            Country-specific ERPs in wacccalc.xls

CFA:        ERP = implied (DCF model)
            Uses earnings yield vs bond yield
            Also accepts historical approach

Bloomberg:  ERP = implied (forward-looking)
            Uses multiple methods (DCF, analyst forecasts)
            Country-specific adjustments

Survey approach: CFO survey ERP
Historical approach: Historical stock-bond spread

KEY DIFFERENCE:
  Damodaran: primarily historical
  Bloomberg/CFA: primarily implied (forward-looking)
  Country risk: Damodaran has explicit country ERP
```

### 2.6 WACC Formula

```
Damodaran:  WACC = E/V × Ke + D/V × Kd_AT
CFA:        Same formula
Bloomberg:  Same formula
IFRS:       WACC = E/V × Ke + D/V × Kd_AT (same)

VIETNAM:    WACC = E/V × Ke + D/V × Kd_AT
            Use VGB as Rf (not US Treasury)
            Use Vietnam ERP = 12.5% (not 5.5%)
```

---

## §3. FCFF METHODOLOGY COMPARISON

### 3.1 FCFF Definition

```
Damodaran:  FCFF = EBIT × (1−t) + D&A − ΔNWC − CapEx
CFA:        FCFF = EBIT × (1−t) + D&A − ΔNWC − CapEx
Bloomberg:  FCFF = EBIT × (1−t) + D&A − CapEx + ΔDebt
            (adds change in debt, which Damodaran doesn't)

IFRS:       Operating cash flow approach
            Per IAS 7: Cash flows from operations
            FCFF = CFO + Interest paid (tax-affected) − CapEx

KEY DIFFERENCES:
  Bloomberg: adds ΔDebt to account for financing
  IFRS: interest paid treated as financing cash flow
  Damodaran: pure operating cash flow to all capital providers
```

### 3.2 NOPAT vs EBIT

```
Damodaran:  NOPAT = EBIT × (1 − t)
            Uses marginal tax rate

CFA:        NOPAT = EBIT × (1 − effective tax rate)
            Uses effective rate in practice

IFRS:       EBIT = Operating profit
            Tax = current tax expense per IAS 12

VIETNAM:    EBIT = Lợi nhuận trước lãi vay và thuế
            Tax = Thuế TNDN hiện hành (current CIT)
            Use 20% for Vietnam standard rate
```

### 3.3 Working Capital

```
Damodaran:  ΔNWC = (NWC_end − NWC_start)
            NWC = Current Operating Assets − Current Operating Liabilities
            Exclude: cash, debt, dividends payable

CFA:        Same approach

Bloomberg:  ΔNWC = change in working capital
            Similar definition

IFRS:       Per IAS 7, changes in working capital
            Include: inventory, receivables, payables
            Exclude: cash, debt

VIETNAM:    ΔNWC = (NWC_t − NWC_t-1)
            NWC = Hàng tồn kho + Công nợ phải thu − Công nợ phải trả
```

### 3.4 Terminal Value

```
Damodaran:  TV = FCFF_n × (1+g) / (WACC − g)
            g = sustainable growth rate

CFA:        Same Gordon Growth model
            Also accepts: multiples approach, ROIC model

Bloomberg:  Multiple approaches:
            - Gordon Growth (primary)
            - EV/EBITDA exit multiple
            - P/E exit multiple
            - ROIC-based TV

IFRS:       No specific requirement
            DCF under IFRS 13 fair value

KEY DIFFERENCE:
  Bloomberg uses exit multiples as primary
  Damodaran uses Gordon Growth as primary
  CFA: accepts both
```

---

## §4. BLACK-SCHOLES / MERTON COMPARISON

### 4.1 Option Pricing Formula

```
Damodaran:  C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
            (Merton model for firm value)
            Uses asset yield q (not dividend yield)

Standard BS: C = S × e^(−qT) × N(d1) − K × e^(−rT) × N(d2)
            Same formula (q = dividend yield)

CFA:        Standard Black-Scholes
            Assumptions: log-normal, continuous trading

Bloomberg:  Black-Scholes + Barone-Adesi + other models
            Also: lattice models (binomial, trinomial)
            Real options framework

KEY DIFFERENCES:
  Damodaran applies to firm value (equity as call on assets)
  Standard BS applies to equity options (call on stock)
  q in Damodaran = asset yield (or dividend yield)
```

### 4.2 Volatility Input

```
Damodaran:  σ = standard deviation of firm value returns
            From historical stock price returns (proxy for firm returns)
            Uses: 2-year weekly, 5-year monthly

CFA:        σ = implied volatility from options market
            Also: historical volatility from price data

Bloomberg:  σ = multiple sources:
            - Historical (2Y weekly, 5Y monthly)
            - Implied (ATM options)
            - GARCH model
            - Sector-adjusted volatility

KEY DIFFERENCE:
  Damodaran: historical only
  Bloomberg: historical + implied + GARCH
```

### 4.3 Input Parameters

```
Damodaran:
  S = Current firm value = Equity + Debt
  K = Face value of debt = Book or market value
  r = Risk-free rate (10Y Treasury)
  q = Asset yield / dividend yield = dividends / firm value
  σ = Historical volatility of firm value
  T = Time to debt maturity

Standard BS:
  S = Current stock price
  K = Strike price
  r = Risk-free rate
  q = Dividend yield
  σ = Stock return volatility
  T = Time to expiration
```

---

## §5. SYNTHETIC RATING COMPARISON

### 5.1 Rating Methodologies

```
Damodaran:  Quantitative only
            ICR → rating band → spread
            Three tables based on firm type
            15 ICR bands per table

S&P:        Quantitative + Qualitative
            Financial risk: ICR, debt/EBITDA, free cash flow
            Business risk: industry, competitive position
            Anchor rating + modifiers

Moody's:    Quantitative + Qualitative
            Scorecard approach
            Similar factors to S&P

Bloomberg:  Agency grades (S&P, Moody's)
            Internal ICR-based rating as fallback
            Watch and outlook indicators

CFA:        ICR → rating (similar to Damodaran)
            Qualitative overlay
```

### 5.2 ICR Bands

```
Damodaran (Large Mfg):
  ICR > 8.5      → Aaa/AAA
  ICR 6.5-8.5    → Aa3/A-
  ICR 5.0-6.5    → Baa2/BBB
  ICR 3.0-5.0    → Ba2/BB
  ICR 2.0-3.0    → B3/B-
  ICR 1.5-2.0    → Caa/CCC
  ICR < 1.5      → Ca2/CC or lower

S&P (approximate):
  ICR > 8.0      → AAA
  ICR 6.0-8.0    → AA
  ICR 4.0-6.0    → A
  ICR 3.0-4.0    → BBB
  ICR 2.0-3.0    → BB
  ICR 1.5-2.0    → B
  ICR 1.0-1.5    → CCC
  ICR < 1.0      → CC or lower

KEY DIFFERENCE:
  S&P uses more qualitative overlays
  Damodaran is pure quantitative
  Bands are similar but not identical
```

---

## §6. OPERATING LEASE TREATMENT

### 6.1 Lease Accounting Approaches

```
VAS 05 (Vietnam, old IAS 17 equivalent):
  Operating lease: rent = expense, no B/S impact
  Finance lease: capitalized, depreciation + liability

IFRS 16 (new):
  All leases → ROU asset + lease liability
  Exception: < 12 months or low-value → expense only
  P&L: depreciation of ROU + interest on liability

Damodaran analytical:
  Operating leases → capitalized (PV added to debt)
  PV(leases) = Σ CF_t / (1+Kd)^t
  Used in WACC calculation only (not accounting)
  EBIT NOT adjusted (rent stays as expense)

CFA:        Accepts both IFRS 16 and pre-IFRS 16
            Adjusts for comparability across firms

Bloomberg:  IFRS 16: ROU + liability on B/S
            Pre-IFRS 16: operating lease disclosure → capitalize
```

### 6.2 WACC Impact

```
Pre-IFRS 16 + Damodaran approach:
  + PV(leases) added to debt for leverage
  + PV(leases) added to WACC debt weight
  → Higher WACC (more leverage)

IFRS 16 approach:
  + ROU asset (increases assets)
  + Lease liability (increases liabilities)
  + D&A expense (reduces EBIT)
  + Interest expense (reduces EBIT further)
  → Both numerator (EBIT) and denominator (debt) change
```

---

## §7. COUNTRY RISK COMPARISON

### 7.1 Country Risk Premium Approaches

```
Damodaran:  Country ERP = additional premium
            ERP_country = ERP_base + country_default_spread
            Uses country bond spreads as proxy
            Vietnam: 12.5% total ERP

CFA:        Country risk premium approaches:
            1. Country bond default spread
            2. Relative standard deviation
            3. Survey approach

Bloomberg:  Country risk embedded in:
            - Equity risk premium
            - Default spread
            - Country risk premium
            Separate adjustments possible

IMF/World Bank: Country risk scores
            GDP, debt/GDP, current account, political risk
            Composite indices
```

### 7.2 Vietnam ERP

```
Damodaran:  12.5% for Vietnam
            Source: wacccalc.xls Country ERP sheet

Components (estimated):
  - Sovereign risk: ~2-3% (B/B+ rating)
  - Currency risk: ~2-3% (VND volatility)
  - Political risk: ~2-3%
  - Liquidity risk: ~2-3%
  - Total: ~8-12%

Compare to:
  US: 5.5%
  UK: 6.0%
  Germany: 6.5%
  Brazil: 14.5%
  Argentina: ~20%+
```

---

## §8. COMPARISON SUMMARY TABLE

| Aspect | Damodaran | CFA | Bloomberg | IFRS | Vietnam |
|---|---|---|---|---|---|
| ICR Definition | EBIT/Interest | Same | Same | IAS 1 EBIT | VAS EBIT |
| Rating | ICR only | ICR + qualitative | Agency grades | No requirement | Synthetic only |
| Kd | Rf+Spread | Same | Market yield | EIR method | VGB+Spread |
| Beta | Industry+Hamada | Raw+Hamada | Raw+Blume | No requirement | Same |
| ERP | Historical | Implied+Historical | Multiple | No requirement | 12.5% |
| FCFF | EBIT×(1−t)+D&A−ΔNWC−CapEx | Same | +ΔDebt | IAS 7 CFO | Same |
| TV | Gordon Growth | Gordon+Multiples | Multiples primary | IFRS 13 | Gordon |
| Black-Scholes | Merton firm value | Standard BS | Multiple models | IFRS 13 | Same |
| Lease | Analytical PV | IFRS 16 or pre-16 | IFRS 16 | IFRS 16 | VAS 05 |
| Country Risk | Country ERP | Multiple | Embedded | No requirement | Vietnam ERP |

---

## §9. RECOMMENDED STANDARDS FOR uk-financial-app

```
For WACC Chain:
  - Use Damodaran as primary (industry standard)
  - Use Vietnam-specific Rf (VGB) and ERP (12.5%)
  - Use Bloomberg for market yield when available
  - Use IFRS 16 for accounting, Damodaran for analytical

For FCFF:
  - Use Damodaran as primary
  - Use VAS EBIT definition for input
  - Use terminal value as Gordon Growth primary
  - Consider Bloomberg exit multiple as secondary

For Black-Scholes:
  - Use Damodaran Merton for firm valuation
  - Use historical volatility as primary input
  - Consider Bloomberg implied vol as secondary

For Rating:
  - Use Damodaran synthetic as primary
  - Cross-reference with S&P/Moody's if available
  - Apply thin cap rules per Decree 132/2020
```

---

*Generated: 2026-10-05 | Source: Damodaran workbooks + CFA Institute + IFRS standards*
