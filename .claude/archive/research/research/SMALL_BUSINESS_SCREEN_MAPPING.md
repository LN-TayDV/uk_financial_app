# Small-Business Microeconomics — Screen Mapping (Phase 0)

**Status: RESEARCH — NO CODE.** This is the primary deliverable of this research pass. It answers,
for every capability area in the brief, the central question: *does an existing screen/service/
registry already have semantic ownership of this — that should be EXTENDED — or is this genuinely
NEW?* Every "Existing Screen" cell below is a real file this pass opened or whose title/path was read
directly (via `grep -rn screenTitle` across every `*.vm.ts` in `cfo/apar/data/sys/cbm/cf`, cross-
checked against `programs.json`); nothing is inferred from a screen's name alone without checking
what it actually renders/computes.

## Full screen title inventory (grounding for the "Existing Screen" column below)

Read directly via `screenTitle` in every domain's `*.vm.ts` files this pass. Full list (path →
title): `cfo/001-011,101-104`, `apar/001-003,101`, `data/001-006(a/b),101-103`, `sys/101-106`,
`cbm/000-006,101`, `cf/001-004,101-103` — see
`SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` for the individual file:line citations already
established for `cfo`, `cbm`, `data`. None of these titles or their underlying VM logic concern
product/material cost, unit economics, break-even, or small-business decision support — confirmed by
title semantics (corporate ROE/Z-Score/WACC/AP-AR-aging/cash-flow/CAPEX topics) and, for the ones
opened in full this pass (`cbm101.a.vm.ts`, `data005.a.vm.ts`), by content.

## Capability mapping table

| Capability | Existing Screen (if any) | Decision | Reason | Input | Output | Backend | Formula | New Screen Required? | Program ID (proposed) |
|---|---|---|---|---|---|---|---|---|---|
| Business/product/material/unit settings | None. Closest analog: `sys/101/a` "Doanh nghiệp & chế độ BCTC" (business identity settings, corporate-entity scope, not product/material) | **NEW** | `sys/101/a` owns *corporate entity* identity (legal entity, reporting regime), not a product-catalog business profile; no product/material/unit concept anywhere in `sys/**` (titles read: 101-106, none mention product/material) | Business name, type, currency, unit conventions | Persisted Business/Product/Material/Unit master records | New (Ninja router under `fn.ctx`, pattern per `cbm_web_service.py`) | None (pure master data) | Yes | `SBIZ001A` (settings series `001`, following the `sys/cfo/cbm` 3-6-letter-prefix + zero-padded-number + `A` precedent, architecture doc §2) |
| Material master + Product master + Recipe/BOM entry | None found anywhere in `view/**` (Domain Model doc §"Method") | **NEW** | Confirmed absence, not oversight — searched all domains | Material rows (name/unit/cost), Product rows, BOM lines (product↔material qty) | Grid-based master data, `nts-grid`/`nts-t-grid` per R8 (`.claude/fn-uk-constitution.md:15`) | New | Cost aggregation via new `TC`/`AVC` formulas (Formula Model doc) once registered | Yes | `SBIZ002A` |
| Fixed-cost / variable-cost line-item entry | None. `data/005/a` "Giả định vận hành phục vụ dự báo" enters loan/recurring-expense assumptions for **cash-flow forecasting**, a different (corporate treasury) purpose, but is the single closest **pattern** precedent found | **NEW** (pattern reuse from `data/005/a`) | `data005.a.vm.ts:1-6` (read in full) is explicitly a from-scratch, no-backend, mock-hardcoded Phase-0 screen for a brand-new `data` domain module — its own header comment: *"Phase 0 — chưa có BE (module `data` mới, domain "new-logic"). Toàn bộ dữ liệu là mock hard-code theo field BA §2.1"* — this is the **exact same posture** a small-business Phase-0 module should take: real UI, explicit mock data, no backend yet, referencing a Business-Analysis doc (`data005.a.vm.ts`'s own comment cites `.claude/legacy/agents/projects/financial-app/screens/fn-data-005/business-analysis.md`). Reuse the *posture*, not the screen. | FC label/amount rows, VC label/per-unit-amount rows | Persisted cost-line records, tagged per `SMALL_BUSINESS_DATA_PROVENANCE.md` | New | Feeds `#137/#138/#139/#396` directly (Formula Model doc — already registered, zero backend change to call) | Yes | `SBIZ003A` |
| Sales entry (transactional) | None found as a standalone transactional-entry screen in any domain searched (`cf`, `cfo`, `apar`, `data` are all analysis/settings, not line-by-line sales capture) | **NEW** | No existing screen owns per-transaction sales capture anywhere in this repo | Product, qty, price, date, channel | Sales rows, grid entry (R8) | New | None directly (feeds derived TR/π) | Yes | `SBIZ004A` |
| Production/batch entry | None found | **NEW** | Same as above | Product, qty, date, materials consumed | Production batch rows | New | Feeds material-consumption reconciliation | Yes | `SBIZ005A` |
| Product-cost dashboard (per-product AFC/AVC/ATC) | None. Nearest *shape* precedent: `cbm-kpi-strip.vue` (KPI row) + `TableChartModal.vue` (table‖chart pair) | **NEW**, built from EXTEND-able components | No existing screen computes per-product unit cost; the presentation components themselves (`cbm-kpi-strip.vue`, `TableChartModal.vue`) are directly reusable, not the screen | Product cost breakdown | KPI strip (unit cost, margin) + table‖chart of cost components | New | `AFC/AVC/ATC` (new, Formula Model doc) | Yes | `SBIZ006A` |
| Business P&L (small-business scale) | `cfo/004/a` "Buồng Chỉ huy Chiến lược" (strategic command-room dashboard) is the closest **corporate**-scale analog by role (top-level financial dashboard), not by content — not opened line-by-line this pass, flagged as title-level comparison only | **NEW** | Corporate P&L machinery (`cf/003/a` "Báo cáo Lưu chuyển Tiền tệ (B03)", statutory-statement scale) does not fit a single small-business owner's simpler P&L; reusing the *desk layout pattern* (Criteria B1 → KPI → table‖chart, LAW.md) is right, reusing the *screen* is not | Period selector | Revenue, COGS, Gross Margin, OpEx, Net Profit | New (or derived client-side from Sales+Cost entities) | `TR(Q)`, `TC(Q)`, `π(Q)` (new, Formula Model doc) | Yes | `SBIZ007A` |
| Unit economics (CM, CMR per product) | `#138 contributionMargin` **already registered and callable** (`FormulaCatalog`, Formula Model doc) — no existing **screen**, but the **formula** is EXTEND, not NEW | **EXTEND** (formula) / **NEW** (screen) | Formula Model doc: `#138` is exactly `price - variableCost`, callable today via `func/001/a`'s real `ajax()`-backed evaluate API (architecture doc §6) | Product price, unit variable cost | CM, CMR per product | Existing (`/ctx/func/formula` router) for the calc; new screen for UI | `#138` (existing), CMR (new, one-line) | Yes (screen), No (core formula) | `SBIZ008A` |
| Break-even analysis (units & revenue) | `#137/#139/#396` **already registered** — no existing screen | **EXTEND** (formula) / **NEW** (screen) | Formula Model doc: exact match to brief's break-even formulas, already dispatched (`formula_evaluate_phase2.py:265-276`) | FC, price, VC (or VC ratio) | Break-even units, break-even revenue | Existing formula call; new screen | `#137`, `#139`, `#396` (existing) | Yes (screen), No (formula) | `SBIZ009A` |
| Price analysis / price-scenario | Nearest precedent: `CapitalStructureScenarioEngine.debtCapitalScenarios` sweep shape (Scenario/Risk doc) — a **pattern**, not a **screen** | **NEW** (screen + domain formulas), **EXTEND-pattern** (scenario engine shape) | No pricing screen exists anywhere; the sweep-and-label pattern from `capital_structure_scenario_engine.py:60-87` is directly transferable | Candidate price points | Break-even/profit at each price point, table‖chart | New | Reuses break-even formulas per price point | Yes | `SBIZ010A` |
| Profit maximization | None. Not a formula-registry concern per se — see Optimization doc | **NEW** | Confirmed no LP/optimization screen or backend capability exists for this (Optimization doc: only `scipy.optimize`, used twice elsewhere, no dedicated screen) | Cost/price/demand structure | Optimal Q (closed-form or `scipy.optimize.minimize_scalar`) | New (`uk.fn/fn.ctx`, never `uk.core` — hard constraint, architecture doc "Cross-cutting flags") | New | Yes | `SBIZ011A` |
| Cost minimization | None | **NEW** | Same as above; degenerates to trivial per-line supplier-min unless substitutable inputs exist (Optimization doc) | Material/supplier options | Minimum-cost sourcing choice | New | New (or none, if trivial) | Yes | `SBIZ012A` |
| Resource / product-mix allocation | None. Closest algorithmic precedent: `scipy.optimize` already live in `optimize_frontier.py`/`nls_engine.py` (Optimization doc) | **NEW** | Confirmed no LP-shaped screen exists; `scipy.optimize.linprog`/`milp` available with zero new dependency | Capacity/material constraints, per-product CM | Optimal product mix, total CM | New | New (LP via `scipy.optimize`) | Yes | `SBIZ013A` |
| Marginal analysis (MC/MR/marginal profit) | None; confirmed absent from `FormulaCatalog` by grep (Formula Model doc) | **NEW** | Zero matches for `marginalCost/marginalRevenue/marginalProfit` anywhere in `func/dom/formula/**/*.py` | Q, discrete cost/revenue points | MC/MR/marginal-profit series | Existing router, new formula IDs | New (discrete-difference, Formula Model doc) | Yes | `SBIZ014A` |
| Scenario engine (what-if) | `CapitalStructureScenarioEngine` (`#486-490`) is a **directly reusable pattern** (pure-function sweep/compare, Scenario/Risk doc); CBM's live/frozen bridge is a second, UI-layer precedent | **EXTEND-pattern** (not literal code reuse — different domain) | Both precedents are pure-function or overlay-only, non-destructive by construction — exactly what the brief requires; neither is product/cost-shaped, so the *engine* is new code following a *proven* shape | Baseline snapshot + override deltas | Labeled scenario results | New (`uk.fn/fn.ctx`) | Calls existing/new microeconomics formulas per scenario point | Yes | `SBIZ015A` |
| Risk analysis (sensitivity/stress) | `CapitalStructureScenarioEngine.ebitStressScenarios` — direct structural precedent (Scenario/Risk doc) | **EXTEND-pattern** | `ebitStressScenarios` (`capital_structure_scenario_engine.py:89-116`) is literally a stress-test sweep; same shape applies to volume/price/cost stress for a small business | Stress levels for key inputs | Break-even/profit at each stress level | New, same shape as above | Existing/new formulas, swept | Yes | `SBIZ016A` |
| Decision screen (synthesis / recommendation) | None. Nearest role-analog: `cfo/004/a` "Buồng Chỉ huy Chiến lược" (title-level only, not opened) | **NEW** | No existing screen synthesizes optimization + scenario + risk into a single recommendation view for any domain | Outputs of the above | Ranked recommendation, key sensitivities flagged | New | Aggregates existing/new formula outputs | Yes | `SBIZ017A` |
| Time-series (sales/cost trend over periods) | `cf/002/a` "Dự báo Dòng tiền" (cash-flow forecast) — corporate-scale time-series precedent, not opened line-by-line this pass; `FormulaModule` has no small-business time-series capability | **NOT_APPLICABLE for Phase 0** | Per the brief's own gating ("if data-mature enough") and per the Implementation Plan doc — no real transactional history exists yet (Sales/Production are themselves NEW, above), so a time-series screen has nothing to trend on until Phases B-C ship and accumulate data | — | — | — | — | Deferred, not "no" | `SBIZ018A` (reserved, not proposed for Phase 0/A) |

## Reusable infrastructure (EXTEND / REUSE), consolidated

These are not new screens but existing mechanisms the new screens above should build on directly,
each already verified in the architecture doc:

- **`FormulaCatalog` #137/#138/#139/#396** — break-even and contribution-margin math, callable today,
  zero backend change (Formula Model doc).
- **`func/001/a`'s `ajax()`-backed formula-evaluate API** (`finance-formula-api.ts:1-23`,
  architecture doc §6) — the real HTTP mechanism any new screen's formula calls should use.
- **`CapitalStructureScenarioEngine`'s pure-function sweep/compare shape** (`#486-490`) — pattern for
  the new scenario/stress-test engine (Scenario/Risk doc), not literal code reuse (wrong domain).
- **`TableChartModal.vue`** (`uk.vue/src/main/webapp/screen-runtime/src/dialog/TableChartModal.vue`,
  63 lines) — table‖chart pattern with its already-added `#picker` slot (architecture doc §12-15),
  directly reusable as-is for every analysis/scenario screen above.
- **`cbm-kpi-strip.vue`** (`view/cbm/cbm-kpi-strip.vue`, 55 lines) — directly reusable KPI-row
  component (pure presentational, `items: {label, cell, hint}[]`) for the product-cost dashboard and
  business P&L screens.
- **`NtsTabPanel.vue`** (`uk.vue/src/main/webapp/vue-ui/src/vue/controls/layout/NtsTabPanel.vue:1-40`)
  — `dataSource: TabModel[]`, `direction: 'horizontal'|'vertical'|'vertical-link'` (default
  `horizontal`) — the vertical variant is what LAW.md mandates for analysis screens
  (architecture doc §19); directly reusable for any multi-group analysis screen in this module (e.g.
  switching between per-product cost breakdowns).
- **`NtsGrid.vue`/`NtsTGrid.vue`** (`uk.vue/src/main/webapp/vue-ui/src/vue/grid/NtsGrid.vue`,
  `.../tgrid/NtsTGrid.vue`) — the grid components R8 (`fn-uk-constitution.md:15`) mandates for every
  master-data/transactional list (Material, Product, Sales, Production entry screens above).
- **`AssumptionStatus`-style provenance tagging** (`cbm101.a.vm.ts:23`) — pattern basis for
  `SMALL_BUSINESS_DATA_PROVENANCE.md`'s taxonomy on every new entity.
- **`data/005/a`'s "Phase 0, no BE, explicit mock data, cites a BA doc" posture**
  (`data005.a.vm.ts:1-6`) — the honest, proven way to ship this module's first slice before a real
  backend/DB exists, rather than either blocking on backend work or silently faking real data.
- **`registerOnly: true` sub-screens** (`data/002/b` et al., architecture doc §3) — pattern for any
  "Import sales CSV" / "Import purchase history" screen this module eventually needs, without
  requiring its own top-level Program ID.

## Program ID scheme proposal

No naming-authority doc was found specifying how to pick a new domain prefix (architecture doc §2).
Proposing **`SBIZ`** (4 letters, distinct from all 11 existing prefixes: `FUNC, CF, SYS, DATA, GOV,
FORM, HOME, CFO, CBM, APAR, DEMO`), following the exact precedent shape: `SBIZ00N A` for the settings/
core screens (`001-00N`, mirroring `CFO001-011`'s numbering room), `SBIZ1NN A` reserved for a future
second settings series if needed (mirroring `CFO101-104`/`CBM101`/`DATA101-103`'s precedent of
`1xx` = assumption/settings-series numbers). This is a proposal for a later phase's registration step
— **not executed in this research-only phase**, per the task's explicit ground rule against touching
`programs.json`.
