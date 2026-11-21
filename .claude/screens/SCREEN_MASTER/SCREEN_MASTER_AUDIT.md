# SCREEN MASTER AUDIT — P1 Summary (forensic, 2026-11-05)

> P1 = forensic audit only: **no UI edits, no deletions, no prototype regeneration, no
> `uk.fn` change, no commit.** All findings below are cross-linked to evidence files in
> `SCREEN_MASTER/`. Resume order: this file → registers → PROJECT_BASELINE.

## Headline
The prototype is **green but not financial-grade**: `vue-tsc` PASS + `vitest 1218/1218` PASS
(71 files) on `feat/apa-101-impl-improvements` @ `71a0f9a2`. But layout/component
composition is the weak layer, and the design SoTs (REGISTRY/MATRIX/LAYOUT) have **drifted
from the actual tree**.

## Top findings (by severity, evidence-linked)
1. **HIGH — No shared financial control kit.** 63/87 views hand-roll `<table>`, 49 use raw
   `<select>` as a combobox, 5 "matrix/heatmap" screens have **zero** ARIA grid/listbox/
   combobox semantics, and the shared `FinoraTable` is used by only 1 view. Every screen
   reinvents table/matrix/checkbox. → `audit/PROTOTYPE_FAILURE_ANALYSIS` F-B-01..05, F-E.
2. **HIGH — 12/17 contexts run ahead of their domain.** ACC ANL CAS CFN FRM ORD PFL SEC SET
   TAX TSX UID have SPEC+ALGO+HTML but **0 runtime DDD model** (only `ffr` is runtime-
   verified; s4 §8A.1). Screens render on mock; chain ends at design-intent. → `MISMATCH` M-09.
3. **HIGH — `ORD` semantic mismatch.** Screen "lệnh BUY/SELL" vs runtime `FinancialOrder` =
   "đơn vị tổ chức" (org unit). Two concepts share the name. Blocks ORD reconstruction. → M-01.
4. **HIGH — CFN 4-in-1 layout.** DuPont(001)/ROIC(002)/FCFF(003)/WACC(004) all forced into one
   `SDL-B Filter+Multi-result`; 4 distinct financial questions need 4 layouts. → M-06.
5. **MED — Registry/tree drift.** Disk has **18 contexts / 72 groups / 87 SPEC** vs MATRIX
   68 groups: **5 unregistered** (AUTH/001, DAT/007, DAT/200–202) + **1 missing** (SYS/107) +
   naming outlier `views/auth/index.vue`. → F-A-01..04.
6. **MED — Metric SoT duplicates.** cash-flow metrics in both ACC/001 & CAS/001 (D-01);
   formula-config in CFN/101–102 & FRM/101–102 (D-04); risk in ANL/001 & CAS/003 (D-05) —
   violates s4 §13/§14 single-definition.
7. **MED — Data/state.** ~60 screens MOCK (phantom live data); state machine missing
   (loading/loaded only); i18n not centralized (~70 private `t()`). → F-C.

## Deliverables produced (this P1)
| File | Content |
|---|---|
| `PROJECT_BASELINE.md` | git state, re-verified test/build baseline, reconciled counts, component census |
| `PROTOTYPE_INVENTORY.md` | authoritative 18-ctx / 72-group / 87-SPEC inventory + per-group completeness |
| `audit/PROTOTYPE_FAILURE_ANALYSIS.md` | root-cause A–G, layout/control-foreground |
| `audit/MISMATCH_REGISTER.md` | 11 domain↔screen↔runtime↔registry mismatches |
| `audit/DUPLICATE_OVERLAP_REGISTER.md` | 8 overlap pairs + cleared pairs |
| `SCREEN_DISPOSITION_MATRIX.md` | KEEP/REWORK/MERGE/SPLIT/DELETE/REVIEW per 72 groups + 5 decision gates |
| `SCREEN_RECONSTRUCTION_ROADMAP.md` | ordered next steps (P2→P9) with owners + stop gates |

## What P1 did NOT do (per directive)
No `uk.fn`/`uk.vue`/`uk.core` change · no file deleted · no prototype regenerated · no UI
edit · no registry file modified (REGISTRY/MATRIX/LAYOUT left stale by design — P1 records
the drift, a later resync task fixes it). No production promotion.

## Recommended next (user-gated)
See `SCREEN_RECONSTRUCTION_ROADMAP.md`. First unblocking decision is **gate 1 (M-01 ORD
semantics)** — it blocks the ORD reconstruction and is the cheapest to settle.
