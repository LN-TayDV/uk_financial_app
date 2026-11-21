# ALGO-001 — simulateStrategy (CFN-004 SoT: WC what-if + APV / capital structure)

**Service:** StrategySimulationService
**File:** domain/service/ALGO-001_wc-whatif-apv.md
**Screen:** CFN-004

> **M-13 re-derive (2026-12-19).** Replaces `ALGO-001_get-growth-metrics` (growth /
> YoY / CAGR), which contradicted this screen's SoT (SPEC §1 + `domain/design.md`
> = what-if WC simulation + capital-structure / APV scenario → ROE, WACC, FCFE
> and a VN strategy recommendation). Per `SCREEN_MASTER/audit/DECISIONS_AND_
> LIMITATIONS.md` §1, the service is re-derived to the SPEC identity. Growth /
> CAGR stays a standalone calculation (see `ALGO-002_get-cagr-calculation`
> below) — it is not this screen's primary service.

---

## Purpose

Run a "what-if WC + capital structure" simulation against a baseline and produce
the simulated ROE / WACC / FCFE plus a heatmap of the key sensitivity drivers and
a VN-language strategic recommendation. Implements `UC-CFO-041 (WC what-if)`
and `UC-CFO-042 (APV / capital structure)` in `domain/design.md`.

## Input

| Field | Type | Source | Validation |
|---|---|---|---|
| baselineDSO / baselineDPO | number (days) | BCTC (CFN/004 baseline) | > 0 |
| giaDinhDSO / giaDinhDPO | number (days) | slider (`GiaDinhDSO/DPO`) | ∈ baseline ± 30 |
| giaDinhTyLeVay | number (%) | slider (`GiaDinhTyLeVay`) | ∈ [0, 80] |
| baselineFCFE | number (VND) | BCTC period | required for FCFE simulation |
| waccParams | object | CFN/101 (Rf, β, MRP, Rd, T) — **FRM-owned** (D-04) | required; referenced, not re-computed |
| apvScenario | enum | user (`ScenarioId`) | `WC_WHATIF` / `CAPITAL_STRUCTURE` |

## Calculation card (8 attributes)

| Attribute | Value |
|---|---|
| **Formula** | ΔNWC = ΔDSO×(Revenue/365) − ΔDPO×(COGS/365) · FCFE_mới = FCFE_baseline − ΔNWC · WACC_mới = E/V·Re + D/V·Rd·(1−T) · APV = V_unlevered + V_tax_shield (design.md §Key Calculations) |
| **Inputs** | DSO/DPO baseline + new (`giaDinh`), `giaDinhTyLeVay`, `baselineFCFE`, Revenue/COGS (BCTC), WACC params from CFN/101 |
| **Dependencies** | WACC params ← CFN/101 (FRM formula-config reference, D-04) · baseline BCTC ← DAT |
| **Unit** | DSO/DPO: days · tyLeVay: % · FCFE/APV: VND · heatmap: ROE per cell (%) |
| **Period** | ANNUAL (single period what-if, over a 3×3 DSO×DPO heatmap ±10%) |
| **Output** | `StrategySimulation { roeMoPhong, waccMoPhong, fcfeMoPhong, heatmap[], apv, suggestionVN }` |
| **Validation** | slider domains per design.md (§Slider Limits) · missing BCTC baseline → no simulation (UNRESOLVED) |
| **Provenance** | CAPM Re — `BR-02-benninga5-CAPM-001` (Benninga 5th p111, DIRECTLY_VERIFIED) · WACC — `BR-02-benninga5-WACC-001` (p109) · FCFE/DeltaNWC simulation — `DERIVED / FINANCIAL_REFERENCE` (standard what-if, no book formula) · APV tax shield — `DERIVED / FINANCIAL_REFERENCE` · heatmap ±10% — `FINANCIAL_REFERENCE` |

## Output

```typescript
interface HeatmapCell { dso: number; dpo: number; roe: number | null }

interface StrategySimulation {
    roeMoPhong: number | null      // ROI after new WC + capital structure
    waccMoPhong: number | null
    fcfeMoPhong: number | null
    heatmap: HeatmapCell[]          // 3×3 DSO × DPO grid
    apv: number | null              // capital-structure scenario only
    suggestionVN: string            // e.g. "Tăng DPO +15 ngày → cải thiện FCFE"
}
```

## Algorithm

```
FUNCTION simulateStrategy(input): StrategySimulation

1. VALIDATE sliders within design.md limits (DSO/DPO baseline ± 30, tyLeVay [0,80]).

2. WORKING-CAPITAL WHAT-IF (UC-CFO-041):
   2a. ΔNWC = (giaDinhDSO − baselineDSO) × (Revenue/365)
              − (giaDinhDPO − baselineDPO) × (COGS/365)
   2b. fcfeMoPhong = baselineFCFE − ΔNWC

3. CAPITAL-STRUCTURE WHAT-IF (UC-CFO-042) when apvScenario = CAPITAL_STRUCTURE:
   3a. E/V = 1 − giaDinhTyLeVay; D/V = giaDinhTyLeVay
   3b. Re = Rf + β×MRP (CAPM, CFN/101 params)
   3c. waccMoPhong = E/V×Re + D/V×Rd×(1−T)
   3d. APV = V_unlevered + V_tax_shield
         V_unlevered = Σ FCFF_t/(1+r_unlevered)^t
         V_tax_shield = Σ (T×D_t×r_d)/(1+r_d)^t

4. ROE_mới ≈ (EBIT/VCSH)×(1−T) − (D/VCSH)×(Rd×(1−T) − Rp)   (design.md §WC Sim)

5. HEATMAP (sensitivity): DSO ∈ [base×0.9, base×1.1] × DPO ∈ [base×0.9, base×1.1]
   → recompute ROE_mới per cell (3×3)

6. SUGGESTION (VN): e.g.
   6a. fcfeMoPhong > baselineFCFE → "Cải thiện FCFE"
   6b. waccMoPhong < baselineWACC → "Giảm chi phí vốn"
   6c. else → "Giữ nguyên cơ cấu hiện tại"

7. RETURN StrategySimulation { roeMoPhong, waccMoPhong, fcfeMoPhong,
                                heatmap, apv, suggestionVN }
```

## Edge Cases

| Case | Handling |
|---|---|
| BCTC baseline missing | roeMoPhong / waccMoPhong = null; heatmap cells = null (no fabricated baseline) |
| apvScenario = WC_WHATIF | apv = null (not computed) |
| WACC params from CFN/101 unavailable | waccMoPhong = null, heatmap = null |
| ΔNWC = 0 | fcfeMoPhong = baselineFCFE (no change) |

## Invariants

```
INV-001: FCFE_mới = FCFE_baseline − ΔNWC (exact, no rounding loss)
INV-002: E/V + D/V = 1 (always)
INV-003: heatmap cell ROE uses the same ROE_mới formula across the 3×3 grid
INV-004: APV is computed ONLY for the CAPITAL_STRUCTURE scenario, null otherwise
INV-005: WACC params are referenced from CFN/101, never re-derived in CFN/004 (D-04)
```

## Data Lineage

```
Input:  CFN-004 sliders + BCTC baseline + CFN/101 WACC params
Source: DAT BCTC datasets + CFN/101 (FRM-owned WACC formula-config, D-04)
Output: StrategySimulation → CFN-004 KPI cards + heatmap + suggestion panel
```

## Book Evidence Trace

- **CAPM Re = Rf + β×(Rm − Rf)** — `BR-02-benninga5-CAPM-001` (Benninga 5th p111,
  DIRECTLY_VERIFIED). **MATCH.**
- **WACC = E/V×Re + D/V×Rd×(1−T)** — `BR-02-benninga5-WACC-001` (p109). **MATCH.**
- **FCFE = FCFE_baseline − ΔNWC** (working-capital simulation) and
  **APV tax-shield** (V_unlevered + V_tax_shield) — standard corporate-finance
  textbook; **no dedicated book record in the Finora KB** → `DERIVED /
  FINANCIAL_REFERENCE`, do-not-trace (precedent `CCC-NOEVID-001`).
- **±10% DSO×DPO heatmap** — sensitivity-grid method; `FINANCIAL_REFERENCE`
  (no formula, structural presentation rule). **No invented citations.**
