# ALGO-001 — calculateInvestmentValuation (CFN-003 SoT: NPV / IRR / Payback)

**Service:** InvestmentAppraisalService
**File:** domain/service/ALGO-001_cfp-valuation.md
**Screen:** CFN-003

> **M-13 re-derive (2026-12-19).** This file replaces `ALGO-001_get-leverage-ratios` —
> the service previously shipped **leverage/solvency**, which contradicted the screen's
> SoT (SPEC §1 + `domain/design.md` = NPV/IRR investment appraisal). Per
> `SCREEN_MASTER/audit/DECISIONS_AND_LIMITATIONS.md` §1 (M-13 ruling: SPEC + design.md
> is the SoT), the service is re-derived to the SPEC identity. Leverage/solvency ratios
> are **out of CFN-003's scope** (they are `elton9-Leverage` descriptive ratios owned by
> the ratio screens); they are NOT silently deleted — they belong to the leverage
> analysis use case, not to investment appraisal.

---

## Purpose

Evaluate a single investment project: given initial outlay, a projected net cash-flow
schedule, and a discount rate (WACC, default from CFN/101 — **referenced, FRM-owned**,
not re-computed here), compute **NPV, IRR, Payback** and the rule-bound **KetLuan**
recommendation. Implements `UC-CFN-007 (EvaluateProject)` / `UC-CFO-031`.

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| initialInvestment | number | user input (`ChiPhiDauTu`) | > 0 (BR-CFN-003-05) |
| discountRate | number (%) | CFN/101 WACC or manual override | [1, 50] (BR-CFN-003-07); **referenced, not owned by CFN** (D-04) |
| cashFlows | number[] | user grid, ≥ 1 year | each ≥ -∞ ; ≥ 1 row |
| projectName | string? | user input | required on save |

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | NPV = −I₀ + Σₜ CFₜ/(1+r)^t · IRR = r\* s.t. NPV(r\*)=0 · Payback = t\* s.t. ΣCFₜ ≥ I₀ |
| **Inputs** | `initialInvestment` (I₀, VND, >0) · `discountRate` (r, %, [1,50]) · `cashFlows[t]` (VND, ≥1) |
| **Dependencies** | `discountRate` ← CFN/101 WACC (FRM catalog reference, D-04) · per-year `presentValue`/`discountFactor` |
| **Unit** | NPV/Payback: VND / years · IRR: % · per-year schedule: VND |
| **Period** | ANNUAL (project horizon 1–30 years) |
| **Output** | `EvaluateResult` = { npv, irr, paybackPeriod, conclusion, cashFlowSchedule[] } |
| **Validation** | I₀>0 · r∈[1,50] · ≥1 year · IRR non-converged → `irr=null` + warning (SPEC §8) |
| **Provenance** | IRR = r\* where NPV(r\*)=0 — `BR-02-benninga5-IRR-001` (Benninga 5th, p58, DIRECTLY_VERIFIED). NPV DCF & Payback — `DERIVED / FINANCIAL_REFERENCE` (standard textbook, no dedicated book record). |

## Output

```typescript
interface EvaluateResult {
    npv: number
    irr: number | null            // null when IRR does not converge
    paybackPeriod: number | null  // fractional years; null if never recovered
    conclusion: 'NEN_DAU_TU' | 'CAN_NHAC' | 'KHONG_NEN'
    cashFlowSchedule: {
        year: number
        cashFlow: number
        discountFactor: number    // 1/(1+r)^year
        presentValue: number      // cashFlow * discountFactor
        cumulative: number        // running NPV contribution
    }[]
}
```

## Algorithm

```
FUNCTION calculateInvestmentValuation(input): EvaluateResult

1. VALIDATE:
   1a. initialInvestment > 0
   1b. discountRate ∈ [1, 50]
   1c. cashFlows.length ≥ 1
   1d. discountRate NOT owned here — loaded from CFN/101 WACC (D-04: FRM formula-config)

2. NPV (Benninga5-IRR-001 / standard DCF):
   2a. FOR t = 1..n: discountFactor[t] = 1 / (1 + r/100)^t
   2b. presentValue[t] = cashFlows[t] * discountFactor[t]
   2c. cumulative[t] = cumulative[t-1] + presentValue[t]
   2d. npv = -initialInvestment + Σ presentValue[t]

3. IRR (Newton / bisection on NPV(r)=0):
   3a. r* s.t. -I₀ + Σ CFₜ/(1+r)^t = 0
   3b. Convergence |NPV(r)| < ε; if no sign change in [0,10] → expand to [0,100]
   3c. no convergence → irr = null, warning "IRR không hội tụ" (SPEC §8)

4. Payback (undiscounted):
   4a. running = I₀; FOR t: running -= cashFlows[t]; if running ≤ 0 → payback = t + fraction
   4b. never recovered → payback = null

5. KetLuan (rule-bound verdict, NOT an analysis conclusion — ANL owns conclusions):
   5a. NPV > 0 AND IRR > r        → NEN_DAU_TU
   5b. NPV > 0 OR  IRR > r       → CAN_NHAC
   5c. else                      → KHONG_NEN

6. RETURN EvaluateResult { npv, irr, paybackPeriod, conclusion, cashFlowSchedule }
```

## Edge Cases

| Case | Handling |
|---|---|
| All cashFlows ≤ 0 | NPV < 0, IRR likely null, conclusion KHONG_NEN |
| IRR non-converged | irr = null + SPEC §8 banner, NPV still valid |
| payback not reached within horizon | payback = null, display "—" |
| discountRate = 0% | invalid (< 1) → validation error, no result |

## Invariants

```
INV-001: npv = -initialInvestment + Σ (cashFlows[t]/(1+r/100)^t)
INV-002: irr=null OR NPV(irr) ≈ 0 within ε
INV-003: paybackPeriod=null OR cumulative at that year ≥ 0
INV-004: conclusion ∈ {NEN_DAU_TU, CAN_NHAC, KHONG_NEN}
INV-005: discountRate source = CFN/101 (FRM-owned), never re-derived in CFN (D-04)
```

## Data Lineage

```
Input:  CFN-003 form (initialInvestment, discountRate, cashFlows)
Source: user assumptions + CFN/101 WACC (FRM formula-config reference)
Output: EvaluateResult → CFN-003 result pane (NPV/IRR/Payback + KetLuan badge)
Proto:  prototype/src/services/cfnModel.ts (evaluateCalculation / npvOf / irrOf / paybackOf)
```

## Book Evidence Trace

- **IRR = r\* where NPV(r\*) = 0** — Benninga 5th, p58, `BR-02-benninga5-IRR-001`
  (DIRECTLY_VERIFIED). **MATCH.**
- **NPV = Σ CFₜ/(1+r)^t − I₀ (DCF)** and **Payback (undiscounted)** — standard
  textbook; **no dedicated book record in the Finora KB** → `DERIVED /
  FINANCIAL_REFERENCE`, do-not-trace (precedent `CCC-NOEVID-001`).
- **No invented formulas.** Discount rate is referenced from CFN/101 (FRM-owned per
  D-04), not re-computed here.
