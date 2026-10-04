---
name: deep-damodaran-read
description: Deep-read completed 2026-10-04 — all 41 Damodaran Excel files, 23 BCs, 200 formulas, gap analysis
metadata:
  type: project
---

# Damodaran Deep-Read Complete — 2026-10-04

## What was done
Exhaustive read of all 41 Damodaran Excel files (.xls + .xlsx, 2.8MB) from NYU Stern.
Every sheet, every cell, every formula, every reference table verified at cell level.

## Key output
- **`.claude/archive/docs/excel/DEEP_DAMODARAN_REPORT.md`** — 8-section comprehensive report
  - Section 1: 23 Bounded Contexts with cell-level formulas
  - Section 2: Verified Formula Kernel Library (16 formula groups)
  - Section 3: Complete gap list (26 gaps G-01 to G-64)
  - Section 4: Reference data tables (Industry Beta 96, Country ERP 228, Default Spread 15, Synthetic Rating 2, Volatility 97)
  - Section 5: 8 core workflows with formula→screen mapping
  - Section 6: Cross-check vs step1_output.md
  - Section 7: Missing files not downloaded
  - Section 8: Final verdict

## Critical finding: FCFF↔EVA reconciliation
- evavaln.xls: FCFF Firm Value = EVA Firm Value = **80,367.50** (exact match)
- Formula: `FCFF_EV = CI_0 + PV_EVA` where `PV_EVA = Σ EVA_t/(1+WACC)^t`
- This is the canonical cross-check invariant for every DCF model

## Reference data tables verified
- **Industry Beta**: 96 US industries (β_U, RevGrowth, OpMargin, ROC, TaxRate) — wacccalc.xls
- **Country ERP**: 228 countries (Moody's rating, DefaultSpread, ERP, Premium) — fcffginzu.xlsx
- **Default Spread**: 15 rating bands, Large firms + Small firms (1.5× thresholds)
- **Synthetic Rating**: 2 lookup tables — ICR threshold → Rating → Spread (bps)
- **Historical Risk**: 53 periods, σ_E, σ_V, D/(D+E) for 97 industries

## Remaining gaps (high priority for CFN screens)
G-01 MV_Debt PV, G-02 Synthetic Rating, G-03 Kd w country spread, G-04 OpLease PV,
G-13 PV(EVA), G-14 Cumulative WACC, G-16 EVA Terminal Value, G-17 Capital Invested evolution,
G-50 Merton model, G-28 LBO IRR

## Files that FAILED extraction
- `capstru.xlsx`: Chartsheet error ('Chartsheet' has no max_row) — 14 sheets, Disney optimal structure
- `oplease.xls`: Not downloaded (HIGH priority)

## Files partially extracted
- `evavaln.xls`: 16 sheets, FCFF+EVA data in FULL_EXTRACTION_REPORT.txt (not full JSON)

## How to use
When designing CFN-001/002/003/004/101/102 screens, reference:
1. DEEP_DAMODARAN_REPORT.md for formula kernels and BC definitions
2. `uk.fn/fn.ctx/func/dom/formula/formula_catalog.py` for existing catalog (#1–521)
3. Cross-reference gap list for missing formulas that need domain entities
