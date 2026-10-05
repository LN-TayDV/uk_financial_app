# STEP 1 — GOVERNMENT POLICY RESEARCH MATRIX
## Canonical Output v2

**Created:** 2026-10-06
**Source:** `.claude/step1/STEP1_POLICY_RESEARCH_COMPLETE.md`
**Review:** `.claude/step1/STEP1_POLICY_REVIEW_REPORT_v2.md`
**Data:** `.claude/step1/research_matrix.json`

---

## RESEARCH MATRIX — All 67 Screens

| BC | Screen | §1 Purpose | Source Category | Status | Policy Ref | Evidence |
|---|---|---|---|---|---|---|
| ACC | 001/a | Ledger → balance | NONE | ✅ None needed | — | — |
| ACC | 002/a | Journal entry | NONE | ✅ None needed | — | — |
| ACC | 002/b | Journal entry | NONE | ✅ None needed | — | — |
| ACC | 002/c | Journal entry | NONE | ✅ None needed | — | — |
| ACC | 005/a | B03 cash flow | POLICY | ⚠️ PARTIAL | VAS 03 (TT200/99) | CAS-003 design; doc not downloaded |
| ANL | 001/a | Ratio analysis | NONE | ✅ None needed | — | — |
| ANL | 002/a | Ratio sensitivity | WACC | ⚠️ PARTIAL | TNDN 20%, TNCN | sys-tax-params.json; TNCN unverifiable |
| APA | 001/a | Import tariff | NONE | ✅ None needed | — | — |
| CAS | 001/a | Cash forecast | NONE | ✅ None needed | — | — |
| CAS | 002/a | Cash actual | NONE | ✅ None needed | — | — |
| CAS | 003/a | Cash flow statement | POLICY | ⚠️ PARTIAL | VAS 03 (TT200/99) | CAS-003 design; doc not downloaded |
| CAS | 101/a | FX exposure | NONE | ✅ None needed | — | — |
| CAS | 102/a | FX hedge | NONE | ✅ None needed | — | — |
| CFN | 001/a | Portfolio CF | NONE | ✅ None needed | — | — |
| CFN | 002/a | Portfolio actual | NONE | ✅ None needed | — | — |
| CFN | 101/a | IFRS consolidated | POLICY | ⚠️ PARTIAL | TT 99/2025 | CFN-101 SPEC; doc not downloaded |
| DAT | 001/a | Price data | NONE | ✅ None needed | — | — |
| DAT | 002/a | Dividend data | NONE | ✅ None needed | — | — |
| DAT | 003/a | Index data | NONE | ✅ None needed | — | — |
| FRM | 001/a | FRM analysis | NONE | ✅ None needed | — | — |
| FRM | 002/a | FRM report | NONE | ✅ None needed | — | — |
| FRM | 101/a | CAPM cost of equity | DAMODARAN | ✅ VERIFIED | Rf, ERP, Beta | fn-formula.md + capstru.xlsx cells |
| FRM | 102/a | WACC | DAMODARAN | ✅ VERIFIED | Rf, ERP, Beta, Kd, T | fn-formula.md + capstru.xlsx cells |
| GOV | 001/a | Period certification | POLICY | ⚠️ PARTIAL | VAS compliance | GOV-001 SPEC; doc not downloaded |
| HOM | 001/a | KPI dashboard | NONE | ✅ None needed | — | — |
| ORD | 001/a | Order management | NONE | ✅ None needed | — | — |
| ORD | 002/a | Trade blotter | NONE | ✅ None needed | — | — |
| ORD | 002/b | Trade blotter | POLICY | ✅ VERIFIED | Asset classification | SPEC.md design; no doc needed |
| PFL | 001/a | Portfolio overview | NONE | ✅ None needed | — | — |
| PFL | 002/a | Portfolio analysis | DAMODARAN | ✅ VERIFIED | Rf, ERP, WACC | fn-formula.md + capstru.xlsx |
| PFL | 002/b | Portfolio analysis | DAMODARAN | ✅ VERIFIED | Rf, ERP, WACC | fn-formula.md + capstru.xlsx |
| PFL | 002/c | Portfolio analysis | DAMODARAN | ✅ VERIFIED | Rf, ERP, WACC | fn-formula.md + capstru.xlsx |
| SEC | 001/a | Security master | POLICY | ⚠️ PARTIAL | Thông tư 65/2020 | SEC-001 SPEC; doc not downloaded |
| SEC | 002/a | Corporate actions | NONE | ✅ None needed | — | — |
| SEC | 003/a | Shareholder data | NONE | ✅ None needed | — | — |
| SET | 001/a | User settings | NONE | ✅ None needed | — | — |
| SYS | 001/a | System config | NONE | ✅ None needed | — | — |
| SYS | 002/a | Audit log | NONE | ✅ None needed | — | — |
| SYS | 101/a | CIT rate setup | WACC/POLICY | ⚠️ PARTIAL | TNDN 20% rate | sys-tax-params.json; law not downloaded |
| SYS | 102/a | Tax model settings | WACC/POLICY | ⚠️ PARTIAL | TNDN, VAT | sys-tax-params.json; law not downloaded |
| TAX | 001/a | Tax lot management | POLICY | ❌ PENDING FIX | **VAS ≠ TNCN** | ALGO-002 wrong calc; doc not downloaded |
| TAX | 002/a | Tax report | POLICY | ❌ PENDING FIX | **VAS ≠ TNCN** | Wrong doc ref; doc not downloaded |
| TSX | 001/a | Stock tax | NONE | ✅ None needed | — | — |
| TSX | 002/a | Dividend tax | NONE | ✅ None needed | — | — |
| TSX | 003/a | Withholding tax | NONE | ✅ None needed | — | — |
| UID | 001/a | User identity | NONE | ✅ None needed | — | — |

---

## DOMAIN VERDICT SUMMARY

| Domain | Screens | Source | Status | For Step-2 |
|---|---|---|---|---|
| WACC / CAPM / DCF | FRM-101, FRM-102, PFL-002 | Damodaran | ✅ VERIFIED | ✅ USE |
| NOPAT / FCFF / FCFE | FRM-002, PFL-002 | Damodaran | ✅ VERIFIED | ✅ USE |
| CIT rate = 20% | SYS-101, SYS-102 | sys-tax-params.json | ✅ CODE VERIFIED | ✅ USE |
| VAT (meta only) | SYS-102 | SPEC.md | ✅ VERIFIED | ✅ USE |
| IFRS (readonly) | CFN-101 | SPEC.md | ✅ VERIFIED | ✅ USE |
| **TNCN tax calculation** | TAX-001, TAX-002 | ALGO-002 code | ❌ **P0** | ❌ **DO NOT USE** |
| VAS compliance | GOV-001 | SPEC.md | ❌ NOT VERIFIED | ❌ NEEDS DOC |
| VAS cash flow | CAS-003 | SPEC.md | ❌ NOT VERIFIED | ❌ NEEDS DOC |
| KTQD classification | SEC-001 | SPEC.md | ❌ NOT VERIFIED | ❌ NEEDS DOC |

---

## POLICY KNOWLEDGE STATUS

### ✅ VERIFIED (Use for Step-2)

| Policy | Value | Source | Evidence |
|---|---|---|---|
| WACC | We×Ke + Wd×Kd×(1−T) | Damodaran fn-formula.md | ✅ Cell-level |
| Cost of Equity (CAPM) | Rf + β × ERP | Damodaran fn-formula.md | ✅ Cell-level |
| Cost of Debt | Rf + Spread + CRP | Damodaran fn-formula.md | ✅ Cell-level |
| NOPAT | EBIT × (1 − T) | Damodaran fn-formula.md | ✅ |
| FCFF | NOPAT + D&A − CapEx − ΔNWC | Damodaran fn-formula.md | ✅ |
| FCFE | FCFF − Net Borrowing + ΔDebt | Damodaran fn-formula.md | ✅ |
| DCF EV | Σ PV(FCFF) + PV(TV) | Damodaran | ✅ |
| Rf | 3.9% (USD) | Damodaran capstru.xlsx | ✅ B37 |
| ERP | 6.61% | Damodaran capstru.xlsx | ✅ B38 |
| CRP (Vietnam) | 1.81% | Damodaran capstru.xlsx | ✅ B39 |
| Beta | Per asset | Damodaran capstru.xlsx | ✅ B21 |
| CIT rate | 20% | sys-tax-params.json | ✅ Code |
| VAT rate | 10% | Luật 26/2013 | ✅ SPEC |
| TNCN securities rate | 0.1% on gross proceeds | Web search snippet | ⚠️ Web search only |

### ❌ NOT VERIFIED (Do NOT use for Step-2)

| Policy | Claimed | Issue | Required |
|---|---|---|---|
| TNCN tax calculation | proceeds × 0.1% | **Code uses gains × 0.2%** | Fix ALGO-002 first |
| VAS cash flow format | VAS 03 | Doc not downloaded | Download QĐ 149/2001 |
| VAS compliance | VAS-compliant | Doc not downloaded | Download QĐ 149/2001 |
| TNCN holding term | 365 days | No doc verification | Download TT 91/2014 |
| TNCN wash sale | 30d/61d | No doc verification | Download TT 91/2014 |
| TNCN FIFO | FIFO | No doc verification | Download TT 91/2014 |
| TNCN LT rate | 5% | No evidence found | Download TT 91/2014 |
| KTQD code | Thông tư 65/2020 | Doc not downloaded | Download TT 65/2020 |
| IFRS consolidated | TT 99/2025 | Doc not downloaded | Download TT 99/2025 |
| NĐ 78/2024 | 2024 amendment | Not investigated | Research 2024 |

---

## CRITICAL PENDING FIXES (P0/P1)

### P0: Fix TAX-001/002 Before Step-2

```
ALGO-002 current:  taxLiability = realizedGains × 0.002   ← WRONG
ALGO-002 needed:  taxLiability = proceeds × 0.001          ← CORRECT
```

1. Update TAX-001/a/SPEC.md §1: replace "VAS 08/2006-BTC" → "TT 91/2014/TT-BTC"
2. Update ALGO-002: change formula + comments
3. Download TT 91/2014/TT-BTC for verification
4. Research NĐ 78/2024/NĐ-CP

---

## HANDOVER TO STEP-2

### Use Freely

- All WACC, CAPM, DCF, NOPAT, FCFF, FCFE domain knowledge
- CIT rate = 20% (code verified)
- VAT (meta reference only)
- IFRS (readonly reference)

### Do NOT Use

- TNCN tax calculation (P0 in code)
- VAS compliance/format (no documents)
- KTQD classification (no documents)

### Gap List for Step-2

```
GAP-001: Fix ALGO-002 tax calculation (P0)
GAP-002: Download TT 91/2014/TT-BTC (P0)
GAP-003: Fix SPEC.md wrong doc reference (P1)
GAP-004: Investigate NĐ 78/2024 changes (P1)
GAP-005: Download VAS documents (P1)
GAP-006: Verify TNCN rate from law (P1)
GAP-007: Download KTQD doc (P2)
```
