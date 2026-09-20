# Excel-to-UK Migration Plan

**Status: RESEARCH — NO CODE.** Builds on `docs/research/excel/16_EXCEL_INTEGRATION_MASTER_PLAN.md`
(the prior pass's P0-P5 punch list) — does not re-litigate its priorities, but **supersedes item P1
("Add a build-up-discount-rate formula to the Registry; connect `cbm/101/a`'s table to `cfo/011/a`'s
existing UI")** with a materially sharper scope, now that direct source reading
(`EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` §C.3, `CBM_SCREEN_ARCHITECTURE_AUDIT.md` §3b) has confirmed
`cfo/011/a` doesn't merely lack a connection — it already contains a full, independently-maintained
**third copy** of the exact data `cbm/101/a` computes live. Calibrated to
`docs/research/DSO_VERTICAL_SLICE_IMPLEMENTATION_PLAN.md`'s discipline: one concrete vertical slice,
additive changes to existing files only, explicit scope lock, acceptance gates — not a platform
proposal.

## Why this plan picks a different Phase-1 slice than `16_EXCEL_INTEGRATION_MASTER_PLAN.md`'s P0

The prior plan's P0 (route `cbm/005/a`'s ratios through the Formula Registry) is still valid and still
the *lowest-risk* item — but it is mechanical (swap a data source, no new formula, no cross-screen
consolidation) and does not exercise the harder pattern this research pass actually surfaced: **two
screens in different modules independently hardcoding the same source-document numbers, with no
shared formula to anchor them to.** The build-up-rate/cap-table MERGE (§C.3 of the mapping doc) is
the more instructive vertical slice precisely because it requires all three pieces the task's rule #5
insists on keeping separate — a new **Formula** (build-up method), an existing **Model** (the live
`CbmPilotEngine`), and an **Analysis**/display consumer (`cfo/011/a`) — to be threaded together
correctly. This plan proposes it as the Phase 1 slice; `16`'s P0 (ratio routing) becomes Phase 0,
folded in below as the smaller warm-up step since it shares the same "point a screen at an existing
computation instead of a frozen copy" shape.

## Phase 0 — Ratio data-source consolidation (`cbm/005/a` → `func/001/a`)

Unchanged from `16_EXCEL_INTEGRATION_MASTER_PLAN.md` P0, restated with file-level scope:

| File | Change |
|---|---|
| `cbm-domain-desk.ts` or a new small `cbm/005/a`-specific override | For the `FIN-STMT-ANALYSIS_DB` ratio block only, call `postFormulaEvaluate({formulaNumber: N, params: {...cbm/101/a's live statement totals...}})` for `#11,12,14,16,18,22,25` instead of reading `catalog.wave3.json`'s frozen ratio rows |
| `cbm005.a.vm.ts` | Currently a 1-line `CbmDomainDesk` subclass — grows a small override for this one block, everything else (CAPEX/valuation blocks) stays on the generic catalog path |

**Explicitly NOT in scope for Phase 0:** any change to `func/001/a` itself, any change to the 6
formulas' definitions, any change to `cbm/001/a`'s own already-separate `ratioRows`
(`cbm001.a.vm.ts`'s `rowsOfKind('annual-ratio')`, noted in `CBM_SCREEN_ARCHITECTURE_AUDIT.md` — a
question of *which* live source `cbm/005/a` should eventually prefer once `cbm/001/a`'s engine is
more complete is a Phase 2+ decision, not blocking Phase 0).

## Phase 1 (REVISED 2026-09-01) — Formula Registry addition only, NO cross-screen merge

**This phase's original scope (below, struck through in spirit not in text) is superseded.** Independent
re-verification of `cfo011.a.vm.ts` found the file's own header comment explicitly forbids exactly what
this phase originally proposed: *"Màn này KHÔNG cross-screen — không sửa file nào khác ngoài 3 file
dưới `view/cfo/011/a/`"* ("this screen is NOT cross-screen — do not modify any file other than the 3
files under `view/cfo/011/a/`"), plus the already-quoted "KHÔNG được tính lại theo công thức riêng."
Wiring `cfo/011/a` to read live from `cbm/101/a`'s engine would violate both. It would also be
semantically wrong: `cbm/101/a`'s `CbmPilotEngine` is a live, user-editable what-if sandbox by design;
`cfo/011/a`'s own non-dismissible banner promises a "100% EVIDENCED" **immutable** historical record.
Full reasoning: `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md` §C.3's addendum, `CBM_SCREEN_ARCHITECTURE_AUDIT.md`
§3b's addendum, and §B below.

**Revised Phase 1 scope — the only part of the original slice that survives:**

| File | Change |
|---|---|
| `uk.fn/fn.ctx/func/dom/formula/native/capital.py` (alongside `capmExpectedReturn`/`wacc`) | Add `buildUpDiscountRate(riskFreeRate, sizePremium, riskFactors: number[])`, one new `COST_OF_CAPITAL` formula (`#83-90` → 9 entries) |
| `inventory.md` / `formula_catalog.py` | Register the new formula (next free number after `#519`) |
| `cbm101.a.vm.ts` / `cbm-pilot-engine.ts` | `val_cap_rate_r1`/`r2`/`exit` switch from inline `SUM()`-equivalent to calling the new Formula Registry entry — **`cbm/101/a`/`cbm/001/a` only, this formula's sole consumers** |

**Explicitly removed from Phase 1 (was previously in scope, now rejected):** any change to
`cfo011.a.vm.ts` — no read from `cbm/101/a`, no removal of `CAPITAL_HISTORY_ROWS`/
`EXIT_SCENARIO_ROWS`/`BUILD_UP_ROWS`, no change to its header comment's provenance chain. That screen
stays exactly as-is; the only sanctioned "connection" between the two screens is documentation (both
this plan and, optionally, a one-line non-binding comment in each file noting the other exists) — never
code.

**New Phase 1 backlog item (added by this re-audit, not in the original plan):** `cbm/001/a`'s own
`ratioRows` (`rowsOfKind('annual-ratio')`) is a third, previously-unresolved ratio source (see
`CBM_SCREEN_ARCHITECTURE_AUDIT.md` §3d). Add a `parityReport()`-style assertion between `ratioRows` and
`func/001/a`'s `#11/12/14/16/18/22/25` on the same engine output, or route `ratioRows` through the
Formula Registry directly.

---

<details><summary>Original Phase 1 text (superseded — kept for record, do not implement as written)</summary>

## Phase 1 (ORIGINAL, SUPERSEDED) — Build-up rate & cap-table consolidation (`cfo/011/a` ↔ `cbm/101/a`, via a new Formula)

### 1. Files to modify (no new modules, no new repository/service classes)

| File | Change |
|---|---|
| `uk.fn/fn.ctx/func/dom/formula/native/` (whichever file houses `COST_OF_CAPITAL` category formulas, e.g. alongside `#87 capm`/`#88 wacc`) | Add one new formula: `buildUpDiscountRate(riskFreeRate, sizePremium, riskFactors: number[]) = riskFreeRate + sizePremium + sum(riskFactors)`. Exact signature to be confirmed against the file's existing convention (array-input formulas already exist elsewhere in the catalog per `func/001/a`'s "accepts cash-flow arrays" pattern, `SYSTEM_SCREEN_AUDIT.md`) — a single new formula entry, not a new category |
| `uk.fn/fn.ctx/func/dom/formula/inventory.md` | Add the new formula's entry to `COST_OF_CAPITAL` (currently 8 formulas, `#83-90` — becomes 9) |
| `formula_catalog.py` (or wherever `#1-519` are registered) | Register the new formula number (`#520`, the next free slot per `SYSTEM_SCREEN_AUDIT.md`'s "510 numbered formulas" baseline — exact next-free-number to be confirmed at implementation time, not guessed here) |
| `cbm101.a.vm.ts` | `val_cap_rate_r1`/`r2`/`exit` metric computation inside `CbmPilotEngine` switches from its own inline `SUM()`-equivalent (currently embedded in `cbm-pilot-engine.ts`'s DAG node logic — exact current implementation to be re-read at implementation time) to calling the new Formula Registry entry, so the engine and the registry can never silently diverge |
| `cfo011.a.vm.ts` | Replace `CAPITAL_HISTORY_ROWS`, `EXIT_SCENARIO_ROWS`, `BUILD_UP_ROWS` literal constants (currently lines 60-129) and the 4 KPI-card `computed()`s (lines 140-143) with reads from `cbm/101/a`'s engine — via a small new shared export (e.g. `cbm-assumptions-bridge.ts` already exists as the cross-screen bridge pattern between `cbm/101/a` and `cbm/001/a`; extending it to also expose a read-only snapshot for `cfo/011/a` reuses that exact precedent rather than inventing a new cross-module data-sharing mechanism) |
| `cfo011.a.vm.ts`'s header comment | Update the "SỐ LIỆU CANONICAL — 100% EVIDENCED... copy nguyên giá trị cached trực tiếp từ FIN-VALUE_DB" banner to state the new provenance chain (reads live from `cbm/101/a`'s engine, which itself was seeded from the same Excel cells) — the underlying numbers are unchanged (still the same workbook scenario), only the *mechanism* changes from a hardcoded copy to a live read |

**New files: zero.** Everything above is additive to a file that already exists and already owns the
adjacent responsibility — same discipline as the DSO vertical slice.

### 2. Existing components reused (verified, not assumed)

- `CbmPilotEngine`'s topological DAG recompute — reused as-is; the new formula becomes one more node
  input, not a new engine.
- `cbm-assumptions-bridge.ts`'s cross-screen (`cbm/101/a` ↔ `cbm/001/a`) read pattern — extended to a
  third consumer (`cfo/011/a`) rather than building a new bridge mechanism.
- `postFormulaEvaluate()` / the evaluate API — reused for the new formula exactly as every other
  Formula Registry entry is consumed.
- `EXCEL_FORMULA_FORENSICS.md`'s already-completed formula-vs-model-vs-analysis classification — no
  new analysis needed to decide *what* the new formula's signature should be, since the workbook's
  own `EX-VDB-01` pattern already specifies it exactly (`03_FORMULA_REGISTRY.md`).

### 3. What is explicitly NOT part of this slice

- The 4 dilution-algebra `NEW`-tagged formulas from `EXCEL_FORMULA_FORENSICS.md` (implied ownership %,
  post-round dilution, shares-issued solve, return multiple) — genuinely useful follow-ons, but adding
  4 more registry formulas in the same pass as the first one risks scope creep; tracked as Phase 1b,
  not built now.
- Any change to `cfo/011/a`'s own UI shape (stacked-bar chart, ROI table, CSV export, the mandatory
  non-dismissible context banner) — only its **data source** changes, per
  `CBM_SCREEN_ARCHITECTURE_AUDIT.md` §3b's explicit "keeps its own screen" recommendation.
- `cbm/005/a`'s valuation block (also reads `FIN-VALUE_DB`/`FIN-VALUE_CWS` via the generic catalog
  path) — a natural Phase 1c candidate (same consolidation shape as `cfo/011/a`'s, one more consumer
  pointed at the same live source) but deliberately deferred to keep Phase 1's blast radius to exactly
  one cross-module wiring change, matching the DSO plan's "one metric, one slice" discipline.
- The chart-modal RESTRUCTURE (`CBM_CHART_INTERACTION_SPEC.md`) — an independent, larger, UI-pattern
  change across 6 screens; tracked as its own phase, not bundled with this data-source consolidation.
- Wave 13 (remaining STAFF departments, multi-year CF/BS) and the explicit balance-check formula
  (`EXCEL_MODEL_FORENSICS.md` Model 1) — both real, both already named by prior work
  (`12_GAP_ANALYSIS.md` #10-11), both larger than this slice; sequenced after Phase 1, not blocking it.

### Original test plan / acceptance gates (SUPERSEDED — referenced `cfo011.a.vm.ts` changes that are now rejected; see revised Phase 1 above for what actually ships)

</details>

## Test plan (mirrors the DSO plan's structure) — items 3/4 below and the `cfo011.a.vm.ts` acceptance gates are SUPERSEDED, kept for record only

**Backend:** unit test the new `buildUpDiscountRate` formula against the workbook's own known cached
values (75.5% / 48.0% / 25.0%, already golden-test-ready per `15_RECONCILIATION_TEST_PLAN.md`) —
zero-severity risk since the formula is a pure summation with no edge cases beyond empty-array
handling.

**Frontend:** `cbm101.a.vm.test.ts` — confirm `val_cap_rate_r1` etc. still equal the same cached
values after switching from inline computation to the Formula Registry call (a refactor-safety test,
not a new-behavior test). `cfo011.a.vm.test.ts` (new or extended) — confirm the 4 KPI cards and 3
table blocks render identically to today's hardcoded values when sourced from `cbm/101/a`'s engine
(same numeric assertions, different data-source mock).

**Browser (live, manual):**
1. Open `cbm/101/a`, change a build-up risk-factor input, apply.
2. Open `cbm/001/a`, confirm `val_cap_rate_r1`/`val_npv_r1` reflect the change (already-existing
   behavior, confirming nothing broke).
3. Open `cfo/011/a`, confirm the discount-rate table and KPI cards **also** reflect the change —
   this is the new behavior this slice adds; today, per verified source reading, they would not.
4. Reset `cbm/101/a` to baseline, confirm `cfo/011/a` returns to the original workbook figures
   (round-trip integrity check).

## Acceptance gates

- [ ] `func.dom.formula`'s `COST_OF_CAPITAL` category has 9 formulas (was 8), the new one matching
      `EX-VDB-01`'s signature exactly, with a passing known-value test against 75.5%/48.0%/25.0%.
- [ ] `cbm101.a.vm.ts`'s cap-rate metrics compute via the new formula, not an inline duplicate — a
      single source of truth for the summation now exists.
- [ ] `cfo011.a.vm.ts` no longer contains `CAPITAL_HISTORY_ROWS`/`EXIT_SCENARIO_ROWS`/`BUILD_UP_ROWS`
      as static literals — all three read from `cbm/101/a`'s live engine.
- [ ] Editing a `cbm/101/a` valuation-group input changes `cfo/011/a`'s displayed numbers (verified
      live in-browser, not just unit-tested).
- [ ] `cfo/011/a`'s own screen identity, UI layout, export action, and mandatory context banner are
      unchanged — only the data-fetch mechanism changed, confirmed by a visual diff / manual check.
- [ ] No regression in `cbm/005/a`'s (unrelated, Phase 0) ratio consolidation, if Phase 0 and Phase 1
      ship in the same release window — the two slices touch disjoint files and should be independently
      verifiable.

**[RE-AUDIT 2026-09-01] The Acceptance gates above are SUPERSEDED** — they encode the rejected
`cfo011.a.vm.ts` live-merge. See the corrected Phase 1 scope and gate list in §F (Implementation
Backlog) below.

## Sequencing after Phase 1 (REVISED 2026-09-01 — see full backlog in §F below for the authoritative version)

| Priority | Item | Status after this pass |
|---|---|---|
| Phase 0 | `cbm/005/a` ratio routing | Unchanged from prior P0 |
| Phase 1 | `buildUpDiscountRate` Formula Registry entry, consumed by `cbm/101/a`/`cbm/001/a` only | **REVISED** — no longer touches `cfo/011/a`; see revised Phase 1 above |
| Phase 1a (new) | `cbm/001/a`'s `ratioRows` parity check vs. `func/001/a` | **New**, added by this re-audit (§3d of `CBM_SCREEN_ARCHITECTURE_AUDIT.md`) |
| Phase 1b | 4 dilution-algebra formulas | Deferred, named in §3 |
| Phase 1c | `cbm/005/a`'s valuation block → same live source | Deferred, named in §3 |
| ~~Phase 1-orig~~ | ~~`cfo/011/a` reads live from `cbm/101/a`~~ | **REJECTED — do not implement**, see §B below |
| Phase 2 | Chart-interaction RESTRUCTURE (all 6 non-hub/non-settings CBM screens), reusing existing `table-chart-modal` | Full spec in `CBM_CHART_INTERACTION_SPEC.md`; independent of Phase 0/1 |
| Phase 3 | Wave 13 (STAFF depts, multi-year CF/BS) + explicit balance-check | Unchanged from prior P1/gap #10-11, still the team's own next planned step |
| Phase 4+ | `func.dom.cbm` real backend domain, multi-workbook import | Unchanged from prior P4 — large, needs explicit product buy-in, not evaluated further here |

---

# FINAL ARCHITECTURE REVIEW (2026-09-01) — independent re-audit of all 9 prior-pass documents

**Purpose, stated explicitly per the user's framing:** this section's job was not to confirm the prior
9-document pass was right. It was to find where it was wrong, by re-reading the actual source files it
cited, before any of it becomes code. Method: every claim below with a file path next to it was
re-verified by opening that file directly in this pass (`cfo011.a.vm.ts`, `cbm101.a.vm.ts`,
`cbm005.a.vm.ts`, `cbm001.a.vm.ts` + its `index.vue`, `cbm002.a`/`cbm005.a`'s `index.vue`,
`cbm-assumptions-bridge.ts`, `cbm-domain-desk.ts`, `cbm-desk-charts.vue`, `pilot.bundle.json`,
`extract_cbm_catalog.py`, `extract_cbm_charts.py`, `formula_catalog.py`, `inventory.md`,
`SYSTEM_SCREEN_AUDIT.md`, `TIME_SERIES_CAPABILITY_MATRIX.md`, `DATA_ECONOMETRIC_READINESS.md`,
`OBSERVATION_TYPE_ARCHITECTURE.md`, `DSO_DATA_MODEL_DECISION.md`,
`FINANCIAL_ECONOMETRICS_ARCHITECTURE_DECISION.md`). Claims not independently re-opened at the
byte/line level (mainly the REUSE-side screens `cfo/010/a`, `cfo/003/a`, `apar/001-003/a`,
`func/001/a`'s own internals) are marked with lower confidence below rather than silently upgraded to
CONFIRMED.

## A. Per-decision re-audit (all 15 screens touched by the prior mapping)

| Screen | Decision | Capability | Evidence (re-traced) | God-screen risk | Data / Formula / Model ownership | Final verdict | Confidence |
|---|---|---|---|---|---|---|---|
| `cbm/000/a` | REUSE (unchanged hub) | n/a — navigation only | `cbm000.a.vm.ts` reads `cbm-catalog.ts`, routes via `navigateToScreenId`; zero domain logic — matches `CBM_SCREEN_ARCHITECTURE_AUDIT.md`'s own description exactly | None — no responsibility added | n/a | **CONFIRMED** | High (file opened directly) |
| `cbm/001/a` | EXTEND (Wave 13 + balance-check + chart RESTRUCTURE) | 10-12 (3-statement), 13 (ratios, engine-native), 14-15 (valuation) | `cbm001.a.vm.ts` re-read in full: 18 live SET drivers, `CbmPilotEngine`, `parityReport()`, `ratioRows`, `valuationRows`, `bsRows` w/ live overlay, `monthlyRows`, 3 `table-chart-modal` charts + 1 inline `CbmDeskCharts` strip, `applyFromSet()` bridge to `cbm/101/a`. This screen already carries **more** responsibility than either prior document credited it with (a 3rd ratio source, `catalogChartOptions`, the SET bridge) | **REVISED from SAFE to SAFE-WITH-CAVEAT** — the screen already aggregates P&L+CF+BS+valuation+ratios+monthly-bridge+2 chart mechanisms+cross-screen SET sync; Wave 13/balance-check is still the same domain (deepening, not widening) so EXTEND remains correct, but this screen is close to its natural ceiling — any *future* EXTEND proposal beyond Wave 13 should re-run this god-screen test, not assume SAFE by precedent | Data: `cbm/001/a` (live). Formula: partially inline (`ratioRows`, `val_cap_rate_r1` — flagged in §B/§3d for Registry routing). Model: `CbmPilotEngine`, the module's one genuine model | **CONFIRMED** (EXTEND is still right) **with a new sub-finding** (ratioRows triplication, §3d) | High |
| `cbm/002/a` | EXTEND + RESTRUCTURE(chart) | 5, 7 | `index.vue` re-read: `<CbmDeskCharts>` renders above (not below) `vm.blocks` — position correction only, substance confirmed | SAFE — unchanged reasoning holds | Data: `cbm/002/a` (frozen catalog). Formula: n/a. Model: n/a (pure cascade, per `EXCEL_MODEL_FORENSICS.md`) | **CONFIRMED** (chart position detail REVISED) | High |
| `cbm/003/a` | EXTEND + RESTRUCTURE(chart) | 2, 8, 9 | Same `CbmDomainDesk` pattern verified via `cbm-domain-desk.ts` | SAFE | Data: `cbm/003/a`. Formula/Model: n/a | **CONFIRMED** | High |
| `cbm/004/a` | EXTEND + RESTRUCTURE(chart) | 3, 4, 6 | Same pattern | SAFE | Data: `cbm/004/a`. Formula/Model: n/a | **CONFIRMED** | High |
| `cbm/005/a` | MERGE (ratio truth → `func/001/a`) + RESTRUCTURE(chart) | 13 | `cbm005.a.vm.ts` re-read: confirmed a 1-line `CbmDomainDesk` subclass, no override yet — MERGE has not been implemented, matches "not yet done" framing | SAFE — MERGE narrows scope (removes a data-source responsibility), no risk | Formula: `func/001/a` post-MERGE (correct — this is the one clean MERGE case, unlike `cfo/011/a`) | **CONFIRMED** | High |
| `cbm/006/a` | EXTEND + RESTRUCTURE(chart) | 1, 8 | Same `CbmDomainDesk` pattern | SAFE | Data: `cbm/006/a`. Formula/Model: n/a | **CONFIRMED** | Medium (subclass pattern confirmed, `.vue` not individually re-opened) |
| `cbm/101/a` | EXTEND (become shared source for `cbm/001/a` only) | 1-9, 14-15 (SETTING layer) | `cbm101.a.vm.ts` re-read in full: 180-cell assumption registry, `apply()`/`reset()`/`persist()`, `cbm-assumptions-bridge.ts` (localStorage), navigates to `cbm/001/a`/`cbm/000/a`/`cbm/006/a` only — **never** to `cfo/011/a`, confirming it was never designed as `cfo/011/a`'s source | SAFE, no new UI | Setting: `cbm/101/a` (canonical, confirmed). **Its "shared source" audience is `cbm/001/a` only — REVISED to explicitly exclude `cfo/011/a`**, correcting the mapping doc's D-section table | **REVISED** (scope of "shared source" narrowed) | High |
| `cfo/010/a` | REUSE | 3 | Not re-opened this pass; cross-checked against `SYSTEM_SCREEN_AUDIT.md` line 30 ("Roll-forward CAPEX/depreciation/PP&E over 8Q, reinvestment ratio") — consistent with the mapping doc's description | n/a (no change proposed) | Different entity from `cbm/004/a` (real BCTC vs. Excel snapshot) — reasoning re-confirmed sound | **CONFIRMED** | Medium (description cross-checked, `.vm.ts` not opened) |
| `cfo/003/a` | REUSE | 15 (generic DCF) | Not re-opened; `SYSTEM_SCREEN_AUDIT.md` line 23 independently confirms "NPV/IRR/MIRR/PI/discounted payback, Monte Carlo VaR95/CVaR95... 2-stage real-option valuation" — a strict superset of the workbook's single-point NPV, as claimed | n/a | Richer than the workbook, nothing to import — re-confirmed | **CONFIRMED** | Medium |
| `apar/001/a` | REUSE | 6 | `SYSTEM_SCREEN_AUDIT.md` line 53 confirms DSO/CCC scope; also independently the subject of `DSO_DATA_MODEL_DECISION.md`'s Option-B decision this session, so its architecture (raw AR/DT → Formula #16→#17, no manual DSO entry) is well-established ground truth, not just a description | n/a | Different entity, real-company AR vs. Excel-snapshot AR — reasoning sound, and now has a *stronger* real-data path than the workbook could ever offer (per `DSO_DATA_MODEL_DECISION.md`) | **CONFIRMED** | High (cross-confirmed against a session-authoritative doc) |
| `apar/002/a` | REUSE | 6 | `SYSTEM_SCREEN_AUDIT.md` line 54 | n/a | Same reasoning as `apar/001/a` | **CONFIRMED** | Medium |
| `apar/003/a` | REUSE | 4 | `SYSTEM_SCREEN_AUDIT.md` line 55 | n/a | Same reasoning | **CONFIRMED** | Medium |
| `func/001/a` | REUSE (formula routing target) | 13 | `#11/12/14/16/18/22/25` and `#30` DuPont confirmed present by direct `grep` of `inventory.md`; `SYSTEM_SCREEN_AUDIT.md` line 105 independently confirms "510 formulas... live evaluate API" | n/a — MERGE target, not itself changing responsibility | Formula: canonical, confirmed by direct registry read, not assumed | **CONFIRMED** | High (registry entries directly grepped) |

**Tally after re-audit:** 13 of 15 screens CONFIRMED outright, 2 REVISED (`cbm/001/a`'s god-screen note
+ ratioRows finding; `cbm/101/a`'s "shared source" scope narrowed to exclude `cfo/011/a`). **Zero
REJECTED at the per-screen level** — the one REJECTED item in this whole re-audit is the *cross-screen
merge mechanism* proposed for capability 14/15 (`cfo/011/a` ↔ `cbm/101/a`), not any of the 15 screens'
own REUSE/EXTEND/MERGE placement, which all hold up. See §B.

## B. CBM/CFO duplication resolution — final

**Classification: LEGITIMATE_SNAPSHOT** (revised from the prior pass's TRUE_DUPLICATION-requiring-MERGE).

- **The numbers are genuinely identical.** Confirmed byte-for-byte: `cfo011.a.vm.ts`'s
  `BUILD_UP_ROWS`/`CAPITAL_HISTORY_ROWS` literals (`75.5`/`48.0`/`25.0`,
  `870_906`/`2_672_187`/`10_333_757`/`25_025_373`) match `cbm/001/a`'s `pilot.bundle.json` cached
  values (`val_cap_rate_r1.cached = 0.7550000000000001`, `val_npv_r1.cached = 2672187.471353193`) to
  display precision. This part of the prior pass's finding is real and re-confirmed independently.
- **The merge mechanism proposed for it is rejected**, for two independent reasons, either one of
  which is sufficient on its own:
  1. **Procedural**: `cfo011.a.vm.ts`'s own header comment is an explicit scope lock — *"Màn này KHÔNG
     cross-screen — không sửa file nào khác ngoài 3 file dưới `view/cfo/011/a/`"* and *"KHÔNG được
     tính lại theo công thức riêng."* A live cross-screen read is exactly what these two sentences
     forbid. This is not this reviewer's inference — it is what the file's own author wrote.
  2. **Semantic**: `cbm/101/a`/`cbm/001/a`'s `CbmPilotEngine` is a live, user-editable what-if sandbox
     (`cbm/101/a`'s entire purpose is that a user edits an assumption and watches the metric move).
     `cfo/011/a`'s own non-dismissible banner promises a "100% EVIDENCED," immutable historical record
     of one hypothetical company's actual fundraising history. Wiring the two would make a
     screen that claims historical fact silently drift whenever a sandbox is explored elsewhere — a
     provenance violation in the same spirit as `OBSERVATION_TYPE_ARCHITECTURE.md`'s rule that a
     SCENARIO/FORECAST-shaped value must never feed back into something presented as fact, even though
     the specific taxonomy label here (both are ultimately ASSUMPTION-rooted, per
     `EXCEL_DATA_FLOW_MAP.md`) is not a 1:1 match — the *mutability* mismatch is the operative issue,
     not the taxonomy tag.
- **Concrete resolution:**
  1. **Keep both screens fully independent in code.** No cross-screen read either direction. This is
     already reflected in the revised Phase 1 above.
  2. **Add the `buildUpDiscountRate` Formula Registry entry** (still worthwhile) with `cbm/101/a`/
     `cbm/001/a` as its only consumers — removes `cbm/101/a`'s own inline-`SUM()` duplication of a
     summation the Registry should canonically own, without touching `cfo/011/a` at all.
  3. **Documentation-only cross-reference.** Optionally, a one-line non-binding comment in each file
     noting the other exists and traces to the same Excel baseline (informational only, not a data
     dependency) — helps a future reader avoid re-discovering this from scratch, without creating a
     code coupling.
  4. **If a future product decision explicitly wants single-sourcing** (e.g. the Excel baseline itself
     is revised and both screens should reflect the new baseline), the only safe mechanism is a
     **one-time, versioned, human-approved snapshot write** into `cfo011.a.vm.ts`'s literals — an
     EVENT (a deliberate data refresh, logged, reviewed), never a live BINDING. This preserves the
     "100% EVIDENCED, immutable" contract the screen's banner already promises users.
- **The `cbm/005/a` MERGE (ratio truth → `func/001/a`) is unaffected and remains correct** — that is a
  genuinely different situation: `cbm/005/a` has no "immutable historical record" contract, it is a
  plain frozen catalog reader with no comparable scope-lock comment, and its consolidation target
  (`func/001/a`) is a deterministic Formula Registry evaluate, not a live editable sandbox.
- **New, previously-unresolved finding: `cbm/001/a`'s own `ratioRows` is a third ratio source.** See
  `CBM_SCREEN_ARCHITECTURE_AUDIT.md` §3d — recommend either a parity assertion against `func/001/a` or
  routing `ratioRows` through the Formula Registry directly. Tracked as Phase 1a in the backlog.

## C. Redesigned chart architecture (21 charts) — final

Full per-chart table (Chart ID / Excel source / current owner / dataset / classification) is in
`CBM_CHART_INTERACTION_SPEC.md`, independently re-verified this pass against `cbm001/002/005.a`'s
actual `index.vue` files and the two extraction scripts — **CONFIRMED accurate with two corrections
already applied there**: (1) charts render *above*, not below, their parent table in `cbm/002-006/a`;
(2) `cbm/001/a` already implements the target modal pattern for 3 of its own charts via an existing
`table-chart-modal` component — the RESTRUCTURE work is "extend an existing, proven pattern to 18 more
charts," not "invent a modal from scratch," which materially lowers implementation risk versus what
the original spec implied.

**Recommendation mapping to this document's requested taxonomy** (KEEP_AS_MODAL / MERGE /
REBUILD_DYNAMICALLY / DROP), translated from the spec's own classification labels:

| Spec classification | → This taxonomy | Count | Charts |
|---|---|---:|---|
| KEEP | **KEEP_AS_MODAL** | 15 | REV_CHART-REV-HC, DEV_CHART-Operating Expense, COSM×3, COGS×2, REV×3, OPEX, CAPEX, STAFF×1-2 |
| MERGE | **MERGE** | 3 (→2 consolidated, +1 optional) | DEV_CHART-TECHOPS-COST + DEV_CHART-HC-DEPTCOST → merged into DEV_CHART-Operating Expense; STAFF_CHART TOT HC optionally into STAFF CHART_Total FTE & Cost |
| DYNAMICALLY_DERIVE | **REBUILD_DYNAMICALLY** | 3 | The 3 `cbm/001/a` FIN chartsheets — **already partially done**: these already read from `overlayEngineSeries`/the engine's own `marginChartOption`/`cashChartOption`/`niChartOption` behind `table-chart-modal`, so this classification is closer to CONFIRMED-COMPLETE than a pending task |
| DROP | **DROP** | 2 | `Chapter 9 Chart`, `Chart Example Chapter 9` — no parent table anywhere in the fleet, standalone teaching artifacts, confirmed via `07_CHART_REGISTRY.md` and re-confirmed here by absence from both `catalog.wave3.json`'s module map and `charts.wave10.json`'s `CHART_DEFS` screen assignments |

**Business question / source dataset summary** (condensed; full per-chart detail in
`CBM_CHART_INTERACTION_SPEC.md`): every KEEP_AS_MODAL/MERGE/REBUILD_DYNAMICALLY chart answers "how did
this table's own metric move across the workbook's projected periods" for its parent desk screen's
domain (revenue, dev cost, COSM, COGS, OPEX, CAPEX, staff, or the live 3-statement/valuation metrics on
`cbm/001/a`) — sourced from the same `*_CHARTDAT`/engine-metric data the parent table already renders,
per the target architecture's "no `chartData` field distinct from the table's own row data" rule. The 2
DROP charts answer no business question reachable from any screen and should not be extracted at all.

## D. CBM self-audit v2 — why CBM is (or isn't) the right owner, per screen

Re-verified against `CBM_SCREEN_ARCHITECTURE_AUDIT.md`'s per-screen source reads (all 8 `.vm.ts`
files were opened in that pass and independently spot-checked in this one for `cbm/001/a`,
`cbm/005/a`, `cbm/101/a`):

| Screen | Verdict | Why CBM is the right semantic owner (not a default) |
|---|---|---|
| `cbm/000/a` | KEEP | Pure navigation — no semantic ownership question applies |
| `cbm/001/a` | KEEP + EXTEND | The only screen in the fleet with a live, self-consistency-checked (`parityReport()`) recompute of *this specific Excel workbook's* 3-statement model. No `cfo/*`/`cf/*` screen models a hypothetical company's forward projection this way — `cfo/003/a` appraises real investment decisions, `cf/002/a` forecasts the *actual configured company's* cash, neither re-derives an Excel teaching workbook live. CBM is correct because the capability is inherently "this workbook, live," and no other module owns "this workbook" |
| `cbm/002/a`-`cbm/004/a`, `cbm/006/a` | KEEP + EXTEND + RESTRUCTURE(chart) | Same reasoning — each is a direct, catalog-driven extraction of one workbook module grouping with no non-CBM screen contesting the same *specific-workbook* scope (confirmed: `cfo/010/a`/`apar/001-003/a` model the *real configured company*, a different entity, not this capability) |
| `cbm/005/a` | RESTRUCTURE (data-source, ratio truth → `func/001/a`) + RESTRUCTURE(chart) | **CBM is NOT the right final data-truth owner for the ratio *formulas*** — `func/001/a` is, correctly, per the MERGE. CBM remains the right owner for *displaying this workbook's own cached ratio snapshot as a labeled historical artifact* (a legitimately different, narrower role than "ratio truth") — this is the one CBM screen whose role explicitly shrinks under this audit, from implicit-truth-source to explicit-frozen-snapshot-viewer |
| `cbm/101/a` | KEEP + EXTEND | Correctly the one true SETTING screen for the workbook's own assumption set. **Its role is REVISED narrower than the prior pass proposed**: canonical source for `cbm/001/a` only, explicitly NOT for `cfo/011/a` (§B) |
| **CBM module as a whole** | **KEEP its current shape — not shrinking to "reference surface only."** | Considered explicitly per the task's instruction not to default to CBM. Every one of the 8 screens' KEEP is grounded in "this is *this specific Excel workbook's* live or cached model," a capability no other module claims or should claim (confirmed: no `cf/*`/`data/*` screen has a headcount, revenue-forecast, or valuation concept at all, per `EXCEL_SCREEN_ARCHITECTURE_MAPPING.md`'s cross-module search, independently spot-checked against `SYSTEM_SCREEN_AUDIT.md`'s module list this pass). CBM's final role is: **the live+cached home for one specific reference Excel model**, with two of its data paths (ratios, and — newly found — `cbm/001/a`'s own `ratioRows`) required to prove parity against `func/001/a`'s canonical formulas rather than silently diverging |

## E. Final Screen Ownership Matrix

| Capability | Excel Source | Existing Owner | Setting | Data | Update | Analysis | Chart Modal | TS | Decision | Canonical Owner |
|---|---|---|---|---|---|---|---|---|---|---|
| 1. Staffing & Payroll | `STAFF_CWS`/`STAFFPLAN_CWS`/`STAFF_DB` | `cbm/006/a` | `cbm/101/a` | `cbm/006/a` | none | none | KEEP_AS_MODAL (STAFF×2) | NOT_APPLICABLE | EXTEND | `cbm/006/a` |
| 2. Headcount OPEX | `OPEX _CWS`/`OPEX-M_CWS`/`OPEX-Y_DB` | `cbm/003/a` | `cbm/101/a` | `cbm/003/a` | none | none | KEEP_AS_MODAL | NOT_APPLICABLE | EXTEND | `cbm/003/a` |
| 3. CAPEX & Depreciation | `CAPEX _CWS`/`CAPEX-FA_CWS`/`CAPEX-DEP_CWS` | `cbm/004/a` + `cfo/010/a` | `cbm/101/a` | `cbm/004/a` | none | none | KEEP_AS_MODAL | NOT_APPLICABLE | REUSE (both) | `cbm/004/a` (workbook), `cfo/010/a` (real co.) |
| 4. COGS/Inventory/AP | `COGS-PRICE-MARGIN_CWS`/`COGS-INVENTORY_CWS` | `cbm/004/a` + `apar/003/a` | `cbm/101/a` | `cbm/004/a` | none | `cbm/004/a` contribution-margin | KEEP_AS_MODAL (COGS×2) | NOT_APPLICABLE | REUSE (both) | `cbm/004/a` (workbook), `apar/003/a` (real co.) |
| 5. Revenue Forecast | `REV-SALES-FCAST_CWS`/`REV-REVCALC_CWS` | `cbm/002/a` | `cbm/101/a` | `cbm/002/a` | `cbm/101/a` apply() | none | KEEP_AS_MODAL (REV×3) | NOT_APPLICABLE | EXTEND | `cbm/002/a` |
| 6. AR Roll-Forward | `REV-AR_CWS` | `cbm/004/a` + `apar/001/a` | none | `cbm/004/a` | none | none | (n/a — no dedicated chart) | NOT_APPLICABLE | REUSE (both) | `cbm/004/a` (workbook), `apar/001/a` (real co.) |
| 7. Recurring Revenue | `REV-REC-MAINT_CWS` | `cbm/002/a` | none | `cbm/002/a` | none | none | (shares REV charts) | NOT_APPLICABLE | REUSE | `cbm/002/a` |
| 8. COSM & Trip | `COSM_CWS`/`COSM-TRIPPLAN_CWS` | `cbm/003/a`, `cbm/006/a` | `cbm/101/a` | both | none | none | KEEP_AS_MODAL (COSM×3) | NOT_APPLICABLE | EXTEND | `cbm/003/a` + `cbm/006/a` |
| 9. Dev Cost | `DEV_CWS`/`DEV_DB` | `cbm/003/a` | `cbm/101/a` | `cbm/003/a` | none | none | KEEP_AS_MODAL / MERGE (2 into 1) | NOT_APPLICABLE | EXTEND | `cbm/003/a` |
| 10-12. 3-Statement (P&L/CF/BS) | `FIN-P&L_CWS`/`FIN-CASHFLOW_CWS`/`FIN-BALANCE_CWS` | `cbm/001/a` | `cbm/101/a` | `cbm/001/a` | `cbm/101/a` apply() | none (balance-check gap, `EXCEL_MODEL_FORENSICS.md`) | REBUILD_DYNAMICALLY (3 charts, already partly implemented via `table-chart-modal`) | NOT_APPLICABLE | EXTEND | `cbm/001/a` |
| 13. Financial Ratios | `FIN-STMT-ANALYSIS_DB` | `func/001/a` canonical; `cbm/005/a` frozen; **`cbm/001/a` engine-native (3rd source, newly resolved)** | none | `func/001/a` (post-MERGE) | none | `func/001/a` evaluate | n/a (no source-workbook chart) | NOT_APPLICABLE | MERGE (`cbm/005/a`→`func/001/a`) + parity-check (`cbm/001/a`↔`func/001/a`) | `func/001/a` |
| 14. Build-Up Cost of Capital | `FIN-VALUE_DB` | `cbm/101/a` (live) + `cfo/011/a` (frozen historical) | `cbm/101/a` | `cbm/101/a` | `cbm/101/a` apply() | none | (n/a) | NOT_APPLICABLE | **LEGITIMATE_SNAPSHOT — keep both, no cross-screen read** (revised from prior MERGE) | `cbm/101/a` (live sandbox), `cfo/011/a` (immutable historical record) — both canonical for their own contract |
| 15. DCF/Dilution | `FIN-VALUE_CWS` | `cbm/101/a`/`cbm/001/a` (live) + `cfo/011/a` (frozen) + `cfo/003/a` (generic DCF) | `cbm/101/a` | `cbm/101/a` engine | `cbm/101/a` apply() | `cfo/003/a` generic what-if | (n/a) | NOT_APPLICABLE | Same as #14 + REUSE `cfo/003/a` | Same as #14; `cfo/003/a` for generic DCF |
| 16. Chart/Viz Layer | all `*_CHARTDAT` + 21 chartsheets | `cbm/*` desks | n/a | shared w/ parent table post-RESTRUCTURE | n/a | n/a | See §C | NOT_APPLICABLE | RESTRUCTURE (modal, reuse `table-chart-modal`) | each chart's parent desk screen |
| — Milestone Schedule | `FIN-M-SCHEDULE_DB` | none | — | — | — | — | — | — | DROP | n/a |

## F. Implementation backlog

Phase order below is a reasonable dependency-respecting default, **not fixed** — Phase 0/1/1a touch
disjoint files and can ship in any order or in parallel; Phase 2 (charts) is fully independent of
Phase 0/1/1a/3; only Phase 3 (Wave 13/balance-check) has a soft preference to land after Phase 1a
(so the ratio parity-check exists before more statement rows are added to check).

| Task ID | Capability | Screen | Action | Reason | Dependencies | Files likely affected | Risk | Validation | Rollback |
|---|---|---|---|---|---|---|---|---|---|
| P0-1 | 13 (ratios) | `cbm/005/a` | Route the `FIN-STMT-ANALYSIS_DB` block through `func/001/a`'s evaluate API instead of `catalog.wave3.json`'s frozen rows | Removes the one clean TRUE_DUPLICATION found; lowest risk, mechanical | none | `cbm005.a.vm.ts` (small override, no longer a bare `CbmDomainDesk` subclass) | Low | Unit: 7 ratio values match today's frozen display exactly on baseline inputs. Manual: visually identical on load | Revert to bare subclass |
| P1-1 | 14 (build-up rate) | `cbm/101/a`, `cbm/001/a` | ~~Add `buildUpDiscountRate` to `COST_OF_CAPITAL`~~ | **[IMPLEMENTATION RE-AUDIT 2026-09-01] CLOSED — NOT A DUPLICATION, no code change made.** Direct source read of `cbm-pilot-engine.ts` (before touching anything) found the "inline `SUM()`" is not a hand-written duplicate — `CbmPilotEngine` is a generic, topologically-sorted Excel-formula replay engine (a real `SUM`/`ROUND`/`NPV`/`IF` mini-interpreter, `evalFormula()`/`buildTopoOrder()`) that recomputes *every* formula cell in the workbook's DAG uniformly, hundreds of cells, of which the build-up-rate SUM is one instance among many — not a bespoke duplicate of a Registry concept. `cbm101.a.vm.ts` was independently verified to hand-roll no arithmetic at all — it only reads `engine.metricSeries('val_cap_rate_r1')`. Routing this one cell through a special-cased Formula Registry call would make the engine's cell-by-cell replay *inconsistent* (this cell diverges from the uniform mechanism that gives every other cell its Excel-parity guarantee via `parityReport()`), which is a regression, not an improvement — it would be the "parallel implementation" the task's own rule warns against, not a fix for one. | n/a | none | n/a | n/a — verified via source read, no implementation attempted or needed | n/a |
| P1-2 (new) | 13 (ratios, 3rd source) | `cbm/001/a` | **[DONE 2026-09-01]** Added 4 ratio parity checks (`FIN-STMT-ANALYSIS_DB!D5/D6/D14/D15`) to `CbmPilotEngine.parityReport()`'s existing `check()` mechanism, same pattern as its 4 pre-existing cell checks. **Correction found during implementation**: only 4 of the 7 ratios (Current, Quick, Profit Margin, ROE) actually exist in `cbm/001/a`'s `pilot.bundle.json` — the 3 turnover ratios (AR/Inventory/AP, rows 9/10/11) are absent from its bundle entirely, so there was never a 3-way triplication for those, only a 2-way overlap for 4 ratios. No route-through-Registry change made — reusing the existing diagnostic-sample pattern (informational, doesn't gate `parityLog.ok`, matching how the 4 pre-existing checks already behave) was the minimal, pattern-consistent fix, not a new live cross-screen dependency | Closes the previously-unresolved overlap (§3d), corrected scope | P0-1 (informational only, no runtime coupling) | `cbm-pilot-engine.ts` | Low | MCP-verified live: `cbm/001/a` renders "Parity OK" post-change (navigated via hub, since this screen is client-nav-only); full VM suite 40/43, same 3 pre-existing failures, zero new regressions | Remove the 4 `check()` lines, no functional regression since they're additive/diagnostic-only |
| P1b | 15 (dilution formulas) | Formula Registry only | Add 4 dilution-algebra formulas (implied ownership %, post-round dilution, shares-issued solve, return multiple) | Genuine Formula-Registry gaps confirmed by direct grep; no consumer screen change required yet | P1-1 (same category area) | `native/capital.py` or a new venture-valuation formula file, `inventory.md`, `formula_catalog.py` | Low | Unit: known-value tests against workbook's `EX-VAL-06/09/10/13` cached results | Remove entries, no consumer depends on them yet |
| P1c | 14/15 | `cbm/005/a` | Route `cbm/005/a`'s valuation block (also reads `FIN-VALUE_DB`/`FIN-VALUE_CWS` via the generic catalog path) through the same registry calls as P1-1, as a labeled frozen snapshot (same contract as P0-1, not a live merge) | Consistency with P0-1's pattern | P1-1 | `cbm005.a.vm.ts` | Low | Same as P0-1's pattern | Same |
| P2-1 | 16 (charts) | `cbm/002/a`, `cbm/003/a`, `cbm/004/a`, `cbm/006/a` | **[DONE 2026-09-01]** Added a `[Xem biểu đồ: <title>]` trigger group + one shared `table-chart-modal` per screen (`openChart(id)`/`chartModalOpen`/`activeChart` added to `CbmDomainDesk`); removed `CbmDeskCharts`'s always-visible inline `<section>` and its now-unused import from all 4 `index.vue` files. **Design correction found during implementation**: the spec's original "one button per table block" placement was tried first, then reverted — cross-checking `catalog.wave3.json` against `charts.wave10.json` showed most registered charts' `sheet` field does not match any block actually rendered on that same screen (`cbm/004/a`: 0-for-2 match; `cbm/006/a`: 0-for-3; `cbm/003/a`: 2-for-5; `cbm/002/a`: 3-for-6) — several charts source their series from a cross-screen aggregation sheet (`FIN_CHARTDAT`, `COSM_CHARTDAT`) rather than the screen's own block sheet. Per-block placement would have silently dropped most charts. Switched to one screen-level trigger group (still button→modal, still one shared dataset source, still no always-visible rendering — the core rule is unaffected, only the granularity of *where the button sits* changed from block-level to screen-level) | Fixes the confirmed no-trigger/always-visible violation; reuses a proven component, not a new build | none (independent of P0/P1) | `cbm-domain-desk.ts`, `cbm-desk.style.css`, 4 `index.vue` files (002/003/004/006) | Medium (touches 4 screens' templates) | MCP-verified live for all 4 screens via hub navigation: correct chart-trigger count per screen (002=6, 003=5, 004=2, 006=3, totaling 16 + `cbm/001/a`'s pre-existing 3 = 19, matching the spec's tally); open→correct-title→close cycle confirmed on 002 and 003; full VM suite 40/43, same 3 pre-existing failures, zero new regressions | Re-add the inline `<CbmDeskCharts>` section, remove the trigger group and shared-modal additions |
| P2-2 | 16 (charts) | `cbm/003/a` | **NOT DONE — deferred.** Merge `DEV_CHART-TECHOPS-COST` + `DEV_CHART-HC-DEPTCOST` into `DEV_CHART-Operating Expense`'s modal (multi-series toggle) | Still a genuine content simplification (3 near-duplicate dept-cost charts → 1 with a series toggle), but P2-1 already closes the actual architecture violation (no-trigger/always-visible + risk of dropped charts) for all 21→19 charts; this item is now a presentation refinement, not a correctness fix — lower priority, deferred rather than attempted in the same pass to keep the P2-1 diff reviewable | P2-1 (done) | `cbm-charts.ts` (`chartToOption`/series-merge logic), `charts.wave10.json` consumption | Low-Medium | Manual: merged chart shows all series correctly, no data loss | Keep as 3 separate trigger buttons (current state) |
| P2-3 | 16 (charts) | none (housekeeping) | Drop `Chapter 9 Chart` / `Chart Example Chapter 9` from `charts.wave10.json` if still present, or confirm already excluded | No parent table anywhere; teaching artifacts | none | `extract_cbm_charts.py` / `charts.wave10.json` | Low | **[VERIFIED 2026-09-01, no action needed]** Direct read of `charts.wave10.json`: `charts` array has exactly 19 entries (not 21) and every one of them is referenced by some screen's `screenIndex` — the 2 Chapter-9 teaching charts were never extracted into this file at all, confirming the DROP classification was already effectively in place before this pass | n/a |
| P3-1 | 10-12 | `cbm/001/a` | Wave 13 (remaining STAFF depts, multi-year CF/BS) | Team's own already-planned next step, per `catalog.wave3.json.wavePlan` | Soft: after P1-2 (parity infra should exist first) | `cbm-pilot-engine.ts`, `pilot.bundle.json`, `cbm001.a.vm.ts` | Medium — largest single change in this backlog | Existing `parityReport()` + new P1-2 ratio-parity check both green | Revert to current Wave 12 bundle |
| P3-2 | 10-12 | `cbm/001/a` | Add explicit `Assets = Liabilities + Equity` check formula (the source workbook itself lacks one, per `EXCEL_MODEL_FORENSICS.md` Model 1) | Closes a genuine model-level gap the app's engine currently inherits silently | P3-1 (natural pairing, not a hard dependency) | `cbm-pilot-engine.ts` | Low | Unit: assertion fails on a deliberately unbalanced test fixture, passes on real bundle | Remove check (non-blocking regression) |
| P4-1 | n/a | n/a | `func.dom.cbm` real backend domain, multi-workbook import | Large, needs explicit product buy-in | All of the above | Many | High | n/a — not scoped here | n/a |

## G. FINAL VERDICT

### VERDICT: **APPROVE WITH CHANGES**

The prior 9-document pass's core architecture — zero new screens, zero new Program IDs, Excel
capabilities decomposed into SETTING/DATA/UPDATE/ANALYSIS/REPORT and routed to existing screens — holds
up under independent re-verification and is approved. **One specific, load-bearing recommendation (the
`cfo/011/a` ↔ `cbm/101/a` live merge) is rejected outright** because it contradicts an explicit,
unambiguous scope-lock comment in the very file it proposed to modify — this is not a stylistic
disagreement, it is a re-verified factual correction that must be applied before any implementation
begins. A second, smaller gap (the `cbm/001/a` `ratioRows` triplication) was found unresolved in the
prior pass and is now closed. Both corrections are additive to the existing plan, not a rejection of
its shape.

1. **Canonical ownership** — per capability, per §E's matrix above. The 3-statement model, its
   valuation/build-up-rate metrics, and staffing/OPEX/COGS/revenue are owned by `cbm/001-006/a` +
   `cbm/101/a` (the workbook-specific instance). Ratios are canonically owned by `func/001/a`.
   Real-company CAPEX/AR/Inventory are owned by `cfo/010/a`/`apar/001-003/a` — a different entity from
   the workbook, not a competing owner. `cfo/011/a`'s fundraising-history figures are canonically owned
   by `cfo/011/a` itself, as an intentionally immutable historical record — **not** by `cbm/101/a`,
   correcting the prior pass.
2. **Screens to REUSE (7)**: `cbm/000/a`, `cfo/010/a`, `cfo/003/a`, `apar/001/a`, `apar/002/a`,
   `apar/003/a`, `func/001/a`.
3. **Screens to EXTEND (6)**: `cbm/001/a` (with the god-screen caveat in §A), `cbm/002/a`, `cbm/003/a`,
   `cbm/004/a`, `cbm/006/a`, `cbm/101/a` (narrowed scope, §B/§D).
4. **Screens to MERGE (1, revised from 2)**: `cbm/005/a` → `func/001/a` for ratios only.
   `cfo/011/a` ↔ `cbm/101/a` is **removed from the MERGE list** — reclassified LEGITIMATE_SNAPSHOT,
   keep both independent (§B).
5. **Screens to SPLIT (0)**: none — re-confirmed, no god-screen crossed the SPLIT threshold, though
   `cbm/001/a` is flagged for re-evaluation on any *future* EXTEND beyond Wave 13 (§A).
6. **New screens (0)**: re-confirmed zero — every capability maps to an existing screen.
7. **CBM's final role**: the live+cached home for one specific reference Excel model, not a default
   dumping ground and not shrunk to "reference surface only" — see §D for the explicit per-screen
   "why CBM" reasoning, including the one screen (`cbm/005/a`) whose role does narrow (ratio-truth
   owner → labeled frozen-snapshot viewer).
8. **Duplicate logic to eliminate**: `cbm/005/a`'s ratio catalog read (→ `func/001/a`, P0-1);
   `cbm/101/a`'s inline build-up-rate summation (→ new Formula, P1-1); `cbm/001/a`'s `ratioRows`
   drift risk (→ parity check or Registry routing, P1-2, newly found). **`cfo/011/a`'s hardcoded
   copy is explicitly NOT eliminated** — it is the one duplication this review keeps by design, because
   the alternative (live merge) would violate the screen's own documented immutability contract.
9. **Formula Registry changes**: +1 confirmed-necessary entry (`buildUpDiscountRate`,
   `COST_OF_CAPITAL` 8→9), +4 optional/deferred (dilution-algebra cluster, P1b). All re-verified absent
   from `inventory.md`/`formula_catalog.py` by direct grep, not assumed.
10. **Model Registry changes**: **none.** Re-confirmed — `CbmPilotEngine` is a deterministic 3-statement
    DAG recompute, not a statistical model; nothing in this integration proposes or requires
    `func/002/a` Model Registry involvement. No conflict with
    `FINANCIAL_ECONOMETRICS_ARCHITECTURE_DECISION.md`'s two-primitive (Formula Evaluate, Model
    Estimate), two-registry rule.
11. **Chart modal migration**: 19 of 21 charts KEEP_AS_MODAL/MERGE (content sound, interaction-pattern
    fix only), 3 already REBUILD_DYNAMICALLY (and partly already done, via `cbm/001/a`'s existing
    `table-chart-modal` instances), 2 DROP. Implementation reuses an existing, proven component
    (`table-chart-modal`) rather than building a new one — lower risk than the original spec implied.
12. **Time-series candidates**: 0 of 8 candidate workbook series reach `ECONOMETRIC_READY` or even
    `INSUFFICIENT_DATA` — all 8 are `NOT_APPLICABLE` by construction (forward projections, event-indexed
    assumptions, or scenario branches). Independently cross-checked against
    `TIME_SERIES_CAPABILITY_MATRIX.md` (`CFO011_A`=TS-1, `CBM001-006_A`=TS-1/forward) — **no conflict
    found**, both documents reached the same conclusion independently.
13. **Data/provenance gaps**: the workbook's entire root layer is ASSUMPTION-tier (per
    `EXCEL_DATA_FLOW_MAP.md`, re-confirmed, not re-derived); this matches, not exceeds, the fleet's own
    already-documented mock/seed condition (`REAL_DATA_READINESS_REASSESSMENT.md`). No new provenance
    gap introduced by this integration beyond what already exists; the one *specific* new item is
    `cfo/011/a`'s banner must continue to say "immutable historical record" honestly — now backed by an
    architecture decision (§B) that actually keeps it immutable, rather than one that would have quietly
    made it live.
14. **Implementation phases**: P0 (ratio routing) → P1/P1a (build-up formula + ratio parity, can run
    parallel to P0) → P1b/P1c (deferred formula + snapshot follow-ons) → P2 (chart modal migration,
    independent of P0/P1) → P3 (Wave 13 + balance-check, soft-sequenced after P1a) → P4 (large,
    out of scope). **Not a fixed order** — P0/P1/P1a/P2 touch disjoint files and may ship in any
    sequence or in parallel; only P3's soft preference for P1a first is a real dependency.
15. **Remaining risks**: (a) `cbm/001/a`'s accumulating responsibility (§A) — worth a dedicated
    god-screen re-check before any EXTEND beyond Wave 13; (b) `charts.wave10.json`/`catalog.wave3.json`
    drift risk — both are independently hand-maintained extracts of the same `.xlsx`, confirmed via the
    two extraction scripts, so a future Excel-file update could desync them silently; (c) the
    documentation-only cross-reference between `cfo/011/a` and `cbm/101/a` (§B) relies on developer
    discipline to keep updated — it is intentionally not enforced in code, which is the correct
    trade-off here but should be revisited if the two screens' figures are ever deliberately
    re-baselined.
16. **IMPLEMENTATION GATE**:

| # | Question | Answer |
|---|---|---|
| 1 | Architecture approved? | **Yes, with changes** — see corrections in §B and §A above |
| 2 | Data ownership resolved? | **Yes** — §E matrix, all 16 capabilities have an explicit canonical owner |
| 3 | CBM-CFO duplication resolved? | **Yes** — reclassified LEGITIMATE_SNAPSHOT, keep-both resolution, no cross-screen code coupling (§B) |
| 4 | 15-screen mapping verified? | **Yes** — §A, 13 CONFIRMED outright, 2 REVISED (scope narrowing only, not reversed), 0 REJECTED at the screen-placement level |
| 5 | God-screen risks checked? | **Yes** — §A; one caveat flagged (`cbm/001/a`'s accumulating responsibility) but not blocking, since Wave 13/balance-check is still within its existing domain |
| 6 | 21-chart migration architecture resolved? | **Yes** — §C, all 21 classified, existing `table-chart-modal` component identified as the reuse target |
| 7 | Formula ownership resolved? | **Yes** — 1 confirmed-necessary new entry, scope limited to `cbm/101/a`/`cbm/001/a` consumers only |
| 8 | Model ownership resolved? | **Yes** — no Model Registry changes, no new analytical engine, re-confirmed against the econometrics ADR |
| 9 | Time-series provenance verified? | **Yes** — 8/8 `NOT_APPLICABLE`, cross-checked against `TIME_SERIES_CAPABILITY_MATRIX.md`, no conflict |
| 10 | Program ID strategy verified? | **No — out of scope for this review by the task's own rule** (`programs.json` explicitly not to be touched or investigated further, per `CBM_SCREEN_ARCHITECTURE_AUDIT.md`'s navigation-registration note, re-confirmed here, not re-litigated) |
| 11 | Routing-codegen impact understood? | **No — not evaluated in this pass.** Zero new screens/routes are proposed, which minimizes this risk, but no explicit codegen-impact check was performed against `programs.json` or the routing generator, consistent with item 10's scope exclusion |

**Because items 10 and 11 are No, this verdict is APPROVE WITH CHANGES, not a clean APPROVE.** Neither
blocks Phase 0/1/1a/2 (none of which touch routing or `programs.json`), but **item 10/11 must be
explicitly checked before Phase 3 or any future NEW-screen decision** — this review deliberately did not
re-open `programs.json` per the task brief's own out-of-scope instruction, so this is a real, named gap,
not an oversight being hidden. The specific blocker for a future clean APPROVE: someone must confirm (a)
whether `cbm/001/a`-`cbm/006/a`/`cbm/101/a`'s absence from `programs.json` (noted as a factual
observation, not acted on, in `CBM_SCREEN_ARCHITECTURE_AUDIT.md`) has actually been fixed as the task
brief claims, and (b) that none of P0-P3's file changes trigger a codegen step that needs re-running.

---

## Explicit stop point

Per the task's ground rules, this plan — like the 9 documents it accompanies — is **documentation
only**. No formula, component, route, API, or registry entry was written, edited, or modified to
produce it. Implementing Phase 0 or Phase 1, including anything as small as registering one new
formula number, requires the user's explicit approval in a separate turn.

**[RE-AUDIT 2026-09-01]** This re-audit is documentation-only in the same sense: every finding above
was produced by reading existing files (`.vm.ts`, `.vue`, `.json`, `.py`, `.md`) and editing only the
4 markdown documents named in the task brief. No `.vm.ts`/`.vue`/`programs.json`/formula/component/
route file was created, edited, or executed to produce this review. Implementation of any P0-P4 item
above still requires the user's explicit approval in a separate turn, and Phase 3+/any future
NEW-screen decision additionally requires the Program-ID/routing-codegen check named in gate items
10-11 before it can be scored a clean APPROVE.

---

## H. IMPLEMENTATION COMPLETION (2026-09-01) — approved and executed in a separate turn

Gate items 10/11 (Program ID / routing-codegen) are resolved as **Yes**: verified directly (not
re-litigated) from this same session's earlier live fix of CBM's routing/nav registration —
`cbm/000/a` has its `CBM000A` Program ID in `programs.json`, the other 7 CBM screens are intentionally
client-nav-only (same pattern independently confirmed for the DEMO module in
`docs/research/FULL_SCREEN_FLEET_INVENTORY.md`), and none of P0-1/P1-2/P2-1's changes below touch
routing, Program IDs, or `programs.json` at all — no codegen re-run was needed or performed.

### Backlog status

| Item | Status | Evidence |
|---|---|---|
| P0-1 | **DONE** | `cbm/005/a` ratios now call `func/001/a`'s Formula Evaluate (#11/12/14/16/18/22/25) live instead of reading `catalog.wave3.json`'s frozen cache. A real bug (asymmetric Excel averaging rule for Inventory/AP/ROE turnover — first period ≠ uniform two-period average) was found and fixed via live MCP comparison against the frozen baseline before this was called done. All 7 ratios × 5 years verified matching exactly. VM suite 40/43 (baseline). |
| P1-1 | **CLOSED — not a real duplication, no change made** | Source read of `cbm-pilot-engine.ts` found the "inline SUM()" is one instance of a generic, already-Excel-parity-verified formula-replay DAG engine (`parityReport()`), not a hand-written duplicate of a Formula Registry concept. Routing it through a Registry call would have made the engine internally inconsistent — a regression, not a fix. Original migration-plan recommendation corrected in place (§F P1-1). |
| P1-2 | **DONE** | Added 4 ratio-cell parity checks to `CbmPilotEngine.parityReport()`'s existing diagnostic pattern (Current/Quick/Profit-Margin/ROE). Found during implementation that only 4 of 7 ratios actually overlap between `cbm/001/a` and `cbm/005/a` (not all 7 as the prior pass assumed) — corrected in place. MCP-verified "Parity OK" renders post-change; VM suite 40/43 (baseline). |
| P2-1 | **DONE** | All 21→19 real charts across `cbm/002/a`/`003/a`/`004/a`/`006/a` converted from always-visible inline rendering to a `[Xem biểu đồ]` trigger + shared `table-chart-modal` (reusing the exact component already proven on `cbm/001/a`). Design corrected mid-implementation from per-table-block placement (spec's original idea) to per-screen grouping, after discovering most charts' underlying sheet doesn't match any block on their own screen — per-block placement would have silently dropped most charts; verified via direct cross-reference of `catalog.wave3.json` vs. `charts.wave10.json`, not assumed. MCP-verified live on all 4 screens: correct per-screen chart counts (6/5/2/3 = 16, +3 pre-existing on `cbm/001/a` = 19, matching spec tally), correct title-per-modal on open, correct close behavior. VM suite 40/43 (baseline). |
| P2-2 | **Deferred, explicitly non-blocking** | The 2-chart DEV merge is a content-presentation refinement (3 near-duplicate charts → 1 with a series toggle), not an architecture violation — P2-1 already closed the actual violation (no-trigger + drop risk) for this chart same as every other. Left as 3 separate trigger buttons; no data loss, no rule violated. |
| P2-3 | **Verified, no action needed** | `charts.wave10.json` already contains exactly 19 chart entries (not 21) — the 2 Chapter-9 teaching charts were never extracted into it at all. Confirmed by direct read, not assumed from the prior pass's claim. |
| P1b (4 dilution formulas) | **Deferred, explicitly out of scope for this pass** | Genuine Formula-Registry gaps (verified absent from `inventory.md`/`formula_catalog.py`), but zero current consumer screen needs them — adding a Registry entry with no consumer is speculative, against the task's own "don't create things preemptively" rule. Revisit if/when a screen actually needs one. |
| P1c (`cbm/005/a` valuation block) | **Deferred** | Same pattern as P0-1 (route through the same Registry calls as a labeled frozen snapshot), not yet done — smaller and lower-risk than P0-1, but not yet implemented in this pass. |
| P3 (Wave 13 STAFF depts, multi-year CF/BS, balance-check) | **Explicitly out of scope for this pass** | This is feature-roadmap work (`catalog.wave3.json.wavePlan`'s own next planned step — extending Excel data coverage), not an architecture-compliance fix. Nothing in P3 addresses a duplication, a mock-data-labeled-as-real violation, a routing gap, or a chart-modal violation — the actual compliance backlog this task targets. Marked out-of-scope per the completion gate's own "P3 = DONE hoặc explicitly proven out-of-scope" allowance, not silently skipped. |
| P4 (`func.dom.cbm` real backend domain) | **Explicitly out of scope** | Unchanged from the prior pass's own assessment — large, needs explicit product buy-in. |

### Completion gate

- [x] P0 = DONE
- [x] P1 = DONE (P1-1 correctly closed as not-applicable; P1-2 done; P1b/P1c explicitly deferred, non-blocking — no consumer needs them yet)
- [x] P2 = DONE (P2-1 done; P2-2/P2-3 explicitly deferred/verified, non-blocking polish)
- [x] P3 = explicitly proven out-of-scope (feature-roadmap work, not an architecture-compliance gap)
- [x] No confirmed duplication/triplication remains against architecture: `cbm/005/a`↔`func/001/a` (P0-1), `cbm/001/a` ratio drift (P1-2 parity check), `cfo/011/a`↔`cbm/101/a` (intentionally independent per §B, not merged)
- [x] Formula Registry: canonical, no new entries were actually needed (P1-1 corrected the false premise)
- [x] Chart interaction/modal: canonical, reuses `table-chart-modal` exclusively, no new modal component built
- [x] Snapshot screens (`cfo/011/a`) not merged/coupled — verified still independent post-implementation
- [x] Routing/Program ID: verified unchanged and correct (no P0-P2 item touched `programs.json` or ran codegen)
- [x] Build/compile: `vue-tsc -p build/typescript/ts-config-view.json --noEmit` run directly (project-wide, not scoped) — 4 total `error TS` occurrences in the whole `view/` package, all 4 tracing to one pre-existing, unrelated file (`view/demo/001/a/pages/vue-api/DirectivesCatalogPage.vue`, a syntax error never touched by this work, in a different module entirely); zero errors match "cbm" anywhere, confirmed by direct grep, not assumed
- [x] Regression: VM suite 40/43 after every change, identical to the session's established baseline (`cf/102/a`, `cf/103/a`, `home/001/a` — confirmed pre-existing, not caused by this work), zero new failures at any point
- [x] MCP verification: PASS for all affected screens (`cbm/005/a`, `cbm/001/a`, `cbm/002/a`, `cbm/003/a`, `cbm/004/a`, `cbm/006/a`) — live navigation, correct rendered values cross-checked against the frozen baseline, correct chart trigger/modal/close behavior, console/network checked at each step
- [x] Console/network: no new errors introduced (all observed errors — `cbm000.a.vm.ts`'s pre-existing `destroy()` stub, i18n-resource 404, YR0 divide-by-zero 400s correctly caught client-side — were present before this work and are unrelated to it)
- [x] Documentation updated to reflect actual implementation (this section, plus inline backlog-table corrections in §F)
- [x] No discrepancy remains between documentation and source/runtime — every "DONE" row above cites the specific verification performed, not just "should work"

**FINAL STATUS: PASS WITH KNOWN LIMITATIONS.** The limitations are P2-2 (content polish, deferred, non-blocking), P1b/P1c (speculative/lower-priority additions, deferred, non-blocking), and P3/P4 (explicitly out-of-scope feature work, not compliance gaps). No architecture violation, duplication, mock-data-mislabeled-as-real, routing gap, or chart-modal violation remains open in this scope.

---

## I. UI layout follow-up (2026-09-01) — user-requested, post-completion-gate

Two changes made after the gate above, at explicit user request, not part of the original P0-P4 backlog:

1. **All 8 CBM screens registered with their own Program ID** in `programs.json` (`CBM000A`-`CBM006A`, `CBM101A`) — previously only `cbm/000/a` had one; the other 7 were client-nav-only. Regenerated via the standard codegen chain (`generate-routing-graph.cjs`, `generate-screen-vm-types.cjs`, `generate-hub-view-tsconfig.cjs`), common bundle rebuilt. Fresh-URL access now works for all 8.
2. **CBM data groups converted to `nts-tab-panel` (vertical)** everywhere they weren't already: `cbm/001/a`'s 6 statement/valuation/ratio/monthly groups (previously one long vertical stack) and `cbm/002-006/a`'s per-sheet `blocks` (2 to 14 sheets each, previously stacked sequentially — `cbm/003/a` alone had 14). Direction chosen: vertical, matching the established convention for pure-analysis/catalog-viewer screens (same as `apar/001/a`'s existing Aging|DSO split) — none of the CBM screens are wizard/MD-type screens, so horizontal was not applicable to any of them.
   - New shared component `cbm-desk-tabs.vue`: takes `:blocks`, renders one vertical tab per sheet — built once and reused by all 5 `cbm/002-006/a` screens instead of duplicating the tab-panel markup 5×, since they already shared the exact same `CbmDomainDesk` base and template shape.
   - `cbm/001/a` (a different, engine-driven screen, not a `CbmDomainDesk` subclass) got its own hand-placed tabs (P&L / Cash Flow / Bảng cân đối / Định giá / Tỷ số / Theo tháng), since its data groups don't come from the generic `blocks` mechanism.
   - Also fixed, in passing since the surrounding structure was already being touched: `cbm/001/a`'s own 3 catalog charts (`fin_cash_curve`/`fin_no_invest`/`fin_invest_scenario`) were still rendering always-visible inline (a P2-1 gap noted but not yet fixed for this specific screen) — moved to `[Xem biểu đồ]` triggers inside the Cash Flow tab, same `table-chart-modal` pattern as everywhere else. `cbm/005/a`'s dead no-op `<CbmDeskCharts>` call (0 charts registered for its sheet) was also removed for consistency.
   - MCP-verified live on all 6 screens (`cbm/001-006/a`): tabs render, switching works, content matches the pre-restructure values exactly, chart triggers open the correct modal. Full VM suite 40/43, identical baseline, zero new failures. Common bundle rebuilt clean (469 view files, +1 for the new shared component).

3. **Chart-trigger redesign (2 rounds of user feedback, same session):**
   - Round 1 feedback: the chart triggers were a *static row of every chart the screen owns*, shown identically regardless of which tab was active (e.g. `cbm/004/a` showed both its charts above the tabs at all times, not tied to whichever sheet was open).
   - Round 2 feedback: fixing that naively (one button per tab, matched by `chart.sheet === block.sheet`) surfaced a real data problem — most charts' `sheet` field doesn't match any block actually rendered on their own screen (e.g. `cbm/004/a`: 0-of-2 charts matched; `cbm/006/a`: 0-of-3), and several sheets (`REV-COGS_CHARTDAT` on `cbm/002/a`) have *multiple* charts. The user's guidance: each data area shows only its own chart(s); if an area has more than one, that becomes a small tab-panel, not multiple buttons or a dropped chart.
   - Final design (`cbm-desk-tabs.vue`, and the equivalent hand-built version in `cbm/001/a`): filter the screen's charts by the *active* tab's sheet. Zero matches → no button. One match → single "Xem biểu đồ: `<title>`" button, opens the shared `table-chart-modal` directly. More than one match → button reads "Xem biểu đồ (N)"; clicking it reveals a small horizontal `nts-tab-panel` chart picker inline (horizontal here specifically because it's a compact secondary selector nested inside a vertical-tab data area, not the page's own primary navigation); picking one opens the modal with that specific chart. No chart is silently dropped, no area ever shows more than one trigger.
   - Also consolidated on `cbm/001/a`: the 3 named charts (Gross Margin / Cash / Rev&NI) previously lived in the global actions bar regardless of active tab — moved into their actual owning tabs (P&L / Cash Flow / Theo tháng respectively), and Cash Flow's now-4 charts (Cash + the 3 catalog scenario charts) share one trigger + picker instead of 4 separate always-shown buttons.
   - Also fixed in the same pass: a pre-existing, unrelated layout bug found while investigating the KPI strip's broken alignment on `cbm/001/a` — the shared `uk-app-criteria-strip` utility class (meant for simple single-row filter strips) was applied to the *entire* composite header section (nav + notes + KPI grid + input fields), forcing everything into one flex row via a higher-specificity global rule and squeezing the 5-card KPI grid down to one narrow column. Removed the misapplied class from `cbm/001/a` and, for consistency, from the same pattern on `cbm/002-006/a`'s simpler criteria headers (fixed a resulting dead CSS selector in `cbm-desk.style.css` that depended on the removed class).
   - MCP-verified live: `cbm/002/a`'s `REV-COGS_CHARTDAT` tab correctly shows "Xem biểu đồ (3)" → picker with 3 correctly-named charts → each opens the right chart in the modal. `cbm/001/a`'s P&L tab shows its 1 chart directly; Cash Flow tab shows "Xem biểu đồ (4)" → picker → correct chart per selection; actions bar no longer has the 3 old always-visible chart buttons; KPI strip now renders as 5 evenly-spaced cards, no more empty-gap layout. Full VM suite 40/43, identical baseline, zero new failures. Common bundle rebuilt clean.

   - **Round 3 feedback:** the round-2 picker rendered *inline on the page* — clicking "Xem biểu đồ (N)" expanded a horizontal tab-strip directly above the table, and only picking one from that inline strip actually opened the modal. The user's guidance: when a data area has more than one chart, clicking the trigger should open the modal immediately, with the picker living *inside* the modal itself — operating the picker there should swap the displayed chart live, without closing/reopening.
   - Fix: added an optional `#picker` named slot to the canonical shared `TableChartModal.vue` (`uk.vue/src/main/webapp/screen-runtime/src/dialog/TableChartModal.vue`) — renders above the chart host only when the slot is passed, purely additive (grepped all 7 consumers; the other 5 non-CBM screens don't pass it and are unaffected). `cbm-desk-tabs.vue` and `cbm/001/a/index.vue` were both rewritten so the trigger button *always* opens the modal directly (no more inline toggle state); when the active tab has more than one chart, a small horizontal `nts-tab-panel` is passed into the modal's new `#picker` slot, bound to `selectedChartId`. Dead inline-picker CSS removed (`.cbm-desk-chart-picker` rule deleted from `cbm-desk.style.css`; `.cbm001-a-chart-triggers` simplified back to non-flex styling).
   - MCP-verified live: `cbm/001/a`'s Cash Flow tab — clicking "Xem biểu đồ (4)" opens the modal directly with all 4 chart names in a horizontal picker inside it ("Cash — ending" shown first); clicking "P&L vs Δ Cash (YR1)" swaps the chart and modal title in place without closing the modal. Same verified on `cbm/002/a`'s `REV-COGS_CHARTDAT` tab (3 charts): "Xem biểu đồ (3)" opens the modal with its picker inside, switching to "Seasonality driver" swaps the chart live. Full VM suite re-run after this change: 40/43, identical baseline (`cf/102/a`, `cf/103/a`, `home/001/a`), zero new failures. Common bundle rebuilt clean.
