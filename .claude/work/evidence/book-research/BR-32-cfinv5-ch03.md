# Evidence File: Corporate Finance and Investment (Pike & Neale 5th Ed) - Chapter 3: Present Values and Financial Arithmetic

**Book**: Corporate Finance and Investment: Decisions & Strategies, 5th Edition (Richard Pike & Bill Neale)
**Chapter**: 3 - Present Values and Financial Arithmetic
**Source Location**: CFINV.txt lines 5110-6880 (Chapter 3 spans lines 5110-6880; Chapter 4 starts at line 6880)
**Evidence ID**: BR-32
**Date Extracted**: 2026-11-16

---

## Chapter Summary
Chapter 3 provides the foundational financial arithmetic for discounted cash flow analysis. It covers the time-value of money, simple vs compound interest, more frequent compounding and APR, continuous compounding, present value and discounting, discount tables, perpetuities (including growing perpetuities), annuities, calculating interest rates (IRR), bond valuation (discount/premium, yield to maturity, semi-annual payments), NPV methodology, the NPV decision rule, and theoretical justification for NPV (Fisher separation theorem). Appendices cover the term structure of interest rates/yield curve (three theories) and present value formula derivations.

---

## Key Concepts and Formulas

### 3.1 Measuring Wealth
- **Wealth Creation Formula**: Vj = Bj - Cj
  - Value created by decision j = Benefits attributable to decision j - Costs attributable to decision j
- **Decision Rule**: Accept if Bj - Cj > 0 (enhances shareholder wealth)

### 3.2 Time-Value of Money - Three Reasons
1. **Risk**: £100 now is certain, £100 next year is less certain ("bird-in-the-hand")
2. **Inflation**: Purchasing power declines over time
3. **Personal Consumption Preference**: Preference for immediate over delayed consumption

### 3.3 Overall Investor's Return
- Risk-free rate (forgoing immediate consumption) + compensation for risk and loss of purchasing power

### 3.4 Financial Arithmetic for Capital Growth

#### Simple Interest
- FV = Principal + (Principal × i × n)
- Example: £1,000 at 10% for 5 years = £1,500

#### Compound Interest (Annual)
- **Formula**: FV(i,n) = Vo(1 + i)^n
- Vo = original sum (principal) at time 0
- i = annual interest rate
- n = number of years
- Example: £1,000 at 10% for 5 years = £1,610

#### More Frequent Compounding
- Divide annual rate (i) by number of payments per year (m)
- Multiply time (n) by number of payments per year (m)
- **Formula**: FV = Vo(1 + i/m)^(m×n)
- Examples at 10% for 5 years:
  - Semi-annual: £1,000(1 + 0.05)^10 = £1,629
  - Quarterly: £1,000(1 + 0.025)^20 = £1,639
  - Monthly: £1,000(1 + 0.10/12)^60 = £1,645
  - Weekly: £1,000(1 + 0.10/52)^260 = £1,648
  - Daily: £1,000(1 + 0.10/365)^1825 = £1,649

#### Continuous Compounding
- **Formula**: FV = Vo × e^(i×n)
- e = 2.71828 (exponential function)
- Example: £1,000 at 10% for 5 years = £1,648.72

#### Annual Percentage Rate (APR) / Effective Annual Rate
- **Formula**: APR = (1 + i/m)^m - 1
- Table 3.2: 22% nominal rate → Annual: 22%, Semi-annual: 23.2%, Quarterly: 23.9%, Monthly: 24.4%, Daily: 24.6%
- Legal requirement to state APR for many financial contracts

### 3.5 Present Value

#### Single Cash Flow
- **Formula**: PV = FVn / (1 + i)^n = FVn × PVIF(i,n)
- **PVIF(i,n)** = Present Value Interest Factor = 1 / (1 + i)^n
- Example: PV of £133 in 3 years at 10% = £133 × 0.751 = £100

#### Discount Tables
- Appendix C: PVIF table
- Standard notation: PVIF(rate, period) e.g., PVIF(10%, 3) = 0.751

#### Annuity (Constant Annual Cash Flow)
- **Formula**: PV = A × PVIFA(i,n)
- **PVIFA(i,n)** = Present Value Interest Factor for Annuity = [1 - (1+i)^-n] / i
- Example: £133 per year for 3 years at 10% = £133 × 2.4868 = £331

#### Effect of Discounting (Figure 3.1, Table 3.3)
- 15% discount rate rule of thumb: every 5 years value halves
  - 5 years: £1 → 50p
  - 10 years: £1 → 25p
  - 15 years: £1 → 12p
  - 20 years: £1 → 6p

### 3.6 Present Value Arithmetic

#### Perpetuity (Infinite Annuity)
- **Formula**: PV = X / i
- Example: £10,000/year at 10% = £100,000
- **Growing Perpetuity**: PV = X / (i - g) where g = growth rate (g < i)
- Example: £10,000 growing at 5%, i=10% = £200,000
- Key for share valuation (Chapter 4)

#### Annuity (Finite Period)
- **Formula**: PVA(i,n) = A × [1 - (1+i)^-n] / i = A × PVIFA(i,n)
- Derivation: PV of perpetuity - PV of perpetuity starting after year n
- Example: £1,000 for 20 years at 10% = £1,000 × 8.5136 = £8,513.60

#### Calculating Interest Rates (Internal Rate of Return - IRR)
- Given PV, FV, n, solve for i
- **Formula**: PVIF(i,n) = PV / FV → look up in tables
- **Direct Formula**: i = (FV/PV)^(1/n) - 1
- Example: Lend £1,000, receive £1,643 in 3 years → PVIF = 0.6086 → i = 18%
- M&G Recovery unit trust: £9,138 → £1,000,000 in 25 years → i = 20.66%

### 3.7 Valuing Bonds

#### Bond Valuation Formula
- **Vo** = PV(interest payments) + PV(redemption value)
- **Coupon Rate**: Nominal annual interest as % of principal

#### Bond Pricing
- **At Par**: Coupon rate = Market rate → Price = Face value
- **At Discount**: Coupon rate < Market rate → Price < Face value
- **At Premium**: Coupon rate > Market rate → Price > Face value

#### Example: Bondo Ltd 2-year bond, 10% coupon, £100 face
- At 10% market: £100 = £10/1.10 + £110/1.10²
- At 12% market: £96.62 (discount)
- At 8% market: £103.57 (premium)

#### Semi-Annual Coupon Bonds
- Halve the annual coupon and discount rate
- Double the number of periods
- **Example**: Millie Meter 8% bond, £100 par, 2 years, semi-annual, market 8%:
  - Vo = 4/1.04 + 4/1.04² + 4/1.04³ + 4/1.04⁴ + 100/1.04⁴ = £100
- At 10% market: Vo = £96.45

#### Yield to Maturity (YTM)
- The interest rate that equates present value of future cash flows to current market price
- Solve: Price = Σ(Coupon/(1+YTM)^t) + Face/(1+YTM)^n
- Example: £103.57 price, 10% coupon, 2 years → YTM = 8%

#### Factors Affecting Interest Rates / Term Structure
- Spectrum of rates depends on: borrower identity/risk, amount, period
- **Term Structure of Interest Rates**: Pattern of yields on same-risk bonds with different maturities
- **Yield Curve**: Graphical depiction of term structure (Appendix I)

### 3.8 Net Present Value

#### NPV Formula
- **NPV** = Σ(Xt / (1+k)^t) - I
- Xt = net cash flow at end of year t
- I = initial investment outlay
- n = project life
- k = minimum required rate of return (discount rate)
- **Note**: k replaces i (general market rate) - firm-specific required return

#### NPV Decision Rule
- **Positive NPV**: Accept (increases firm market value)
- **Negative NPV**: Reject (decreases firm market value)
- **Zero NPV**: Marginal - just meets required return

#### Gazza Ltd Example
- Initial: £10,000; Cash flows: £6,000 (Year 1), £6,000 (Year 2)
- At 10%: NPV = £6,000/1.10 + £6,000/1.10² - £10,000 = £413 (Accept)
- At 13% (average risk): NPV ≈ £8 (Marginal)
- At 16% (high risk): NPV = -£369 (Reject)
- **Key Conclusions**:
  1. Project acceptability depends on cash flows AND risk
  2. Higher risk (higher discount rate) → lower present value

#### Why NPV Makes Sense (Theoretical Justification)
1. Managers act in shareholders' interests (agency costs may be needed)
2. Invest until marginal return = market rate of interest on equivalent financial investments → NPV rule
3. Shareholders adjust consumption via capital markets (borrow/lend) - **Fisher Separation Theorem**
   - Management maximizes PV by accepting projects with return ≥ market rate
   - Shareholders borrow/lend to achieve desired consumption pattern
   - **Two Decision Rules**:
     a. Corporate management: Invest in positive NPV projects at market rate
     b. Shareholders: Borrow/lend to match personal time preference

#### Capital Market Imperfections
- No unique interest rate: range varies by borrower status, amount, risk
- Borrowing rate > Lending rate → two different cut-off points on investment opportunities line
- No simple solution for investment-consumption decision under imperfections
- Competitive markets (UK, USA, Japan, Western Europe) minimize differentials

---

## Appendix I: Term Structure of Interest Rates and Yield Curve

### Yield Curve
- Graph of yields vs. time to maturity
- **Shorts**: ≤5 years; **Mediums**: 5-15 years; **Longs**: >15 years (includes irredeemables/undated)
- **Gross Redemption Yield**: Includes interest + capital gain/loss at redemption

### Three Theories of Yield Curve Shape

| Theory | Explanation |
|--------|-------------|
| **Expectations Theory** | Investors' expectations about future rates dominate. Rising curve = expect rates to rise. Investors defer buying longs, prefer shorts → pushes up short prices, lowers short yields. |
| **Liquidity Preference Theory** | Risk-averse investors prefer liquidity (cash). Longer maturity = greater liquidity risk = higher compensation required. Explains upward-sloping curve. |
| **Market Segmentation Theory** | Different investors focus on different maturity segments (banks→shorts, pension funds→longs). Markets can behave differently. Explains inverted curve (government net debt repayment → shortage of longs → lower yields). |

### Practical Use (Chapter 16)
- Firms use yield curve information for financial planning

---

## Appendix II: The Investment-Consumption Decision (Theoretical Case for NPV)

### Three Fundamental Financial Decisions
1. **Consumption**: How much to spend now?
2. **Investment**: How much to forgo now for future resources?
3. **Financing**: How much to borrow/lend?

### Two-Period Model (Platt Enterprises Example)
- **Assumptions**: Wealth-maximizers, 2 periods (t0, t1), certainty, independent divisible projects
- **Investment Opportunities Line**: Concave (decreasing returns)
- **Marginal Rate of Time Preference**: Variable exchange rate between today's and tomorrow's money
- **Optimal Investment**: Where marginal return = marginal rate of time preference (Point C)

### With Capital Markets (Perfect)
- Single market rate of interest (slope = 1+i)
- **Fisher Separation Theorem**: Investment decision independent of owner's consumption preferences
- Optimal investment at Point M (tangency of interest rate line and investment opportunities line)
- NPV = PV(payoffs) - Investment outlay
- Shareholders borrow/lend to achieve desired consumption pattern

### Capital Market Imperfections
- Borrowing rate > Lending rate → two different interest rate lines
- Borrowers prefer less investment (point Y); Lenders prefer more (point X)
- No simple solution

---

## Appendix III: Present Value Formula Derivations

### Perpetuity
- PV = X / i
- Derivation: PV = X/(1+i) + X/(1+i)² + ... = X/i (geometric series sum)

### Growing Perpetuity
- PV = X / (i - g) where g < i

### Annuity (t years)
- PV = X × [1 - 1/(1+i)^t] / i
- Derivation: PV(perpetuity) - PV(perpetuity starting at t+1)

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Wealth Creation Formula (Vj = Bj - Cj) | CFN, ANL | CFN-001, ANL-001 |
| Time-Value of Money Principles | CFN, FRM, CAS | CFN-001, FRM-001 |
| Simple vs Compound Interest | CFN, CAS, TAX | CFN-001 |
| More Frequent Compounding / APR | CFN, CAS, TAX | CFN-001, CAS-001 |
| Continuous Compounding (e^in) | CFN, FRM | CFN-001 |
| Present Value (PV) | CFN, ANL, SEC, CAS | CFN-001, ANL-001, CAS-001 |
| PVIF (Present Value Interest Factor) | CFN, ANL | CFN-001, ANL-001 |
| PVIFA (Annuity Factor) | CFN, ANL, CAS | CFN-001, ANL-001, CAS-001 |
| Discounting Effect / 15% Rule of Thumb | CFN, FRM | CFN-001, FRM-001 |
| Perpetuity (PV = X/i) | CFN, SEC, ANL | CFN-001, SEC-001 |
| Growing Perpetuity (PV = X/(i-g)) | CFN, SEC, ANL | CFN-001, SEC-001 |
| Annuity Formula | CFN, CAS, TAX | CFN-001, CAS-001 |
| IRR Calculation (i = (FV/PV)^(1/n) - 1) | CFN, ANL | CFN-001, ANL-001 |
| Bond Valuation | CFN, SEC, FRM | CFN-001, SEC-001 |
| Bond Pricing (Discount/Par/Premium) | CFN, SEC | CFN-001, SEC-001 |
| Semi-Annual Bond Valuation | CFN, SEC | CFN-001, SEC-001 |
| Yield to Maturity (YTM) | CFN, SEC, FRM | CFN-001, SEC-001 |
| Term Structure / Yield Curve | FRM, CFN, SEC | FRM-001, CFN-001 |
| NPV Formula (Σ Xt/(1+k)^t - I) | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| NPV Decision Rule | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| Risk-Adjusted Discount Rate (k) | CFN, FRM, ORD | CFN-001, FRM-001 |
| Fisher Separation Theorem | CFN, GOV, ORD | CFN-001, GOV-001 |
| Capital Market Imperfections | CFN, FRM, CAS | CFN-001, FRM-001 |
| Expectations Theory (Yield Curve) | FRM, CFN | FRM-001 |
| Liquidity Preference Theory | FRM, CFN | FRM-001 |
| Market Segmentation Theory | FRM, CFN | FRM-001 |

---

## Evidence Quotes

> "The time-value of money principle argues that, given the choice of £100 now or the same amount in one year's time, it is always preferable to take the £100 now because it could be invested over the next year at, say, a 10 per cent interest rate to produce £110 at the end of one year." (Lines 5421-5427)

> "The present value (PV) of future cash flow FV receivable in n years' time given a rate of interest i... This is the process of discounting future sums to their present values." (Lines 5442-5444)

> "The net present value (NPV) of a project is determined by summing the net annual cash flows, discounted at a rate that reflects the cost of an investment of equivalent risk on the capital market, and deducting the initial outlay." (Lines 6040-6042)

> "Wealth is maximised by accepting all projects that offer positive net present values when discounted at the required rate of return for each investment." (Lines 6054-6055)

> "Management need not concern itself with shareholders' particular time patterns of consumption or risk preferences. In well-functioning capital markets, shareholders can borrow or lend funds to achieve their personal requirements." (Lines 6167-6170)

> "This Separation Theorem, as it is usually termed, leads to the following decision rules: 1) Corporate management should invest in projects offering positive net present values when discounted at the capital market rate. 2) Shareholders should borrow or lend on the capital market to produce the wealth distribution which best meets their personal time pattern of consumption requirements." (Lines 6615-6621)

> "When these assumptions are relaxed, the argument in favour of the net present value rule becomes weaker. For one thing, there is no longer a unique rate of interest in the capital market, but a range of interest rates varying with the status of the borrower, the amount required and the perceived riskiness of the investment." (Lines 6630-6633)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR32-0001 | Wealth Creation Formula | Vj = Bj - Cj | CFN, ANL | CFN-001, ANL-001 |
| KI-BR32-0002 | Wealth Decision Rule | Accept if Bj - Cj > 0 | CFN, ANL | CFN-001, ANL-001 |
| KI-BR32-0003 | Time-Value of Money: Risk | £100 now certain, £100 future uncertain | CFN, FRM | CFN-001, FRM-001 |
| KI-BR32-0004 | Time-Value of Money: Inflation | Purchasing power declines over time | CFN, TAX | CFN-001 |
| KI-BR32-0005 | Time-Value of Money: Consumption Preference | Prefer immediate over delayed consumption | CFN, ANL | CFN-001 |
| KI-BR32-0006 | Investor Return Components | Risk-free rate + risk/purchasing power compensation | CFN, FRM | CFN-001, FRM-001 |
| KI-BR32-0007 | Simple Interest Formula | FV = Principal + Principal×i×n | CFN, CAS, TAX | CFN-001 |
| KI-BR32-0008 | Compound Interest Formula | FV = Vo(1+i)^n | CFN, CAS, TAX | CFN-001 |
| KI-BR32-0009 | Frequent Compounding | FV = Vo(1+i/m)^(m×n) | CFN, CAS | CFN-001, CAS-001 |
| KI-BR32-0010 | APR Formula | APR = (1+i/m)^m - 1 | CFN, CAS, TAX | CFN-001, CAS-001 |
| KI-BR32-0011 | APR Examples (22% nominal) | Annual:22%, Semi:23.2%, Quarterly:23.9%, Monthly:24.4%, Daily:24.6% | CFN, CAS | CFN-001 |
| KI-BR32-0012 | Continuous Compounding | FV = Vo × e^(i×n), e=2.71828 | CFN, FRM | CFN-001 |
| KI-BR32-0013 | Present Value Single Flow | PV = FVn / (1+i)^n = FVn × PVIF(i,n) | CFN, ANL, SEC, CAS | CFN-001, ANL-001 |
| KI-BR32-0014 | PVIF Definition | PVIF(i,n) = 1/(1+i)^n | CFN, ANL | CFN-001, ANL-001 |
| KI-BR32-0015 | PVIFA Definition | PVIFA(i,n) = [1-(1+i)^-n]/i | CFN, ANL, CAS | CFN-001, ANL-001 |
| KI-BR32-0016 | Annuity PV Formula | PV = A × PVIFA(i,n) | CFN, ANL, CAS | CFN-001, ANL-001 |
| KI-BR32-0017 | 15% Discount Rule of Thumb | Every 5 years value halves | CFN, FRM | CFN-001, FRM-001 |
| KI-BR32-0018 | Perpetuity Formula | PV = X / i | CFN, SEC, ANL | CFN-001, SEC-001 |
| KI-BR32-0019 | Growing Perpetuity Formula | PV = X / (i - g), g < i | CFN, SEC, ANL | CFN-001, SEC-001 |
| KI-BR32-0020 | Annuity Formula (Finite) | PVA = A × [1-(1+i)^-n]/i = A × PVIFA(i,n) | CFN, CAS, TAX | CFN-001, CAS-001 |
| KI-BR32-0021 | Annuity Derivation | PV(perpetuity) - PV(perpetuity starting after year n) | CFN, ANL | CFN-001 |
| KI-BR32-0022 | IRR from PV/FV | PVIF(i,n) = PV/FV → lookup, or i = (FV/PV)^(1/n) - 1 | CFN, ANL | CFN-001, ANL-001 |
| KI-BR32-0023 | Bond Valuation Formula | Vo = PV(coupons) + PV(redemption) | CFN, SEC, FRM | CFN-001, SEC-001 |
| KI-BR32-0024 | Bond Pricing Rules | Coupon=Market→Par; Coupon<Market→Discount; Coupon>Market→Premium | CFN, SEC | CFN-001, SEC-001 |
| KI-BR32-0025 | Semi-Annual Bond Valuation | Halve coupon & rate, double periods | CFN, SEC | CFN-001, SEC-001 |
| KI-BR32-0026 | Yield to Maturity (YTM) | Rate equating PV(future CFs) to market price | CFN, SEC, FRM | CFN-001, SEC-001 |
| KI-BR32-0027 | Term Structure | Yields vary by maturity for same risk | FRM, CFN | FRM-001 |
| KI-BR32-0028 | Yield Curve | Graph of term structure | FRM, CFN, SEC | FRM-001 |
| KI-BR32-0029 | Shorts/Mediums/Longs | ≤5yr, 5-15yr, >15yr (includes irredeemables) | FRM, SEC | FRM-001 |
| KI-BR32-0030 | NPV Formula | NPV = Σ(Xt/(1+k)^t) - I | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| KI-BR32-0031 | k vs i Notation | k = firm-specific required return, i = general market rate | CFN, FRM, ORD | CFN-001, FRM-001 |
| KI-BR32-0032 | NPV Decision Rule | +NPV→Accept, -NPV→Reject, 0→Marginal | CFN, ANL, ORD | CFN-001, ANL-001, ORD-001 |
| KI-BR32-0033 | Risk-Adjusted Discount Rate | Higher risk → higher k → lower PV | CFN, FRM, ORD | CFN-001, FRM-001 |
| KI-BR32-0034 | Gazza Ltd NPV Example | £6,000×2yr, £10,000 outlay: 10%→+£413, 13%→~0, 16%→-£369 | CFN, ANL | CFN-001, ANL-001 |
| KI-BR32-0035 | Fisher Separation Theorem | Investment decision independent of consumption preferences | CFN, GOV, ORD | CFN-001, GOV-001 |
| KI-BR32-0036 | Separation Theorem Rules | 1) Corp invests +NPV at market rate, 2) Shareholders borrow/lend | CFN, GOV | CFN-001, GOV-001 |
| KI-BR32-0037 | Capital Market Imperfections | No unique rate; borrowing > lending rate | CFN, FRM, CAS | CFN-001, FRM-001 |
| KI-BR32-0038 | Imperfections: Two Cut-off Points | Borrowers prefer less investment, lenders prefer more | CFN, FRM | CFN-001 |
| KI-BR32-0039 | Expectations Theory (Yield Curve) | Rising curve = expect future rates to rise | FRM, CFN | FRM-001 |
| KI-BR32-0040 | Liquidity Preference Theory | Longer maturity = more liquidity risk = higher yield | FRM, CFN | FRM-001 |
| KI-BR32-0041 | Market Segmentation Theory | Different investors in different maturity segments | FRM, CFN | FRM-001 |
| KI-BR32-0042 | Inverted Yield Curve Explanation | Govt net debt repayment → shortage of longs → lower long yields | FRM, CFN | FRM-001 |

---

## Cross-References
- **Builds Foundation for**: Chapter 4 (Valuation), Chapter 5 (Investment appraisal), Chapter 6 (Project applications), Chapter 10 (CAPM), Chapter 11 (SVA), Chapter 12 (Options), Chapter 16 (Long-term finance/yield curve)
- **Related to**: Ross Ch4 (DCF Valuation), Ch5 (NPV), Bodie Ch3 (How securities traded), Damodaran DCF/Valuation templates
- **Finora Domain Connections**: CFN (core DCF/NPV), SEC (bond/share valuation), FRM (risk-adjusted rates, yield curve), CAS (annuity/cash flow), TAX (APR, compounding), ANL (NPV/IRR), ORD (investment decisions), GOV (separation theorem)

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate (CFINV.txt lines 5110-6880)
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas
- ✅ Evidence file created as BR-32-cfinv5-ch03.md

## Batch 2 Verification Note (2026-11-17)
Re-verified against source extraction: effective annual rate 24.6% daily (CFINV.txt L5375); PV = FVn/(1+i)^n (L5429); perpetuity PV = X/i (L5707–5716); growing perpetuity (L5720–5721); NPV definition (L6040–6042); Fisher Separation Theorem (PIKE5.txt L5998, same content as CFINV.txt). Content and line references PASS. Note: `CFINV.txt` and `PIKE5.txt` are two extractions of the same 5th-edition text with different line offsets; both valid, `CFINV.txt` used here for line citations.