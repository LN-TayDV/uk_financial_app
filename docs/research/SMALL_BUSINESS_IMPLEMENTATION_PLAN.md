# Small-Business Microeconomics — Implementation Plan (Phase 0)

**Status: RESEARCH — PLAN ONLY. NO CODE.** This document is the vertical-slice phase plan a later
phase will execute. It proposes phases and a concrete first slice; it does not implement anything,
per the task's explicit ground rules.

## Phase plan (A → H)

| Phase | Scope | Depends on | Screens (proposed Program IDs, per Screen Mapping doc) |
|---|---|---|---|
| **A — Settings** | Business identity, Product/Material/Unit master data | Nothing (foundation) | `SBIZ001A` (business/unit settings), `SBIZ002A` (material/product/recipe master) |
| **B — Input** | Fixed/variable cost entry, Sales entry, Production entry | A | `SBIZ003A` (cost lines), `SBIZ004A` (sales entry), `SBIZ005A` (production entry) |
| **C — Display** | Product-cost dashboard, Business P&L | A, B (needs real cost/sales rows to show) | `SBIZ006A`, `SBIZ007A` |
| **D — Calculation** | Unit economics, break-even, marginal analysis | A, B, C; Formula Registry additions (Formula Model doc) | `SBIZ008A`, `SBIZ009A`, `SBIZ014A` |
| **E — Scenario** | Price analysis/scenario, what-if engine | D (needs real formulas to sweep) | `SBIZ010A`, `SBIZ015A` |
| **F — Optimization** | Profit maximization, cost minimization, resource allocation | D; `scipy.optimize` wiring (Optimization doc) | `SBIZ011A`, `SBIZ012A`, `SBIZ013A` |
| **G — Risk/Decision** | Sensitivity/stress testing, decision synthesis screen | E, F | `SBIZ016A`, `SBIZ017A` |
| **H — Time-series** | Trend analysis over accumulated sales/cost history | B (needs months of real transactional data — explicitly gated, Screen Mapping doc marks this NOT_APPLICABLE for Phase 0) | `SBIZ018A` (reserved) |

This ordering follows the dependency reality found in this research pass, not an arbitrary sequence:
Phase D's calculation screens are cheap to build **before** C's dashboards are fully polished only
because the underlying formulas (`#137/#138/#139/#396`) already exist and are callable today
(Formula Model doc) — but they have nothing real to compute *from* until B's entry screens produce
real cost/sales rows, so B genuinely gates D in practice even though the formula plumbing itself does
not.

## Concrete, evidence-grounded first-slice recommendation

**Recommend starting with a narrow vertical slice spanning A + B + D for a single capability —
break-even analysis for one product — rather than building out all of Phase A first.** Reasoning,
grounded in what this pass actually found:

1. **The calculation risk is already retired.** `#137` (`breakEvenQuantity`), `#138`
   (`contributionMargin`), `#139` (`accountingBreakEvenQuantity`) are registered, dispatched
   (`formula_evaluate_phase2.py:265-276`), and callable through the real `ajax()` mechanism
   (`finance-formula-api.ts`) with **zero backend change**. Starting here means the first slice
   proves the full stack (entry → persistence → formula call → display) without also having to design
   and land new Python formula code in the same slice.
2. **The entry surface can be minimal.** A break-even slice needs exactly three numbers per product —
   fixed cost, price, variable cost — which is a much smaller Phase-B surface than the full
   Material/Recipe/BOM model (Domain Model doc). This avoids over-building the domain model before
   any screen has proven the pattern end-to-end.
3. **The `data/005/a` posture is the right one to copy for this slice, explicitly.** Its own header
   comment — *"Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Toàn bộ dữ liệu là mock
   hard-code"* (`data005.a.vm.ts:1-6`) — is a real, currently-shipping precedent for exactly this
   situation: a brand-new domain module's first screen, before any backend/DB exists for it, with
   data explicitly and visibly marked as mock (not silently faked as real). The first small-business
   slice should do the same: a settings screen for one product's FC/price/VC (Phase A, minimal), a
   break-even display screen (Phase D) calling the **already-real** formula endpoints, with
   entry-side persistence starting as `localStorage` (following the CBM-101 precedent,
   `cbm-assumptions-bridge.ts`) rather than blocking the slice on designing a new Django Ninja
   router + eventual DB model.
4. **Files to reuse/extend, named concretely**: scaffold the new screen pair via
   `uk.vue/src/main/webapp/build/cli/scaffold-screen.cjs` (the project's own generator,
   architecture doc §4) rather than hand-authoring the `@Bean`/`ScreenModel` boilerplate; use
   `TableChartModal.vue` as-is for the break-even chart (table‖chart, per LAW.md's non-negotiable
   pairing rule); use `cbm-kpi-strip.vue`'s shape (not the file itself — it's CBM-local, but its
   `{label, cell, hint}` prop shape is trivially portable) for the CM/break-even KPI row; call
   `#137`/`#138` via the same `ajax(webAppId, path, body)` pattern
   (`uk.vue/src/main/webapp/vue-ui/src/request/ajax.ts:76-145`) `finance-formula-api.ts` already
   demonstrates.
5. **Explicitly deferred out of this first slice**: Material/Recipe/BOM (only needed once
   product-cost is derived from ingredients rather than entered directly as a lump VC per unit),
   Scenario/Optimization/Risk (Phases E-G, needs D proven first), and Time-series (Phase H,
   explicitly gated on real accumulated data per the Screen Mapping doc).

## What must NOT be assumed going into later phases

- **No DB exists for this data today** (architecture doc §8) — Phase A/B's first slice should not
  assume a Django model/migration is available; either build one as part of Phase A (real scope
  item, not free) or explicitly start `localStorage`-backed (per the CBM/`data/005/a` precedent) and
  flag the migration to real persistence as a named follow-up, not silently deferred.
- **No versioning exists on the Formula Registry** (Formula Model doc) — if Phase D's new formula IDs
  (`VC(Q)`, `TC(Q)`, `MC`, etc.) need to change after Phase E/F screens depend on them, there is no
  existing safety net; treat early formula definitions as carefully reviewed before Phase E starts
  depending on them.
- **No LP library beyond `scipy.optimize`** (Optimization doc) — Phase F should not assume `PuLP`/
  `or-tools` are available; budget for `scipy.optimize.linprog`/`milp`'s rawer API, or budget for
  adding a dependency as an explicit, separately-justified decision.
- **No formal provenance taxonomy exists yet** (Data Provenance doc) — Phase A should introduce the
  minimal tagging from day one (per-value, not per-screen, following `AssumptionStatus`'s
  granularity) rather than retrofitting it after B/C/D have shipped untagged data.
