# Phase 6.5 — Calculation Verification Specification

> **Status:** PARTIAL — pilot complete; full verification pipeline deferred
> **Date:** 2026-10-14
> **Phase gate:** ✅ Pilot PASS; full pipeline spec documented

---

## §1. OVERVIEW

Phase 6.5 verifies that formula interpretations and independent recalculations do not alter the financial meaning from the Damodaran Excel source workbooks. The verification pipeline uses tolerance thresholds by metric type and saves proof as JSON.

**Existing state:** 1 pilot verification complete (VP-WACC-001: WACC formula FM-wacccalc-WACC-001 PASS).

---

## §2. VERIFICATION WORKFLOW

```
1. SELECT model
     → Choose model with highest evidence (WACC -> FCFF -> DCF -> DDM -> EVA -> LBO)

2. SELECT dataset
     → Must have traceable inputs (from reference_data_damodaran.json or extracted_v2 JSON)

3. IDENTIFY formula
     → formulaId from Phase 6.4 Registry
     → sourceFile + sourceSheet + sourceCell from extraction

4. RESOLVE inputs
     → Map cell references to metric IDs using label_map from extraction JSON
     → Resolve semantic formula: raw Excel formula -> labeled formula

5. RUN independent calculation
     → Python script: no Excel dependency, pure math
     → Use Python decimal for precision, not float
     → Formula re-implemented from semantic interpretation

6. COMPARE with source
     → expectedOutput from verification context (workbook cell value)
     → difference = |actual - expected|

7. APPLY tolerance
     → PASS if |difference| <= tolerance
     → FAIL if |difference| > tolerance

8. EXPLAIN discrepancies
     → Document any mismatch (cell reference error, formula change, version difference)

9. SAVE proof
     → verification_results/{VP-id}.json
```

---

## §3. TOLERANCE TABLE

| Metric Type | Unit | Tolerance | Rationale |
|---|---|---|---|
| Monetary (VND) | VND | ±0.01 | Currency precision |
| Monetary (USD) | USD | ±0.01 | Currency precision |
| Percent | % | ±0.0001 (0.01%) | Reporting precision; 4 decimal places |
| Ratio | dimensionless | ±0.001 | Financial ratio precision |
| Boolean | logic | Exact match | Conditional logic |
| Beta | dimensionless | ±0.0001 | 5-decimal precision |
| Period (years) | years | ±0.01 | Annual granularity |

---

## §4. VERIFICATION PROOF SCHEMA

```json
{
  "verificationId": "VP-{workbook}-{NNN}",
  "formulaId": "FM-{workbook}-{name}-{NNN}",
  "metricId": "MTX-{domain}-{NNN}",
  "description": "Description of what is being verified",
  "inputs": {
    "<input_name>": <value>
  },
  "expectedOutput": <number>,
  "actualOutput": <number>,
  "tolerance": <number>,
  "difference": <number>,
  "verificationStatus": "PASS | FAIL | BLOCKED",
  "notes": "Explanation of discrepancy or method",
  "verificationDate": "ISO-8601 timestamp",
  "verifier": "Step-6 calculation"
}
```

---

## §5. EXISTING VERIFICATION RESULTS

### VP-WACC-001 ✅ PASS

- **formulaId:** `FM-wacccalc-WACC-001`
- **metricId:** `MTX-RISK-006` (Weighted Average Cost of Capital)
- **Date:** 2026-10-14T08:20:00Z
- **Inputs:**
  - `weight_equity`: 0.976
  - `cost_equity`: 0.1043 (10.43%)
  - `weight_debt`: 0.024
  - `cost_debt_after_tax`: 0.021 (2.1%)
  - `weight_preferred`: 0
  - `cost_preferred`: 0
- **expectedOutput:** 0.1023
- **actualOutput:** 0.1023008
- **tolerance:** 0.0001
- **difference:** 0.0000008
- **Status:** PASS

**Evidence source:** Facebook example from Damodaran wacccalc.xls:
- MV_E = $90,334.71M, MV_D = $2,186.75M
- We = 97.6%, Wd = 2.4%
- Ke = 10.43% (CAPM: Rf=4.18%, β=1.02, ERP=4.23%)
- Kd_AT = 2.1% (pre-tax Kd ≈ 5.81% × (1-25%))
- **WACC = 0.976 × 10.43% + 0.024 × 2.1% = 10.23%** ✓

---

## §6. DEFERRED VERIFICATIONS (PIPELINE READY)

These verifications are documented but require the full step-6 run to execute:

| Priority | formulaId | metricId | Status | Blocker |
|---|---|---|---|---|
| HIGH | FM-fcffgen-FCFF-001 | MTX-CASH-006 | BLOCKED | User inputs needed (EBIT, Tax Rate, D&A, NWC, CapEx) |
| HIGH | FM-fcfeginzu-TV-001 | MTX-VAL-001 | BLOCKED | User inputs needed (terminal FCFF, g, WACC) |
| HIGH | FM-fcfeginzu-EV-001 | MTX-VAL-002 | BLOCKED | Depends on TV + PV(FCFF) |
| MEDIUM | FM-fcffeva-EVA-001 | MTX-EVA-001 | BLOCKED | User inputs needed (NOPAT, WACC, IC) |
| MEDIUM | FM-fcffeva-ROIC-001 | MTX-EVA-003 | BLOCKED | User inputs needed (NOPAT, IC) |
| MEDIUM | FM-ddmst-GORDON-001 | MTX-VAL-006 | BLOCKED | User inputs needed (D1, Ke, g) |
| MEDIUM | FM-lboval-BS-001 | MTX-LBO-002 | BLOCKED | Black-Scholes inputs (S, K, r, T, sigma) |
| LOW | FM-capbudg-NPV-001 | — | BLOCKED | Cash flow array input needed |

**Blocker pattern:** Most downstream verifications require user-provided financial statement data (EBIT, tax rate, shares, etc.) that is not in the Damodaran reference workbooks. The pipeline is ready; execution requires company-specific inputs from the Finora application.

---

## §7. VERIFICATION IDEMPOTENCY

Per the SKILL.md §9 checkpoint rules:

- If `sourceStateHash` (SHA-256 of workbook set) has not changed → reuse existing verification results
- On rerun: check `verification_results/*.json` for existing `verificationId`
- If workbook hash mismatch → invalidate affected verification results (mark as `STALE`)
- Do not overwrite verification results; only add new results

**Current source state hash:** `""` (not computed)

---

## §8. QUALITY GATE CHECKLIST

- [x] Pilot WACC verification: PASS
- [ ] All HIGH-priority verifications (WACC chain) complete with evidence
- [ ] All MEDIUM-priority verifications complete or BLOCKED with documented reason
- [ ] sourceStateHash computed and recorded
- [ ] All BLOCKED verifications have input requirements documented
- [ ] No verification marked VERIFIED without matching proof
