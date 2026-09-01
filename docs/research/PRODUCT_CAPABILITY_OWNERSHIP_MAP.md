# PRODUCT CAPABILITY OWNERSHIP MAP — Non-SBIZ/Non-CBM Domains

**Status: RESEARCH — NO CODE.** Companion to `PRODUCT_FLEET_INVENTORY.md` (read that first for the
screen-count reconciliation and per-screen table this document assumes). Answers the directive's
specific concern: *"Không cho phép: CFO screen → hardcode Revenue, CBM screen → hardcode Revenue,
Data screen → hardcode Revenue"* — for each of Revenue, Cost, Profit, Working Capital, DSO, DPO,
Cash Flow, WACC, Z-Score, Break-even, this document finds every screen/service that computes or
displays it, and flags every place a concept has its **own separate calculation logic** (not a
shared formula/service call) as a duplication candidate with file:line evidence.

CBM- and SBIZ-side ownership is **already adjudicated** in `CBM_SCREEN_ARCHITECTURE_AUDIT.md` §3 and
`SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` §0 respectively — referenced below where a cross-domain
duplication involves one of those two screens, not re-litigated.

---

## 1. Break-Even — the directive's named canonical case, re-verified, plus one new finding

**Canonical owner, already established**: `SBIZ009A` (`sbiz/009/a`), calling Formula Registry
`#137`/`#138`/`#396` via real `postFormulaEvaluate()` (`sbiz009.a.vm.ts:117-135`, per
`SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` §0).

**New finding this pass — `CFO003_A` independently computes break-even, with zero connection to
`SBIZ009A` or the Formula Registry's break-even formulas.** Confirmed by direct read of
`view/cfo/003/a/cfo003.a.vm.ts:304-306`:

```ts
readonly hoaVonKeToan = computed(() => CHI_PHI_CO_DINH_NAM / TY_LE_LAI_GOP);
readonly hoaVonTienMat = computed(() => (CHI_PHI_CO_DINH_NAM - KHAU_HAO_NAM) / TY_LE_LAI_GOP);
readonly hoaVonTaiChinh = computed(() => (CHI_PHI_CO_DINH_NAM + CHI_PHI_TAI_CHINH_TOI_THIEU) / TY_LE_LAI_GOP);
```

This is `CFO003_A`'s "Tab3" — 3 break-even variants (accounting/cash/financial, per the Vietnamese
labels `hoaVonKeToan`/`hoaVonTienMat`/`hoaVonTaiChinh`), rendered as a "Doanh thu hòa vốn"
(break-even revenue) bar chart (`cfo003.a.vm.ts:307-325`). The screen's own header comment is
explicit that this is illustrative, not backend-verified: *"3 loại hòa vốn (Tab3)... SPEC không cho
số cụ thể, chỉ ràng buộc thứ tự TaiChinh≥KeToan≥TienMat"* (`cfo003.a.vm.ts:6,66`) — i.e. even the
screen's own spec only constrains the **ordering** of the three results, not their absolute
correctness against any formula. `CFO003_A` **does** import and call `postFormulaEvaluate` for its
Tab1 NPV/IRR (`cfo003.a.vm.ts:19`, confirmed real per `PRODUCT_FLEET_INVENTORY.md` §6) — so this is
not a screen with no backend awareness at all; it is a screen that **selectively** calls the real
formula pipeline for some calculations (NPV/IRR/MIRR/PI) and **not** for break-even, computing the
latter from four hardcoded constants (`CHI_PHI_CO_DINH_NAM`, `TY_LE_LAI_GOP`, `KHAU_HAO_NAM`,
`CHI_PHI_TAI_CHINH_TOI_THIEU`) instead.

**Why this is the headline duplication finding of this document**: it is the exact pattern the
directive names — one screen (`SBIZ009A`) computes break-even through the canonical
`#137/#138/#396` pipeline, and a second, unrelated screen (`CFO003_A`) computes a superficially
similar quantity ("break-even revenue") through entirely independent, hardcoded logic, with **zero
shared code path, zero shared formula ID, and no cross-reference between the two screens in either
direction** (confirmed: `CFO003_A` has no `navigateToScreenId` calls at all, per
`PRODUCT_FLEET_INVENTORY.md` §6/§11; `SBIZ009A`'s own navigation targets only `SBIZ001_A`). A user
who visits both screens would see two different "break-even" numbers computed by two unrelated
formulas, with no indication either exists.

**Is this a true apples-to-apples duplication, or two legitimately different concepts?** Partially
different, not fully: `SBIZ009A`'s break-even is a single-product CVP calculation (`price`,
`variableCost`, `fixedCost` → break-even units/revenue for **one product**). `CFO003_A`'s three
break-even variants are a **project-level** capital-budgeting concept (cash/accounting/financial
break-even for **one investment project**, incorporating depreciation and minimum financial cost —
a materially different, and legitimately more specialized, formulation than SBIZ's per-product CVP).
**This means the fix is not "delete one, keep the other"** — both business questions are real and
distinct — but it does mean: (a) neither of `CFO003_A`'s three break-even variants has a Formula
Registry ID today (confirmed — `FORMULA_INTEGRATION_MATRIX.md` does not list any of them, and this
pass's own grep of `formula_catalog.py`'s band names found no break-even-variant band), so all three
are genuine **Formula Registry Candidates**, not merely a "call the existing formula instead"
cleanup; and (b) once cataloged, `CFO003_A` should call them via `postFormulaEvaluate` the same way
it already does for Tab1, rather than continuing as inline `computed()` arithmetic — closing the
"selectively real" gap within the same screen.

**Recommendation (research-only, no action taken)**: register `hoaVonKeToan`/`hoaVonTienMat`/
`hoaVonTaiChinh` as three new Formula Registry entries (natural fit: the existing `#137`/`#138`/`#396`
band's neighborhood, or a new CAPITAL_BUDGETING sub-band, per `formula_catalog.py`'s own precedent of
additive extension — `SMALL_BUSINESS_MICROECONOMICS_ARCHITECTURE.md` §9 already documents this exact
mechanical pattern for adding a formula), then wire `CFO003_A`'s Tab3 to call them live, matching its
own Tab1's precedent. This does **not** imply merging `CFO003_A` into `SBIZ009A` or vice versa — they
answer different business questions for different audiences (project-level capital budgeting vs.
per-product small-business CVP) and should remain separate screens.

---

## 2. Z-Score — a duplication between a screen and its OWN catalog counterpart

**Owner**: `CFO002_A` (`cfo/002/a`) — the only screen in the non-SBIZ/CBM fleet computing an Altman
Z-Score-family metric.

**Finding, already established by `FORMULA_INTEGRATION_MATRIX.md`, restated here as an ownership-map
entry because it fits the directive's exact "hardcode X instead of calling the formula" pattern**:
*"catalog has #256/#257 (Z-Score family) but CFO002 hard-codes its own 6.56/3.26/6.72/1.05 weights
inline (a documented, deliberate ADR per the screen's own comments — BA vs. catalog reconciliation
still open)"* (`[FIM]`). Unlike the break-even case above, this is a **single-screen** duplication
(one screen vs. its own Formula Registry entry, not screen-vs-screen), and — per `[FIM]`'s own
caveat — it is already a **documented, deliberate** decision pending a BA reconciliation, not an
unnoticed gap. Flagged here for completeness and cross-reference, not as a new finding; the
reconciliation itself is out of scope for this research-only pass. `CFO002_A` does call a real
formula for a related metric — `#261` (Merton/KMV default-probability proxy) — so, like `CFO003_A`
above, this is a screen that is real-formula-aware for part of its surface and locally-hardcoded for
another part of the same screen.

---

## 3. DSO / DPO — three independent owners, one orphaned canonical service

**Screens that compute or display DSO/DPO**: `APAR001_A` (DSO, `apar001.a.vm.ts`), `APAR002_A` (DPO,
`apar002.a.vm.ts`), `CFO007_A` (both, as part of its 8-metric benchmark panel). All three call the
**same** Formula Registry entry (`#17`/`#19`, DSO/turnover family) via `postFormulaEvaluate` — this
part is **correctly shared**, not duplicated calculation logic (`PRODUCT_FLEET_INVENTORY.md` §4/§6,
`[FDSA]`).

**What IS duplicated — the input construction, not the formula**: each of the three screens builds
its own independent mock time series feeding that shared formula call (`APAR001_A`'s
`DSO_VALUES: number[]`, explicitly commented *"chuỗi tự thiết kế minh hoạ"*, `[BFCM]`
LINEAGE-APAR-DSO-002). This is a data-provenance duplication, not a calculation duplication — three
different fabricated 24-month series exist for what should conceptually be one entity's real DSO
history.

**A separate, second-order duplication — `DATA004_A` reimplements the same aging-bucket arithmetic
APAR001/002 use, independently, without calling either the shared formula or APAR's code**:
`FORMULA_INTEGRATION_MATRIX.md`'s own words: *"DATA004_A and APAR001/002_A each independently
implement the same aging-bucket logic... the highest-value Duplicate Formula finding in this
matrix"* — this is a genuine calculation-logic duplication (not merely a mock-data duplication),
independently confirmed by `FRONTEND_DATA_SOURCE_AUDIT.md`'s duplicate-logic table (`DATA004_A` →
duplicates `InsightService.aparAging()`, never calls it). `APAR003_A` (inventory turnover/DIO) also
independently duplicates `InsightService.aparAging()` per the same table.

**The orphaned canonical service**: `InsightService.aparAging()` — a real, working backend method
(`func.app.insight.InsightService`, `[BCI]` S3/S4) with **zero screen callers** anywhere in the
70-screen non-CBM/SBIZ fleet, confirmed by `[FDSA]`'s repo-wide grep ("InsightService consumption:
confirmed 0/72"). So the ownership picture for DSO/DPO/aging is: **4 independent consumers**
(`APAR001_A`, `APAR002_A`, `APAR003_A`, `DATA004_A`), **1 real backend method built to be the shared
source of truth and used by none of them** (`InsightService.aparAging()`), **1 shared formula**
(`#17`/`#19`) used correctly by 2 of the 4. This is the single richest concentration of duplication
evidence for any concept in this document — not one duplication, but a layered stack of three
distinct duplication types (mock-series duplication, aging-bucket-logic duplication, and
real-backend-orphaning) around the same business concept.

---

## 4. WACC — formula correctly shared, inputs independently duplicated 5×, plus a cross-domain build-up-method variant

**Screens calling the shared Formula Registry `#88` (WACC)**: `CFO001_A`, `CFO003_A`, `CFO004_A`,
`CFO006_A` (all confirmed via real `postFormulaEvaluate(#88)` calls, `[FDSA]`), plus `CFO101_A`
(the dedicated WACC/CAPM settings screen, calling `#88`/`#89`/`#90` for Hamada relevering,
`PRODUCT_FLEET_INVENTORY.md` §6). **This is correctly a single shared formula, not 5 independent
WACC calculations** — the directive's "duplicate hardcoded Revenue" anti-pattern does **not** apply
to the WACC calculation itself.

**What IS duplicated: the input construction, independently, 5 times.** Each of the 5 screens builds
its own separate local mock capital-structure/cost-of-equity input set to feed the same `#88` call
(`[FDSA]`'s MIXED-pattern description applies identically to all 5). This mirrors the DSO/DPO
pattern above — the formula is shared correctly, the data feeding it is not.

**A distinct, cross-domain variant — "build-up cost of capital" (not CAPM-WACC `#88`), already
adjudicated by the CBM audit, referenced here for completeness**: `CFO011_A` independently hardcodes
the exact build-up discount rates (75.5%/48.0%/25.0%) that `cbm/101/a`'s live assumption engine also
holds. `CBM_SCREEN_ARCHITECTURE_AUDIT.md`'s re-audit addendum explicitly examined whether this should
be merged and **rejected** the merge: `cfo011.a.vm.ts`'s own header comment states *"Màn này KHÔNG
cross-screen"* and the two screens have different mutability contracts (CBM's is a live what-if
sandbox, CFO011's is a promised-immutable historical record) — classified `LEGITIMATE_SNAPSHOT`, not
`TRUE_DUPLICATION` (`CBM_SCREEN_ARCHITECTURE_AUDIT.md:115-127`). **This document defers to that
adjudication rather than re-opening it** — restated here only so a reader searching this document for
"WACC"/"cost of capital" finds the cross-reference rather than concluding it was missed.

---

## 5. Cash Flow — one real orphaned service, one confirmed screen-level duplicate

**Screens presenting a cash-flow figure**: `CF001_A` (dashboard), `CF002_A` (13-week forecast),
`CF003_A` (statutory B03 statement), `DATA003_A` (bank/cash ledger), `DATA005_A` (loan-schedule
drivers feeding CF002), `HOME001_A` (aggregated CF-forecast tile). All are MOCK or MIXED-adjacent per
`PRODUCT_FLEET_INVENTORY.md` §5/§7 — none call a shared cash-flow formula the way DSO/WACC do.

**Confirmed duplication**: `CF002_A`'s local scenario-multiplier 13-week rolling-balance recompute
**independently duplicates `InsightService.cfForecast()`**, a real backend method whose own router
endpoint (`/api/v1/cf/forecast/weeks`) delegates to that exact method and is never called by `CF002_A`
(`[BCI]` R3, `[FDSA]`'s duplicate-logic table). This is the same "real backend exists, screen
reimplements it locally, never calls it" shape as the DSO/DPO case, but with exactly one consumer
screen instead of four — a smaller-blast-radius version of the same architectural pattern.

**A second, separate duplication**: `DATA003_A`'s cash/bank reconciliation mock is **deliberately**
kept byte-identical to `CF001_A`'s mock, per `DATA003_A`'s own code comment (*"PHẢI dùng lại đúng
MOCK_ACCOUNTS... KHÔNG tự sinh mock độc lập"*, `[FDSA]`) — an unusual case where the duplication is
intentional and internally consistent (the two screens' fabricated numbers agree with each other),
but the duplication is still real: `DATA003_A` also independently shadows `InsightService.liquidity()`
without calling it (`[FDSA]`'s duplicate-logic table), the same orphaning pattern as `aparAging()`.

---

## 6. Revenue — no independent screen-level calculation found; occurrences are display-only or component-of-another-formula

Grepped this pass across every non-SBIZ/CBM `.vm.ts` file for `revenue`/`doanh thu`/`doanhThu`.
Matches found in: `cf/102/a`, `cfo/001/a`, `cfo/003/a`, `cfo/004/a`, `cfo/006/a`, `cfo/008/a`,
`cfo/104/a`, `data/002/a`, `data/102/a`, `form/101/a`, `home/001/a`. Read in context (not just
matched-line):

- `CFO003_A`: `"Doanh thu hòa vốn"` (break-even revenue) is a **chart series label** for the
  break-even values already covered in §1 above — not an independent revenue computation.
- `DATA002_A`: Revenue appears as one of the **24 canonical raw statement fields** in the B01/B02/B03
  viewer (`data002.a.vm.ts`) — a display/import field, not a derived or computed value. This matches
  `[SSA]`'s own classification of `DATA002_A` as the "raw statement layer feeding DuPont/Z-Score/WC
  packs, no ratio math itself."
- `CFO001_A`, `CFO004_A`, `CFO006_A`, `CFO008_A`: revenue appears only as an **implicit input
  component** to DuPont margin/turnover, WACC capital-structure sizing, M&A synergy, and EFN
  percent-of-sales forecasting respectively — in each case revenue is a parameter fed into a formula
  call (`#30`, `#88`, `#88`, EFN) already covered under those formulas' own entries in
  `PRODUCT_FLEET_INVENTORY.md` §6, not a separately labeled "Revenue" output the screen computes on
  its own.
- `data/102/a`, `form/101/a`: revenue appears only as a **field-name row** in the schema/variable
  mapping registries (these two screens' entire purpose is cataloging field names, not computing
  values).
- `home/001/a`, `cfo/104/a`, `cf/102/a`: revenue appears only in **label text/thresholds**
  referencing the concept, not a computed value.

**Conclusion for Revenue: no evidence found this pass of two or more screens independently
*computing* a Revenue figure with their own separate logic** — the directive's named worst-case
pattern ("CFO screen → hardcode Revenue, Data screen → hardcode Revenue" as two competing
computations) does **not** appear to occur for Revenue specifically in the non-SBIZ/CBM fleet, based
on this grep-and-read pass. This is stated as a **negative finding, not a certainty** — a grep for
English/Vietnamese keyword variants can miss a screen that computes revenue under a different local
variable name (e.g. `doanhThuThuan`, `salesRevenue`, or a bare `tr`/`TR` abbreviation); this was not
independently verified beyond the keyword search, and is flagged as **NOT FULLY VERIFIED** rather
than asserted clean. (CBM's revenue/demand computation, `cbm/002/a` + `cbm/001/a`'s engine, is
CBM-domain and out of this document's scope — already covered by `CBM_SCREEN_ARCHITECTURE_AUDIT.md`,
which found no CBM↔non-CBM duplication for this concept either, §3c of that document.)

---

## 7. Cost — same pattern as Revenue: component-of-formula or line-item entry, no competing computation found

Grepped for `cost`/`chi phí`/`chiPhi` is too broad to be useful (nearly every screen mentions "chi
phí" somewhere); narrowed to screens with an actual **Total Cost** or **Cost Structure** computed
output. Found: `CF003_A` (OCF/CFFA cost components of the B03 statement — statement-derived, not
independently computed), `CFO003_A`'s `CHI_PHI_CO_DINH_NAM`/`CHI_PHI_TAI_CHINH_TOI_THIEU` constants
(already covered in §1's break-even finding — these ARE the duplication-relevant cost inputs, not a
separate finding), `DATA002_A` (COGS as a raw statement field, same as Revenue's treatment above).
**No second, independent Total-Cost or Cost-Structure calculation was found competing with any of
these** in the non-SBIZ/CBM fleet this pass. (SBIZ's own Cost Structure Summary, `C03`/`SBIZ011A`, is
still a **proposed, unbuilt** screen per `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` — so there is
currently no live SBIZ-side Cost computation to compare against; this is a forward-looking flag for
whenever `SBIZ011A` is built, not a current duplication.)

---

## 8. Profit — no independent computed "Profit" figure found outside formula components

Screens matching `profit`/`lợi nhuận`: `CFO001_A`, `CFO007_A`, `CFO008_A`, `CFO009_A`, `DATA002_A`,
`data/102/a`, `form/101/a`, `home/001/a`. Same read-in-context result as Revenue/Cost: every match is
either (a) a component of an already-covered formula call (DuPont's margin term, EFN's projected net
income, Gordon Growth's dividend-from-profit chain), (b) a raw statement field in `DATA002_A`'s
viewer, or (c) a schema/label reference in the registry screens. **No independent Profit computation
found competing with another screen's Profit computation** this pass — same caveat as §6: keyword-grep-based,
not exhaustive, flagged NOT FULLY VERIFIED rather than asserted clean.

---

## 9. Working Capital — one real formula owner, mostly display/label references elsewhere

Grepped for `workingcapital`/`working capital`/`vốn lưu động`. Real occurrences: `CFO004_A`'s
"Vốn lưu động (What-if)" tab (`cfo004.a.vm.ts:99`) — a **simulation** of working-capital/
capital-structure scenarios (SCENARIO layer per `PRODUCT_FLEET_INVENTORY.md` §6), calling the shared
`#88` WACC formula for its cost-of-capital leg, not an independent WC formula. `DATA002_A` carries
Net Working Capital (`WC`) as a raw canonical statement field (`data002.a.vm.ts:94,267,281`) with a
validation-error constant (`WC_ERROR`) attached — a data-quality check on the raw field, not a
computation. `data/102/a` and `form/101/a` reference "Vốn lưu động ròng" only as a schema row/mapped
variable name (`data102.a.vm.ts:115`, `form101.a.vm.ts:129,133` — the latter explicitly
cross-referencing "đối chiếu #1 NWC" i.e. Formula Registry `#1`). `home/001/a`'s one match is a
descriptive label in a risk-flag tile, not a value. **No two screens found independently computing
their own separate Working Capital figure** — the one real computation-adjacent screen (`CFO004_A`)
correctly delegates its capital-cost leg to the shared formula; the rest are either raw-field display
or schema metadata. Same caveat as §6-8: grep-based, not exhaustive.

---

## 10. Cross-cutting synthesis — what this fleet's duplication pattern actually looks like

Contrary to the directive's literal worst-case framing (three screens each independently hardcoding
the *same* number for the *same* concept), the **actual, verified pattern in this fleet is more
specific and more actionable**:

1. **The Formula Registry itself is used correctly as a shared source for the "hard" formulas**
   (WACC `#88`, DSO/DPO `#17/19`, ROE `#30`, Gordon `#53`, NPV family `#62-67`, SGR `#146`, Hamada
   `#89/90`) — 10 distinct screens across CFO/APAR call these formulas rather than reimplementing
   them, confirmed via `[FDSA]`'s MIXED-screen list. **This means the directive's literal
   "CFO screen → hardcode Revenue, CBM screen → hardcode Revenue" scenario is not the dominant
   failure mode found** — outright parallel reimplementation of a *canonical formula* is rare
   (2 confirmed cases: `CFO002_A`'s Z-Score weights §2, `CFO003_A`'s break-even §1), not the norm.
2. **The dominant, systemic failure mode is instead: real formula, independently-fabricated input,
   4-5 times over, per concept** (WACC §4, DSO/DPO §3) — the calculation is shared, the data feeding
   it is not, and there is no provenance label anywhere telling a user which of the 4-5 independent
   mock datasets they're looking at. This is architecturally a *data*-duplication problem wearing a
   *formula*-duplication costume, and the fix (per `[BFCM]`'s own recommendation, independently
   arrived at) is a shared data-provenance/series layer, not a shared-formula migration (the formula
   sharing already happened).
3. **A third, distinct failure mode: a real backend service built to be the single shared source of
   truth, with zero callers**, confirmed for `InsightService.aparAging()` (§3), `.cfForecast()` (§5),
   `.liquidity()` (§5), and `.covenant()` (referenced in `PRODUCT_FLEET_INVENTORY.md` §6 for
   `CFO102_A`/`CFO103_A`) — four real, working consolidation points that already exist and are simply
   never called, which is a lower-risk fix than building new shared infrastructure from scratch.
4. **Revenue, Cost, Profit, Working Capital specifically show no confirmed independent-duplication
   case this pass** (§6-9) — worth stating plainly since these were the directive's named examples:
   the risk they describe is real and does occur in this fleet (Break-Even, Z-Score, DSO/DPO
   aging-bucket logic), just not for these four particular labels, based on a keyword-grep-and-read
   verification that is honestly flagged as not exhaustive.

---

## 11. Formula Registry cross-reference — used vs. unused, triaged

**Formula IDs confirmed actually called by a non-SBIZ/CBM screen this pass** (via `postFormulaEvaluate`,
per `[FDSA]`/`PRODUCT_FLEET_INVENTORY.md`'s per-screen table): `#17`, `#19`, `#30`, `#53`, `#62`-`#67`,
`#88`, `#89`, `#90`, `#146`, `#261` — **11 distinct formula IDs** (or narrow bands) out of the
catalog's 519, called by 15 of the 47 Program-ID'd screens (the MIXED set). `FUNC001_A` additionally
makes **any** of the 510 base formulas reachable via manual user selection (not a "screen consumer"
in the automated sense, but a real, live consumer path for all of them) — so the honest picture is
"11 IDs are auto-wired into a dedicated business screen; the remaining ~508 are reachable only
through FUNC001_A's generic calculator, never through a purpose-built analytical screen in this
fleet's non-SBIZ/CBM scope."

**Explicit `UNUSED_BACKEND_CAPABILITY` triage** (formula bands/models registered but with zero
dedicated-screen consumer found in this sweep), reusing `FORMULA_INTEGRATION_MATRIX.md`'s and
`MODEL_SCREEN_MAPPING.md`'s own already-completed triage rather than re-deriving it, mapped onto the
task's 4-way category set:

| Capability | Triage | Reasoning | Source |
|---|---|---|---|
| `#256`/`#257` (Z-Score family) | **CONNECT_TO_EXISTING_SCREEN** | `CFO002_A` already displays an Altman Z″ score from hardcoded inline weights (§2) — swap the inline arithmetic for a live call to these two IDs. Lowest-risk fix in this table: the consuming screen and the formula both already exist, pending only the BA-vs-catalog reconciliation `[FIM]` names as already open. | `[FIM]` |
| Formula Registry capital-structure/scenario sub-routes (6 endpoints under `/api/v1/formulas/capital-structure/*`, `/scenario/*`) | **CONNECT_TO_EXISTING_SCREEN** | `[BCI]` finding: these routes hardcode stub math despite `FormulaCalculationAppService` already having real, wired engines (`debtCapitalScenarios`, `findMinimumWaccScenario`, `rebalanceToTangency`, `integratedAnalysis`) for the identical operations, unused — and `FUNC001_A`/the DEMO formula-calculator mirror already call these (mocked) routes today, unaware they're stubs. Fix is backend-only (point the router at the real service) — no new frontend wiring needed. | `[BCI]` R8/S6 |
| CFO003_A's break-even variants (accounting/cash/financial) | **NEW_ANALYSIS_CAPABILITY** | No catalog ID exists for any of the three today (§1) — must be newly cataloged before any CONNECT is possible. | This pass, §1 |
| CFO007's percentile-interpolation benchmark scoring | **NEW_ANALYSIS_CAPABILITY** | `[FIM]`: "no catalog counterpart — genuine Formula Registry Candidate." | `[FIM]` |
| A real Monte Carlo VaR/CVaR engine (to replace `CFO003_A`'s illustrative static numbers) | **NEW_ANALYSIS_CAPABILITY** | `[FIM]`: FUNC001_A's existing 10-formula MONTE_CARLO_SIMULATION category is for other use cases, not a drop-in for CFO003's capital-budgeting risk tab; a real engine would be additive. Lower priority than the two above per `[FIM]`'s own sequencing. | `[FIM]` |
| `InsightService.aparAging()`, `.cfForecast()`, `.liquidity()`, `.covenant()` | **CONNECT_TO_EXISTING_SCREEN** | All four are real, working backend methods with a named, already-identified consumer screen sitting right next to them, calling nothing (§3, §5). The single largest concentration of low-risk CONNECT opportunities in this document. | `[FDSA]`, `[BCI]` |
| Model Registry FE-M-004/005/006 (AR/MA/ARMA), FE-M-007/008/009 (ADF/PP/KPSS) | **CONNECT_TO_EXISTING_SCREEN** | `[MSM]`: data-eligible today via `APAR001_A`/`APAR002_A`'s N=24 DSO/DPO series — needs an entry-point link (§ `PRODUCT_FLEET_INVENTORY.md` §11's CONNECT finding for FUNC002_A), not a new screen or duplicated model-execution UI. | `[MSM]` |
| Model Registry FE-M-017/018/019 (VAR/Granger/IRF) | **CONNECT_TO_EXISTING_SCREEN** (lower priority) | `[MSM]`: cross-screen composition (ROE × leverage/DSO), naturally a `func/002/a`-only workflow since it spans two source screens — still a CONNECT, just via a different, two-screen entry path. | `[MSM]` |
| Model Registry FE-M-003 (Fama-French), FE-M-010…016 (GARCH family), FE-M-023 (Variance Ratio) | **NOT_APPLICABLE (today)** | `[MSM]`: blocked on a missing *data source* (no factor-return or daily/weekly market-data feed exists anywhere in the fleet) — not a missing screen or missing wiring; re-triage only after a market-data integration project, which is out of this document's scope to propose. | `[MSM]` |
| Model Registry FE-M-020/021/022 (cointegration/VECM/Johansen) | **NOT_APPLICABLE (today)** | `[MSM]`: panel-length gap — even the fleet's longest series (24 quarters) falls short of the N≥30-80 floor these require. | `[MSM]` |
| `ffr.ws.order` (fully built, never mounted) | **DEPRECATE or NOT_APPLICABLE** — genuinely ambiguous, not resolved here | `[BCI]`: a complete DDD stack (domain+app+infra) that is unreachable via HTTP (`router = None`, never populated in `api.py`) — unlike every other entry in this table, this is not "unused" but "unreachable by construction." Whether it represents abandoned scaffolding (DEPRECATE) or a deliberately-paused feature awaiting a real Order/AR-AP-transaction screen (NOT_APPLICABLE, pending) cannot be determined from source alone — flagged as genuinely unresolved rather than guessed. | `[BCI]` |

**Not triaged in this table**: the ~495 Formula Registry entries with `hasEvaluate:true` that are
reachable only through `FUNC001_A`'s generic calculator and have no dedicated business screen at all
(e.g. most of OPTIONS, BOND_VALUATION, STOCK_VALUATION, ESG_CARBON, STRUCTURED_PRODUCTS categories,
per `[SSA]`'s category breakdown). Individually triaging ~495 formula IDs is outside this dispatch's
scope (the task named the 10 specific business concepts in §1-9 above, plus the Model Registry's 23
entries, which `[MSM]` already triaged in full) — flagged as a known, large, un-triaged remainder
rather than silently omitted.
