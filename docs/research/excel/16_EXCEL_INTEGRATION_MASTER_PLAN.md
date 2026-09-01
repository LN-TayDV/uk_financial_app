# 16 — Excel Integration Master Plan

This is the synthesis document — it does not introduce new findings, it consolidates documents
01-15 into one decision-ready plan. **This document is a proposal for future work only. Nothing in
it has been implemented, and per the task's ground rules, implementation requires the user's
explicit sign-off in a separate turn — this audit stops here.**

## 1. What was actually found (one paragraph)

The workbook is a generic tech-hardware-startup 3-statement financial model (not the
resort/hospitality model an earlier pass mistakenly inferred from dead `#REF!` defined names — see
`01_WORKBOOK_INVENTORY.md` §1). Every financially meaningful capability in it — 3-statement
linkage, 6 ratio-analysis formulas, NPV/DCF valuation, a build-up-method discount rate, venture
cap-table dilution, headcount-driven cost buildup, and unit-based revenue forecasting — **already
has a home somewhere in the 72-screen app**: either the CBM module, which is already a direct
extraction of this exact workbook (`11_EXCEL_TO_SCREEN_MAPPING.md`), or the pre-existing Formula
Registry / CFO / APAR modules, which are already richer than the workbook in every dimension
checked (`10_KPI_REGISTRY.md`).

## 2. What is NOT proposed

- **No new screens.** `11_EXCEL_TO_SCREEN_MAPPING.md` shows zero capabilities without an existing
  owner.
- **No re-platforming of CBM.** The frontend-only, bundle-driven architecture
  (`13_DOMAIN_ARCHITECTURE.md`) is a real gap (#2 in `12_GAP_ANALYSIS.md`) but building a full
  `func.dom.cbm` backend domain is P4 — large, and only worth it if the product direction is "CBM
  becomes a general live-modeling tool," a decision outside this audit's scope.
- **No replacement of the app's own richer tooling** (DuPont, Altman Z, WACC/CAPM, Monte Carlo DCF,
  M&A synergy analysis) with the workbook's simpler equivalents — the app's existing capability is
  a strict superset everywhere it overlaps.

## 3. What IS proposed, in priority order (full detail in `14_IMPLEMENTATION_PRIORITY.md`)

| Priority | Item | One-line rationale |
|---|---|---|
| P0 | Route `cbm/005/a`'s 6 ratios through the existing Formula Registry evaluate API | Eliminates a silent-drift risk between two copies of the same numbers |
| P0 | Backfill labels for the 162 frozen assumption cells | Mechanical, unblocks everything below it |
| P1 | Complete CBM's own Wave 13 (remaining STAFF depts + multi-year CF/BS) | Already the team's own next planned step, not a new initiative |
| P1 | Add a build-up-discount-rate formula to the Registry; connect `cbm/101/a`'s table to `cfo/011/a`'s existing UI | Closes the clearest LINK gap — one screen has the UI, the other has the data |
| P2 | Add cap-table dilution formulas to the Registry; wire into `cfo/011/a`'s dilution chart | Real gap, needs a product decision on scope (venture-style math in an SME/macro app) |
| P2 | Decide CBM005 vs. CFO003 as the app's one valuation surface | Avoids maintaining two divergent-quality DCF UIs |
| P3 | Verify 21-chart rendering fidelity; add per-cell provenance to `cbm/001/a` | Polish/QA, not blocking |
| P4 | Real `func.dom.cbm` backend; multi-workbook import support | Large, needs explicit product buy-in |
| P5 | Milestone/Gantt screen for `FIN-M-SCHEDULE_DB` | Explicitly not recommended — out of the app's finance-tool scope |

## 4. Reconciliation safety net before any implementation

Before any of the above is implemented, `15_RECONCILIATION_TEST_PLAN.md` provides 20 ready-to-use
golden test values (sourced from the workbook's own Excel-computed cached values, not re-derived)
and a 5-layer test structure that extends the app's own existing `parityReport()` mechanism in
`cbm-pilot-engine.ts` rather than inventing a new one. Any future engineering work on P0-P2 items
should be gated by this reconciliation plan, particularly since `FIN-BALANCE_CWS`'s balance identity
is only implicitly true in the source workbook (no explicit check formula — gap #11) and any live
extension needs its own explicit safety net.

## 5. Document index (this deliverable set)

| # | File | Contents |
|---|---|---|
| 01 | `01_WORKBOOK_INVENTORY.md` | 63-sheet inventory, defined names (14 of 16 confirmed dead), cross-sheet reference pattern |
| 02 | `02_SHEET_ANALYSIS.md` | Purpose/type/inputs/outputs/deps table for all 63 sheets |
| 03 | `03_FORMULA_REGISTRY.md` | Every distinct formula pattern in the 8 full-depth sheets, with plain-English business-rule translation |
| 04 | `04_INPUT_OUTPUT_REGISTRY.md` | Variable-level input/output catalog for the 8 full-depth sheets |
| 05 | `05_ASSUMPTION_REGISTRY.md` | Every hardcoded assumption found, plus corroboration from the app's own 180-cell extraction |
| 06 | `06_TABLE_REGISTRY.md` | Confirms zero native Excel Tables; catalogs the workbook's logical/virtual tables |
| 07 | `07_CHART_REGISTRY.md` | All 21 charts — type, title, series, source sheet |
| 08 | `08_BUSINESS_LOGIC_MAP.md` | Problem/input/output/dependency narrative per full-depth sheet |
| 09 | `09_DEPENDENCY_GRAPH.md` | Mermaid + edge-list cross-sheet dependency graph, incl. the one deliberate scenario loop |
| 10 | `10_KPI_REGISTRY.md` | Every KPI computed, cross-checked against the Formula Registry (7 of ~10 already canonical) |
| 11 | `11_EXCEL_TO_SCREEN_MAPPING.md` | Capability-by-capability mapping to the 72 screens — zero NEW screens justified |
| 12 | `12_GAP_ANALYSIS.md` | 20 gaps across 9 categories, with severity |
| 13 | `13_DOMAIN_ARCHITECTURE.md` | Current-state architecture diagram + target-state connection proposal |
| 14 | `14_IMPLEMENTATION_PRIORITY.md` | P0-P5 prioritized punch list |
| 15 | `15_RECONCILIATION_TEST_PLAN.md` | 20 golden test values + 5-layer test plan |
| 16 | `16_EXCEL_INTEGRATION_MASTER_PLAN.md` | This document |

## 6. Explicit stop point

Per the task's ground rules, this audit is **documentation only**. No application code, component,
route, API, or Formula Registry entry was written, edited, or modified to produce any of the 16
documents above. Proceeding to implement any P0-P5 item — including anything as small as the P0
label backfill — requires the user's explicit approval in a new turn; this deliverable set does not
constitute that approval and does not attempt "APPROVE EXCEL CBM INTEGRATION" follow-up work.
