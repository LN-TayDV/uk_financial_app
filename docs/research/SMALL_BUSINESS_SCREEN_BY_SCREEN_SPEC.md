# Small-Business Microeconomics — Screen-by-Screen Specification (Phase 0)

> **CORRECTION — 2026-09-01, added after this document was written.** The research pass below read
> `sbiz009.a.vm.ts` (the real G01 screen) as lacking `currentQuantity`, `marginOfSafety`,
> `unitsAboveBreakEven`, a `PROFITABLE/AT_BREAK_EVEN/LOSS/INVALID` status, and a labeled
> "NO ECONOMIC BREAK-EVEN" state — and on that basis proposed **G02 as a separate NEW screen
> (`SBIZ018A`)** to add them. **That gap was closed the same day, concurrently with this research
> pass, directly inside G01 (`sbiz/009/a`)** — not as a separate screen. `sbiz009.a.vm.ts` now has all
> of the above: `currentQuantity` ref, `breakEvenStatusOf()` (pure, unit-tested), the full
> `PROFITABLE/AT_BREAK_EVEN/LOSS/INVALID` status enum, `marginOfSafety`/`unitsAboveBreakEven` fields,
> and an `INVALID` short-circuit that skips `#137`/`#396` entirely and shows a labeled
> "KHÔNG CÓ ĐIỂM HÒA VỐN KINH TẾ" (no economic break-even) reason when price ≤ variable cost — live-
> verified in both the normal and edge case. See `docs/research/SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md`
> and `docs/research/daily/DAILY_2026-09-01.md` for the verified detail.
>
> **Every reference to "G02" below (as a distinct outstanding screen, `SBIZ018A`, or an
> unmerged-into-G01 gap) is stale.** Treat G01's entry as covering G02's full scope already merged in
> — **do not build a separate `SBIZ018A` for this capability.** The rest of this document's other 36
> screens were not affected by this correction and should still be read as originally written.

**Status: RESEARCH / SPECIFICATION — NO CODE, NO `programs.json` EDITS.** This document specifies all
~37 screens named in the brief's groups A–O, one entry per screen, at the field-level detail the brief
requested. It is the finer-grained successor to `SMALL_BUSINESS_SCREEN_MAPPING.md`'s 18-capability
table, not a replacement for it — every verdict below is checked against that table's verdict and
against the other 7 companion docs, and every place where the finer 37-screen grain changes a verdict
is called out explicitly rather than silently copied.

**Grounding rule followed throughout**: every factual claim about existing code cites either one of
the 8 companion docs (shorthand below) or a file:line this pass re-read directly. Every forward-looking
design statement (anything about a screen that doesn't exist yet) is marked `(proposed, no code)` and
is not asserted as fact.

## Companion-doc shorthand used below

| Shorthand | Document |
|---|---|
| `[ARCH]` | `SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` |
| `[DOMAIN]` | `SMALL_BUSINESS_DOMAIN_MODEL.md` |
| `[SCREENMAP]` | `SMALL_BUSINESS_SCREEN_MAPPING.md` |
| `[FORMULA]` | `SMALL_BUSINESS_FORMULA_MODEL.md` |
| `[OPT]` | `SMALL_BUSINESS_OPTIMIZATION_MODEL.md` |
| `[SCENRISK]` | `SMALL_BUSINESS_SCENARIO_RISK_MODEL.md` |
| `[PROV]` | `SMALL_BUSINESS_DATA_PROVENANCE.md` |
| `[PLAN]` | `SMALL_BUSINESS_IMPLEMENTATION_PLAN.md` |

All eight live in `docs/research/`.

---

## 0. What is real today — re-verified this pass, not re-derived

Two screens exist, are registered, and run live. Re-read directly this pass (not re-taken from the
companion docs, which predate this implementation):

- **`SBIZ001A`** — `programs.json:303-308` (`path: "sbiz/001/a"`), screen title `'SBIZ — Sản phẩm & chi
  phí'` (`view/sbiz/001/a/sbiz001.a.vm.ts:26`), bean screen id `SBIZ001_A` (`view/sbiz/001/a/index.vue:5`,
  `getModel('SBIZ001_A')`). `SbizProduct` type = `{id, name, fixedCost, price, variableCost,
  provenance: {name, fixedCost, price, variableCost}}` (`view/sbiz/sbiz-products.ts:20-32`) — **no**
  `code`, `category`, `active`, or `unit` field exists. Persistence is `localStorage`
  (`STORAGE_KEY = 'sbiz001.products.v1'`, `sbiz-products.ts:34`, `loadProducts`/`saveProducts`
  `:66-85`). Provenance is per-field `'SEED_DEMO' | 'USER_OBSERVED'` (`sbiz-products.ts:18`), flipping
  to `USER_OBSERVED` the instant a field is edited (`sbiz001.a.vm.ts:113`, `p.provenance[field] =
  'USER_OBSERVED'`). One seed row ships (`sbiz-products.ts:39-50`, "Bún chả cá"). UI is an editable
  `nts-t-grid` (`createTGridOptions`, `sbiz001.a.vm.ts:37-92`) plus `Thêm sản phẩm`/row-delete actions
  (`sbiz001.a.vm.ts:117-127`, `index.vue:23`) — no validation beyond `Number.isFinite` on numeric edits
  (`sbiz001.a.vm.ts:110`), no empty/loading/error states (grid always renders; no async calls at all).
- **`SBIZ009A`** — `programs.json:309-314` (`path: "sbiz/009/a"`), title `'SBIZ — Điểm hòa vốn'`
  (`sbiz009.a.vm.ts:23`), bean id `SBIZ009_A` (`index.vue:6`). Combo box picks a product from the
  **same** `loadProducts()` store (`sbiz009.a.vm.ts:18,36,97`) — confirming shared master data across
  the two screens, not a duplicate copy. `calculate()` (`sbiz009.a.vm.ts:110-152`) is **button-triggered
  only** (`index.vue:22-27`, `@click="() => vm.calculate()"`, disabled while `!vm.selectedProduct ||
  vm.loading`), never runs on `mount()` (`mount()` only reloads products and default-selects one,
  `sbiz009.a.vm.ts:96-99` — no `calculate()` call). It issues three real HTTP calls via
  `postFormulaEvaluate` (`finance-formula-api.ts:101-109`, POSTs to `ctx/func/formula/evaluate` on
  webAppId `'fn'`, which resolves to the real Django Ninja route per `[ARCH]` §6-7): `#138`
  (`sbiz009.a.vm.ts:117-120`), `#137` (`:121-124`), then `#396` (`:132-135`, using
  `variableCostRatio = 1 - cmr` computed client-side from `#138`'s result, `:131`). Result type
  `BreakEvenResult = {productId, cmPerUnit, cmr, breakEvenUnits, breakEvenRevenue}`
  (`sbiz009.a.vm.ts:26-32`) — **no `currentQuantity`, no `unitsAboveBreakEven`, no `marginOfSafety`, no
  `status` (`PROFITABLE|AT_BREAK_EVEN|LOSS|INVALID`) field anywhere in this type.** The chart
  (`chartOption`, `:62-91`) guards against a non-finite/non-positive `breakEvenUnits` by returning `{}`
  (`:65`, `if (!p || !r || !Number.isFinite(r.breakEvenUnits) || r.breakEvenUnits <= 0) return {}`) —
  this is a real, working edge-case guard, but it is a **chart-render guard**, not a labeled
  `NO ECONOMIC BREAK-EVEN` state surfaced anywhere in the UI (no such string exists in `index.vue`). The
  `DERIVED` label the user sees (`index.vue:37`, *"Kết quả tính toán (DERIVED — Formula Evaluate
  #137/#138/#396...)"*) is a **hardcoded UI string**, not a queryable field on `BreakEvenResult` — i.e.
  the result carries no data-level provenance tag, only a screen-level caption. Loading state is a real
  `ref<boolean>` (`loading`, `:38`) disabling the calculate button; error state is a real `ref<string>`
  (`errorMessage`, `:39`, populated at `:127,137,148`) rendered conditionally (`index.vue:30`); empty
  state is a real conditional (`index.vue:52-54`, shown when `!vm.result && !vm.errorMessage`). Chart
  opens via `TableChartModal` (`index.vue:44-50`, `v-model="vm.chartModalOpen"`), fed the exact same
  `vm.chartOption` the KPI/table branch computes from — not a second, hardcoded dataset. Both screens
  cross-navigate (`navigateToScreenId('SBIZ009_A')` from 001, `navigateToScreenId('SBIZ001_A')` from
  009 — `sbiz001.a/index.vue:26`, `sbiz009.a/index.vue:59`).
- Shared files re-confirmed: `view/sbiz/sbiz-products.ts` (product store, above), `view/sbiz/sbiz-kpi-strip.vue`
  (55 lines, `{label, cell, hint}` prop shape, same shape as CBM's but a standalone SBIZ-local file per
  its own header comment, lines 1-10), `view/sbiz/sbiz-format.ts` (imported by `sbiz009.a.vm.ts:19` for
  `fmtMoney/fmtPct/fmtUnits` — not opened line-by-line this pass, used only via its exported signatures
  already visible at call sites).

This section is the factual baseline the A03 and G01 entries below are graded against.

---

## 1. Program ID numbering — how the 37 screens map onto the `SBIZxxxA` scheme

`[ARCH]` §2 and `[SCREENMAP]`'s closing section establish the precedent: 4-letter domain prefix +
zero-padded 3-digit number + trailing variant letter `A`, main series `00N` for core screens, `1NN`
reserved for a second settings/assumption series (mirroring `CFO101-104`/`CBM101`/`DATA101-103`).
`[SCREENMAP]` proposed a **coarser 18-row** capability table and numbered it `SBIZ001A`–`SBIZ018A`
1:1 against those 18 rows. Two of those numbers are no longer proposals — they are live code:
**`SBIZ001A` is real and is A03 (Product Master), not `[SCREENMAP]`'s original broader "business/
product/material/unit settings" row**, and **`SBIZ009A` is real and is exactly G01 (Break-Even
Analysis)**, matching `[SCREENMAP]`'s row 1:1.

Because the brief's 37-screen grain is roughly 2x `[SCREENMAP]`'s 18 rows (several old rows split into
2-4 finer screens — see the per-group notes below), a straight reuse of `[SCREENMAP]`'s numbering
would collide (e.g. old `SBIZ006A` "product-cost dashboard" and old `SBIZ008A` "unit economics" are
two *different* old rows that both land in group E here — no collision there, but old `SBIZ003A`
"fixed/variable cost entry" was **one** row and splits into **C01 + C02 + C03** here — three screens
competing for one old number). Resolution used below: **the two already-shipped IDs keep their exact
real numbers** (`SBIZ001A` = A03, `SBIZ009A` = G01); every other screen gets the next unused number in
brief order (A→O, within-group left-to-right), skipping `001` and `009`. This is an explicit,
documented renumbering relative to `[SCREENMAP]`'s proposal — not a silent contradiction of it — driven
entirely by the fact that real code now occupies two of those 18 numbers at a different grain than the
old table assumed.

| # | Screen | Program ID | Route |
|---|---|---|---|
| 1 | A01 Business Profile & Currency/Unit Settings | `SBIZ002A` | `sbiz/002/a` |
| 2 | A02 Unit of Measure & Category Settings | `SBIZ003A` | `sbiz/003/a` |
| 3 | **A03 Product Master** | **`SBIZ001A`** (real) | `sbiz/001/a` (real) |
| 4 | A04 Material Master | `SBIZ004A` | `sbiz/004/a` |
| 5 | A05 Supplier / Channel Settings | `SBIZ005A` | `sbiz/005/a` |
| 6 | B01 Recipe (BOM) Entry | `SBIZ006A` | `sbiz/006/a` |
| 7 | B02 BOM Cost Rollup | `SBIZ007A` | `sbiz/007/a` |
| 8 | C01 Fixed-Cost Line-Item Entry | `SBIZ008A` | `sbiz/008/a` |
| 9 | C02 Variable-Cost Line-Item Entry | `SBIZ010A` | `sbiz/010/a` |
| 10 | C03 Cost Structure Summary | `SBIZ011A` | `sbiz/011/a` |
| 11 | D01 Sales Transaction Entry | `SBIZ012A` | `sbiz/012/a` |
| 12 | D02 Production/Batch Entry | `SBIZ013A` | `sbiz/013/a` |
| 13 | E01 Unit Economics (CM/CMR) | `SBIZ014A` | `sbiz/014/a` |
| 14 | E02 Product Cost Dashboard (AFC/AVC/ATC) | `SBIZ015A` | `sbiz/015/a` |
| 15 | F01 Business P&L | `SBIZ016A` | `sbiz/016/a` |
| 16 | F02 P&L by Product/Channel | `SBIZ017A` | `sbiz/017/a` |
| 17 | **G01 Break-Even Analysis** | **`SBIZ009A`** (real) | `sbiz/009/a` (real) |
| 18 | G02 Break-Even Detail (MoS/status/multi-product) | `SBIZ018A` | `sbiz/018/a` |
| 19 | H01 Marginal Cost/Revenue Analysis | `SBIZ019A` | `sbiz/019/a` |
| 20 | H02 Marginal Profit & Q* Indicator | `SBIZ020A` | `sbiz/020/a` |
| 21 | I01 Price-Point Analysis | `SBIZ021A` | `sbiz/021/a` |
| 22 | I02 Price Scenario Comparison | `SBIZ022A` | `sbiz/022/a` |
| 23 | J01 Demand Curve / Elasticity Input | `SBIZ023A` | `sbiz/023/a` |
| 24 | J02 Demand Sensitivity | `SBIZ024A` | `sbiz/024/a` |
| 25 | K01 Scenario Builder | `SBIZ025A` | `sbiz/025/a` |
| 26 | K02 Scenario Comparison/Results | `SBIZ026A` | `sbiz/026/a` |
| 27 | L01 Sensitivity Analysis | `SBIZ027A` | `sbiz/027/a` |
| 28 | L02 Stress Test | `SBIZ028A` | `sbiz/028/a` |
| 29 | M01 Profit Maximization | `SBIZ029A` | `sbiz/029/a` |
| 30 | M02 Cost Minimization | `SBIZ030A` | `sbiz/030/a` |
| 31 | M03 Resource/Product-Mix Allocation | `SBIZ031A` | `sbiz/031/a` |
| 32 | M04 Optimization Model Registry | `SBIZ032A` | `sbiz/032/a` |
| 33 | N01 Risk Flag Summary | `SBIZ033A` | `sbiz/033/a` |
| 34 | N02 Decision Synthesis | `SBIZ034A` | `sbiz/034/a` |
| 35 | O01 Sales/Cost Time-Series Trend | `SBIZ035A` (reserved) | `sbiz/035/a` |
| 36 | O02 Seasonality / Period Comparison | `SBIZ036A` (reserved) | `sbiz/036/a` |
| 37 | O03 Forecast | `SBIZ037A` (reserved) | `sbiz/037/a` |

Not executed: no edit to `programs.json` or any `@Bean` registration, per the task's ground rules.

---

## 2. Shared conventions referenced by every screen below (cited once, applied everywhere)

- **Screen shell**: `app-page-layout`, `#actions` teleported to `#functions-area`, `nts-grid*` for
  lists, `screenDialogService`/`ntsModal` for feedback, never raw `<table>`/`alert` — `[ARCH]` §4,
  citing `.claude/fn-uk-constitution.md:11-16` (R1/R2/R3/R6/R8) directly.
- **Desk layout**: Criteria B1 → optional card row → KPI/table‖chart (never toggled, never XOR) →
  `#actions`; analysis tabs vertical; max-width 1400px — `[ARCH]` §19, citing `.claude/LAW.md:17-30`
  directly.
- **Formula calls**: any scalar corporate-finance/microeconomics math must go through the Python
  `FormulaCatalog`/`evaluate` pipeline via `postFormulaEvaluate` (`finance-formula-api.ts:101-109`),
  never re-implemented in a `*.vm.ts` — `[ARCH]` §19 (`LAW.md:29`), confirmed as the real, working
  mechanism by `sbiz009.a.vm.ts:117-135` (§0 above).
- **Chart pattern**: `TableChartModal.vue` (63 lines), table‖chart always both present, modal opened by
  an explicit button, chart fed the same result the table shows — `[ARCH]` §12-15; confirmed live by
  `sbiz009.a.vm.ts`/`index.vue` (§0).
- **KPI strip**: `{label, cell, hint}` shape, `sbiz-kpi-strip.vue`/`cbm-kpi-strip.vue` — `[SCREENMAP]`
  "Reusable infrastructure"; confirmed live in `sbiz009.a.vm.ts:51-60`.
- **Persistence reality**: no DB models/migrations exist beyond Django's own (`[ARCH]` §8); every new
  master/transactional entity below is `(proposed, no code)` to start `localStorage`-backed, per
  `sbiz-products.ts`'s real precedent, with a named follow-up to a real Ninja router + DB model —
  `[PLAN]` "What must NOT be assumed."
- **Provenance**: taxonomy `USER_OBSERVED/SEED_DEMO/DERIVED/ESTIMATED/FORECAST/SCENARIO/ASSUMPTION/
  CONTRACTUAL` is proposed, not implemented repo-wide (`[PROV]`); the only two states actually shipped
  today are `SEED_DEMO`/`USER_OBSERVED`, per-field, on A03 (`sbiz-products.ts:18`, confirmed §0). Every
  screen below states which of the 8 states are realistically relevant to it; none beyond A03/G01's
  slice are implemented.
- **Validation**: hand-written imperative per-field checks in the VM's save handler, writing an
  `errorMessage` ref — `[ARCH]` §16, citing `sys/101/a/sys101.a.vm.ts:84-99`; server-side Ninja
  `ValidationError` → 422 already wired at the API layer (`[ARCH]` §16, `config/api.py:58-64`).
- **Scenario/stress engine shape**: pure-function sweep/compare taking baseline + overrides, returning
  labeled results, never mutating stored data — `[SCENRISK]`, citing
  `capital_structure_scenario_engine.py:32-168` directly (`evaluateAtDebt`, `debtCapitalScenarios`,
  `ebitStressScenarios`, `findMinimumWaccScenario`, `compareFinancingPlans`).
- **Optimization**: only `scipy.optimize` is installed (`scipy>=1.11`,
  `requirements-formula.txt:6`); no PuLP/or-tools/cvxpy anywhere (`[OPT]`); two live precedents
  (`optimize_frontier.py`'s `minimize`, `nls_engine.py`'s `curve_fit`) confirm the pattern is
  production-proven, not hypothetical.

---

## 3. Summary table (all 37 screens)

| ID | Screen | Existing/New | Decision | Program ID | Route | Input | Output | Backend | Formula | Chart | Dependencies |
|---|---|---|---|---|---|---|---|---|---|---|---|
| A01 | Business Profile & Currency/Unit Settings | New | NEW | SBIZ002A | sbiz/002/a | Name, type, currency, opened-date | Persisted business profile | None (localStorage, proposed) | None | No | Upstream: none. Downstream: all |
| A02 | Unit of Measure & Category Settings | New | NEW | SBIZ003A | sbiz/003/a | Unit list, category list | Persisted lookups | None | None | No | Up: A01. Down: A03,A04,D01,D02 |
| A03 | Product Master | **Existing (partial)** | **EXTEND** | SBIZ001A (real) | sbiz/001/a (real) | Name,FC,price,VC (+proposed Code/Category/Active/Unit) | Product rows, grid | None (localStorage, real) | None | No | Up: A01,A02. Down: E,F,G,H,I,M |
| A04 | Material Master | New | NEW | SBIZ004A | sbiz/004/a | Name, unit, unit cost | Material rows | None | None | No | Up: A02. Down: B01,B02 |
| A05 | Supplier / Channel Settings | New | NEW | SBIZ005A | sbiz/005/a | Supplier/channel name, terms | Supplier/channel rows | None | None | No | Up: none. Down: D01,M02 |
| B01 | Recipe (BOM) Entry | New | SPLIT+NEW | SBIZ006A | sbiz/006/a | Product, material lines, qty/unit | BOM rows | None | None | No | Up: A03,A04. Down: B02 |
| B02 | BOM Cost Rollup | New | SPLIT+NEW | SBIZ007A | sbiz/007/a | (from B01) | Computed unit VC per product | None | New (Σ qty×unitCost, trivial) | No | Up: B01. Down: A03(VC),C02 |
| C01 | Fixed-Cost Line-Item Entry | New | SPLIT+NEW | SBIZ008A | sbiz/008/a | FC label, amount, period | FC line rows | None | None | No | Up: A01. Down: C03,F,G |
| C02 | Variable-Cost Line-Item Entry | New | SPLIT+NEW | SBIZ010A | sbiz/010/a | VC label, per-unit amount | VC line rows | None | None | No | Up: A03,B02. Down: C03,F,G |
| C03 | Cost Structure Summary | New | NEW | SBIZ011A | sbiz/011/a | (from C01,C02) | TC(Q) by product | Evaluate API (once new IDs registered) | New: TC(Q)=FC+VC(Q) | table‖chart | Up: C01,C02. Down: F,G |
| D01 | Sales Transaction Entry | New | NEW | SBIZ012A | sbiz/012/a | Product,qty,price,date,channel | Sales rows | None | None | No | Up: A03,A05. Down: F,O01 |
| D02 | Production/Batch Entry | New | NEW | SBIZ013A | sbiz/013/a | Product,qty,date,materials consumed | Production rows | None | None | No | Up: A03,B01. Down: F,O01 |
| E01 | Unit Economics (CM/CMR) | New screen, existing formula | EXTEND(formula)/NEW(screen) | SBIZ014A | sbiz/014/a | Price, VC (from A03) | CM, CMR | Evaluate API, real (#138) | #138 existing; CMR new (trivial) | table‖chart | Up: A03. Down: G,H,I |
| E02 | Product Cost Dashboard (AFC/AVC/ATC) | New | NEW | SBIZ015A | sbiz/015/a | FC,VC,Q | AFC,AVC,ATC per product | Evaluate API (new IDs) | New: AFC,AVC,ATC | table‖chart | Up: A03,C03. Down: F |
| F01 | Business P&L | New | NEW | SBIZ016A | sbiz/016/a | Period, product mix, Q | Revenue,COGS,GM,OpEx,NP | Evaluate API (new IDs) | New: TR(Q),TC(Q),π(Q) | table‖chart | Up: C,D,E. Down: N02 |
| F02 | P&L by Product/Channel | New | SPLIT+NEW | SBIZ017A | sbiz/017/a | Period, product/channel filter | P&L sliced by segment | Evaluate API (new IDs) | Same as F01, segmented | table‖chart | Up: F01,D01. Down: N02 |
| G01 | Break-Even Analysis | **Existing (real)** | **REUSE/EXTEND** | SBIZ009A (real) | sbiz/009/a (real) | Product select | CM,CMR,BE units,BE revenue | Evaluate API, real (#137/#138/#396) | #137,#138,#396 existing | table‖chart, real | Up: A03. Down: G02,I,K,L,N |
| G02 | Break-Even Detail | New | SPLIT+NEW | SBIZ018A | sbiz/018/a | Current qty (new input) | Units above BE, MoS, status | Evaluate API (existing #137/#138/#396 + new MoS) | Existing + new: marginOfSafety | table‖chart | Up: G01,D01. Down: N |
| H01 | Marginal Cost/Revenue Analysis | New | SPLIT+NEW | SBIZ019A | sbiz/019/a | Adjacent Q points, cost/rev data | MC,MR series | Evaluate API (new IDs) | New: MC,MR (discrete) | table‖chart | Up: C03,F01. Down: H02,M01 |
| H02 | Marginal Profit & Q* Indicator | New | SPLIT+NEW | SBIZ020A | sbiz/020/a | (from H01) | Marginal profit, Q* flag | Evaluate API (new) + optimization (Q*) | New: marginal profit; Q* = optimization, not formula | table‖chart | Up: H01. Down: M01 |
| I01 | Price-Point Analysis | New screen, existing formula | EXTEND(formula)/NEW(screen) | SBIZ021A | sbiz/021/a | Candidate price points | BE/profit at each price | Evaluate API, real (#137/#138/#396 swept) | #137,#138,#396 existing, per point | table‖chart | Up: A03,G01. Down: I02,K |
| I02 | Price Scenario Comparison | New | SPLIT+NEW | SBIZ022A | sbiz/022/a | 2+ price scenarios | Side-by-side comparison | Evaluate API + new sweep engine | Same as I01 + compare pattern | table‖chart | Up: I01. Down: N02 |
| J01 | Demand Curve / Elasticity Input | New (capability absent from old doc) | NEW | SBIZ023A | sbiz/023/a | %ΔQ, %ΔP or %ΔIncome | Price/income elasticity | Evaluate API, real (int'l band) | Existing (elasticity, band not confirmed) | table‖chart | Up: D01. Down: J02 |
| J02 | Demand Sensitivity | New | NEW | SBIZ024A | sbiz/024/a | Price change %, elasticity | Predicted ΔQ, ΔTR | Evaluate API (existing elasticity + new TR) | Existing elasticity + new TR(Q) | table‖chart | Up: J01. Down: I02,K |
| K01 | Scenario Builder | New engine pattern, new screen | EXTEND-pattern/NEW | SBIZ025A | sbiz/025/a | Baseline + override deltas | Labeled scenario result | New engine (fn.ctx, none exists) | Existing+new micro formulas, per scenario point | table‖chart | Up: A-J. Down: K02,N |
| K02 | Scenario Comparison/Results | New | SPLIT+NEW | SBIZ026A | sbiz/026/a | 2+ saved scenarios | Comparison table/chart | Same engine as K01 | Same as K01 | table‖chart | Up: K01. Down: N02 |
| L01 | Sensitivity Analysis | New engine pattern, new screen | EXTEND-pattern/NEW | SBIZ027A | sbiz/027/a | One input swept (±20/10%) | BE/profit per level | New engine (sweep, none exists) | Existing+new micro formulas, swept | table‖chart | Up: G,E. Down: N01 |
| L02 | Stress Test | New | SPLIT+NEW | SBIZ028A | sbiz/028/a | 2+ inputs swept together | BE/profit per combo | Same engine as L01 | Same as L01 | table‖chart | Up: L01. Down: N01 |
| M01 | Profit Maximization | New | NEW | SBIZ029A | sbiz/029/a | Cost/price/demand structure | Optimal Q (closed-form/scipy) | New (fn.ctx, scipy.optimize) | Not a catalog formula — optimization | table‖chart | Up: H,J. Down: M04,N02 |
| M02 | Cost Minimization | New | NEW | SBIZ030A | sbiz/030/a | Supplier/material options | Min-cost sourcing choice | New (fn.ctx) | Not a catalog formula (often trivial min) | table‖chart | Up: A04,A05,B01. Down: M04 |
| M03 | Resource/Product-Mix Allocation | New | NEW | SBIZ031A | sbiz/031/a | Capacity/material constraints, per-product CM | Optimal mix, total CM | New (fn.ctx, scipy.optimize.linprog/milp) | Not a catalog formula — LP | table‖chart | Up: E01,A03. Down: M04,N02 |
| M04 | Optimization Model Registry | New (additive, not in old doc) | NEW | SBIZ032A | sbiz/032/a | (none — status display) | ENABLED/CONDITIONALLY_ENABLED/REGISTRY_ONLY per model | New (pattern-EXTEND of `model_registry.py`) | N/A (meta-screen) | No | Up: M01-M03. Down: N02 |
| N01 | Risk Flag Summary | New | SPLIT+NEW | SBIZ033A | sbiz/033/a | (from L01,L02) | Flagged risk items | Client aggregation, no new endpoint | None (aggregation) | table‖chart | Up: L01,L02. Down: N02 |
| N02 | Decision Synthesis | New | SPLIT+NEW | SBIZ034A | sbiz/034/a | (from K,L,M,N01) | Ranked recommendation | Client aggregation | None (aggregation) | No | Up: K02,N01,M04. Down: none |
| O01 | Sales/Cost Time-Series Trend | New, deferred | NOT_APPLICABLE | SBIZ035A (reserved) | sbiz/035/a | Accumulated sales/cost history | Trend chart | None yet | None yet | table‖chart (future) | Up: D01,D02. Down: O02,O03 |
| O02 | Seasonality / Period Comparison | New, deferred | NOT_APPLICABLE | SBIZ036A (reserved) | sbiz/036/a | Multi-period history | Period comparison | None yet | None yet | table‖chart (future) | Up: O01. Down: none |
| O03 | Forecast | New, deferred | NOT_APPLICABLE | SBIZ037A (reserved) | sbiz/037/a | Historical series | Forecast values | None yet | None yet | table‖chart (future) | Up: O01. Down: none |

---

## 4. Group A — Business Settings (A01–A05)

### A01 — Business Profile & Currency/Unit Settings
- **Screen ID / Name**: A01 / Business Profile & Currency/Unit Settings
- **Existing/New**: New
- **Program ID**: `SBIZ002A` (proposed)
- **Route**: `sbiz/002/a` (proposed)
- **Semantic Owner**: None today. `sys/101/a` ("Doanh nghiệp & chế độ BCTC") owns *corporate reporting
  entity* identity — legal entity, fiscal-year regime — not a product-business profile; confirmed no
  overlap, `[SCREENMAP]` row 1, `[ARCH]` §16 (`sys101.a.vm.ts:84-99` read directly for its validation
  shape only, not its business content).
- **Purpose**: Establish the business identity (name, type, currency, opened date) that every other
  SBIZ screen implicitly assumes exists.
- **Business Question**: "What business am I running, and in what currency/unit conventions?"
- **Input Fields**: Business name, business type (food-stall/shop/service — `[DOMAIN]` proposed
  enum), currency (default VND), opened-date.
- **Input Units**: Currency = ISO/local code selector; date = date picker.
- **Tables/Columns**: None — single-record settings form (B1 pattern per `[ARCH]` §19), not a grid.
- **Derived Fields**: None.
- **Calculation Buttons**: None (pure master data, no calculation).
- **Calculation Result**: N/A.
- **Formula IDs**: None.
- **Backend Endpoint**: None today; `(proposed, no code)` new Ninja router under `fn.ctx`, pattern per
  `cbm_web_service.py` (`[ARCH]` §7).
- **Persistence**: None today; `(proposed)` localStorage-first per `sbiz-products.ts`'s real precedent,
  migrate to a Django model+migration later — `[PLAN]` "What must NOT be assumed."
- **Validation**: Required-field presence (name, currency) in the save handler, `errorMessage` ref
  pattern — `[ARCH]` §16 (`sys101.a.vm.ts:87-90`).
- **Loading State**: N/A while localStorage-only; `(proposed)` a spinner once a real endpoint exists.
- **Empty State**: First-run: all fields blank, no seed data proposed here (unlike A03's seeded product)
  since a business profile should not ship a fake business name.
- **Error State**: `errorMessage` ref rendered inline, per `[ARCH]` §16 pattern.
- **Insufficient-Data State**: N/A (this screen is itself the data source, nothing to be insufficient
  against).
- **Provenance**: `USER_OBSERVED` once saved; no `SEED_DEMO` variant proposed (see Empty State).
- **Chart Buttons / Chart Modal**: None — settings screen, no chart.
- **Navigation**: Entry point; links out to A02.
- **Dependencies**: Upstream: none (foundation). Downstream: every other SBIZ screen implicitly.
- **Can Extend Existing Screen? + Reason**: No — `sys/101/a` is corporate-entity scope, not
  product-business scope; no field or concept overlap confirmed by direct reading of `sys101.a.vm.ts`'s
  validated fields (`[ARCH]` §16) against this screen's fields.

### A02 — Unit of Measure & Category Settings
- **Screen ID / Name**: A02 / Unit of Measure & Category Settings
- **Existing/New**: New
- **Program ID**: `SBIZ003A` (proposed)
- **Route**: `sbiz/003/a` (proposed)
- **Semantic Owner**: None — confirmed absent from all domains searched, `[DOMAIN]` "Method"/"Finding."
- **Purpose**: Maintain the lookup lists (unit-of-measure, product/material category) that A03/A04
  grids reference in dropdowns.
- **Business Question**: "What units and categories does my catalog use?"
- **Input Fields**: Unit code/label rows (e.g. "kg", "bowl", "item"), category code/label rows.
- **Input Units**: N/A (this screen defines units, doesn't consume them).
- **Tables/Columns**: Grid, columns `Code`, `Label`, `Type (unit|category)` — R8 `nts-grid*`
  (`.claude/fn-uk-constitution.md:15`, `[ARCH]` §4).
- **Derived Fields**: None.
- **Calculation Buttons**: None.
- **Calculation Result**: N/A.
- **Formula IDs**: None.
- **Backend Endpoint**: None today; `(proposed)` same pattern as A01.
- **Persistence**: None today; `(proposed)` localStorage-first.
- **Validation**: Uniqueness of code within type, required label — hand-written per-row check,
  `[ARCH]` §16 pattern.
- **Loading State**: N/A while local-only.
- **Empty State**: Seed a minimal starter list (`kg`, `item`, `bowl`; category `food`, `beverage`) —
  `(proposed)`, tag every seeded row `SEED_DEMO` per `[PROV]`'s per-value rule, mirroring A03's real
  seeded-row precedent (`sbiz-products.ts:39-50`).
- **Error State**: `errorMessage` ref, `[ARCH]` §16 pattern.
- **Insufficient-Data State**: N/A.
- **Provenance**: `SEED_DEMO` → `USER_OBSERVED` per row on edit, same mechanism as A03
  (`sbiz001.a.vm.ts:113`).
- **Chart Buttons / Chart Modal**: None.
- **Navigation**: From A01; feeds A03/A04/D01/D02 dropdowns.
- **Dependencies**: Upstream: A01. Downstream: A03, A04, D01, D02.
- **Can Extend Existing Screen? + Reason**: No — no existing unit/category lookup screen exists
  anywhere searched (`[DOMAIN]`).

### A03 — Product Master
- **Screen ID / Name**: A03 / Product Master
- **Existing/New**: **Existing (partial slice)**
- **Program ID**: **`SBIZ001A`** (real — `programs.json:303-308`)
- **Route**: **`sbiz/001/a`** (real)
- **Semantic Owner**: `Sbiz001A` class (`view/sbiz/001/a/sbiz001.a.vm.ts:34`), real code, today.
- **Purpose**: Maintain per-product cost/price inputs that every downstream economics screen
  (E,F,G,H,I,M) reads.
- **Business Question**: "What products do I sell, and at what fixed cost, price, and variable cost
  per unit?"
- **Input Fields — shipped today**: `name`, `fixedCost` (₫/period), `price` (₫/unit), `variableCost`
  (₫/unit) — `sbiz-products.ts:20-32`, editable via `nts-t-grid` (`sbiz001.a.vm.ts:44-89`).
  **Input Fields — required by the full A03 spec but NOT present in shipped code**: Product Code
  (SKU), Category (references A02), Active/Inactive flag, Unit of Measure (per item/kg/bowl —
  `[DOMAIN]`'s proposed `Product` shape explicitly lists `unit`, `[DOMAIN]` table row 2). Confirmed
  absent by direct read of the `SbizProduct` type (`sbiz-products.ts:20-32`) — no `code`, `category`,
  `active`, or `unit` field exists in the real type.
- **Input Units**: ₫ (VND) for money fields; unit-of-measure field is the gap noted above.
- **Tables/Columns — shipped**: `nts-t-grid`, columns `Sản phẩm` (name, text editor), `Chi phí cố định
  (₫/kỳ)`, `Giá bán (₫/sp)`, `Chi phí biến đổi (₫/sp)` (all number editors, `.toLocaleString('vi-VN')`
  formatted), `Nguồn dữ liệu` (read-only, shows `SEED_DEMO`/`Đã nhập (USER_OBSERVED)`) —
  `sbiz001.a.vm.ts:44-89`. Missing: Code/Category/Active/Unit columns.
- **Derived Fields**: `_demo: boolean` computed per row (`isSeedDemo(p)`, `sbiz001.a.vm.ts:38`,
  `sbiz-products.ts:99-101`) — true only while every editable field is still `SEED_DEMO`.
- **Calculation Buttons**: None — pure master-data entry, no calculation on this screen.
- **Calculation Result**: N/A.
- **Formula IDs**: None (feeds `#137/#138/#396`'s `fixedCost/price/variableCost` parameters downstream,
  per `[DOMAIN]` row 5 and confirmed live by `sbiz009.a.vm.ts:117-124`).
- **Backend Endpoint**: None — `localStorage` only, confirmed by absence of any `fetch`/`ajax` call in
  `sbiz-products.ts` or `sbiz001.a.vm.ts`.
- **Persistence**: Real — `localStorage`, key `sbiz001.products.v1` (`sbiz-products.ts:34`,
  `loadProducts`/`saveProducts` `:66-85`).
- **Validation**: `Number.isFinite(n)` guard on numeric edits only (`sbiz001.a.vm.ts:110`); no
  required-field check, no uniqueness check, no range check — a real gap versus the `[ARCH]` §16
  pattern (`sys101.a.vm.ts`'s richer required-field + range validation is not replicated here).
- **Loading State**: None — synchronous localStorage read, no async state.
- **Empty State**: N/A — `loadProducts()` always falls back to one seeded product if storage is empty
  or invalid (`sbiz-products.ts:69,71`), so the grid is never literally empty.
- **Error State**: None surfaced to the user; `saveProducts`'s `try/catch` silently no-ops on quota/
  storage failure (`sbiz-products.ts:78-84`) — no `errorMessage` ref exists on this screen at all,
  unlike `SBIZ009A`.
- **Insufficient-Data State**: N/A (this screen produces the data, doesn't consume it).
- **Provenance**: Real, shipped — per-field `SEED_DEMO`/`USER_OBSERVED` (`sbiz-products.ts:18,26-31`),
  flips on edit (`sbiz001.a.vm.ts:113`). Matches `[PROV]`'s "per-value, not per-screen" rule exactly,
  using only 2 of the taxonomy's 8 proposed states.
- **Chart Buttons / Chart Modal**: None.
- **Navigation**: Link-button to `SBIZ009_A` ("Xem điểm hòa vốn", `index.vue:26-28`) — real,
  cross-screen navigation confirmed working.
- **Dependencies**: Upstream: A01, A02 (neither exists yet, so A03 today has no real upstream — it
  seeds its own name field freely). Downstream: E01, E02, F01, F02, G01, G02, H01, I01, M01, M03 all
  read product FC/price/VC.
- **Can Extend Existing Screen? + Reason**: **Yes — extend, do not replace.** Add `code`, `category`
  (select from A02), `active` (boolean toggle), `unit` (select from A02) to `SbizProduct`
  (`sbiz-products.ts:20-32`), add matching grid columns (`sbiz001.a.vm.ts:44-89`), and add the
  required-field validation `[ARCH]` §16 describes but this screen currently lacks. This is a
  structural type/column extension of real, shipped code, not a new screen.

### A04 — Material Master
- **Screen ID / Name**: A04 / Material Master
- **Existing/New**: New
- **Program ID**: `SBIZ004A` (proposed)
- **Route**: `sbiz/004/a` (proposed)
- **Semantic Owner**: None — `[DOMAIN]` table row 3 (`Material`), confirmed no precedent anywhere.
- **Purpose**: Maintain the raw-material catalog (name, unit, unit cost) that B01/B02's recipe/BOM
  screens consume.
- **Business Question**: "What raw materials do I buy, in what unit, at what cost per unit?"
- **Input Fields**: `name`, `unit` (from A02), `unitCost` (₫/unit), `source`
  (`SEED_DEMO`/`USER_OBSERVED`, per `[DOMAIN]` row 3's proposed shape).
- **Input Units**: ₫/unit; unit-of-measure from A02.
- **Tables/Columns**: `nts-t-grid`, columns `Nguyên liệu`, `Đơn vị`, `Đơn giá (₫/đơn vị)`, `Nguồn dữ
  liệu` — same shape as A03's grid (`sbiz001.a.vm.ts:44-89` as the template).
- **Derived Fields**: None on this screen itself.
- **Calculation Buttons**: None.
- **Calculation Result**: N/A.
- **Formula IDs**: None directly; feeds B02's cost-rollup formula.
- **Backend Endpoint**: None; `(proposed)` same as A01.
- **Persistence**: None; `(proposed)` localStorage, same shared-store pattern as `sbiz-products.ts`
  (a parallel `sbiz-materials.ts`).
- **Validation**: Required name/unit/positive unitCost, `[ARCH]` §16 pattern.
- **Loading State**: N/A while local-only.
- **Empty State**: Seed 1-2 example materials tagged `SEED_DEMO`, mirroring A03's real precedent.
- **Error State**: `errorMessage` ref pattern (recommend fixing A03's gap here from the start, not
  repeating it).
- **Insufficient-Data State**: N/A.
- **Provenance**: `SEED_DEMO`/`USER_OBSERVED` per field, same mechanism as A03.
- **Chart Buttons / Chart Modal**: None.
- **Navigation**: From A02; feeds B01, B02.
- **Dependencies**: Upstream: A02. Downstream: B01, B02.
- **Can Extend Existing Screen? + Reason**: No — no material-catalog screen exists anywhere (`[DOMAIN]`
  confirmed absence); A03 is products, not materials, and merging the two into one grid would violate
  the brief's explicit separate Material/Product entities (`[DOMAIN]` table rows 2-3).

### A05 — Supplier / Channel Settings
- **Screen ID / Name**: A05 / Supplier / Channel Settings
- **Existing/New**: New
- **Program ID**: `SBIZ005A` (proposed)
- **Route**: `sbiz/005/a` (proposed)
- **Semantic Owner**: None — not modeled in `[DOMAIN]`'s table explicitly, but implied by D01's `sales
  channel` field and M02's "supplier choice" cost-minimization input (`[DOMAIN]` row "Sales
  (transactional)"; `[OPT]` "Cost minimization" section).
- **Purpose**: Maintain supplier records (for material sourcing/M02) and sales-channel records (for
  D01's `channel` field).
- **Business Question**: "Who do I buy from, and where/how do I sell?"
- **Input Fields**: Supplier name, payment terms, lead time; Channel name, type.
- **Input Units**: N/A (text/lookup fields).
- **Tables/Columns**: Two small grids or a tabbed grid (Supplier | Channel), `nts-tab-panel` vertical
  per `[ARCH]` §19/`[SCREENMAP]`'s `NtsTabPanel.vue` citation.
- **Derived Fields**: None.
- **Calculation Buttons**: None.
- **Calculation Result**: N/A.
- **Formula IDs**: None.
- **Backend Endpoint**: None; `(proposed)`.
- **Persistence**: None; `(proposed)` localStorage.
- **Validation**: Required name field per row.
- **Loading State**: N/A.
- **Empty State**: Seed 1 example supplier/channel, tagged `SEED_DEMO`.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: N/A.
- **Provenance**: `SEED_DEMO`/`USER_OBSERVED` per field.
- **Chart Buttons / Chart Modal**: None.
- **Navigation**: Standalone settings screen.
- **Dependencies**: Upstream: none. Downstream: D01 (channel dropdown), M02 (supplier options).
- **Can Extend Existing Screen? + Reason**: No — no supplier/channel concept exists anywhere in the
  codebase (`apar` domain is AP/AR aging for corporate accounting, a different concept from a
  small-business supplier directory — title-level check only, not opened this pass, flagged
  consistent with `[SCREENMAP]`'s own title-level-only caveat for `apar`).

---

## 5. Group B — Recipe/BOM (B01–B02)

*Both screens SPLIT from `[SCREENMAP]`'s single old row "Material master + Product master + Recipe/BOM
entry" (proposed `SBIZ002A`) — that old row bundled three concepts (Material, Product, Recipe/BOM)
into one capability; at this finer grain, Material lives in A04, Product lives in A03, and B01/B02
are what remains: the recipe/BOM structure itself and its cost rollup.*

### B01 — Recipe (BOM) Entry
- **Screen ID / Name**: B01 / Recipe (BOM) Entry
- **Existing/New**: New
- **Program ID**: `SBIZ006A` (proposed)
- **Route**: `sbiz/006/a` (proposed)
- **Semantic Owner**: None — `[DOMAIN]` table row 4 (`Recipe/BOM`), explicitly "No precedent."
- **Purpose**: Define, per product, the list of materials and quantities that make one unit.
- **Business Question**: "What ingredients, in what quantity, go into one unit of this product?"
- **Input Fields**: Product (select from A03), material lines: material (select from A04), `qtyPerUnit`.
- **Input Units**: Quantity in the material's own unit (from A02/A04).
- **Tables/Columns**: Master-detail — product picker + detail grid of BOM lines (`materialId`,
  `qtyPerUnit`), R8 grid pattern.
- **Derived Fields**: None on this screen (rollup happens on B02).
- **Calculation Buttons**: None.
- **Calculation Result**: N/A.
- **Formula IDs**: None directly.
- **Backend Endpoint**: None; `(proposed)`.
- **Persistence**: None; `(proposed)` localStorage, keyed by product id.
- **Validation**: Positive quantity, no duplicate material within one product's BOM.
- **Loading State**: N/A while local-only.
- **Empty State**: "Chưa có công thức cho sản phẩm này" (no recipe yet for this product) — real empty
  state needed since not every product need have a BOM (a product could keep A03's simple lump VC
  instead — `[PLAN]`'s first-slice explicitly defers BOM: *"Explicitly deferred out of this first
  slice: Material/Recipe/BOM... only needed once product-cost is derived from ingredients rather than
  entered directly as a lump VC per unit"*).
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: If A04 has zero materials, block line-add with a message pointing to A04.
- **Provenance**: `USER_OBSERVED` on entry; no seed data proposed (recipes are too business-specific
  to fake usefully).
- **Chart Buttons / Chart Modal**: None.
- **Navigation**: From A03 (per-product) or A04.
- **Dependencies**: Upstream: A03, A04. Downstream: B02.
- **Can Extend Existing Screen? + Reason**: No — `CbmPilotEngine`'s DAG shape is the *nearest
  structural analog* (`[ARCH]` §11, `[DOMAIN]` table row 4) but is explicitly assessed as
  not-drop-in-reusable (CBM-pilot-specific `parityReport()` hardcodes literal Excel cell keys,
  `cbm-pilot-engine.ts:378-428`) — a new, small, purpose-built BOM screen is the right call, not an
  extension of CBM's engine or screen.

### B02 — BOM Cost Rollup
- **Screen ID / Name**: B02 / BOM Cost Rollup
- **Existing/New**: New
- **Program ID**: `SBIZ007A` (proposed)
- **Route**: `sbiz/007/a` (proposed)
- **Semantic Owner**: None.
- **Purpose**: Compute each product's derived variable cost as `Σ(materialQty × materialUnitCost)`
  from its B01 recipe, as an alternative to A03's manually-entered lump `variableCost`.
- **Business Question**: "Given my recipe, what does one unit actually cost to make?"
- **Input Fields**: Product select (reads B01's BOM + A04's material costs; no direct input fields of
  its own beyond the selector).
- **Input Units**: ₫ (rollup result).
- **Tables/Columns**: Table of BOM lines with `material`, `qty`, `unit cost`, `line cost`, and a total
  row.
- **Derived Fields**: `lineCost = qty × unitCost` per row; `totalUnitVC = Σ(lineCost)`.
- **Calculation Buttons**: `[TÍNH CHI PHÍ]`-style button, per the brief's "never auto-calculate on
  mount" rule (`[ARCH]` §19, confirmed live pattern at `sbiz009.a.vm.ts:110`/`index.vue:22-27`).
- **Calculation Result**: `totalUnitVC` per product, offered as a "copy into A03's variableCost field"
  action.
- **Formula IDs**: New — `Σ(qty×unitCost)` is not in the catalog; `[FORMULA]`'s triviality note
  applies (*"a one-line VM computed, arguably not worth a catalog ID"*), so this may legitimately stay
  a client-side computed field rather than a registered formula, unlike the E/F/G/H band items.
- **Backend Endpoint**: None required if kept client-side per the triviality note above.
- **Persistence**: Reads B01/A04 only; does not persist its own state beyond the "copy to A03" action's
  side effect on A03's stored data.
- **Validation**: Requires at least one BOM line (else Insufficient-Data State below).
- **Loading State**: N/A if client-side only.
- **Empty State**: N/A (mirrors B01's empty state when no recipe exists).
- **Error State**: N/A for a pure client computation; would apply if promoted to a real endpoint later.
- **Insufficient-Data State**: "Sản phẩm chưa có công thức — không thể tính chi phí từ nguyên liệu"
  (product has no recipe yet — cannot compute ingredient-based cost) when B01 has zero lines for the
  selected product.
- **Provenance**: `DERIVED` (from `USER_OBSERVED` B01 quantities × A04 unit costs) — the first screen
  in this spec where the `DERIVED` tag from `[PROV]`'s taxonomy is actually needed, unlike G01's
  UI-only `DERIVED` caption (§0).
- **Chart Buttons / Chart Modal**: Optional table‖chart (cost breakdown by material, pie/bar) — not
  load-bearing, may be table-only per LAW.md's B2 minimalism.
- **Navigation**: From B01; offers "apply to A03" action.
- **Dependencies**: Upstream: B01. Downstream: A03 (VC field, if applied), C02.
- **Can Extend Existing Screen? + Reason**: No — no cost-rollup screen exists; `CbmPilotEngine`'s
  `evalFormula`/topo-sort (`[ARCH]` §11) is the closest algorithmic shape for a dependency-graph cost
  computation but is assessed as fork-worthy, not reusable as-is (same reasoning as B01).

---

## 6. Group C — Cost (C01–C03)

*SPLIT from `[SCREENMAP]`'s old row "Fixed-cost / variable-cost line-item entry" (proposed `SBIZ003A`),
which bundled FC and VC entry into one screen. At this finer grain they are separate screens (C01,
C02) plus a new summary screen (C03) the old table didn't enumerate at all.*

### C01 — Fixed-Cost Line-Item Entry
- **Screen ID / Name**: C01 / Fixed-Cost Line-Item Entry
- **Existing/New**: New
- **Program ID**: `SBIZ008A` (proposed)
- **Route**: `sbiz/008/a` (proposed)
- **Semantic Owner**: None as a line-item entity; conceptually the *value* A03's `fixedCost` field
  already captures in lump form (`sbiz-products.ts:23`) — this screen decomposes that lump into
  labeled line items (rent, utilities, salaries...).
- **Purpose**: Record individual recurring fixed-cost line items (rent, utilities, insurance) whose
  sum feeds the `FC` parameter of `#137`/`#139`/`#396`.
- **Business Question**: "What are my fixed monthly costs, itemized?"
- **Input Fields**: Label, monthly amount, category.
- **Input Units**: ₫/month.
- **Tables/Columns**: Grid, `Khoản mục`, `Số tiền (₫/tháng)`, `Nhóm`.
- **Derived Fields**: `totalFC = Σ(amount)` — shown as a footer/summary row.
- **Calculation Buttons**: None (sum is a live aggregate, not a triggered calc).
- **Calculation Result**: N/A beyond the running total.
- **Formula IDs**: None (feeds the existing `fixedCost` param of `#137`/`#139`/`#396` once summed —
  `[FORMULA]`).
- **Backend Endpoint**: None; `(proposed)`.
- **Persistence**: None; `(proposed)` localStorage.
- **Validation**: Positive amount, required label.
- **Loading State**: N/A while local-only.
- **Empty State**: Seed 1-2 example FC lines tagged `SEED_DEMO`, or leave genuinely empty with a
  prompt — either is defensible; recommend seeding to match A03's precedent.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: N/A (zero lines just means `totalFC = 0`, a valid, if degenerate, state).
- **Provenance**: `SEED_DEMO`/`USER_OBSERVED` per line.
- **Chart Buttons / Chart Modal**: Optional pie/bar of FC composition by category.
- **Navigation**: From A01; feeds C03, F01, G01/G02 (as an alternative FC source to A03's lump field —
  a real product/UX decision about which is authoritative is `(proposed, not resolved here)`).
- **Dependencies**: Upstream: A01. Downstream: C03, F01, F02, G01, G02.
- **Can Extend Existing Screen? + Reason**: No — A03 has only a lump `fixedCost` number per product
  (`sbiz-products.ts:23`), not itemized line entries; this is a genuinely different granularity, not
  an extension of A03.

### C02 — Variable-Cost Line-Item Entry
- **Screen ID / Name**: C02 / Variable-Cost Line-Item Entry
- **Existing/New**: New
- **Program ID**: `SBIZ010A` (proposed)
- **Route**: `sbiz/010/a` (proposed)
- **Semantic Owner**: None as a line-item entity; A03's lump `variableCost` field is the nearest real
  analog (`sbiz-products.ts:24`).
- **Purpose**: Record per-unit variable cost components (packaging, per-unit labor) whose sum feeds
  the `variableCost` parameter, as an alternative/supplement to A03's lump field or B02's BOM rollup.
- **Business Question**: "What does one unit cost me beyond ingredients — packaging, per-unit labor?"
- **Input Fields**: Product (from A03), label, per-unit amount.
- **Input Units**: ₫/unit.
- **Tables/Columns**: Grid, `Sản phẩm`, `Khoản mục`, `Đơn giá (₫/sp)`.
- **Derived Fields**: `totalVC = Σ(amount)` per product.
- **Calculation Buttons**: None.
- **Calculation Result**: N/A beyond running total.
- **Formula IDs**: None (feeds `variableCost` param of `#137`/`#138`/`#396`).
- **Backend Endpoint**: None; `(proposed)`.
- **Persistence**: None; `(proposed)` localStorage.
- **Validation**: Positive amount, required label, product selected.
- **Loading State**: N/A.
- **Empty State**: Seed example, tagged `SEED_DEMO`.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: N/A (zero lines = `totalVC = 0`).
- **Provenance**: `SEED_DEMO`/`USER_OBSERVED` per line; `DERIVED` if sourced from B02's rollup instead.
- **Chart Buttons / Chart Modal**: Optional bar of VC composition.
- **Navigation**: From A03; feeds C03, F, G.
- **Dependencies**: Upstream: A03, B02. Downstream: C03, F01, F02, G01, G02.
- **Can Extend Existing Screen? + Reason**: No — same reasoning as C01 (lump vs. itemized granularity
  mismatch with A03).

### C03 — Cost Structure Summary
- **Screen ID / Name**: C03 / Cost Structure Summary
- **Existing/New**: New
- **Program ID**: `SBIZ011A` (proposed)
- **Route**: `sbiz/011/a` (proposed)
- **Semantic Owner**: None — not enumerated in `[SCREENMAP]`'s old 18-row table at all; a genuinely
  additive screen at this finer grain.
- **Purpose**: Show total cost structure (`TC(Q) = FC + VC(Q)`) per product across a quantity range,
  combining C01+C02 (or A03's lump fields).
- **Business Question**: "What is my total cost at different production/sales volumes?"
- **Input Fields**: Product select, quantity range (min/max/step) for the sweep.
- **Input Units**: Units (products); ₫ (cost).
- **Tables/Columns**: Table of `Q`, `FC`, `VC(Q)`, `TC(Q)`.
- **Derived Fields**: `VC(Q) = variableCost × Q`, `TC(Q) = FC + VC(Q)`.
- **Calculation Buttons**: `[TÍNH CƠ CẤU CHI PHÍ]`-style button, per the no-auto-run rule.
- **Calculation Result**: TC(Q) series over the chosen Q range.
- **Formula IDs**: New — `TC(Q)`, `VC(Q)` (proposed micro band after `#519`, per `[FORMULA]`
  "Recommendation for Phase 0/D scoping").
- **Backend Endpoint**: `(proposed)` `POST ctx/func/formula/evaluate` per new formula IDs once
  registered, same mechanism as `#137`/`#138`/`#396` today (`finance-formula-api.ts:101-109`).
- **Persistence**: Reads C01/C02 (or A03); no own persisted state beyond the last-used Q range.
- **Validation**: Q range must be positive, `min < max`.
- **Loading State**: Real `ref<boolean>` disabling the calc button, mirroring `sbiz009.a.vm.ts:38,113`.
- **Empty State**: "Chưa tính. Chọn sản phẩm và khoảng sản lượng rồi bấm..." mirroring `SBIZ009A`'s
  real empty-state copy (`index.vue:52-54`).
- **Error State**: `errorMessage` ref, mirroring `sbiz009.a.vm.ts:39,127,137,148`.
- **Insufficient-Data State**: If product has no FC/VC entered anywhere (A03 lump = 0 and no C01/C02
  lines), show "Chưa có dữ liệu chi phí cho sản phẩm này."
- **Provenance**: `DERIVED` (computed from `USER_OBSERVED`/`SEED_DEMO` C01/C02 or A03 values).
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, TC(Q) line chart — direct reuse
  of the real `sbiz009.a.vm.ts:62-91`/`index.vue:44-50` pattern.
- **Navigation**: From C01/C02/A03; feeds F01, F02, G01/G02 (BE screens can cross-check against this
  screen's TC(Q) curve).
- **Dependencies**: Upstream: C01, C02. Downstream: E02, F01, F02, G02.
- **Can Extend Existing Screen? + Reason**: No — no cost-curve-over-Q screen exists (`[FORMULA]`'s "chart
  of π(Q) for Q=0..N" gap is exactly this need, explicitly flagged there as needing either N separate
  calls or a new range-eval capability).

---

## 7. Group D — Sales/Production Input (D01–D02)

*Both screens map 1:1 to `[SCREENMAP]`'s old rows (`SBIZ004A` sales entry, `SBIZ005A` production
entry) — no split occurred here, the old table already had this exact grain.*

### D01 — Sales Transaction Entry
- **Screen ID / Name**: D01 / Sales Transaction Entry
- **Existing/New**: New
- **Program ID**: `SBIZ012A` (proposed)
- **Route**: `sbiz/012/a` (proposed)
- **Semantic Owner**: None — `[SCREENMAP]` row "Sales entry (transactional)": *"No existing screen owns
  per-transaction sales capture anywhere in this repo."*
- **Purpose**: Capture individual sales transactions (product, qty, price, date, channel) as the real
  observed-data source for revenue/volume, replacing any assumed/estimated Q.
- **Business Question**: "What did I actually sell, and when?"
- **Input Fields**: Product (A03), quantity, unit price (defaults from A03, editable per-sale),
  date, channel (A05).
- **Input Units**: Units (qty); ₫ (price); date.
- **Tables/Columns**: Grid, `Sản phẩm`, `SL`, `Đơn giá`, `Ngày`, `Kênh`.
- **Derived Fields**: `lineRevenue = qty × price` per row; running-total revenue.
- **Calculation Buttons**: None (entry screen; aggregation is a live footer, not a triggered calc).
- **Calculation Result**: N/A on this screen (feeds F01/F02/G02's `currentQuantity`).
- **Formula IDs**: None directly.
- **Backend Endpoint**: None; `(proposed)`.
- **Persistence**: None; `(proposed)` localStorage, append-only transaction log.
- **Validation**: Positive qty/price, required product+date.
- **Loading State**: N/A while local-only.
- **Empty State**: Genuinely empty on first use — no seed sales transactions proposed (fabricating
  sales history would violate the brief's zero-fake-data rule more severely than a seeded settings
  row would, since sales history directly feeds P&L/BE "current quantity").
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: This screen's own empty state doubles as the insufficient-data trigger
  for every downstream screen that needs `currentQuantity` (G02, F01, O01) — a real, load-bearing gate.
- **Provenance**: `USER_OBSERVED` — this is the taxonomy's canonical `USER_OBSERVED` use case
  (`[PROV]`: *"Entered by the business owner as a real, current fact"*).
- **Chart Buttons / Chart Modal**: Optional sales-by-day chart, secondary to the entry grid.
- **Navigation**: From A03/A05; feeds F, G02, O01.
- **Dependencies**: Upstream: A03, A05. Downstream: F01, F02, G02, O01.
- **Can Extend Existing Screen? + Reason**: No — confirmed no transactional-entry screen exists in any
  domain searched (`cf`/`cfo`/`apar`/`data` are all analysis/settings, not line-by-line capture,
  `[SCREENMAP]` row).

### D02 — Production/Batch Entry
- **Screen ID / Name**: D02 / Production/Batch Entry
- **Existing/New**: New
- **Program ID**: `SBIZ013A` (proposed)
- **Route**: `sbiz/013/a` (proposed)
- **Semantic Owner**: None — `[SCREENMAP]` row "Production/batch entry": confirmed no precedent.
- **Purpose**: Capture production batches (product, qty produced, date, materials consumed) for
  material-consumption reconciliation against B01's recipe.
- **Business Question**: "What did I actually produce, and how much material did it use?"
- **Input Fields**: Product (A03), quantity produced, date, materials-consumed lines (auto-suggested
  from B01's recipe × qty, editable).
- **Input Units**: Units (qty); material units per line.
- **Tables/Columns**: Grid, `Sản phẩm`, `SL sản xuất`, `Ngày`, plus a detail sub-grid of materials
  consumed.
- **Derived Fields**: `expectedConsumption = BOM.qtyPerUnit × qtyProduced` per material (from B01),
  shown alongside actual entered consumption for variance.
- **Calculation Buttons**: None (auto-suggestion is a live default, not a triggered calc).
- **Calculation Result**: N/A on this screen.
- **Formula IDs**: None.
- **Backend Endpoint**: None; `(proposed)`.
- **Persistence**: None; `(proposed)` localStorage, append-only batch log.
- **Validation**: Positive qty, required product+date.
- **Loading State**: N/A.
- **Empty State**: Genuinely empty on first use, same reasoning as D01.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Feeds O01's gating; also gates any "actual vs. recipe-expected material
  usage" variance report `(proposed, out of this 37-screen list)`.
- **Provenance**: `USER_OBSERVED`.
- **Chart Buttons / Chart Modal**: Optional production-by-day chart.
- **Navigation**: From A03/B01; feeds F, O01.
- **Dependencies**: Upstream: A03, B01. Downstream: F01, F02, O01.
- **Can Extend Existing Screen? + Reason**: No — confirmed absent (`[SCREENMAP]` row, same search as
  D01).

---

## 8. Group E — Product Economics (E01–E02)

*Both map 1:1 to distinct old `[SCREENMAP]` rows: E01 = old "Unit economics (CM, CMR per product)"
(`SBIZ008A`), E02 = old "Product-cost dashboard (per-product AFC/AVC/ATC)" (`SBIZ006A`) — these were
already two separate rows in the old table, so no split occurred moving to the new grain, only
renumbering (§1).*

### E01 — Unit Economics (CM/CMR per product)
- **Screen ID / Name**: E01 / Unit Economics
- **Existing/New**: New screen; **existing formula**
- **Program ID**: `SBIZ014A` (proposed)
- **Route**: `sbiz/014/a` (proposed)
- **Semantic Owner**: `AdditionalCorporateFinanceFormulas.contributionMargin` (`#138`) already owns the
  CM math (`core/additional_corporate_finance_formulas.py:110-112`, `[FORMULA]`); no screen owns the UI.
- **Purpose**: Show contribution margin and CM ratio per product, standalone from the break-even
  screen (G01 shows CM as one KPI among four; this screen is CM-focused, e.g. for ranking products by
  margin).
- **Business Question**: "Which of my products earns the most per unit sold?"
- **Input Fields**: Product select (multi-select for ranking view).
- **Input Units**: ₫ (CM); % (CMR).
- **Tables/Columns**: Table of `Sản phẩm`, `Giá bán`, `CP biến đổi`, `CM`, `CMR`, sortable by CM.
- **Derived Fields**: `CMR = CM / price`.
- **Calculation Buttons**: `[TÍNH]`-style button per product or "tính tất cả" for the ranked table.
- **Calculation Result**: CM, CMR per selected product(s).
- **Formula IDs**: `#138` (existing, real, dispatched at `formula_evaluate_phase2.py:265-276` per
  `[FORMULA]`); CMR (new, one-line, not yet in catalog per `[FORMULA]`'s gap table).
- **Backend Endpoint**: `POST ctx/func/formula/evaluate` for `#138` — real, working mechanism, same
  call shape as `sbiz009.a.vm.ts:117-120`.
- **Persistence**: Reads A03; no own persisted state.
- **Validation**: Requires product with non-zero price (else CMR is undefined — division by zero,
  same edge case `sbiz009.a.vm.ts:131` already guards with `p.price !== 0 ? cmPerUnit / p.price : NaN`).
- **Loading State**: Real `ref<boolean>`, mirroring `SBIZ009A`.
- **Empty State**: "Chưa tính. Chọn sản phẩm rồi bấm..." mirroring `SBIZ009A`'s real copy.
- **Error State**: `errorMessage` ref, mirroring `SBIZ009A`'s real `#138` failure handling
  (`sbiz009.a.vm.ts:126-129`).
- **Insufficient-Data State**: If A03 has zero products, block with "Chưa có sản phẩm — vào Product
  Master để thêm."
- **Provenance**: `DERIVED` (from A03's `USER_OBSERVED`/`SEED_DEMO` price/VC) — same gap `SBIZ009A`
  has today (§0): the real `BreakEvenResult` type carries no data-level provenance field, only a UI
  caption; this screen's result type should close that gap rather than repeat it, per `[PROV]`'s
  recommendation that `DERIVED` values carry their originating formula ID.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, CM-by-product bar chart —
  direct reuse of the real pattern.
- **Navigation**: From A03; feeds G01 (shares `#138`), H01, I01.
- **Dependencies**: Upstream: A03. Downstream: G01, G02, H01, I01.
- **Can Extend Existing Screen? + Reason**: Partially — `#138` itself needs no extension (already
  callable). The **screen** cannot extend `SBIZ009A` (G01) despite sharing the same formula call,
  because G01's business question is break-even, not margin-ranking-across-products; forcing both into
  one screen would violate LAW.md's single-desk-per-question framing (`[ARCH]` §19). New screen is
  correct.

### E02 — Product Cost Dashboard (AFC/AVC/ATC)
- **Screen ID / Name**: E02 / Product Cost Dashboard
- **Existing/New**: New
- **Program ID**: `SBIZ015A` (proposed)
- **Route**: `sbiz/015/a` (proposed)
- **Semantic Owner**: None — `[SCREENMAP]` row: *"No existing screen computes per-product unit cost."*
- **Purpose**: Show average fixed/variable/total cost per unit at a chosen quantity, per product.
- **Business Question**: "At my current/planned volume, what does one unit actually cost me on
  average?"
- **Input Fields**: Product select, quantity `Q`.
- **Input Units**: Units (Q); ₫/unit (AFC/AVC/ATC).
- **Tables/Columns**: Table `Sản phẩm`, `Q`, `AFC`, `AVC`, `ATC`.
- **Derived Fields**: `AFC = FC/Q`, `AVC = VC(Q)/Q`, `ATC = TC(Q)/Q`.
- **Calculation Buttons**: `[TÍNH]`-style button.
- **Calculation Result**: AFC/AVC/ATC at the chosen Q.
- **Formula IDs**: New — `AFC`, `AVC`, `ATC` (proposed micro band, `[FORMULA]` "Fits without structural
  change" list).
- **Backend Endpoint**: `(proposed)` `POST ctx/func/formula/evaluate` once registered, same mechanism.
- **Persistence**: Reads A03/C03; no own state.
- **Validation**: `Q > 0` required (else AFC/AVC/ATC are undefined — division by zero).
- **Loading State**: Real `ref<boolean>`, mirroring `SBIZ009A`.
- **Empty State**: "Chưa tính..." mirroring `SBIZ009A`.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: "Nhập sản lượng lớn hơn 0" if `Q ≤ 0` entered.
- **Provenance**: `DERIVED`, carrying the originating formula ID per `[PROV]`'s recommendation.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, AFC/AVC/ATC-vs-Q line chart
  (classic U-shaped-ATC teaching chart) — a genuine multi-point sweep, same "N separate calls or a
  range-eval capability" gap `[FORMULA]` flags for chart-driven screens.
- **Navigation**: From A03/C03; feeds F.
- **Dependencies**: Upstream: A03, C03. Downstream: F01, F02.
- **Can Extend Existing Screen? + Reason**: No — presentation components (`sbiz-kpi-strip.vue`,
  `TableChartModal.vue`) are reusable, the screen itself is not (`[SCREENMAP]` row explicitly frames
  this as "NEW, built from EXTEND-able components").

---

## 9. Group F — P&L (F01–F02)

*F01 maps 1:1 to old `[SCREENMAP]` row "Business P&L (small-business scale)" (`SBIZ007A`). F02 is
additive — the old table's single P&L row did not distinguish a segmented view.*

### F01 — Business P&L
- **Screen ID / Name**: F01 / Business P&L
- **Existing/New**: New
- **Program ID**: `SBIZ016A` (proposed)
- **Route**: `sbiz/016/a` (proposed)
- **Semantic Owner**: None at small-business scale. `cfo/004/a` ("Buồng Chỉ huy Chiến lược") is a
  title-level-only corporate-dashboard analog, not opened line-by-line (`[SCREENMAP]` row, flagged
  there as title-level comparison only, repeated here with the same caveat, not strengthened).
- **Purpose**: Show period revenue, COGS, gross margin, opex, net profit for the whole business.
- **Business Question**: "Did I make money this period, and how much?"
- **Input Fields**: Period selector (references D01/D02 transaction dates).
- **Input Units**: ₫; period (month/quarter).
- **Tables/Columns**: Table `Doanh thu`, `COGS`, `Lãi gộp`, `OpEx`, `Lợi nhuận ròng`.
- **Derived Fields**: `Revenue = Σ(D01.lineRevenue)`, `COGS = Σ(VC × qty sold)`, `GrossMargin =
  Revenue − COGS`, `OpEx = Σ(C01.amount)`, `NetProfit = GrossMargin − OpEx`.
- **Calculation Buttons**: `[TÍNH P&L]`-style button.
- **Calculation Result**: The five line items above for the chosen period.
- **Formula IDs**: New — `TR(Q)`, `TC(Q)`, `π(Q)` (proposed micro band, `[FORMULA]`).
- **Backend Endpoint**: `(proposed)` `POST ctx/func/formula/evaluate` once registered; or computed
  client-side from D01/C01/C02 rows directly (a real, undecided design choice — `[FORMULA]` notes
  `TR(Q)`/`π(Q)` are "trivial compositions," arguably not worth a catalog ID either).
- **Persistence**: Reads D01, D02, C01, C02; no own persisted state beyond the period selection.
- **Validation**: Period must have at least one transaction, else Insufficient-Data State below.
- **Loading State**: Real `ref<boolean>`.
- **Empty State**: "Chưa có dữ liệu bán hàng cho kỳ này" if D01 has zero rows in the period.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: This is the canonical insufficient-data screen — it has nothing to show
  until D01/D02 accumulate real rows, mirroring `[PLAN]`'s Phase C gating (*"needs real cost/sales rows
  to show"*).
- **Provenance**: `DERIVED`, from `USER_OBSERVED` D01/C01/C02 rows.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, P&L waterfall or bar chart.
- **Navigation**: From D01/C01; feeds N02.
- **Dependencies**: Upstream: C01, C02, D01, E01/E02 (for cost basis). Downstream: N02.
- **Can Extend Existing Screen? + Reason**: No — `cf/003/a` (statutory B03 cash-flow statement) is
  corporate-statement-scale, not a small-business-owner P&L; reusing the *desk layout pattern* is
  right, reusing the *screen* is not (`[SCREENMAP]` row, direct quote).

### F02 — P&L by Product/Channel
- **Screen ID / Name**: F02 / P&L by Product/Channel
- **Existing/New**: New
- **Program ID**: `SBIZ017A` (proposed)
- **Route**: `sbiz/017/a` (proposed)
- **Semantic Owner**: None — additive split from F01, not separately enumerated in `[SCREENMAP]`.
- **Purpose**: Same P&L math as F01, sliced by product or channel (from A05) to show which
  product/channel drives profit.
- **Business Question**: "Which product or sales channel is actually profitable?"
- **Input Fields**: Period selector, segment-by toggle (product | channel).
- **Input Units**: Same as F01, per segment.
- **Tables/Columns**: Table with one row per product/channel, same five P&L columns as F01.
- **Derived Fields**: Same as F01, `GROUP BY` product or channel.
- **Calculation Buttons**: `[TÍNH]`-style button.
- **Calculation Result**: Segmented P&L rows.
- **Formula IDs**: Same as F01 (`TR(Q)`, `TC(Q)`, `π(Q)`), applied per segment.
- **Backend Endpoint**: Same as F01.
- **Persistence**: Reads D01 (has product+channel fields), C01, C02.
- **Validation**: Same as F01.
- **Loading State**: Real `ref<boolean>`.
- **Empty State**: Same pattern as F01, per segment.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Same gating as F01.
- **Provenance**: `DERIVED`.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, stacked-bar by segment.
- **Navigation**: From F01 (toggle) or D01.
- **Dependencies**: Upstream: F01, D01. Downstream: N02.
- **Can Extend Existing Screen? + Reason**: Arguably **could be a toggle within F01** rather than a
  separate screen (both share the exact same calculation, differing only in `GROUP BY`) — flagged here
  as a legitimate **MERGE candidate** for the implementation phase to decide, not asserted as settled;
  kept as a separate screen entry in this spec because the brief explicitly lists F01 and F02 as
  distinct screen IDs.

---

## 10. Group G — Break-Even (G01–G02)

*Both map to old `[SCREENMAP]` row "Break-even analysis (units & revenue)" (`SBIZ009A`) — but that
row was a single line in the old 18-row table, and it is now real, shipped code (§0). The finer
37-screen grain SPLITS it into G01 (exactly what's shipped) and G02 (everything the brief's fuller
spec asks for that shipped code does not have). This is the clearest example in this document of the
old doc's verdict needing re-checking at the finer grain, per the task's explicit instruction — the old
verdict ("EXTEND formula / NEW screen") was correct for the capability as a whole, but does not
distinguish that the "NEW screen" part is now half-done (G01) and half-outstanding (G02).*

### G01 — Break-Even Analysis
- **Screen ID / Name**: G01 / Break-Even Analysis
- **Existing/New**: **Existing (real, shipped)**
- **Program ID**: **`SBIZ009A`** (real)
- **Route**: **`sbiz/009/a`** (real)
- **Semantic Owner**: `Sbiz009A` class (`view/sbiz/009/a/sbiz009.a.vm.ts:35`), real code, today.
- **Purpose**: Compute contribution margin, CMR, break-even units, and break-even revenue for one
  selected product.
- **Business Question**: "How many units do I need to sell to cover my costs?"
- **Input Fields**: Product select only (`selectedProductId`, `sbiz009.a.vm.ts:37`) — reads FC/price/VC
  from A03, no direct numeric input on this screen itself.
- **Input Units**: N/A (selector only).
- **Tables/Columns**: No grid — KPI strip only (`sbiz-kpi-strip.vue`, 4 items: CM/unit, CMR, BE units,
  BE revenue, `sbiz009.a.vm.ts:51-60`).
- **Derived Fields**: None beyond the KPI results themselves.
- **Calculation Buttons**: **Real** — `[TÍNH BREAK-EVEN]`, `variant="primary"`, disabled while
  `!vm.selectedProduct || vm.loading` (`index.vue:22-27`); never auto-runs on `mount()`
  (`sbiz009.a.vm.ts:96-99`).
- **Calculation Result**: `BreakEvenResult {productId, cmPerUnit, cmr, breakEvenUnits,
  breakEvenRevenue}` (`sbiz009.a.vm.ts:26-32`) — real, shipped type.
- **Formula IDs**: **Real, live** — `#138` (`sbiz009.a.vm.ts:117-120`), `#137` (`:121-124`), `#396`
  (`:132-135`), matching `[FORMULA]`'s documented dispatch (`formula_evaluate_phase2.py:265-276`)
  exactly.
- **Backend Endpoint**: **Real** — `POST ctx/func/formula/evaluate`, webAppId `fn`
  (`finance-formula-api.ts:101-109`, called at `sbiz009.a.vm.ts:117-135`), resolving to the real Django
  Ninja route per `[ARCH]` §6-7.
- **Persistence**: Reads A03's `localStorage` product store (`sbiz009.a.vm.ts:18,36,97`); no own
  persisted state (result is ephemeral, recomputed each `calculate()` call).
- **Validation**: Implicit only — `calculate()` returns early if no product selected
  (`sbiz009.a.vm.ts:111-112`); no explicit range/positivity validation on FC/price/VC before the call
  (relies on A03's `Number.isFinite` guard upstream, `sbiz001.a.vm.ts:110`, and on the backend's own
  behavior for degenerate inputs like `price = variableCost`).
- **Loading State**: **Real** — `loading = ref(false)` (`:38`), set true/false around the three-call
  sequence (`:113,150`), disables the calculate button.
- **Empty State**: **Real** — `v-else-if="!vm.errorMessage"` branch: *"Chưa tính. Chọn sản phẩm rồi bấm
  'TÍNH BREAK-EVEN'."* (`index.vue:52-54`).
- **Error State**: **Real** — `errorMessage = ref('')` (`:39`), populated on unsupported-formula
  response (`:127,137`) or thrown exception (`:148`), rendered at `index.vue:30`.
- **Insufficient-Data State**: **Partial, not a labeled state.** The chart guards
  `!Number.isFinite(r.breakEvenUnits) || r.breakEvenUnits <= 0` by rendering an empty chart option
  (`sbiz009.a.vm.ts:65`) — this silently produces a blank chart, not a "NO ECONOMIC BREAK-EVEN"
  message anywhere in `index.vue`. This is a real, confirmed gap against the brief's explicit
  requirement for that named edge-case state.
- **Provenance**: **Real caption, not a data field.** `index.vue:37`'s *"Kết quả tính toán (DERIVED —
  Formula Evaluate #137/#138/#396...)"* is a hardcoded UI string; `BreakEvenResult` (`:26-32`) carries
  no `provenance` field. A screen consuming this result programmatically (e.g. G02, K, L) cannot query
  its provenance — only a human reading the label can.
- **Chart Buttons / Chart Modal**: **Real** — `[Xem biểu đồ]` (`index.vue:40`) → `TableChartModal`
  (`:44-50`), `v-model="vm.chartModalOpen"`, fed `vm.chartOption` — the exact same result the KPI strip
  shows, confirmed by reading `chartOption`'s computed dependency on `this.result.value`
  (`sbiz009.a.vm.ts:63-64`).
- **Navigation**: **Real** — `[Sửa chi phí / giá bán]` link-button to `SBIZ001_A` (`index.vue:59-61`).
- **Dependencies**: Upstream: A03 (real). Downstream: G02, I01, I02, K, L, N (all proposed, would call
  the same `#137`/`#138`/`#396` per their own point/sweep, not literally call G01's screen).
- **Can Extend Existing Screen? + Reason**: **Not applicable to G01 itself — it already exists and
  needs no extension for its own scope.** The brief's fuller break-even requirements (margin of safety,
  status classification, multi-product view) belong on **G02**, a new screen, not as an extension of
  G01 — extending G01 in place would conflate two different business questions ("what is my break-even"
  vs. "am I currently above/below it, and by how much") onto one KPI strip, which LAW.md's
  single-desk-per-question framing argues against (`[ARCH]` §19).

### G02 — Break-Even Detail (Margin of Safety / Status / Multi-Product)
- **Screen ID / Name**: G02 / Break-Even Detail
- **Existing/New**: New
- **Program ID**: `SBIZ018A` (proposed)
- **Route**: `sbiz/018/a` (proposed)
- **Semantic Owner**: None — confirmed absent from `SBIZ009A`'s real `BreakEvenResult` type (§0, G01
  above) and not separately enumerated in `[SCREENMAP]`'s old single break-even row.
- **Purpose**: Extend G01's result with the business's *actual current* sales quantity to answer "am I
  above or below break-even right now," across one or many products.
- **Business Question**: "Given what I'm actually selling, am I profitable, at break-even, or losing
  money — and by how much?"
- **Input Fields**: Product select (or multi-select for the multi-product view), `currentQuantity` —
  a **new input not present on G01** — defaulted from D01's actual sales-to-date if available, else
  manually entered.
- **Input Units**: Units (currentQuantity).
- **Tables/Columns**: Table (multi-product view): `Sản phẩm`, `SL hiện tại`, `SL hòa vốn`, `SL vượt hòa
  vốn`, `Biên an toàn (%)`, `Trạng thái`.
- **Derived Fields**: `unitsAboveBreakEven = currentQuantity − breakEvenUnits` (from G01's result),
  `marginOfSafety = (currentQuantity − breakEvenUnits) / currentQuantity` (undefined/N/A if
  `currentQuantity = 0`), `status ∈ {PROFITABLE, AT_BREAK_EVEN, LOSS, INVALID}` — `INVALID` covers the
  case G01's chart guard already detects informally (`breakEvenUnits` non-finite or ≤ 0, e.g.
  `price ≤ variableCost`) but does not label; G02 is where that label should live.
- **Calculation Buttons**: `[TÍNH CHI TIẾT]`-style button, calling G01's same three formulas
  internally plus the new margin-of-safety derivation — never auto-run, per the shared convention.
- **Calculation Result**: The status/margin table above, one row per selected product.
- **Formula IDs**: `#137`, `#138`, `#396` (existing, reused exactly as G01 calls them) + new
  `marginOfSafety` (proposed micro band, trivial derivation, not yet in the catalog per `[FORMULA]`).
- **Backend Endpoint**: Same real `POST ctx/func/formula/evaluate` for `#137`/`#138`/`#396`;
  `marginOfSafety` computed client-side until registered, or added as a new catalog ID for consistency
  with `[FORMULA]`'s recommended micro band.
- **Persistence**: Reads A03 (real) and D01 (proposed, for `currentQuantity` default); no own state.
- **Validation**: `currentQuantity ≥ 0`; if `price ≤ variableCost` (CM ≤ 0), classify `status =
  INVALID` and show the "NO ECONOMIC BREAK-EVEN" message explicitly (closing G01's confirmed gap,
  §0/G01 above) rather than a blank chart.
- **Loading State**: Real `ref<boolean>` pattern, mirroring G01.
- **Empty State**: "Chưa tính. Chọn sản phẩm và nhập sản lượng hiện tại." mirroring G01's real copy
  shape.
- **Error State**: `errorMessage` ref, mirroring G01's real three-call error handling.
- **Insufficient-Data State**: **This screen is where the brief's `NO ECONOMIC BREAK-EVEN` state
  becomes a real, labeled UI state** (`status = INVALID`, message *"Không có điểm hòa vốn kinh tế — giá
  bán không vượt chi phí biến đổi"* / "no economic break-even — price does not exceed variable cost"),
  directly closing the gap identified in G01 above.
- **Provenance**: `DERIVED`, and — unlike G01 — should carry the tag as a **queryable field** on its
  result type (not just a UI caption), per `[PROV]`'s recommendation and as a concrete improvement over
  G01's current gap.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, profit-vs-Q chart with a marker
  at `currentQuantity` in addition to G01's break-even marker — an extension of G01's real chart
  (`sbiz009.a.vm.ts:62-91`'s `markLine`), not a new charting mechanism.
- **Navigation**: From G01 (`[Xem chi tiết]`-style link) and from D01 (current-quantity source).
- **Dependencies**: Upstream: G01, D01. Downstream: N01, N02.
- **Can Extend Existing Screen? + Reason**: **No — new screen, not an extension of `SBIZ009A`.**
  Reasoning: G01's `BreakEvenResult` type and KPI strip are already shipped, tested
  (`sbiz009.a.vm.test.ts`), and answer a complete, self-contained business question on their own;
  bolting `currentQuantity`/margin-of-safety/status/multi-product onto the same screen would change
  G01's existing input contract (currently product-only) and its tested behavior. A separate screen
  that **reads** G01's same formulas (not G01's screen state) is the correct boundary, consistent with
  how `SBIZ009A` itself already reads `SBIZ001A`'s store rather than being merged into it.

---

## 11. Group H — Marginal Analysis (H01–H02)

*SPLIT from old `[SCREENMAP]` row "Marginal analysis (MC/MR/marginal profit)" (`SBIZ014A`), which
bundled all three concepts into one row; the finer grain separates the core MC/MR series (H01) from
the profit-optimum question (H02), since the latter shades into the Optimization group's concerns.*

### H01 — Marginal Cost/Revenue Analysis
- **Screen ID / Name**: H01 / Marginal Cost/Revenue Analysis
- **Existing/New**: New
- **Program ID**: `SBIZ019A` (proposed)
- **Route**: `sbiz/019/a` (proposed)
- **Semantic Owner**: None — confirmed by grep, zero matches for
  `marginalCost|marginalRevenue|marginalProfit` anywhere in `func/dom/formula/**/*.py` (`[FORMULA]`).
- **Purpose**: Show MC/MR as discrete differences between adjacent Q points.
- **Business Question**: "What does it cost me to make/sell one more unit, and what do I gain from it?"
- **Input Fields**: Product select, Q range (min/max/step, reusing C03's sweep UI shape).
- **Input Units**: Units (Q); ₫/unit (MC/MR).
- **Tables/Columns**: Table `Q`, `TC(Q)`, `MC`, `TR(Q)`, `MR`.
- **Derived Fields**: `MC ≈ (TC(Q+1) − TC(Q))/1`, `MR ≈ (TR(Q+1) − TR(Q))/1` — discrete-difference
  approach, explicitly recommended over continuous calculus for a small-business unit-count context
  (`[FORMULA]` "Fits, but as a genuinely new formula" section).
- **Calculation Buttons**: `[TÍNH BIÊN]`-style button.
- **Calculation Result**: MC/MR series over the Q range.
- **Formula IDs**: New — `MC`, `MR` (proposed micro band; `[FORMULA]` explicitly: *"Not present
  anywhere in the catalog. Genuinely new"*).
- **Backend Endpoint**: `(proposed)` `POST ctx/func/formula/evaluate` once registered.
- **Persistence**: Reads A03/C03; no own state.
- **Validation**: Q range positive, step ≥ 1 (discrete-difference requires integer steps for a clean
  reading).
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa tính..." pattern.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Requires at least 2 Q points to compute any difference — block with a
  message if range collapses to 1 point.
- **Provenance**: `DERIVED`.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, MC/MR lines crossing at Q* —
  the classic MR=MC teaching chart.
- **Navigation**: From C03/F01; feeds H02, M01.
- **Dependencies**: Upstream: C03, F01. Downstream: H02, M01.
- **Can Extend Existing Screen? + Reason**: No — confirmed no MC/MR concept exists anywhere in the
  formula catalog or any screen (`[FORMULA]` grep result).

### H02 — Marginal Profit & Q* Indicator
- **Screen ID / Name**: H02 / Marginal Profit & Q* Indicator
- **Existing/New**: New
- **Program ID**: `SBIZ020A` (proposed)
- **Route**: `sbiz/020/a` (proposed)
- **Semantic Owner**: None.
- **Purpose**: Show marginal profit (`MR − MC`) and flag the Q where it crosses zero (the MR=MC
  optimum), as a lead-in to M01's full optimization treatment.
- **Business Question**: "At what production level does making one more unit stop being worth it?"
- **Input Fields**: Product select, Q range (from H01).
- **Input Units**: Units (Q); ₫/unit (marginal profit).
- **Tables/Columns**: Table `Q`, `Marginal profit`, flag column at the sign-change row.
- **Derived Fields**: `marginalProfit = MR − MC` per Q; `Q*` = the Q where `marginalProfit` crosses
  zero (nearest discrete point, not interpolated, consistent with H01's discrete approach).
- **Calculation Buttons**: `[TÍNH]`-style button (or reuse H01's result if already computed in-session).
- **Calculation Result**: Marginal-profit series + flagged Q*.
- **Formula IDs**: New — marginal profit (proposed micro band). **`Q*` itself is explicitly NOT a
  formula-registry concern** — `[FORMULA]`: *"a root-finding/optimization problem"* — this screen only
  **flags** the discrete Q* from H01's swept series; it does not run a continuous optimizer (that is
  M01's job).
- **Backend Endpoint**: Same as H01 for marginal profit; no optimizer call on this screen.
- **Persistence**: Reads H01's result; no own state.
- **Validation**: Same as H01.
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa tính..." pattern.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: If `marginalProfit` never crosses zero within the swept range (e.g.
  monotonically positive because `P > VC` and cost is linear — the exact case `[OPT]` describes:
  *"profit is monotonically increasing... with no interior maximum"*), show "Không tìm thấy điểm tối
  ưu trong khoảng đã chọn — mở rộng khoảng sản lượng hoặc xem Tối ưu hóa lợi nhuận (M01)" pointing the
  user to M01 for the capacity-ceiling framing `[OPT]` describes as the real question in that case.
- **Provenance**: `DERIVED`.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, marginal-profit-vs-Q with a
  zero-line marker.
- **Navigation**: From H01; links to M01 for the full optimization treatment.
- **Dependencies**: Upstream: H01. Downstream: M01.
- **Can Extend Existing Screen? + Reason**: Arguably **could be a tab within H01** (both share the same
  Q-range input and underlying MC/MR series) — flagged as a legitimate MERGE candidate, same caveat as
  F01/F02, kept separate here because the brief lists them as distinct screen IDs.

---

## 12. Group I — Price Analysis (I01–I02)

*SPLIT from old `[SCREENMAP]` row "Price analysis / price-scenario" (`SBIZ010A`).*

### I01 — Price-Point Analysis
- **Screen ID / Name**: I01 / Price-Point Analysis
- **Existing/New**: New screen; **existing formulas**
- **Program ID**: `SBIZ021A` (proposed)
- **Route**: `sbiz/021/a` (proposed)
- **Semantic Owner**: `#137`/`#138`/`#396` own the per-point math (real, `[FORMULA]`); no screen owns
  the "sweep across candidate prices" UI.
- **Purpose**: Show break-even/profit at each of several candidate price points for one product.
- **Business Question**: "If I priced this product differently, what would my break-even/margin look
  like?"
- **Input Fields**: Product select, list of candidate price points (add/remove rows).
- **Input Units**: ₫/unit (candidate prices).
- **Tables/Columns**: Table `Giá`, `CM`, `CMR`, `SL hòa vốn`, `DT hòa vốn` — one row per candidate
  price.
- **Derived Fields**: None beyond the per-row formula outputs.
- **Calculation Buttons**: `[TÍNH THEO GIÁ]`-style button.
- **Calculation Result**: One `BreakEvenResult`-shaped row per candidate price (reusing G01's exact
  result shape, called once per price point instead of once for the current price).
- **Formula IDs**: `#137`, `#138`, `#396` — existing, real, called N times (once per candidate price)
  — `[SCREENMAP]` row: *"Reuses break-even formulas per price point."*
- **Backend Endpoint**: Real — `POST ctx/func/formula/evaluate`, N sequential/parallel calls, same
  mechanism as G01's three calls (`sbiz009.a.vm.ts:116-135`), extended to a price loop.
- **Persistence**: Reads A03 for VC/FC; candidate price list is ephemeral or `(proposed)`
  localStorage-saved per product.
- **Validation**: Each candidate price must be > 0; duplicate-price rows blocked.
- **Loading State**: Real `ref<boolean>` pattern, covering the whole N-call batch.
- **Empty State**: "Chưa có mức giá nào để so sánh — thêm ít nhất một mức giá."
- **Error State**: `errorMessage` ref pattern; a partial-failure case (some price points succeed, one
  fails) should be handled explicitly — a real design decision beyond what G01's single-point call
  needed to consider.
- **Insufficient-Data State**: Same `INVALID`/no-economic-break-even handling as G02, per candidate
  price row (a price at or below VC).
- **Provenance**: `DERIVED`, `SCENARIO`-adjacent (each row is a hypothetical, not the current price) —
  `[PROV]`'s `SCENARIO` tag is arguably more precise than plain `DERIVED` here, since these are
  what-if prices, not the product's actual current price.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, break-even-units-vs-price or
  profit-vs-price line.
- **Navigation**: From A03/G01; feeds I02.
- **Dependencies**: Upstream: A03, G01 (shares its formulas). Downstream: I02, K01.
- **Can Extend Existing Screen? + Reason**: No — G01 is single-current-price only by its real, tested
  contract (`selectedProductId` → one calculation); turning it into a multi-price sweep would change
  its input shape and result cardinality, a different screen contract, not an extension.

### I02 — Price Scenario Comparison
- **Screen ID / Name**: I02 / Price Scenario Comparison
- **Existing/New**: New
- **Program ID**: `SBIZ022A` (proposed)
- **Route**: `sbiz/022/a` (proposed)
- **Semantic Owner**: None — `CapitalStructureScenarioEngine.compareFinancingPlans`'s A/B pattern
  (`capital_structure_scenario_engine.py:144-168`) is the nearest structural precedent (`[SCENRISK]`),
  not a literal reuse (wrong domain).
- **Purpose**: Side-by-side comparison of 2+ named price scenarios (not just a sweep table like I01,
  but an explicit "Scenario A vs Scenario B" framing).
- **Business Question**: "Between these specific pricing strategies, which is better, and on what
  metric?"
- **Input Fields**: 2+ named scenarios, each with its own price (and optionally its own VC/FC
  overrides).
- **Input Units**: Same as I01, per scenario.
- **Tables/Columns**: Side-by-side columns, one per scenario, rows = CM/CMR/BE units/BE revenue/margin
  of safety at an assumed volume.
- **Derived Fields**: A "winner" flag per metric, mirroring `compareFinancingPlans`'s
  `higherEpsPlanAtCurrentEbit: str` pattern (`capital_structure_scenario_engine.py:30`).
- **Calculation Buttons**: `[SO SÁNH]`-style button.
- **Calculation Result**: Labeled per-scenario results + a winner summary.
- **Formula IDs**: Same as I01 (`#137`/`#138`/`#396`), called once per named scenario.
- **Backend Endpoint**: Real formula-evaluate mechanism, same as I01.
- **Persistence**: `(proposed)` localStorage-saved named scenarios (CBM's `AssumptionStatus`-style
  "named, saved overlay" precedent, `[SCENRISK]` precedent #2).
- **Validation**: Requires ≥ 2 named scenarios to compare.
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Cần ít nhất 2 kịch bản để so sánh."
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Same `INVALID` handling as G02/I01, per scenario.
- **Provenance**: `SCENARIO` — `[PROV]`'s canonical use case: *"Output of the scenario engine... never
  persisted as if it were observed."*
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, grouped-bar comparison chart.
- **Navigation**: From I01; feeds N02.
- **Dependencies**: Upstream: I01. Downstream: N02.
- **Can Extend Existing Screen? + Reason**: No — a genuinely different interaction shape (named A/B/C
  comparison vs. I01's open-ended sweep table); could plausibly be a tab within I01 (same MERGE-flagged
  caveat as F01/F02 and H01/H02), kept separate per the brief's distinct screen IDs.

---

## 13. Group J — Demand (J01–J02)

*Genuinely absent from `[SCREENMAP]`'s old 18-row table — the elasticity formulas were noted as
"already registered" in `[FORMULA]` but no screen was ever proposed for them there. This is the
clearest example in this document of the finer 37-screen grain surfacing a capability the coarser old
table never enumerated at all, not merely splitting an existing row.*

### J01 — Demand Curve / Elasticity Input
- **Screen ID / Name**: J01 / Demand Curve / Elasticity Input
- **Existing/New**: New screen; **existing formulas**
- **Program ID**: `SBIZ023A` (proposed)
- **Route**: `sbiz/023/a` (proposed)
- **Semantic Owner**: `InternationalFinanceFormulas.priceElasticityOfDemand`/`.incomeElasticity`
  (`international/international_finance_formulas.py:64-73`) own the math, real and callable
  (`[FORMULA]`, exact catalog number "not confirmed this pass" per that doc's own caveat — flagged
  here, not re-resolved); no screen owns the UI.
- **Purpose**: Let the user enter observed %-change-in-quantity vs. %-change-in-price (or income) pairs
  and compute elasticity.
- **Business Question**: "How sensitive is demand for this product to a price change?"
- **Input Fields**: `percentChangeQuantity`, `percentChangePrice` (or `percentChangeIncome`).
- **Input Units**: % (both).
- **Tables/Columns**: Small form, not a grid (single-calculation screen, B1 pattern).
- **Derived Fields**: None beyond the elasticity result itself.
- **Calculation Buttons**: `[TÍNH ĐỘ CO GIÃN]`-style button.
- **Calculation Result**: Price elasticity (or income elasticity) value + a qualitative label (elastic/
  inelastic/unit-elastic, `|E| > 1` / `< 1` / `= 1`).
- **Formula IDs**: Existing — `priceElasticityOfDemand`, `incomeElasticity` (int'l band, exact `#`
  not confirmed this pass, `[FORMULA]`).
- **Backend Endpoint**: Real formula-evaluate mechanism, same call shape as G01, once the exact
  catalog number is confirmed (a genuine, small follow-up flagged by `[FORMULA]` itself, not resolved
  here).
- **Persistence**: `(proposed)` localStorage, per product.
- **Validation**: `percentChangePrice ≠ 0` (division by zero guard, same class of guard as G01's
  `p.price !== 0` check, `sbiz009.a.vm.ts:131`).
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa tính..." pattern.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Requires at least one observed price-change event (from D01 history) to
  compute a *real* elasticity rather than a manually-guessed one — if D01 has insufficient price
  variation, show "Chưa đủ dữ liệu biến động giá để tính độ co giãn — có thể nhập ước tính (ESTIMATED)."
- **Provenance**: `USER_OBSERVED` if computed from real D01 price/quantity changes; `ESTIMATED` if the
  user manually enters a guessed %-change pair — this screen is the clearest real use case in this
  spec for `[PROV]`'s `ESTIMATED` tag, which `[PROV]` itself notes has no shipped precedent yet.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, simple demand-curve sketch
  (illustrative, not a full regression).
- **Navigation**: From D01 (historical price/qty data source); feeds J02.
- **Dependencies**: Upstream: D01. Downstream: J02, I02.
- **Can Extend Existing Screen? + Reason**: No — no elasticity-input screen exists anywhere; the
  formula itself needs no extension (already callable), consistent with the E01/G01 "existing
  formula, new screen" pattern.

### J02 — Demand Sensitivity
- **Screen ID / Name**: J02 / Demand Sensitivity
- **Existing/New**: New
- **Program ID**: `SBIZ024A` (proposed)
- **Route**: `sbiz/024/a` (proposed)
- **Semantic Owner**: None — combines J01's elasticity with the proposed `TR(Q)` formula, neither of
  which has ever been combined in any existing screen.
- **Purpose**: Given J01's elasticity and a proposed price change, predict the resulting change in
  quantity and revenue.
- **Business Question**: "If I raise/lower my price by X%, what happens to my sales volume and total
  revenue?"
- **Input Fields**: Product select, proposed `%ΔPrice`, elasticity (from J01 or manually entered).
- **Input Units**: % (price change); elasticity is unitless.
- **Tables/Columns**: Table `%ΔPrice`, `Dự kiến %ΔQ`, `Dự kiến ΔTR`.
- **Derived Fields**: `predictedPercentChangeQ = elasticity × percentChangePrice`,
  `predictedTR = TR(Q × (1 + predictedPercentChangeQ/100))`.
- **Calculation Buttons**: `[TÍNH TÁC ĐỘNG]`-style button.
- **Calculation Result**: Predicted ΔQ, ΔTR for the proposed price change.
- **Formula IDs**: Existing elasticity formulas (J01) + new `TR(Q)` (proposed micro band).
- **Backend Endpoint**: Real for elasticity; `(proposed)` for `TR(Q)` once registered.
- **Persistence**: Reads J01, A03; no own state.
- **Validation**: Elasticity must be non-null (from J01 or manual entry) before this screen can
  compute.
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa có độ co giãn — tính ở J01 hoặc nhập ước tính."
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Same gate as its Empty State (elasticity is a hard prerequisite here,
  unlike most screens where insufficient data degrades gracefully to a message but still renders a
  form).
- **Provenance**: `DERIVED`/`SCENARIO` (a hypothetical price-change outcome, not an observed fact) —
  same `SCENARIO`-vs-`DERIVED` judgment call as I01.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, ΔTR-vs-%ΔPrice line, showing
  where revenue-maximizing price change would sit (illustrative, not a solved optimum — that is M01's
  job if elasticity data supports a real closed-form solve).
- **Navigation**: From J01; feeds I02, K01.
- **Dependencies**: Upstream: J01, A03. Downstream: I02, K01.
- **Can Extend Existing Screen? + Reason**: No — could plausibly merge into J01 as a second tab (same
  MERGE-flagged caveat pattern as other tightly-coupled pairs in this spec), kept separate per the
  brief's distinct IDs.

---

## 14. Group K — Scenario (K01–K02)

*SPLIT from old `[SCREENMAP]` row "Scenario engine (what-if)" (`SBIZ015A`).*

### K01 — Scenario Builder
- **Screen ID / Name**: K01 / Scenario Builder
- **Existing/New**: New engine pattern; new screen
- **Program ID**: `SBIZ025A` (proposed)
- **Route**: `sbiz/025/a` (proposed)
- **Semantic Owner**: `CapitalStructureScenarioEngine`'s pure-function sweep/compare shape
  (`capital_structure_scenario_engine.py:32-168`, `[SCENRISK]`) owns the *pattern*; CBM's
  `AssumptionStatus`/`cbm-assumptions-bridge.ts` localStorage overlay (`[ARCH]` §6, §17) owns the
  *persisted-overlay* pattern. Neither owns microeconomics content — both are pattern-only precedents,
  confirmed directly by `[SCENRISK]`'s own framing (*"EXTEND-pattern (not literal code reuse —
  different domain)"*).
- **Purpose**: Let the user define a named what-if scenario (override deltas on price/VC/FC/volume
  against the current A03/C baseline) and compute its resulting economics.
- **Business Question**: "What if I changed [price/cost/volume] — what would happen to my numbers?"
- **Input Fields**: Scenario name, product, override deltas (price, VC, FC, expected volume — any
  subset, unset fields fall back to A03's baseline).
- **Input Units**: Same units as the overridden fields.
- **Tables/Columns**: Form (B1 pattern) for the override inputs; no grid on the builder itself.
- **Derived Fields**: None on the builder; the computed scenario result is produced on `calculate()`.
- **Calculation Buttons**: `[TÍNH KỊCH BẢN]`-style button, never auto-run.
- **Calculation Result**: A labeled scenario result — CM/CMR/BE units/BE revenue (reusing G01's result
  shape) computed against the overridden inputs instead of the baseline.
- **Formula IDs**: `#137`/`#138`/`#396` (existing) or newer micro-band formulas depending on which
  fields are overridden, called exactly as G01/I01 already do — the scenario engine's job is to
  "sweep/label/compare, not to compute," per `[SCENRISK]`'s explicit design rule #4.
- **Backend Endpoint**: Real formula-evaluate mechanism for the underlying calc; `(proposed)` new
  Ninja endpoint if scenario *definitions* themselves need server-side persistence (not required for
  Phase 0 if kept localStorage-only).
- **Persistence**: `(proposed)` localStorage, named scenarios stored as a labeled overlay on the
  baseline — never mutating A03's stored data, per `[SCENRISK]`'s non-destructiveness rule (design
  principle #1: *"Never mutate observed/baseline data"*).
- **Validation**: Scenario name required and unique; at least one override field set (else it's just
  the baseline, not a scenario).
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa có kịch bản nào — tạo kịch bản mới."
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Requires A03 to have the selected product (same as G01's implicit
  requirement).
- **Provenance**: `SCENARIO` — canonical use case per `[PROV]`.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, scenario-vs-baseline
  comparison chart.
- **Navigation**: From A03/C/G01; feeds K02.
- **Dependencies**: Upstream: A03, C01-C03, G01. Downstream: K02, N01, N02.
- **Can Extend Existing Screen? + Reason**: No — no scenario-builder screen exists in this domain;
  the engine *pattern* is reusable, the screen is not (`[SCENRISK]` explicit framing).

### K02 — Scenario Comparison/Results
- **Screen ID / Name**: K02 / Scenario Comparison/Results
- **Existing/New**: New
- **Program ID**: `SBIZ026A` (proposed)
- **Route**: `sbiz/026/a` (proposed)
- **Semantic Owner**: Same pattern precedents as K01.
- **Purpose**: Show 2+ saved K01 scenarios side by side against the baseline.
- **Business Question**: "Of the what-ifs I've explored, which looks best, and how does each compare to
  today?"
- **Input Fields**: Select 2+ saved scenarios (from K01) + the baseline.
- **Input Units**: N/A (selection only).
- **Tables/Columns**: Side-by-side columns per scenario + baseline, same metrics as K01's result.
- **Derived Fields**: Delta-vs-baseline per metric, per scenario.
- **Calculation Buttons**: `[SO SÁNH]`-style button (or auto-computed from already-calculated K01
  results if all selected scenarios were already run — a real caching/design choice `(proposed, not
  resolved here)`).
- **Calculation Result**: Comparison table + deltas.
- **Formula IDs**: Same as K01, reusing already-computed results where possible.
- **Backend Endpoint**: Same as K01.
- **Persistence**: Reads K01's saved scenarios; no own additional state beyond the current selection.
- **Validation**: Requires ≥ 2 saved scenarios to exist.
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa có đủ kịch bản để so sánh — tạo thêm ở Scenario Builder."
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Same as Empty State here (hard prerequisite, like J02).
- **Provenance**: `SCENARIO`.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, grouped-bar or radar
  comparison.
- **Navigation**: From K01; feeds N01, N02.
- **Dependencies**: Upstream: K01. Downstream: N01, N02.
- **Can Extend Existing Screen? + Reason**: No — distinct business question from K01 (build one
  scenario vs. compare several), consistent with the brief's separate screen IDs; unlike some other
  pairs in this spec, this one is not flagged as a MERGE candidate because K01's builder is a
  form-heavy single-scenario flow and K02's comparison is a table-heavy multi-scenario flow — different
  enough interaction shapes to justify separate screens.

---

## 15. Group L — Sensitivity/Stress (L01–L02)

*SPLIT from old `[SCREENMAP]` row "Risk analysis (sensitivity/stress)" (`SBIZ016A`). Important
boundary note, per the task's explicit instruction to check whether the finer grain changes anything:
the brief's own grouping puts Sensitivity/Stress in **group L** and Risk/Decision in a **separate
group N** — the old doc's single `SBIZ016A` row covered what is now split not just within L (L01 vs
L02) but **across** L and N (see the N01/N02 section below for the boundary explanation). This is a
real structural change from the old doc's framing, not just a finer split of one row into two children
of the same parent.*

### L01 — Sensitivity Analysis
- **Screen ID / Name**: L01 / Sensitivity Analysis
- **Existing/New**: New engine pattern; new screen
- **Program ID**: `SBIZ027A` (proposed)
- **Route**: `sbiz/027/a` (proposed)
- **Semantic Owner**: `CapitalStructureScenarioEngine.debtCapitalScenarios`'s single-input sweep shape
  (`capital_structure_scenario_engine.py:60-87`, `[SCENRISK]`) — pattern only.
- **Purpose**: Sweep one input (price, VC, FC, or volume) across a set of levels and show break-even/
  profit at each.
- **Business Question**: "How sensitive is my profit to a change in [one specific input]?"
- **Input Fields**: Product, input-to-sweep selector, level set (e.g. −20%/−10%/base/+10%/+20%, per
  `[SCENRISK]`'s recommended default levels).
- **Input Units**: % (levels), matching the swept input's own unit for display.
- **Tables/Columns**: Table, one row per level: `Mức`, `Giá trị`, `CM`, `SL hòa vốn`, `Lợi nhuận`.
- **Derived Fields**: None beyond the per-level formula outputs.
- **Calculation Buttons**: `[CHẠY PHÂN TÍCH ĐỘ NHẠY]`-style button.
- **Calculation Result**: A labeled result per level, mirroring `debtCapitalScenarios`'s
  `list[...Result]` each labeled `f"debt-{i}"` (`:85`) — here labeled by level, e.g. `"price--20%"`.
- **Formula IDs**: `#137`/`#138`/`#396` or newer micro-band formulas, swept per level — no new formula
  IDs needed for the sweep mechanism itself, only for whichever underlying calc is being swept.
- **Backend Endpoint**: Real formula-evaluate mechanism, called once per level (N calls, same batching
  consideration as I01).
- **Persistence**: No own persisted state — ephemeral per the pure-function, non-destructive design
  rule (`[SCENRISK]` design principle #1).
- **Validation**: Level set must be non-empty; swept input must be one of the recognized fields.
- **Loading State**: Real `ref<boolean>` pattern, covering the whole sweep batch.
- **Empty State**: "Chưa chạy phân tích. Chọn biến số và bấm..." pattern.
- **Error State**: `errorMessage` ref pattern; partial-failure handling across the level batch, same
  consideration as I01.
- **Insufficient-Data State**: Same `INVALID`/no-break-even handling as G02, per level.
- **Provenance**: `SCENARIO` — explicitly **not** a probability distribution; `[SCENRISK]`'s risk
  section states this literally: *"deterministic parameter sweeps... not Monte Carlo simulation with
  assumed probability distributions."*
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, tornado chart or line-per-level.
- **Navigation**: From G01/E01; feeds L02, N01.
- **Dependencies**: Upstream: G01, E01. Downstream: L02, N01.
- **Can Extend Existing Screen? + Reason**: No — no sweep/sensitivity screen exists; the sweep *engine
  pattern* is reusable (`debtCapitalScenarios`'s shape), the screen is not.

### L02 — Stress Test
- **Screen ID / Name**: L02 / Stress Test
- **Existing/New**: New
- **Program ID**: `SBIZ028A` (proposed)
- **Route**: `sbiz/028/a` (proposed)
- **Semantic Owner**: `CapitalStructureScenarioEngine.ebitStressScenarios`'s shape
  (`capital_structure_scenario_engine.py:89-116`, `[SCENRISK]`: *"this is literally a stress test"*) —
  pattern only.
- **Purpose**: Sweep 2+ inputs together (e.g. volume −20% AND material cost +15% simultaneously) to
  show a combined worst-case/best-case picture.
- **Business Question**: "If several things go wrong at once, how bad does it get?"
- **Input Fields**: Product, 2+ inputs each with its own stress level.
- **Input Units**: % per input.
- **Tables/Columns**: Table, one row per combined scenario (e.g. "worst case," "base," "best case"),
  columns per L01 plus a combined-impact column.
- **Derived Fields**: None beyond per-combo formula outputs.
- **Calculation Buttons**: `[CHẠY STRESS TEST]`-style button.
- **Calculation Result**: Labeled combined-scenario results, mirroring `ebitStressScenarios`'s
  `f"ebit-{i}"` labeling (`:111-115`) — here e.g. `"worst-case"`/`"best-case"`.
- **Formula IDs**: Same as L01, applied per combined scenario.
- **Backend Endpoint**: Real formula-evaluate mechanism, batched.
- **Persistence**: No own state, ephemeral, same non-destructiveness rule.
- **Validation**: Requires ≥ 2 stressed inputs (else this degenerates to L01).
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa chạy stress test." pattern.
- **Error State**: `errorMessage` ref pattern.
- **Insufficient-Data State**: Same as L01.
- **Provenance**: `SCENARIO`, same explicit no-fabricated-distribution rule as L01.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, best/base/worst bar comparison.
- **Navigation**: From L01; feeds N01.
- **Dependencies**: Upstream: L01. Downstream: N01.
- **Can Extend Existing Screen? + Reason**: No — could plausibly be a mode toggle within L01 (single-
  vs. multi-factor sweep), flagged as a MERGE candidate consistent with other tightly-coupled pairs in
  this spec, kept separate per the brief's distinct IDs.

---

## 16. Group M — Optimization (M01–M04)

*M01/M02/M03 map roughly 1:1 to old `[SCREENMAP]` rows "Profit maximization" (`SBIZ011A`), "Cost
minimization" (`SBIZ012A`), "Resource/product-mix allocation" (`SBIZ013A`). M04 is additive — not
enumerated in the old table at all.*

### M01 — Profit Maximization
- **Screen ID / Name**: M01 / Profit Maximization
- **Existing/New**: New
- **Program ID**: `SBIZ029A` (proposed)
- **Route**: `sbiz/029/a` (proposed)
- **Semantic Owner**: None. `scipy.optimize.minimize`/`minimize_scalar` is the real, live-in-this-repo
  numerical precedent (`optimize_frontier.py:1,7`, `[OPT]`), but backs portfolio efficient-frontier
  math, not profit maximization — pattern only.
- **Purpose**: Find the profit-maximizing quantity for one product.
- **Business Question**: "What quantity should I aim to produce/sell to maximize profit?"
- **Input Fields**: Product, cost structure (from A03/C03), optionally a demand curve (from J01/J02) if
  the business is a price-setter rather than a price-taker.
- **Input Units**: Units (Q result); ₫ (profit result).
- **Tables/Columns**: Result panel (KPI strip), not a grid — single-answer screen.
- **Derived Fields**: `Q*`, `π* = π(Q*)`.
- **Calculation Buttons**: `[TÌM Q TỐI ƯU]`-style button.
- **Calculation Result**: `Q*`, `π*`, and — critically, per `[OPT]`'s finding — a **classification of
  which case applies**: linear/price-taker (*"profit is monotonically increasing... the real business
  question becomes what's the max Q achievable [a capacity/demand ceiling], not calculus"*) vs.
  genuine interior-optimum (price-setter with a real demand curve from J01/J02).
- **Formula IDs**: **Not a catalog formula** — `[FORMULA]`: *"Q* ... is not a 'formula' in this
  catalog's scalar-in/scalar-out sense at all — it's a root-finding/optimization problem."* Computed
  via closed-form MR=MC solve (linear case) or `scipy.optimize.minimize_scalar` (nonlinear case,
  `[OPT]` recommendation).
- **Backend Endpoint**: `(proposed)` new `fn.ctx` endpoint (never `uk.core`, per the hard constraint
  `[ARCH]` "Cross-cutting flags," `.claude/fn-be-python-ddd.md:21`) — no existing route computes this.
- **Persistence**: Reads A03/C03/J01-J02; no own persisted state.
- **Validation**: Requires `price > variableCost` for the problem to be economically meaningful at all
  (else identical `INVALID` framing as G02).
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa tính..." pattern.
- **Error State**: `errorMessage` ref pattern; a solver-non-convergence case is a real, additional
  failure mode beyond a simple HTTP error (`scipy.optimize` can fail to converge) — this screen needs
  to surface that distinctly, unlike any formula-evaluate screen in this spec.
- **Insufficient-Data State**: If no capacity ceiling and no demand curve are provided, the linear case
  has **no finite optimum** at all — show *"Không có sản lượng tối ưu hữu hạn — lợi nhuận tăng tuyến
  tính theo Q. Cần đặt trần công suất hoặc đường cầu để tìm Q tối ưu."* (no finite optimal Q — profit
  increases linearly with Q; a capacity ceiling or demand curve is needed), directly reflecting `[OPT]`'s
  finding rather than silently returning a meaningless number.
- **Provenance**: `DERIVED` (from `USER_OBSERVED`/`SCENARIO` inputs).
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, profit-vs-Q with `Q*` marked.
- **Navigation**: From H02 (Q* lead-in); feeds M04, N02.
- **Dependencies**: Upstream: H01, H02, J01, J02. Downstream: M04, N02.
- **Can Extend Existing Screen? + Reason**: No — no optimization screen exists anywhere in this repo
  (`[OPT]` confirmed: only `scipy.optimize` installed, used twice elsewhere, no dedicated screen for
  any business-decision optimization).

### M02 — Cost Minimization
- **Screen ID / Name**: M02 / Cost Minimization
- **Existing/New**: New
- **Program ID**: `SBIZ030A` (proposed)
- **Route**: `sbiz/030/a` (proposed)
- **Semantic Owner**: None.
- **Purpose**: For a fixed recipe (B01), choose the lowest-cost supplier per material (A05); for
  substitutable inputs, solve a small cost-minimizing mix.
- **Business Question**: "Am I sourcing my ingredients as cheaply as possible?"
- **Input Fields**: Product (recipe from B01), per-material supplier options and their prices (from
  A05/A04).
- **Input Units**: ₫/unit per supplier option.
- **Tables/Columns**: Table, one row per material: `Nguyên liệu`, `NCC hiện tại`, `Giá`, `NCC rẻ nhất`,
  `Giá rẻ nhất`, `Tiết kiệm`.
- **Derived Fields**: `savings = currentSupplierCost − minSupplierCost` per material.
- **Calculation Buttons**: `[TÌM NGUỒN RẺ NHẤT]`-style button.
- **Calculation Result**: Per-material minimum-cost supplier choice + total savings.
- **Formula IDs**: **Usually not a catalog formula at all** — `[OPT]`: for a fixed recipe, this
  *"degenerates to no optimization at all... a discrete min-over-suppliers per line item."* Only
  becomes a real LP if substitutable input ratios exist (`[OPT]`), in which case it shares M03's
  `scipy.optimize.linprog` mechanism.
- **Backend Endpoint**: `(proposed)` — trivial case can be computed client-side (a `Math.min` over
  supplier options per material); the LP case needs a new `fn.ctx` endpoint, same constraint as M01.
- **Persistence**: Reads B01, A04, A05; no own state.
- **Validation**: Requires ≥ 1 supplier option per material to compare against.
- **Loading State**: Real `ref<boolean>` pattern (relevant mainly for the LP case; trivial case is
  synchronous).
- **Empty State**: "Chưa có nhà cung cấp thay thế để so sánh."
- **Error State**: `errorMessage` ref pattern (LP case only).
- **Insufficient-Data State**: If only one supplier exists per material, this screen has nothing to
  optimize — show "Chỉ có một nhà cung cấp — không có gì để tối ưu" rather than a trivial no-op result
  presented as if it were a real finding.
- **Provenance**: `DERIVED`.
- **Chart Buttons / Chart Modal**: Optional bar of savings by material; not load-bearing for the
  trivial case.
- **Navigation**: From B01/A05; feeds M04.
- **Dependencies**: Upstream: A04, A05, B01. Downstream: M04.
- **Can Extend Existing Screen? + Reason**: No — no supplier-cost-comparison screen exists anywhere.

### M03 — Resource/Product-Mix Allocation
- **Screen ID / Name**: M03 / Resource/Product-Mix Allocation
- **Existing/New**: New
- **Program ID**: `SBIZ031A` (proposed)
- **Route**: `sbiz/031/a` (proposed)
- **Semantic Owner**: `scipy.optimize.linprog`/`.milp` (part of the already-installed `scipy>=1.11`)
  is available but **not currently imported anywhere in this repo** — confirmed by the same grep that
  found `minimize`/`curve_fit` as the only two live uses (`[OPT]`). No dependency addition needed, but
  real new backend code is needed.
- **Purpose**: Given limited capacity/material constraints and each product's contribution margin,
  find the product mix that maximizes total CM.
- **Business Question**: "Given my oven-hours/ingredient limits, what's the best mix of products to
  make?"
- **Input Fields**: Product list (from A03), per-product resource usage (e.g. oven-minutes per unit),
  per-resource capacity (e.g. total oven-minutes available).
- **Input Units**: Units per product; resource-hours/quantity per constraint.
- **Tables/Columns**: Constraint-input grid + result table `Sản phẩm`, `SL tối ưu`, `CM đóng góp`.
- **Derived Fields**: `totalCM = Σ(CMᵢ × Qᵢ*)`.
- **Calculation Buttons**: `[TỐI ƯU CƠ CẤU SẢN PHẨM]`-style button.
- **Calculation Result**: Optimal `Qᵢ*` per product + total CM.
- **Formula IDs**: **Not a catalog formula** — `[OPT]`: *"the textbook linear program... this is
  genuinely small-scale LP."* `max Σ(CMᵢQᵢ)` s.t. `Σ(usageᵢⱼQᵢ) ≤ capacityⱼ`, `Qᵢ ≥ 0`, solved via
  `scipy.optimize.linprog` (continuous) or `.milp` (if integer batch sizes are required — SciPy 1.9+,
  covered by the installed `scipy>=1.11`, `[OPT]`).
- **Backend Endpoint**: `(proposed)` new `fn.ctx` endpoint — no existing route, no existing dependency
  gap (`scipy.optimize.linprog` needs no new package).
- **Persistence**: Reads A03, E01 (CM); constraint inputs `(proposed)` localStorage.
- **Validation**: At least one binding constraint required; all usage/capacity values must be
  non-negative.
- **Loading State**: Real `ref<boolean>` pattern.
- **Empty State**: "Chưa thiết lập ràng buộc — thêm ít nhất một giới hạn nguồn lực."
- **Error State**: `errorMessage` ref pattern; **infeasible-problem** is a real, distinct failure mode
  (`linprog` can report infeasibility) that must be surfaced as its own message, not conflated with a
  generic HTTP error.
- **Insufficient-Data State**: Requires ≥ 2 products with recorded per-unit resource consumption —
  directly matching `[OPT]`'s own suggested `REGISTRY_ONLY` gating reason (*"requires ≥2 products with
  recorded per-unit resource consumption"*), surfaced here as this screen's literal insufficient-data
  message.
- **Provenance**: `DERIVED`.
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, optimal-mix bar chart.
- **Navigation**: From A03/E01; feeds M04, N02.
- **Dependencies**: Upstream: A03, E01. Downstream: M04, N02.
- **Can Extend Existing Screen? + Reason**: No — confirmed no LP-shaped screen exists anywhere
  (`[OPT]`).

### M04 — Optimization Model Registry
- **Screen ID / Name**: M04 / Optimization Model Registry
- **Existing/New**: New (additive — not in `[SCREENMAP]`'s old 18-row table at all)
- **Program ID**: `SBIZ032A` (proposed)
- **Route**: `sbiz/032/a` (proposed)
- **Semantic Owner**: **Pattern-EXTEND** of the econometrics `MODEL_REGISTRY`
  (`uk.fn/fn.ctx/func/dom/econometrics/model_registry.py:17-20,44-66,77-395`, `[ARCH]` §10) — a proven,
  real, working `RegistryStatus = ENABLED | CONDITIONALLY_ENABLED | REGISTRY_ONLY` pattern with a
  mandatory `ineligibility_reason_vi` when not fully wired. `[OPT]`'s own recommendation: *"A
  small-business optimization module should follow this same discipline."*
  This screen surfaces that registry's small-business equivalent, once it exists — it does not extend
  the *econometrics* registry itself (different domain, `[ARCH]` §10: *"no profit-maximization,
  cost-minimization, or resource-allocation model is registered here [today]"*).
- **Purpose**: Show which optimization capabilities (M01/M02/M03's underlying models) are actually
  computable today vs. registered-but-not-yet-eligible, and why.
- **Business Question**: "Which of these optimization tools can I actually use right now, and what's
  missing for the ones I can't?"
- **Input Fields**: None — read-only status display.
- **Tables/Columns**: Table `Model`, `Status (ENABLED/CONDITIONALLY_ENABLED/REGISTRY_ONLY)`, `Lý do`
  (reason, when not ENABLED).
- **Derived Fields**: None.
- **Calculation Buttons**: None — pure status display, no calculation.
- **Calculation Result**: N/A.
- **Formula IDs**: N/A — meta-screen, not a calculation screen.
- **Backend Endpoint**: `(proposed)` a small-business model-registry module + a `/registry`-style
  endpoint, mirroring the econometrics `MODEL_REGISTRY`'s own explicit instruction (*"the UI must read
  this field... never hard-code availability"*, `[ARCH]` §10 direct quote).
- **Persistence**: N/A (reads a code-level registry, not user data).
- **Validation**: N/A.
- **Loading State**: Simple fetch-on-mount spinner (this is one of the rare screens where an
  auto-fetch on mount is appropriate, since it's a read-only status display, not a calculation).
- **Empty State**: N/A (registry is always non-empty by construction, mirroring
  `model_registry.py`'s 23 always-present entries).
- **Error State**: Simple fetch-failure message if the registry endpoint is unreachable.
- **Insufficient-Data State**: N/A (this screen exists precisely to communicate insufficient-data/
  not-yet-wired states for the *other* M screens, not to have one itself).
- **Provenance**: N/A (capability-availability metadata, not business data — `[ARCH]` §10's explicit
  distinction: *"a different kind of status tag — capability-availability, not data-provenance."*).
- **Chart Buttons / Chart Modal**: None.
- **Navigation**: From M01/M02/M03; a diagnostic/reference screen, not part of the main task flow.
- **Dependencies**: Upstream: M01, M02, M03 (reflects their real status). Downstream: N02 (a
  recommendation should not claim an optimization result the registry marks `REGISTRY_ONLY`).
- **Can Extend Existing Screen? + Reason**: No — the econometrics Model Registry has no UI screen of
  its own found in this pass either (only a stated `/registry` endpoint contract, `[ARCH]` §10); this
  would be a new screen for a new (small-business) registry, following the same pattern, not literally
  sharing code with the econometrics one (different domain, different registry instance).

---

## 17. Group N — Risk/Decision (N01–N02)

*Boundary clarification versus L, restated from the L section: `[SCREENMAP]`'s old single row "Risk
analysis (sensitivity/stress)" (`SBIZ016A`) now maps to **group L** (the raw deterministic sweeps),
and old row "Decision screen (synthesis/recommendation)" (`SBIZ017A`) maps to **group N** — the
brief's finer grouping separates "run the sweeps" (L) from "flag risks and recommend a decision from
everything computed so far" (N). `[PLAN]`'s Phase G already bundles `SBIZ016A`+`SBIZ017A` together as
one phase (*"Sensitivity/stress testing, decision synthesis screen"*) — that phase-grouping is still
accurate at the implementation-sequencing level (L and N ship together, N depends on L), it just no
longer means "one screen" the way the old 18-row table's single-ID-per-old-row framing might suggest.*

### N01 — Risk Flag Summary
- **Screen ID / Name**: N01 / Risk Flag Summary
- **Existing/New**: New
- **Program ID**: `SBIZ033A` (proposed)
- **Route**: `sbiz/033/a` (proposed)
- **Semantic Owner**: None — aggregation logic over L01/L02's outputs; no existing screen aggregates
  sensitivity results into flagged risks anywhere in this repo.
- **Purpose**: Turn L01/L02's raw sweep tables into a short list of flagged risks (e.g. "profit turns
  negative if volume drops more than 15%").
- **Business Question**: "What should I actually be worried about?"
- **Input Fields**: Product/scenario select (reads L01/L02's already-computed sweeps).
- **Input Units**: N/A (aggregation, not new numeric input).
- **Tables/Columns**: Table `Rủi ro`, `Ngưỡng`, `Mức độ nghiêm trọng` (severity), sorted by severity.
- **Derived Fields**: A flag is generated wherever a swept level in L01/L02 crosses `π = 0` or
  `status` flips from `PROFITABLE` to `LOSS` (reusing G02's status classification) — a threshold-
  crossing detector, not a new formula.
- **Calculation Buttons**: `[TỔNG HỢP RỦI RO]`-style button (or auto-derived once L01/L02 have run —
  a real caching/design choice `(proposed, not resolved here)`, same class of decision as K02's).
- **Calculation Result**: Ranked list of flagged risks.
- **Formula IDs**: None new — pure aggregation/thresholding over L01/L02's existing formula outputs.
- **Backend Endpoint**: None required beyond L01/L02's own calls — this screen can be a pure client-
  side aggregation of already-fetched results.
- **Persistence**: Reads L01/L02; no own state.
- **Validation**: Requires L01 or L02 to have been run first.
- **Loading State**: N/A if purely client-side aggregation of in-memory results; real if it re-runs
  L01/L02 itself.
- **Empty State**: "Chưa có phân tích độ nhạy/stress test để tổng hợp — chạy L01/L02 trước."
- **Error State**: Inherits L01/L02's error states if it triggers their calculation itself.
- **Insufficient-Data State**: Same as Empty State — a hard prerequisite, not a graceful degradation.
- **Provenance**: `SCENARIO`-derived (flags are computed from `SCENARIO`-tagged sweep results).
- **Chart Buttons / Chart Modal**: `[Xem biểu đồ]` → `TableChartModal`, severity-ranked bar/heatmap.
- **Navigation**: From L01/L02; feeds N02.
- **Dependencies**: Upstream: L01, L02. Downstream: N02.
- **Can Extend Existing Screen? + Reason**: No — no risk-flagging/thresholding screen exists anywhere;
  could plausibly be a section within L02 rather than a standalone screen, flagged as a MERGE
  candidate consistent with other tightly-coupled pairs in this spec, kept separate per the brief's
  distinct IDs.

### N02 — Decision Synthesis
- **Screen ID / Name**: N02 / Decision Synthesis
- **Existing/New**: New
- **Program ID**: `SBIZ034A` (proposed)
- **Route**: `sbiz/034/a` (proposed)
- **Semantic Owner**: None. `cfo/004/a` ("Buồng Chỉ huy Chiến lược") is a title-level-only role-analog
  (top-level financial dashboard), not opened this pass, same caveat as F01's citation of it
  (`[SCREENMAP]` row: *"No existing screen synthesizes optimization + scenario + risk into a single
  recommendation view for any domain"*).
- **Purpose**: Aggregate K02 (scenario comparison), M04 (which optimizations are actually usable), and
  N01 (flagged risks) into one ranked recommendation.
- **Business Question**: "Given everything I've analyzed, what should I actually do?"
- **Input Fields**: None new — reads K02/M01-M04/N01's already-computed outputs; optionally a
  weighting/priority selector if multiple candidate decisions need ranking.
- **Input Units**: N/A.
- **Tables/Columns**: A short ranked list/table, not a dense grid — `Khuyến nghị`, `Lý do`, `Rủi ro
  liên quan`, `Độ tin cậy` (confidence, reflecting M04's `ENABLED`/`REGISTRY_ONLY` status of whatever
  optimization backs the recommendation).
- **Derived Fields**: A ranking score combining K02's comparison deltas, M01-M03's optimization
  results (only if M04 marks the relevant model `ENABLED`), and N01's risk flags — synthesis logic,
  not a new catalog formula.
- **Calculation Buttons**: `[TỔNG HỢP KHUYẾN NGHỊ]`-style button.
- **Calculation Result**: A ranked recommendation with its supporting reasons and caveats.
- **Formula IDs**: None new — pure synthesis over upstream screens' already-computed, already-formula-
  backed results.
- **Backend Endpoint**: None required beyond upstream screens' own calls — client-side aggregation, or
  `(proposed)` a dedicated synthesis endpoint later if the ranking logic grows non-trivial.
- **Persistence**: Reads K02, M01-M04, N01; no own persisted state (a recommendation is a point-in-time
  synthesis, not a stored fact — never should be silently treated as `USER_OBSERVED` data later).
- **Validation**: Requires at least one upstream input (K02 or M01-M03 or N01) to have real output —
  cannot synthesize from nothing.
- **Loading State**: N/A if purely aggregating already-computed upstream results.
- **Empty State**: "Chưa có đủ phân tích để đưa ra khuyến nghị — hoàn thành Scenario/Optimization/Risk
  trước."
- **Error State**: Inherits upstream error states.
- **Insufficient-Data State**: Same as Empty State.
- **Provenance**: A new, composite case — the recommendation itself should be tagged distinctly from
  its inputs (which carry their own `DERIVED`/`SCENARIO`/`ESTIMATED` tags); `[PROV]`'s 8-tag taxonomy
  has no single tag for "a synthesized recommendation over several already-tagged inputs" — flagged
  here as a real, small gap in the proposed taxonomy itself, not just an implementation gap.
- **Chart Buttons / Chart Modal**: Optional summary chart (e.g. a small multi-metric radar); not
  load-bearing — the ranked list is the primary output, consistent with LAW.md's rule that not every
  screen strictly needs a chart pane if the content isn't naturally chart-shaped (`[ARCH]` §19's
  table‖chart rule governs when a chart *is* shown, it does not mandate one on every screen).
- **Navigation**: Terminal screen in the dependency chain — no further downstream SBIZ screen consumes
  its output within this 37-screen list.
- **Dependencies**: Upstream: F01, F02, I02, K02, M01, M03, M04, N01. Downstream: none.
- **Can Extend Existing Screen? + Reason**: No — no synthesis/recommendation screen exists anywhere in
  this repo for any domain (`[SCREENMAP]` explicit confirmation, quoted above).

---

## 18. Group O — Time Series (O01–O03)

*Maps to old `[SCREENMAP]` row "Time-series (sales/cost trend over periods)" (`SBIZ018A`, explicitly
"reserved, not proposed for Phase 0" in that doc) — SPLIT into three screens here, but the
**NOT_APPLICABLE verdict itself is unchanged by the finer grain**: all three still require real
accumulated D01/D02 transaction history that does not exist yet, since D01/D02 are themselves NEW,
unimplemented screens in this same spec. This is the one group where checking the old verdict against
the finer grain confirms it holds exactly, rather than needing revision.*

### O01 — Sales/Cost Time-Series Trend
- **Screen ID / Name**: O01 / Sales/Cost Time-Series Trend
- **Existing/New**: New, deferred
- **Program ID**: `SBIZ035A` (reserved, proposed)
- **Route**: `sbiz/035/a` (reserved, proposed)
- **Semantic Owner**: None. `cf/002/a` ("Dự báo Dòng tiền," cash-flow forecast) is a corporate-scale
  time-series precedent, not opened line-by-line this pass (`[SCREENMAP]` row, same title-level-only
  caveat repeated here, not strengthened); `FormulaModule` has no small-business time-series capability
  (`[SCREENMAP]` row, direct claim).
- **Purpose**: Trend revenue/cost/profit over accumulated periods once D01/D02 have real history.
- **Business Question**: "How has my business performed over time?"
- **Input Fields**: Date range, metric selector (revenue/cost/profit).
- **Input Units**: ₫; period.
- **Tables/Columns**: Table of period-by-period values (deferred design, not finalized here).
- **Derived Fields**: Period-over-period % change (deferred).
- **Calculation Buttons**: `(proposed, deferred)`.
- **Calculation Result**: N/A until real data exists.
- **Formula IDs**: None yet — no small-business time-series formula exists in the catalog
  (`[SCREENMAP]`).
- **Backend Endpoint**: None yet.
- **Persistence**: Depends entirely on D01/D02 accumulating real rows over real elapsed time — not
  something Phase 0 can seed meaningfully (fabricating months of fake sales history to populate this
  screen would violate the brief's zero-fake-data rule more severely than any other screen in this
  spec).
- **Validation**: N/A — screen is gated before validation becomes relevant.
- **Loading State**: N/A.
- **Empty State**: N/A — superseded by the Insufficient-Data State below, which is this screen's actual
  default state for the foreseeable future.
- **Error State**: N/A.
- **Insufficient-Data State**: **This is this screen's primary state.** "Chưa đủ dữ liệu lịch sử để
  hiển thị xu hướng — cần tích lũy dữ liệu bán hàng/chi phí qua nhiều kỳ" (not enough historical data to
  show a trend — needs sales/cost data accumulated over multiple periods), directly matching
  `[SCREENMAP]`'s own framing: *"no real transactional history exists yet... a time-series screen has
  nothing to trend on until Phases B-C ship and accumulate data."*
- **Provenance**: `USER_OBSERVED` (once real), never `FORECAST`/`SEED_DEMO` presented as trend history.
- **Chart Buttons / Chart Modal**: `(proposed, deferred)` — table‖chart pattern applies once data
  exists.
- **Navigation**: From D01/D02 once they have real history.
- **Dependencies**: Upstream: D01, D02. Downstream: O02, O03.
- **Can Extend Existing Screen? + Reason**: No — `cf/002/a` is corporate-scale, different domain and
  data source; no extension path exists even once this module's own data matures.

### O02 — Seasonality / Period Comparison
- **Screen ID / Name**: O02 / Seasonality / Period Comparison
- **Existing/New**: New, deferred
- **Program ID**: `SBIZ036A` (reserved, proposed)
- **Route**: `sbiz/036/a` (reserved, proposed)
- **Semantic Owner**: None.
- **Purpose**: Compare the same period across years/seasons once enough history exists.
- **Business Question**: "Is this month better or worse than the same month last year?"
- **Input Fields**: Two+ period selectors. **Insufficient-Data State**: same as O01 — requires
  multiple years/seasons of D01/D02 history, an even higher bar than O01's single-trend requirement.
- **All other fields**: same NOT_APPLICABLE/deferred posture as O01, not repeated field-by-field here
  to avoid restating an identical "not yet buildable" answer three times — the single governing fact
  (no real transactional history exists) applies uniformly across O01-O03.
- **Dependencies**: Upstream: O01. Downstream: none.
- **Can Extend Existing Screen? + Reason**: No, same reasoning as O01.

### O03 — Forecast
- **Screen ID / Name**: O03 / Forecast
- **Existing/New**: New, deferred
- **Program ID**: `SBIZ037A` (reserved, proposed)
- **Route**: `sbiz/037/a` (reserved, proposed)
- **Semantic Owner**: None directly, though the econometrics Model Registry's time-series family
  (`model_family = TIME_SERIES`, `model_registry.py:23-27`, `[ARCH]` §10) is a genuine structural
  precedent for *how* a forecast model would eventually be registered honestly (`ENABLED`/
  `REGISTRY_ONLY` per data sufficiency) — not a usable model today for this domain (all 23 registered
  models are corporate econometric estimators, none product/sales-forecast-shaped, `[ARCH]` §10).
- **Purpose**: Project future sales/cost/profit from accumulated history.
- **Business Question**: "What should I expect next period, based on my trend so far?"
- **Input Fields / Result / etc.**: Same deferred, NOT_APPLICABLE posture as O01/O02 — governed by the
  same single fact (no real transactional history exists yet).
- **Provenance**: Would be `FORECAST` once real — `[PROV]`'s taxonomy explicitly notes this tag is
  *"only meaningful once real transactional history exists"*, i.e. this screen is the canonical
  eventual consumer of the one taxonomy tag none of the other 36 screens can legitimately use yet.
- **Dependencies**: Upstream: O01. Downstream: none.
- **Can Extend Existing Screen? + Reason**: No — the Model Registry's `TIME_SERIES` family is a pattern
  precedent, not a usable model for this domain today (`[ARCH]` §10).

---

## 19. Cross-cutting gaps surfaced by going screen-by-screen (not restated per-screen above)

- **No DB persistence for any of the 37 screens today, including the two real ones.** `[ARCH]` §8's
  finding (`uk.core/accounts/models.py` has zero model classes, zero non-framework migrations)
  applies unchanged; A03/G01 confirm it concretely — `localStorage` only (§0). Every proposed
  `(proposed)` backend endpoint in this document is a real, unstarted scope item, not a formality.
- **The proposed micro-formula band (`VC(Q)/TC(Q)/AFC/AVC/ATC/TR(Q)/π(Q)/CMR/MC/MR/marginal
  profit/marginOfSafety`) backs roughly a third of the 37 screens (C03, E02, F01, F02, G02, H01, H02,
  J02) and does not exist in the catalog yet** — `[FORMULA]`'s recommended `#520-535`-style band is
  still just a recommendation, not registered code. Until it lands, none of those eight screens can
  call a real backend for their core numbers, unlike G01/E01/I01/I02/J01 which ride entirely on
  formulas that already work today.
- **G01's real `BreakEvenResult` type carries no provenance field**, only a UI caption (§0) — every
  downstream screen in this spec that reuses G01's result shape (G02, I01, K01, L01) should close this
  gap in its own result type rather than repeat it, per `[PROV]`'s explicit recommendation that
  `DERIVED` values carry their originating formula ID as a queryable field.
- **No optimization/LP screen precedent exists anywhere** (`[OPT]`) — M01-M04 are the least-precedented
  group in this document; `scipy.optimize.linprog`/`.milp`/`.minimize_scalar` are available with zero
  new dependency, but zero lines of small-business optimization backend code exist today, and the
  econometrics `MODEL_REGISTRY` pattern M04 leans on is itself real but has never been extended outside
  econometrics.
- **The provenance taxonomy's 8 states are unevenly exercised across the 37 screens**: only 2 of 8
  (`SEED_DEMO`/`USER_OBSERVED`) are actually implemented anywhere (A03, §0); `SCENARIO` is needed by
  roughly a third of the screens (I, J, K, L groups) and has zero shipped precedent; `ESTIMATED` has a
  real, motivated first use case in J01 but is unimplemented anywhere; a genuinely new, ninth
  "synthesized recommendation" case surfaces at N02 that the existing 8-tag taxonomy does not name at
  all (§17, N02's Provenance field) — a real, small gap in `[PROV]`'s proposal itself, not just in the
  implementation.
