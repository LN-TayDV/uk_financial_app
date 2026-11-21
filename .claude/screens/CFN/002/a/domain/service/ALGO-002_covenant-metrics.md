# ALGO-002 — getCovenantMetrics (CFN-002 SoT: covenant headroom indicators)

**Service:** FinancialHealthService
**File:** domain/service/ALGO-002_covenant-metrics.md
**Screen:** CFN-002

> **M-13 re-derive (2026-12-19).** Replaces `ALGO-002_get-margin-trend`
> (profitability margin trend), which contradicted this screen's SoT (SPEC §1 +
> `domain/design.md` UC-CFO-022 = covenant headroom: ICR, Debt/EBITDA, DSCR over a
> quarter range against the configured thresholds). Per
> `SCREEN_MASTER/audit/DECISIONS_AND_LIMITATIONS.md` §1, re-derived to the SPEC
> identity. Margin-trend remains owned by the DuPont/profitability screens.

---

## Purpose

Compute the covenant-headroom indicators for the headroom tab: ICR, Debt/EBITDA
and DSCR per period, plus the per-metric **headroom %** against the thresholds
configured in CFN/102. Implements `UC-CFO-022 (Xem Covenant Headroom)` in
`domain/design.md`.

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| companyId | string | URL param | required, UUID |
| periods | string[] | range selector | 2–12 quarters, chronological |
| thresholds | object | CFN/102 (`ICRToiThieu`, `NoTrenEBITDAToiDa`, `HeSoThanhToanToiThieu`) | all > 0 |

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | ICR = EBIT/InterestExpense (BC-3 #128) · EBITDA = EBIT + Depreciation · Debt/EBITDA = (NoNganHan + NoDaiHan)/EBITDA (BC-3 #397) · DSCR = OCF/PrincipalInterest (BC-3 #399) · headroom% = (actual − threshold)/threshold × 100 |
| **Inputs** | per-period BCTC: `EBIT`, `InterestExpense`, `Depreciation`, `NoNganHan`, `NoDaiHan`, `OperatingCashFlow`, `PrincipalInterest` + thresholds from CFN/102 |
| **Dependencies** | thresholds ← CFN/102 (single source of covenant config) · BCTC period data ← DAT |
| **Unit** | ICR / Debt-EBITDA / DSCR: times · headroom: % |
| **Period** | QUARTERLY (dải ≤ 12Q; each indicator computed per period for the sparkline) |
| **Output** | `CovenantMetrics { periods[], icr[], debtToEbitda[], dscr[], headroomPct[] }` (arrays aligned to `periods`; null where a denominator is unavailable) |
| **Validation** | zero/null denominator → indicator = null for that period (no division-by-zero output, no fabricated 0) · threshold ≤ 0 → reject (CFN/102 enforces > 0) |
| **Provenance** | ICR / leverage / interest-coverage as risk descriptors — `BR-02-elton9-Leverage-001` (Elton 9th p164, DIRECTLY_VERIFIED) · Debt/EBITDA identity — `FINANCIAL_REFERENCE` · headroom% (distance to threshold) — `DERIVED / FINANCIAL_REFERENCE` (contractual metric, no book formula) |

## Output

```typescript
interface CovenantMetrics {
    periods: string[]
    icr: (number | null)[]
    debtToEbitda: (number | null)[]
    dscr: (number | null)[]
    headroomPct: (number | null)[]   // distance to the applicable threshold, per period
}
```

## Algorithm

```
FUNCTION getCovenantMetrics(input): CovenantMetrics

1. VALIDATE: periods.length ∈ [2, 12], chronological.

2. LOAD thresholds from CFN/102:
   2a. icrMin, debtEbitdaMax, currentRatioMin (all > 0).

3. FOR each period p IN periods:
   3a. icr[p] = EBIT_p / InterestExpense_p            (null when denominator = 0)
   3b. ebitda_p = EBIT_p + Depreciation_p
   3c. debt_p = NoNganHan_p + NoDaiHan_p
   3d. debtToEbitda[p] = debt_p / ebitda_p            (null when ebitda_p ≤ 0)
   3e. dscr[p] = OperatingCashFlow_p / PrincipalInterest_p  (null-safe)

4. HEADROOM per period (distance to threshold; for Debt/EBITDA the LOWER the better,
   so headroom uses the max threshold direction):
   4a. icrHeadroom = (icr − icrMin) / icrMin × 100
   4b. debtHeadroom = (debtEbitdaMax − debtToEbitda) / debtEbitdaMax × 100
   4c. headroomPct[p] = MIN of the computed indicator headrooms (most-tight metric)

5. RETURN CovenantMetrics { periods, icr, debtToEbitda, dscr, headroomPct }
```

## Edge Cases

| Case | Handling |
|---|---|
| No debt (InterestExpense = 0) | icr = null (n/a), not Infinity |
| EBITDA ≤ 0 | debtToEbitda = null, flagged |
| Principal interest = 0 | dscr = null |
| Thresholds missing in CFN/102 | headroomPct = null (compare disabled), indicators still computed |

## Invariants

```
INV-001: arrays icr / debtToEbitda / dscr / headroomPct are index-aligned to periods
INV-002: every null denominator → null indicator, never a fabricated 0
INV-003: headroomPct[p] = tightest indicator headroom at p (min, when both directions apply)
INV-004: thresholds are the single source from CFN/102 (D-04-style single definition)
```

## Data Lineage

```
Input:  CFN-002 quarter range + CFN/102 thresholds
Source: DAT BCTC period data + CFN/102 covenant configuration
Output: CovenantMetrics → CFN-002 headroom tab (sparkline ICR + Debt/EBITDA)
        → HOME covenant widget (count of tight metrics)
```

## Book Evidence Trace

- **ICR / interest-coverage as a standard risk descriptor** —
  `BR-02-elton9-Leverage-001` (Elton 9th p164, DIRECTLY_VERIFIED). **MATCH (descriptive).**
- **Debt/EBITDA identity (EBIT + D&A; Debt = short + long)** and the **headroom %**
  distance-to-threshold rule — standard corporate-finance / covenant practice;
  **no book record in the Finora KB** → `FINANCIAL_REFERENCE` / `DERIVED`.
  **No invented citations.**
