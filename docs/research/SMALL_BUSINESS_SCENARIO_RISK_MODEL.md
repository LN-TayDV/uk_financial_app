# Small-Business Microeconomics — Scenario & Risk Model (Phase 0)

**Status: RESEARCH — NO CODE.** Scenario-engine design (must be non-destructive, must never
overwrite observed data) and risk analysis approach (sensitivity/stress-test only, explicitly no
fabricated probability distributions), mapped against real precedent found in this codebase.

## Strong existing precedent #1 — `CapitalStructureScenarioEngine` (formula-layer, backend)

Located at `uk.fn/fn.ctx/func/dom/formula/capitalstructure/capital_structure_scenario_engine.py`
(202 lines, read in full), registered as `FormulaCatalog` #486-490
(`inventory.md:635-639`: `evaluateAtDebt`, `debtCapitalScenarios`, `ebitStressScenarios`,
`findMinimumWaccScenario`, `compareFinancingPlans`, all under band `capital-structure-analysis`,
`456-490`). This is a genuine, working scenario/stress-test engine already in production-shaped code
— the single closest and most directly reusable precedent found anywhere in this research pass. Its
actual methods (all read in full):

- **`evaluateAtDebt(input, targetDebt, baselineDebt, scenarioIndex, label)`**
  (`capital_structure_scenario_engine.py:32-58`) — evaluates one scenario at a given debt level,
  taking `baselineDebt` as an **input parameter for comparison**, never mutating any stored baseline.
  Returns a `CapitalStructureScenarioResult` tagged with `scenarioIndex` and `label` — i.e. every
  scenario result is self-describing, not a bare number.
- **`debtCapitalScenarios(input, baselineDebt, targetDebtLevels: Sequence[Decimal])`**
  (`:60-87`) — a **sweep**: runs `evaluateAtDebt`-equivalent logic once per level in
  `targetDebtLevels`, returns `list[CapitalStructureScenarioResult]` each labeled `f"debt-{i}"`
  (`:85`). This is the exact "sweep an input over a range, get one result row per point" shape a
  break-even/price-sensitivity table needs.
- **`ebitStressScenarios(input, fixedDebt, baselineDebt, ebitLevels: Sequence[Decimal])`**
  (`:89-116`) — **this is literally a stress test**: sweeps EBIT (a proxy for "how bad can the
  operating environment get") across `ebitLevels`, holding financing structure fixed, and re-evaluates
  each point via `evaluateAtDebt` (`:111-115`), labeled `f"ebit-{i}"`. Directly analogous to
  stress-testing a small business's assumptions (e.g. sales volume) while holding cost structure
  fixed.
- **`findMinimumWaccScenario(input, baselineDebt, targetDebtLevels)`** (`:118-142`) — a **grid search
  over a caller-supplied candidate set** (not a continuous optimizer) that returns the single best
  scenario by one metric (WACC). This is the right level of "optimization" for most small-business
  decision screens: evaluate a few concrete candidate choices and rank them, rather than a full
  continuous solve (which is the separate, heavier concern in
  `SMALL_BUSINESS_OPTIMIZATION_MODEL.md`).
- **`compareFinancingPlans(ebit, taxRate, planA, planB)`** (`:144-168`) — an explicit **A/B
  comparison** between two named, fully-specified alternatives (`FinancingPlan` objects with a
  `.name` field, `:157,161`), returning which plan wins at the current EBIT
  (`higherEpsPlanAtCurrentEbit: str`, `:30`).

**Non-destructiveness is structural, not just a convention here**: every method takes the baseline
(or both compared alternatives) as **explicit input parameters**, computes into a **new** result
object, and never reads or writes any persisted "current" state. There is nothing to overwrite — the
pattern is inherently non-destructive because it is pure-functional (`input → result`, no mutation of
stored data anywhere in the class). This is the strongest, most directly transferable pattern for a
small-business scenario engine: model a scenario module the same way — pure functions taking a
baseline `Business`/`Product`/`CostStructure` snapshot plus a set of overridden parameters, returning
a labeled result, never touching the underlying stored (observed) data.

## Strong existing precedent #2 — CBM's live/frozen assumption bridge (UI-layer, frontend)

Per `SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` §6, §17: `view/cbm/101/a/cbm101.a.vm.ts`'s
`AssumptionStatus = 'live' | 'frozen' | 'excluded'` (line 23) plus the `cbm-assumptions-bridge.ts`
`localStorage` overlay (load/save/clear at lines 17, 31, 35) is a **second, independently-proven**
non-destructive pattern, at a different layer: the original `pilot.bundle.json` /
`assumptions.bundle.json` files on disk are never rewritten by the UI (`cbm_web_service.py:29-49`
reads them read-only); user edits live entirely in `localStorage`, layered on top at runtime via
`CbmPilotEngine.setInputs()` (`cbm-pilot-engine.ts:315-325`, which sets values into an in-memory
`Map`, never writes back to the bundle). This is the "SET-vs-live bridge" the task brief referenced,
confirmed accurate.

**Difference between the two precedents, both useful**: precedent #1 (`CapitalStructureScenarioEngine`)
is a **stateless, pure-functional scenario evaluator** — good for "run N what-if variants and get N
labeled results" (sweeps, stress tests, comparisons) with nothing persisted. Precedent #2 (CBM
bridge) is a **stateful, persisted overlay** — good for "let the user park a single working set of
overridden assumptions that survives a page reload" without ever touching the canonical/observed
data. A small-business scenario module plausibly needs **both**: precedent #1's shape for
sensitivity/stress-test screens (ephemeral, parameter-sweep, chart-driven), and precedent #2's shape
for a genuine "named scenario" feature (save/name/switch-between multiple saved what-if sets) if that
capability is wanted beyond Phase 0's scope.

## Design for this module's scenario engine (plan only)

1. **Never mutate observed/baseline data.** Every scenario computation takes the current
   Business/Product/Cost snapshot (tagged per `SMALL_BUSINESS_DATA_PROVENANCE.md`'s taxonomy — real
   `USER_OBSERVED` values) plus a set of override deltas, and produces a new, separately-tagged
   `SCENARIO`-provenance result. This mirrors `CapitalStructureScenarioEngine`'s pure-function shape
   exactly.
2. **Label every scenario result** (as both existing precedents do — `label`/`scenarioIndex` in
   precedent #1, `status`/`sourceNote` in precedent #2) so a screen can display *which* scenario
   produced *which* number without ambiguity — required for the table‖chart pattern's chart-picker
   slot (`TableChartModal.vue`'s `#picker` slot, architecture doc §12-15) to let a user switch between
   scenario results in one modal.
3. **Sweep, don't fabricate.** A "price sensitivity" or "demand stress test" screen sweeps one or two
   input parameters (price, unit variable cost, expected volume) across a caller-chosen set of levels
   — exactly `debtCapitalScenarios`/`ebitStressScenarios`'s shape — and shows the resulting
   break-even/profit at each point. No random sampling, no assumed distribution.
4. **Route the actual math through the Formula Registry** (per LAW.md's hard rule, architecture doc
   §19: *"Formula: toán = Python `FormulaCatalog`"*), not a re-implementation inside the scenario
   engine itself — the scenario engine's job is to sweep/label/compare, not to compute; it calls the
   existing (or newly-registered, per the Formula Model doc) break-even/profit formulas once per
   scenario point, the same way `evaluateAtDebt` calls into `native/cs_scenario.py`'s kernel rather
   than inlining the WACC math itself.

## Risk analysis — sensitivity/stress-test only, explicitly no fabricated distributions

The brief's rule is followed literally: this module's "risk analysis" means **deterministic
parameter sweeps** (what happens to break-even/profit if volume drops 20%, or material cost rises
15%) — i.e. exactly precedent #1's `ebitStressScenarios` shape applied to microeconomics inputs — not
Monte Carlo simulation with assumed probability distributions over unobserved parameters. This
codebase **does** have a real Monte Carlo capability elsewhere (`FormulaCatalog` band `simulation`,
`266-275`, `MONTE_CARLO_SIMULATION` in `FormulaModule` — `formula_module.py:31`) — its existence is
noted here for completeness, but per the brief's explicit rule, this module must **not** invoke that
capability by fabricating a probability distribution over small-business inputs that were never
actually observed with enough history to estimate one. Confirmed no `numpy.random`/distribution-
fitting code was found wired into either scenario precedent above — both are purely deterministic
given their inputs.

**Recommended risk-screen shape for Phase 0/G** (plan only): a sensitivity table/chart per key input
(price, unit cost, fixed cost, volume) showing break-even and profit at a small set of
analyst-chosen stress levels (e.g. −20%/−10%/base/+10%/+20%), using the sweep pattern above, labeled
by scenario, never described as a "probability" of any outcome.
