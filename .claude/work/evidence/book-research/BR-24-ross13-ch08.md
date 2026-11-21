# Evidence File: Ross 13th Edition - Chapter 8: Bonds and Bond Valuation

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 8 - Bonds and Bond Valuation
**Source Location**: CF_ROSS13.txt lines 24329-27700
**Evidence ID**: BR-24
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 8 covers bond features, types, pricing, yields, interest rate risk, duration, and the term structure of interest rates.

---

## Key Concepts and Formulas

### 8.1 Bond Features
- **Par/Face Value**: Usually $1,000
- **Coupon Rate**: Annual coupon / Face value
- **Coupon Payment**: C = Coupon Rate × Face Value
- **Maturity**: Years until principal repaid
- **Indentures**: Legal contract; sinking fund, call provisions, protective covenants

### 8.2 Bond Pricing
- **Bond Value = C × [1 - 1/(1+R)ᵗ]/R + F/(1+R)ᵗ**
  - C = coupon payment, R = YTM, t = periods, F = face value
- **Premium Bond**: Coupon > YTM → Price > Par
- **Discount Bond**: Coupon < YTM → Price < Par
- **Par Bond**: Coupon = YTM → Price = Par

### 8.3 Yield to Maturity (YTM)
- **Definition**: Single discount rate equating bond price to PV of CFs
- **Semi-annual convention**: YTM = 2 × semiannual rate
- **YTM ≠ Coupon Rate** (unless price = par)

### 8.4 Interest Rate Risk
- **Price-Yield Relationship**: Inverse, convex
- **Longer maturity** → greater price sensitivity
- **Lower coupon** → greater price sensitivity
- **Macaulay Duration**: Weighted average time to CFs
- **Modified Duration**: Macaulay Duration / (1 + YTM/m)
- **Price Change ≈ -Modified Duration × ΔYTM**

### 8.5 Bond Ratings
- **Investment Grade**: AAA, AA, A, BBB (Moody's: Aaa, Aa, A, Baa)
- **Junk/High Yield**: BB/Ba and below
- **Fallen Angels**: Downgraded from investment grade

### 8.6 Term Structure of Interest Rates
- **Spot Rate**: YTM on zero-coupon bond
- **Forward Rate**: Implied future rate from spot rates
- **Expectations Theory**: Forward rates = expected future spot rates
- **Liquidity Preference**: Forward rates = expected + liquidity premium
- **Market Segmentation**: Different maturities = separate markets

### 8.7 Inflation and Interest Rates
- **Fisher Effect**: (1 + R) = (1 + r)(1 + h)
- **Nominal Rate ≈ Real Rate + Inflation** (approximation)
- **Real Return**: Adjusts for purchasing power

---

## Key Formulas

| Concept | Formula |
|---------|---------|
| Bond Price | P = C × [1 - (1+R)⁻ᵗ]/R + F/(1+R)ᵗ |
| YTM | Solve P = Σ C/(1+YTM)ᵗ + F/(1+YTM)ᵗ |
| Macaulay Duration | D = Σ t×PV(CFₜ) / P |
| Modified Duration | D* = D / (1 + YTM/m) |
| Price Change | ΔP/P ≈ -D* × ΔYTM |
| Fisher Effect | 1+R = (1+r)(1+h) |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| Bond Pricing | SEC, CFN, PFL | SEC-001, CFN-002 |
| YTM | SEC, CFN, ANL | SEC-001, ANL-001 |
| Interest Rate Risk | FRM, SEC, PFL | FRM-001 |
| Duration | FRM, SEC, ANL | FRM-001, ANL-001 |
| Modified Duration | FRM, SEC | FRM-001 |
| Convexity | FRM, SEC | FRM-001 |
| Bond Ratings | SEC, FRM | SEC-002 |
| Term Structure | DAT, SEC, CFN | DAT-001 |
| Spot Rates | DAT, SEC | DAT-001 |
| Forward Rates | DAT, CFN | DAT-001 |
| Fisher Effect | CFN, TAX, DAT | CFN-002, DAT-001 |

---

## Evidence Quotes

> "The value of a bond is the present value of its coupons plus the present value of its face value." (Line 24610)

> "When the coupon rate exceeds the YTM, the bond sells at a premium." (Line 24785)

> "The longer the maturity, the greater the price sensitivity to interest rate changes." (Line 25230)

> "Duration is a measure of the effective maturity of a bond." (Line 25412)

> "The Fisher Effect: 1 + R = (1 + r)(1 + h) where R = nominal rate, r = real rate, h = inflation." (Line 26890)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR24-0001 | Bond Price Formula | P = C×[1-(1+R)⁻ᵗ]/R + F/(1+R)ᵗ | SEC, CFN | SEC-001 |
| KI-BR24-0002 | Premium Bond | Coupon > YTM | SEC, CFN | SEC-001 |
| KI-BR24-0003 | Discount Bond | Coupon < YTM | SEC, CFN | SEC-001 |
| KI-BR24-0004 | Par Bond | Coupon = YTM | SEC, CFN | SEC-001 |
| KI-BR24-0005 | YTM Definition | Rate equating P = PV(CFs) | SEC, CFN | SEC-001 |
| KI-BR24-0006 | Semi-annual YTM | YTM = 2 × semiannual rate | SEC, DAT | SEC-001 |
| KI-BR24-0007 | Macaulay Duration | D = Σ t×PV(CFₜ)/P | FRM, SEC | FRM-001 |
| KI-BR24-0008 | Modified Duration | D* = D/(1+YTM/m) | FRM, SEC | FRM-001 |
| KI-BR24-0009 | Price Sensitivity | ΔP/P ≈ -D* × ΔYTM | FRM, SEC | FRM-001 |
| KI-BR24-0010 | Convexity | Second-order price-yield | FRM, SEC | FRM-001 |
| KI-BR24-0011 | Investment Grade | AAA/AA/A/BBB | SEC, FRM | SEC-002 |
| KI-BR24-0012 | High Yield/Junk | BB/Ba and below | SEC, FRM | SEC-002 |
| KI-BR24-0013 | Spot Rate | YTM on zero-coupon | DAT, SEC | DAT-001 |
| KI-BR24-0014 | Forward Rate | (1+S₂)²/(1+S₁) - 1 | DAT, CFN | DAT-001 |
| KI-BR24-0015 | Expectations Theory | f = E[r] | DAT, CFN | DAT-001 |
| KI-BR24-0016 | Liquidity Preference | f = E[r] + LP | DAT, CFN | DAT-001 |
| KI-BR24-0017 | Fisher Effect | 1+R = (1+r)(1+h) | CFN, TAX, DAT | CFN-002, DAT-001 |

---

## Cross-References
- **Builds on**: Ross Ch4 (Perpetuity/Annuity formulas)
- **Related to**: Ross Ch9 (Stock Valuation - DDM uses similar discounting)
- **Bodie Ch24**: Performance Evaluation - bond portfolio duration
- **Damodaran**: Bond valuation templates

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas