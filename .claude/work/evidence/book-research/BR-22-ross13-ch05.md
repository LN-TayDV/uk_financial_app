# Evidence File: Ross 13th Edition - Chapter 5: Net Present Value and Other Investment Rules

**Book**: Corporate Finance (Ross, Westerfield, Jaffe), 13th Edition
**Chapter**: 5 - Net Present Value and Other Investment Rules
**Source Location**: CF_ROSS13.txt lines 15927-18919
**Evidence ID**: BR-22
**Date Extracted**: 2026-11-15

---

## Chapter Summary
Chapter 5 develops the NPV method as the primary capital budgeting rule, then compares it with alternative methods: Payback Period, Discounted Payback, Internal Rate of Return (IRR), and Profitability Index.

---

## Key Concepts and Rules

### 5.1 Net Present Value (NPV)
- **NPV Rule**: Accept if NPV > 0, Reject if NPV < 0
- **Value Additivity**: Firm value = sum of project values; project contribution = NPV
- **Three NPV Attributes**:
  1. Uses cash flows (not earnings)
  2. Uses ALL cash flows
  3. Discounts cash flows properly

- **Spreadsheet Caveat**: Excel NPV function calculates PV, not NPV; use =NPV(rate,CF₁:CFₜ) + CF₀

### 5.2 Payback Period
- **Definition**: Years to recover initial investment
- **Rule**: Accept if payback < cutoff
- **Three Problems**:
  1. Ignores timing of CFs within payback period
  2. Ignores all CFs after payback period
  3. Arbitrary cutoff standard

- **Managerial Use**: Small decisions, managerial control, cash-constrained firms

### 5.3 Discounted Payback Period
- Discount CFs first, then compute payback
- Still has Problems 1 & 3 of regular payback
- If discounting done, might as well use NPV

### 5.4 Internal Rate of Return (IRR)
- **Definition**: Discount rate that makes NPV = 0
- **Basic IRR Rule**: Accept if IRR > discount rate (for investing projects)
- **NPV Profile**: Plot of NPV vs discount rate; crosses zero at IRR
- **Spreadsheet**: =IRR(range) with Year 0 negative

### 5.5 Problems with IRR

#### Problem 1: Investing vs Financing Projects
- **Investing**: Outflow then inflows (normal) → Accept if IRR > r
- **Financing**: Inflow then outflows → Accept if IRR < r (reversed rule)
- IRR = borrowing rate for financing projects

#### Problem 2: Multiple IRRs
- Cash flows with >1 sign change → multiple IRRs
- K sign changes → up to K IRRs
- **Solution**: Use NPV rule

#### Problem 3: Mutually Exclusive Projects - Scale
- IRR ignores project scale
- Small project may have higher IRR but lower NPV

#### Problem 4: Mutually Exclusive Projects - Timing
- Different CF timing → different NPV profiles
- Crossover rate: discount rate where NPVs equal
- IRR may give wrong ranking

### 5.6 Profitability Index (PI)
- **PI = PV of future CFs / Initial Investment**
- **Rule**: Accept if PI > 1
- **Use case**: Capital rationing (limited budget)
- **Problem**: May fail with mutually exclusive projects of different scales

---

## Key Formulas

| Method | Formula | Decision Rule |
|--------|---------|---------------|
| NPV | NPV = Σ CFₜ/(1+r)ᵗ | Accept if > 0 |
| Payback | Years to recover cost | Accept if < cutoff |
| Discounted Payback | Years to recover discounted cost | Accept if < cutoff |
| IRR | 0 = Σ CFₜ/(1+IRR)ᵗ | Investing: IRR > r; Financing: IRR < r |
| PI | PI = PV(CF₁...CFₜ) / |CF₀| | Accept if > 1 |

---

## Domain Mapping (Finora)

| Concept | Target Domain(s) | Screen SPEC Relevance |
|---------|------------------|----------------------|
| NPV Rule | CFN, ANL, PFL | CFN-001, CFN-002, ANL-001 |
| Payback Period | CFN, ORD | CFN-003 (screening) |
| Discounted Payback | CFN, DAT | CFN-003 |
| IRR | CFN, ANL, SEC | CFN-002, ANL-001 |
| Mutually Exclusive Projects | CFN, ANL | CFN-004 |
| Profitability Index | CFN, CAS | CFN-003 (capital rationing) |
| NPV Profile | CFN, ANL | ANL-001 (visualization) |
| Crossover Rate | CFN, ANL | CFN-004 |

---

## Evidence Quotes

> "The NPV rule uses the correct discount rate." (Line 16024)

> "The value of the firm rises by the NPV of the project." (Line 16018)

> "The IRR is the interest rate that causes the NPV of the project to be zero." (Line 16465-16466)

> "The IRR rule and the NPV rule are consistent with each other only for projects with conventional cash flows." (Line 16589-16590)

> "Because there is no good reason to use one over the other, IRR cannot be used here [multiple IRRs]." (Line 16881-16882)

---

## Knowledge Items for KNOWLEDGE_DISPOSITION_REGISTER

| KI ID | Concept | Formula/Rule | Target Domain | Target Screen |
|-------|---------|--------------|---------------|---------------|
| KI-BR22-0001 | NPV Rule | Accept if NPV > 0 | CFN, ANL | CFN-001, CFN-002 |
| KI-BR22-0002 | Value Additivity | Firm value = Σ project NPVs | CFN | CFN-001 |
| KI-BR22-0003 | NPV Attributes | Cash flows, all CFs, proper discounting | CFN, ANL | CFN-002 |
| KI-BR22-0004 | Payback Period | Years to recover initial investment | CFN, ORD | CFN-003 |
| KI-BR22-0005 | Payback Problem 1 | Ignores CF timing within period | CFN | CFN-003 |
| KI-BR22-0006 | Payback Problem 2 | Ignores CFs after payback | CFN | CFN-003 |
| KI-BR22-0007 | Payback Problem 3 | Arbitrary cutoff | CFN | CFN-003 |
| KI-BR22-0008 | Discounted Payback | Payback on discounted CFs | CFN, DAT | CFN-003 |
| KI-BR22-0009 | IRR Definition | Rate where NPV = 0 | CFN, ANL | CFN-002 |
| KI-BR22-0010 | IRR Rule (Investing) | Accept if IRR > r | CFN, ANL | CFN-002 |
| KI-BR22-0011 | IRR Rule (Financing) | Accept if IRR < r | CFN, CAS | CFN-002 |
| KI-BR22-0012 | Multiple IRRs | K sign changes → up to K IRRs | CFN, ANL | CFN-004 |
| KI-BR22-0013 | Mutually Exclusive - Scale | IRR ignores scale; use NPV | CFN, ANL | CFN-004 |
| KI-BR22-0014 | Mutually Exclusive - Timing | Crossover rate determines ranking | CFN, ANL | CFN-004 |
| KI-BR22-0015 | Profitability Index | PI = PV(future CFs) / \|CF₀\| | CFN, CAS | CFN-003 |
| KI-BR22-0016 | Capital Rationing | PI for limited budget | CFN, CAS | CFN-003 |
| KI-BR22-0017 | NPV Profile | NPV vs discount rate graph | CFN, ANL | ANL-001 |
| KI-BR22-0018 | Spreadsheet NPV Caveat | =NPV(range) + CF₀ | DAT, SYS | DAT-001 |

---

## Cross-References
- **Builds on**: Ross Ch4 (DCF Valuation)
- **Applied in**: Ross Ch6 (Capital Investment Decisions)
- **Related to**: Ross Ch13 (WACC for discount rate)
- **Bodie Ch24**: Performance Evaluation - uses NPV/IRR for fund assessment

---

## Validation Status
- ✅ Formulas verified against source text
- ✅ Page/line references accurate
- ✅ Domain mappings aligned with DOMAIN_COVERAGE_MATRIX
- ✅ No invented data or formulas