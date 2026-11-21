# ALGO-001 — calculateCovenantHeadroom (CFN-102 SoT: covenant thresholds + headroom)

**Service:** CovenantService
**File:** domain/service/ALGO-001_covenant-headroom.md
**Screen:** CFN-102

> **M-13 re-derive (2026-12-19).** Replaces `ALGO-001_calculate-fcff-sensitivity`
> (FCFF tornado/scenario sensitivity) — a valuation method that contradicted this
> screen's SoT (SPEC §1 + `domain/design.md` = covenant configuration: ICR / NĐ-EBITDA
> / Current-ratio thresholds feeding HOME alerts and CFN/002 headroom). This was the
> D-04 "unreported defect" noted in `SCREEN_MASTER/audit/DECISIONS.md` (CFN/102
> SPEC/ALGO contradiction). Closed by re-deriving the service to the covenant SoT.

---

## Purpose

Manage the covenant configuration (per lender bank) and evaluate each covenant's
**headroom** against the actual covenant metrics, producing the alert state that
HOME and CFN/002 consume. Implements `UC-CFO-121 (Cấu hình covenant)` and
`UC-CFO-122 (Xem covenant headroom)` in `domain/design.md`.

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| organizationId | string | session | required |
| bankName | string | user input (`TenNganHangVay`) | required; ≤ 1 active covenant per bank |
| icrMin | number (times) | user input (`ICRToiThieu`) | > 0 |
| debtEbitdaMax | number (times) | user input (`NoTrenEBITDAToiDa`) | > 0 |
| currentRatioMin | number (times) | user input (`HeSoThanhToanToiThieu`) | > 0 |
| alertThreshold | number (%) | user input (`NguongCanhBao`) | ∈ [50, 100] |

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | ICR_headroom = (ICR_actual − ICRMin)/ICRMin × 100% · DebtEBITDA_headroom = (DebtEBITDA_actual − DebtEbitdaMax)/DebtEbitdaMax × 100% · CurrentRatio_headroom = (CurrentRatio_actual − CurrentRatioMin)/CurrentRatioMin × 100% (design.md §Covenant Headroom) |
| **Inputs** | thresholds: `icrMin`, `debtEbitdaMax`, `currentRatioMin`, `alertThreshold` · actuals (from CFN/002 ALGO-001): `ICR_actual` (EBIT/Interest), `DebtEBITDA_actual`, `CurrentRatio_actual` |
| **Dependencies** | actual metrics ← CFN/002 `ALGO-001_get-z-score` (single definition; not re-computed here) · covenant set ← CFN/102 persistence |
| **Unit** | headroom: % · thresholds & actuals: times · alertThreshold: % |
| **Period** | POINT_IN_TIME (per covenant, evaluated at the current period) |
| **Output** | `CovenantAssessment { covenantId, bankName, metrics[], status: OK/CANH_BAO/VI_PHAM }` |
| **Validation** | thresholds > 0 · alertThreshold ∈ [50,100] · ≤1 active covenant per bank (design.md §Validation Rules) · missing actual → status null (no fabrication) |
| **Provenance** | ICR / Debt-EBITDA as risk descriptors — `BR-02-elton9-Leverage-001` (Elton 9th p164, DIRECTLY_VERIFIED) · headroom % + alert rule — `DERIVED / FINANCIAL_REFERENCE` (no book formula; contractual definition from design.md) |

## Output

```typescript
interface CovenantMetric {
    code: 'ICR' | 'DEBT_EBITDA' | 'CURRENT_RATIO'
    label: string
    actual: number | null
    threshold: number
    headroomPct: number | null
    status: 'OK' | 'CANH_BAO' | 'VI_PHAM' | null
}

interface CovenantAssessment {
    covenantId: string
    bankName: string
    metrics: CovenantMetric[]
    alertThreshold: number
    status: 'OK' | 'CANH_BAO' | 'VI_PHAM' | null
}
```

## Algorithm

```
FUNCTION calculateCovenantHeadroom(input): CovenantAssessment

1. VALIDATE thresholds:
   1a. icrMin > 0, debtEbitdaMax > 0, currentRatioMin > 0
   1b. alertThreshold ∈ [50, 100]
   1c. ≤ 1 active covenant per TenNganHangVay

2. LOAD actual metrics for the current period (CFN/002 ALGO-001):
   2a. icrActual        = EBIT / InterestExpense
   2b. debtEbitdaActual = (NoNganHan + NoDaiHan) / (EBIT + Depreciation)
   2c. currentRatioActual = TaiSanLuongDong / NoNganHan
   (null when a denominator is 0 → that metric's headroom = null, status = null)

3. HEADROOM per metric:
   3a. ICR:            headroom = (actual - icrMin)/icrMin × 100
   3b. Debt/EBITDA:   headroom = (actual - debtEbitdaMax)/debtEbitdaMax × 100
       (negative direction: a LOWER actual is better)
   3c. Current ratio: headroom = (actual - currentRatioMin)/currentRatioMin × 100

4. STATUS per metric (design.md §Alert Threshold):
   4a. IF actual IS NULL → status = null (unknown; no fabrication)
   4b. IF actual < threshold → 'VI_PHAM' (red)
   4c. ELSE IF headroom < (100% - alertThreshold) → 'CANH_BAO' (yellow)
   4d. ELSE → 'OK' (green)

5. COVENANT status = worst of the three metric statuses.

6. RETURN CovenantAssessment { covenantId, bankName, metrics, alertThreshold, status }
```

## Edge Cases

| Case | Handling |
|---|---|
| Missing actual metric | headroom = null, status = null (not treated as OK — no false green) |
| Debt/EBITDA inverted direction | headroom is negative when the covenant is satisfied; status logic uses `actual < threshold`, not the sign of headroom |
| Multiple banks | one covenant set per bank; the bank is part of the key |
| Deleting a covenant | removes it from CFN/002 headroom and HOME counts |

## Invariants

```
INV-001: headroomPct = (actual - threshold)/threshold × 100 for every metric with an actual
INV-002: status ∈ {OK, CANH_BAO, VI_PHAM, null}; null only when the actual is unavailable
INV-003: covenant.status = worst(status of its metrics)
INV-004: at most 1 active covenant per (organizationId, bankName)
```

## Data Lineage

```
Input:  CFN/102 covenant form + CFN/002 actual metrics
Source: covenant set (persisted) + CFN/002 ALGO-001 (BCTC-derived actuals)
Output: CovenantAssessment → CFN/102 list + HOME covenant widget + CFN/002 headroom tab
```

## Book Evidence Trace

- **ICR / leverage / liquidity as financial-risk descriptors** —
  `BR-02-elton9-Leverage-001` (Elton 9th p164, DIRECTLY_VERIFIED). **MATCH (descriptive).**
- **Headroom % and the alert rule** — contractual/threshold logic defined in
  `domain/design.md`; **no book formula** → `DERIVED / FINANCIAL_REFERENCE`.
  **No invented citation.**
