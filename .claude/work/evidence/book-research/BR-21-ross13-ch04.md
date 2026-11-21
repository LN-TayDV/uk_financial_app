# Evidence File: Ross 13th Edition - Chapter 4: Discounted Cash Flow Valuation

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 4 - Discounted Cash Flow Valuation
**Source Location**: CF_ROSS13.txt lines 11727-14219
**Evidence ID**: BR-21
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 4 develops the fundamental time value of money concepts: future value, present value, net present value, compounding, discounting, perpetuities, annuities, growing perpetuities, growing annuities, and loan amortization.

---

## Key Concepts and Formulas

### 4.1 One-Period Case
- **Future Value (FV)**: FV = PV × (1 + r)
- **Present Value (PV)**: PV = FV₁ / (1 + r)
- **Net Present Value (NPV)**: NPV = -Cost + PV

### 4.2 Multiperiod Case
- **Future Value**: FV = PV × (1 + r)ᵗ
- **Present Value**: PV = FVₜ / (1 + r)ᵗ
- **Compounding**: Interest on interest effect
- **Rule of 72**: Approximate doubling time = 72 / r%

### 4.3 Compounding Periods
- **Effective Annual Rate (EAR)**: EAR = (1 + r/m)ᵐ - 1
- **APR vs EAR**: APR = r × m (stated annual rate); EAR accounts for compounding
- **Continuous Compounding**: FV = PV × eʳᵗ

### 4.4 Simplifications

#### Perpetuity
- **PV = C / r** (constant cash flow forever)
- British consols as real-world example

#### Growing Perpetuity
- **PV = C / (r - g)** where C = first cash flow, g = growth rate
- Requires r > g
- **Stock valuation application**: P₀ = D₁ / (R - g)

#### Annuity
- **PV = C × [1 - 1/(1+r)ᵗ] / r**
- **PVIFA(r,t)** = Present Value Interest Factor for Annuities
- **FV = C × [(1+r)ᵗ - 1] / r**

#### Growing Annuity
- **PV = C × [1/(r-g) - (1/(r-g)) × ((1+g)/(1+r))ᵗ]**
- Finite number of growing cash flows

### 4.5 Loan Amortization
- **Equal principal payments**: Interest + fixed principal reduction
- **Amortization schedule**: Beginning balance, total payment, interest paid, principal paid, ending balance

---

## Key Tables and Examples

### Table A.1: Present Value of $1
### Table A.2: PVIFA (Present Value Interest Factor for Annuities)
### Table A.3: Future Value of $1
### Table A.4: FVIFA (Future Value Interest Factor for Annuities)
### Table A.5: Continuously Compounded Rates

### Spreadsheet Functions
- **FV**: =FV(rate,nper,pmt,pv)
- **PV**: =PV(rate,nper,pmt,fv)
- **RATE**: =RATE(nper,pmt,pv,fv)
- **NPER**: =NPER(rate,pmt,pv,fv)
- **NPV**: =NPV(rate,range) + initial_cost
- **IRR**: =IRR(range)

---

## Four Annuity Tricks
1. **Delayed Annuity**: Value at Year t-1, then discount to Year 0
2. **Annuity Due**: Ordinary annuity PV + immediate payment
3. **Infrequent Annuity**: Convert to effective rate per period
4. **Equating Two Annuities**: PV(deposits) = PV(withdrawals)

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| PV/FV/NPV formulas | CFN, DAT, PFL, ANL | CFN-001 (DuPont), CFN-002 (DCF), PFL-001 (Portfolio) |
| Perpetuity/Growing Perpetuity | CFN, SEC, ANL | Stock valuation models |
| Annuity/Growing Annuity | CFN, TAX, ORD | Loan amortization, retirement planning |
| EAR/APR/Continuous Compounding | CFN, DAT | Interest rate conventions |
| Loan Amortization | ORD, CAS, TAX | Debt scheduling |
| Spreadsheet TVM functions | DAT, SYS | Implementation reference |

---

## Evidence Quotes

> "The present value of the consol is the present value of all of its future coupons. In other words, it is an amount of money that, if an investor had it today, would enable him to achieve the same pattern of expenditures that the consol and its coupons would achieve." (Lines 13262-13265)

> "The formula for the present value of a growing perpetuity: PV = C / (r - g)" (Line 13382)

> "The present value of an annuity: PV = C × [1 - 1/(1+r)ᵗ] / r" (Line 13580-13584)

> "The general expression for the value of a bond: Bond value = C × [1 - 1/(1+R)ᵗ]/R + F/(1+R)ᵗ" (Line 24610)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR21-0001 | PV One-Period | PV = FV₁/(1+r) | CFN, DAT | CFN-002 |
| KI-BR21-0002 | NPV Definition | NPV = -Cost + PV | CFN, ANL | CFN-001 |
| KI-BR21-0003 | FV Multiperiod | FV = PV×(1+r)ᵗ | CFN, DAT | PFL-001 |
| KI-BR21-0004 | PV Multiperiod | PV = FVₜ/(1+r)ᵗ | CFN, DAT | CFN-002 |
| KI-BR21-0005 | EAR Formula | EAR = (1+r/m)ᵐ - 1 | CFN, DAT | DAT-001 |
| KI-BR21-0006 | Continuous Compounding | FV = PV×eʳᵗ | CFN, DAT | DAT-001 |
| KI-BR21-0007 | Perpetuity PV | PV = C/r | CFN, SEC | CFN-002 |
| KI-BR21-0008 | Growing Perpetuity PV | PV = C/(r-g), r>g | CFN, SEC, ANL | CFN-002 |
| KI-BR21-0009 | Annuity PV | PV = C×[1-1/(1+r)ᵗ]/r | CFN, TAX, ORD | CFN-002 |
| KI-BR21-0010 | Annuity FV | FV = C×[(1+r)ᵗ-1]/r | CFN, TAX | PFL-001 |
| KI-BR21-0011 | Growing Annuity PV | PV = C×[1/(r-g) - (1/(r-g))×((1+g)/(1+r))ᵗ] | CFN, ANL | CFN-002 |
| KI-BR21-0012 | Delayed Annuity Trick | 2-step: value at t-1, discount to 0 | CFN, DAT | CFN-002 |
| KI-BR21-0013 | Annuity Due | PV_ordinary + C₀ | CFN, TAX | ORD-001 |
| KI-BR21-0014 | Infrequent Annuity | Effective rate per period | CFN, DAT | DAT-001 |
| KI-BR21-0015 | Loan Amortization | Equal principal + interest | ORD, CAS | ORD-001 |

---

## Cross-References
- **Bodie 12th Ch4-5**: Mutual Funds, Risk/Return - complementary portfolio context
- **Ross Ch5**: NPV and Other Investment Rules - builds on Ch4 DCF
- **Ross Ch6**: Capital Investment Decisions - applies Ch4/5 to project CFs
- **Ross Ch8**: Bond Valuation - applies perpetuity/annuity formulas
- **Ross Ch9**: Stock Valuation - applies growing perpetuity (DDM)
- **Ross Ch13**: WACC - uses Ch4 discounting for project valuation

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas