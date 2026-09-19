# 09 — Analytics Engine Audit

**Status: RESEARCH — NO CODE CHANGED.** Sources: `01_SYSTEM_ARCHITECTURE_CURRENT.md` §6 (backend
agent), `PRODUCT_CAPABILITY_OWNERSHIP_MAP.md` (2026-09-01, screen-level duplication findings, not
re-derived), `03_SCREEN_REGISTRY.md` (fresh per-screen ajax classification).

## 1. The engine itself is real and substantial

`FormulaCatalog` declares formula IDs `#1-519` across ~20 bands. `POST /api/v1/formulas/evaluate` is
a real, live endpoint: `formula_web_service.py` → `CorporateFinanceFormulaService.evaluate` →
`FormulaEvaluateEngine.evaluate` → one of 6 `formula_evaluate_phaseN.py` dispatch files by numeric
range. This is not mocked — it is the one piece of backend infrastructure in this app that most
closely matches the directive's requested chain (`Raw Data → ... → Algorithm → Analysis Result`).
**Confirmed gaps**: formulas `#151-159` and `#250-254` have no dispatch case in their phase file —
reachable IDs, unimplemented.

Econometrics is the second real engine: `Model Registry` (23 models, `RegistryStatus` gating),
3 runnable (`FE-M-001` OLS, `FE-M-002` NLS, `FE-M-007` ADF), the rest `REGISTRY_ONLY` with an
explicit `ineligibility_reason_vi` and an `/estimate` endpoint that **rejects** rather than fakes an
unimplemented model. This is the one place in the whole app that already implements the directive's
own "capability-availability, never hardcoded" principle correctly.

## 2. The confirmed `BROKEN ANALYTICS PIPELINE` case

`func/ws/formula/formula_web_service.py`'s dedicated `/capital-structure/*` and `/scenario/*` REST
routes (6 endpoints) are hardcoded stub arithmetic — e.g. `/scenario/integrated` returns a literal
`{"wacc":0.1115,"apv":1050.0,...}` regardless of request body. The REAL engines these routes are
named after (`debtCapitalScenarios`, `findMinimumWaccScenario`, `apvDebtCapitalScenarios`,
`findMaximumApvScenario`, `rebalanceToTangency`, `integratedAnalysis`) exist, are wired into
`FormulaCalculationAppService`, and ARE reachable — but only via the generic `POST /evaluate` with
formula numbers 456-510, never via these dedicated routes. **Any frontend code calling the dedicated
routes gets fake numbers; the same calculation via the generic endpoint gets the real engine.** This
is the directive's own named `BROKEN ANALYTICS PIPELINE` pattern (§10: input changes, algorithm
should execute, result should change — here the "algorithm" silently isn't the algorithm at all for
one whole family of endpoints).

## 3. Confirmed duplicate-formula findings (screen level, from `PRODUCT_CAPABILITY_OWNERSHIP_MAP.md`)

Two genuine cases of a screen reimplementing a formula instead of calling the catalog:

- **Break-even**: `SBIZ009A` calls `#137`/`#138`/`#396` for real (confirmed still true,
  `03_SCREEN_REGISTRY.md`). `CFO003A` independently computes 3 break-even variants
  (`hoaVonKeToan`/`hoaVonTienMat`/`hoaVonTaiChinh`, `cfo003.a.vm.ts:304-306`) from 4 hardcoded
  constants, zero shared code, zero catalog ID. Not a duplicate-delete case — genuinely different
  business questions (per-product CVP vs. project-level capital budgeting) — but both variants
  should be newly cataloged, not left as inline arithmetic.
- **Z-Score**: `CFO002A` hardcodes its own 6.56/3.26/6.72/1.05 weights instead of calling the
  catalog's `#256`/`#257` Z-Score family — a documented, deliberate ADR pending BA reconciliation
  per the prior pass, not a silent oversight.

**One systemic, non-formula-level failure mode found across 10+ screens** (`[CAPMAP]` §3/§4,
consistent with this session's fresh confirmation that `CFO001,002,003,004,005,006,007,008,009,101`
all import the real `finance-formula-api.ts`): the **formula call itself is correctly shared**
(`#88` WACC called by 5 screens, `#17/#19` DSO/DPO called by `APAR001/002A`+`CFO007A`, all via the
real endpoint) — but **each of those screens independently fabricates the input data it feeds into
that real call**. This means "MIXED" in the screen registry (`03`) does not mean "half real" in a
comforting sense — it means "the math is real, the numbers going into the math are invented," which
produces a professionally-formatted, formula-correct, entirely fictional result. This is the
dominant analytics-pipeline failure mode in this app, more consequential than the smaller number of
fully-hardcoded (no formula call at all) screens.

## 4. Orphaned real backend capability

`InsightService.aparAging()`, `.cfForecast()`, `.liquidity()`, `.covenant()` are real, working
methods with (per the 2026-09-01 pass, not yet re-confirmed this session — **PENDING**) zero screen
callers, despite 4 screens (`APAR001-003A`, `DATA004A`, `CF002A`, `DATA003A`) independently
reimplementing the same aging-bucket/forecast/liquidity logic those methods already provide. This
is the directive's `ORPHAN ANALYTICS` pattern in reverse — not an unused formula, an unused *real
service* sitting next to 4-5 screens each solving the same problem locally.

## 5. `sbiz` domain has no model-registry-equivalent gating

Confirmed zero `RegistryStatus`/`REGISTRY_ONLY` references anywhere under `func/app/sbiz`,
`func/ws/sbiz` — flagged for the future Group M (Optimization) screens proposed in
`SMALL_BUSINESS_SCREEN_COUNT_PROPOSAL.md`: they will need to decide whether to adopt the
econometrics module's proven `RegistryStatus` pattern before shipping M01-M03, per that document's
own note (M04, the "Optimization Model Registry" screen, was cut in favor of an inline badge — the
badge still needs *some* backend status source to read from, which doesn't exist yet).

## 6. Formula-Registry-Candidate backlog (not yet cataloged, needed before the corresponding screen can be REAL)

- `CFO003A`'s 3 break-even variants (accounting/cash/financial).
- `CFO007A`'s percentile-interpolation benchmark scoring.
- A real Monte Carlo VaR/CVaR engine (to replace `CFO003A`'s illustrative static risk numbers).
