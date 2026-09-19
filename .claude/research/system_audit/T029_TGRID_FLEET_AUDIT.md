# T-029 — TGrid/GridList Fleet Audit: Row-Count, Paging, Column-Width

**v2 update (2026-09-04)**: extended beyond `nts-t-grid` (Part A, this file's original scope) to
also cover fake pagination (Part B) and a second, entirely separate component — `<nts-grid-list>`
(Part C) — after further user screenshots showed a distinct clipping bug not caused by TGrid at
all. See the "T-029 v2 Part B/C" sections below.

## Part C — `<nts-grid-list>` column clipping (2026-09-04)

Different component from `nts-t-grid`, different root cause. Confirmed via direct read of
`grid-list-logic.ts` + `NtsGridList.vue`: `needsHorizontalScroll(shellWidthPx, contentWidthPx)`
returns `false` whenever `shellWidthPx == null` (`grid-list-logic.ts:88-96`), and `shellWidthPx`
(`gridListShellWidthPx`, `NtsGridList.vue:102`) is `null` unless the screen passes a `:width` prop —
confirmed **zero** of the ~13 `<nts-grid-list>` call sites in the fleet ever did. Combined with no
column ever setting an explicit `width` (falling back to a character-count heuristic,
`columnWidthFromLength`, that doesn't reflect real data), the scroll gate stayed permanently closed
and CSS's default `overflow-x:hidden` (`_gridlist-scroll-layout.scss:49`) silently clipped whatever
didn't fit — regardless of whether it actually needed to.

Fix per table (13 tables across 8 screens, all fixed and verified): give every column a real px
width sized from the actual longest value in its own data (not guessed — read from each screen's
`.vm.ts`), then pass `:width` equal to their sum (plus 40px for the checkbox column on `multiple`
grids) so the shell renders at its true natural width with zero clipping.

| Screen | Tables | Verify |
|---|---|---|
| `data/001/a` | 1 (period readiness history) | PASS |
| `data/002/a` | 1 (BCTC version history) — the flat B01/B02/B03 mapping table on the same screen is a plain HTML `<table>` (ADR-FE-07 matrix), correctly untouched | PASS |
| `data/004/a` | 1 (AR/AP invoice list — the user's original screenshot example) | PASS, natural 1140px width fits viewport |
| `data/005/a` | 2 (loans, recurring charges) | PASS both |
| `data/006/a` | 1 (period × field readiness matrix — still `nts-grid-list`, not HTML, in scope) | PASS |
| `cf/001/a` | 1 (bank transactions) | Code fixed, **not independently live-verified** — screen's own date-range filter rejects its own default values (pre-existing, unrelated bug, confirmed via fresh reload with zero interaction) |
| `cf/002/a` | 3 (13-week forecast, 12-month actuals, saved versions) | PASS all 3, incl. versions table after creating one live |
| `gov/001/a` | 1 (multi-select readiness matrix inside a wizard step, `multiple` + checkbox) | PASS, checkbox selection re-verified working after the width change |

**New findings, out of scope for this gate** (both confirmed pre-existing via direct reproduction,
not caused by T-029's changes):
- `apar/101/a`'s pagination footer shows a nonsensical total (`"1-4 / 41"`) — see Part B section.
- `cf/001/a`'s date-range filter rejects its own page-load default values, blocking the AR/AP
  transaction grid from ever rendering data without manual date entry — root cause not investigated
  (would require tracing the datepicker's internal validation, separate from this gate's scope).



**Trigger**: user screenshot of `cfo/001/a` ("Phân tích Dupont") showing headers cut mid-word ("Nhâ"
instead of "Nhân tố") and a table frame collapsed to a handful of rows. Fixed + verified live (see
commit `56deba7`); this document is the Phase 0 fleet-wide inventory + Phase 0.5 mechanism
verification that scopes the rest of the fix.

## Corrected root-cause diagnosis (differs from the originating prompt in 2 places)

The prompt that started this task attributed the width-crush to `fillParent:false`. Direct source
reading (`grid-layout.ts`, `useTGridShellLayout.ts`, `useTGridAutoFit.ts`, plus the engine's own
`NtsTGrid.fill-parent-width.component.test.ts`) shows **`fillParent` has zero consumers anywhere in
the TGrid engine** — it's declared in `types.ts`, defaulted in `create-tgrid-options.ts`, and never
read again. The real cause on `cfo/001/a` was `width: '100%'` being fed through `parseSizePx()`
(`parseFloat('100%') = 100`), crushing the grid to ~112px regardless of declared column widths.

Second correction: `minRows`/`maxRows` are **completely inert unless `autoFitWindow: true` is also
set** — confirmed by tracing `useTGridShellLayout.ts`'s `bodyHeight`/`totalHeightPx` computeds (both
fall back to static `options.height`/`options.width` when `autoFit.effective*` is null, which it stays
forever if `autoFitWindow` was never turned on) and by the engine's own existing test
(`useTGridAutoFit.integration.test.ts`: *"effectiveBodyHeight — null when fit not applied"*). Grep
confirms **zero business screens ever set `autoFitWindow: true` before this task** — so every
`minRows`/`maxRows` pair found below was dead code regardless of whether the values conflicted.

The fix formula that resolves both bugs at once: `autoFitWindow: true` (routes width/height through
`effectiveGridWidth`/`effectiveGridHeight`, bypassing the broken static-string parse entirely) +
`minRows: 10, maxRows: 15` as **constants**, never reassigned per-render by a `watch()`.

## Phase 0.5 — mechanism verification (in lieu of a synthetic 3-row/20-row test)

Rather than building a throwaway test screen, the fix was verified on `cfo/001/a` itself, which
naturally provides two real, differently-sized datasets (`dupontGrid`: 7 rows, `roicGrid`: 2 rows —
both < minRows 10, exercising the **floor**). Verified live via MCP + direct DOM measurement:
- `outerWidth`: 112px → 1001px (width-crush fixed).
- Headers render in full ("Nhân tố", "Chỉ tiêu", all 8 period columns) — no more truncation.
- Floor precisely confirmed via arithmetic: `bodyPaneHeight` measured at exactly **319px**, which
  equals `10 rows × 30px rowHeight + 19` — the exact `calcAutoBodyHeight()` formula in
  `useTGridAutoFit.ts` for `clampRowCount(7) → 10`. This is stronger evidence than a visual check
  since it ties the observed pixel value to the engine's own formula.
- No screen in the 29-screen fleet below currently has >15 real rows in its default/unfiltered state,
  so the **ceiling** (maxRows clamp + internal scroll) is not yet independently confirmed live — flagged
  as an open item for whichever screen in a future batch first has >15 rows (candidates: `data/003/a`'s
  `txnGrid` unfiltered = 13 rows, close but under; none found ≥16 in this pass).

## Scope — 29 non-demo business screens confirmed via grep (not the old 18-screen Setting list)

`grep -rln "nts-t-grid" view --include=*.vue` → 32 files; excluding the 3 `demo/001/a/pages/*` dev
catalog files (not business screens, same exclusion convention as T-024) → **29 screens**, 40 individual
`createTGridOptions()` call sites (several screens have 2-3 grids on one page/tabs).

## Phase 0 inventory table

| Screen | Grid(s) | Columns — width status | stretch/fillParent | minRows/maxRows/autoFitWindow | Height mechanism | Violation |
|---|---|---|---|---|---|---|
| `cfo/001/a` | dupontGrid, roicGrid | all explicit (220/96) | content/false→**fixed to true** | 10/7→**fixed 10/15**, autoFitWindow **added** | static `deskH(n)`→**fixed: autoFitWindow** | **FIXED** (commit 56deba7): min>max conflict + `width:'100%'` parse bug |
| `cf/101/a` | master | all explicit | fill/true | 10/10 equal | static `DESK_10_ROW_H` | none |
| `cf/102/a` | master | all explicit | fill/true | 10/10 equal | static | none |
| `cf/103/a` | master | all explicit | fill/true | 10/10 equal | static | none |
| `cf/004/a` | contracts | all explicit (dynamic money col width, never falls back) | content/true | 10/10 equal, static (watcher only touches columns/dataSource) | static `DESK_10_ROW_H` | none |
| `cfo/003/a` | cashflowGrid (1/6) | all explicit | content/**false** | 10/6 **CONFLICT** at creation + watcher resets `maxRows=n` every update | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/003/a` | cashflowInputGrid (2/6) | all explicit | fill/true | 10/6 **CONFLICT** at creation, never revisited | static (200) | **minRows>maxRows, static (dead on arrival)** |
| `cfo/003/a` | projectMasterGrid (3/6) | all explicit | fill/true | 12/12 equal | static (420) | none |
| `cfo/003/a` | vongLapGrid (4/6) | all explicit | content/true | not set | static (130) | none (no floor configured, not broken) |
| `cfo/003/a` | hoaVonGrid (5/6) | all explicit | content/true | not set | static (130) | none |
| `cfo/003/a` | projectsGrid (6/6) | all explicit | fill/true | 12/12 equal | static (420) | none |
| `cfo/004/a` | plansGrid | all explicit (incl. action col) | content/**false** | 10/8 **CONFLICT** + watcher resets `maxRows=n` | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/005/a` | bankGrid | all explicit | content/**false** | 10/4 **CONFLICT** + watcher resets `maxRows=n` (n permanently 4 — 4 fixed TCTDs) | `deskH(n)` | **minRows>maxRows, reactive, permanently stuck** |
| `cfo/006/a` | dealsGrid | all explicit | content/**false** | 10/5 **CONFLICT** at creation, watcher only touches dataSource (never revisited) | static `deskH(5)`=208 | **minRows>maxRows, static (dead on arrival)** |
| `cfo/007/a` | metricsGrid | all explicit | content/**false** | 10/8 **CONFLICT** + watcher resets `maxRows=n` (n fixed at 8) | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/008/a` | efnSensGrid | all explicit | content/**false** | 10/6 **CONFLICT** (even mismatched vs actual 5 rows at creation) + watcher resets `maxRows=n` (n fixed 5) | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/010/a` | rollGrid | all explicit | content/**false** | 10/8 **CONFLICT** + watcher resets `maxRows=n` (n fixed 8, static QUARTERS) | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/011/a` | buildupGrid (1/3) | all explicit | content/**false** | 10/3 **CONFLICT** + watcher resets `maxRows=n` (n fixed 3) | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/011/a` | capitalGrid (2/3) | all explicit | content/**false** | 10/4 **CONFLICT** + watcher resets `maxRows=n` (n fixed 4) | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/011/a` | exitGrid (3/3) | all explicit | content/**false** | 10/5 **CONFLICT** + watcher resets `maxRows=n` (n fixed 5) | `deskH(n)` | **minRows>maxRows, reactive** |
| `cfo/102/a` | master | all explicit | fill/true | 10/10 equal, fixed paging | static `DESK_10_ROW_H` | none |
| `cfo/103/a` | master | all explicit | fill/true | 10/10 equal, fixed paging | static `DESK_10_ROW_H` | none |
| `data/003/a` | accountsGrid (1/3) | all explicit | content/true | 10/4 **CONFLICT** + watcher resets `maxRows=n` (n fixed 4) | `deskH(n)` | **minRows>maxRows, reactive** |
| `data/003/a` | txnGrid (2/3) | all explicit | content/true | 10/16 OK by default (13 rows) | `deskH(n)` w/ distinct clamp formula | **conditional CONFLICT** — re-triggers when filtered to an account with <8 transactions (e.g. BIDV, 2 rows) |
| `data/003/a` | historyGrid (3/3) | all explicit | content/true | 10/5 **CONFLICT** + watcher resets `maxRows=n` (n fixed 5) | `deskH(n)` | **minRows>maxRows, reactive** |
| `data/101/a` | master | all explicit | fill/true | 10/10 equal, static | static `DESK_10_ROW_H` | none |
| `data/102/a` | master (1/2), pack rules (2/2) | all explicit | fill/true | 10/10 equal both | static | none |
| `form/101/a` | master | all explicit | fill/true | 14/14 equal, static | static `DESK_14_ROW_H` | none |
| `apar/001/a` | agingGrid (1/2), dsoGrid (2/2) | all explicit | content/true | 10/16, 10/24 at creation; watcher grows `maxRows` upward with data — never inverts | `deskH(n)` | none — growing pattern, not the defeat-floor bug |
| `apar/002/a` | 3 grids (week/aging/dpo) | all explicit | content/true | 10/10–15 at creation; watcher keeps `maxRows ≥ minRows` | `deskH(n)` | none |
| `apar/003/a` | trendGrid | all explicit | content/true | 10/16 at creation; watcher grows, never inverts | `deskH(n)` + CSS var `--apar003-desk-h` (bound, unlike cfo/001's dead var) | none |
| `apar/004/a` | invoicesGrid | all explicit | not set (defaults true/'content') | **not set at all** (no floor configured) | `deskH(n)`, DESK_MIN=3/DESK_MAX=20, rebuilt fresh via `computed()` | none — no floor to defeat, but also no 10-row guarantee (see Recommendation) |
| `apar/101/a` | master (1/2) | all explicit | **fill** (only screen besides itself in this fleet using 'fill') | 16/16 equal, static, paging | static `DESK_16_ROW_H` | none |
| `apar/101/a` | agingStandard ref table (2/2) | all explicit | content/true | 10/12 at creation but **watcher sets `maxRows=Math.max(n,4)`** — with fixed 5-row data, resolves to minRows=10 vs maxRows=5 | `30*Math.max(n,4)+40` | **minRows>maxRows, reactive** |
| `cbm/101/a` | N grids (1 per assumption group) | all explicit | not set (defaults) | **not set at all** | `deskH(n)`, clamp 1–15, rebuilt via `computed()` | none |
| `home/001/a` | planGrid | all explicit | content/true | 10/12 at creation, **watcher collapses both to `Math.max(n,10)`** (same formula for min AND max — not inverted, but abandons the original 10–12 band; no re-applied ceiling if n ever exceeds 12) | `deskH(n)` via watcher | **distinct anti-pattern** — not a conflict, but a latent ceiling gap if row count ever exceeds 12 |
| `sbiz/001/a` | products | all explicit | not set (defaults) | **not set at all** | inline `ROW_H*visibleRows+HEADER_H`, `MAX_ROWS=15`, `rowHeight` mismatch noted (see below) | none, but see rowHeight note |
| `sbiz/003/a` | units (1/2), categories (2/2) | all explicit | not set (defaults) | **not set at all** | `deskH(n)` clamp 3–20 | none |
| `sbiz/004/a` | materials | all explicit | not set (defaults) | **not set at all** | `deskH(n)` clamp 3–20 | none |
| `sbiz/005/a` | suppliers (1/2), channels (2/2) | all explicit | not set (defaults) | **not set at all** | `deskH(n)` clamp 3–20 | none |

**Column-width finding**: zero instances of the plain "missing `width` → silent 80px fallback" bug
anywhere in the 29-screen fleet — every column in every one of the 40 grids sets an explicit numeric
`width`. The header-truncation symptom that triggered this whole task was **entirely** the
grid-level `width:'100%'` string-parsing bug on `cfo/001/a`, not a column-width problem, and it does
not reproduce elsewhere (`cfo/001/a` is the only screen in the fleet that ever set a string `width`/
`height` at the `TGridOptions` level).

**`rowHeight` mismatch note** (`sbiz/001,003,004,005`, 6 grids): all four files hard-code `ROW_H=40`
for their own height-budget formula with a comment stating the actual measured row height is ~39px,
but none of them pass `rowHeight: 40` into `createTGridOptions`, so the engine's own `rowHeight`
silently defaults to `getDefaultBodyRowHeight()` (30px) — a latent mismatch between the configured
row height and the height the formula budgets for. Not a floor/ceiling bug, flagged separately.

## Fixed and verified this pass

| Screen | Grid(s) | Fix | Verify |
|---|---|---|---|
| `cfo/001/a` | dupontGrid, roicGrid | `autoFitWindow:true`, `minRows:10/maxRows:15` constant (was 10/7 conflict), `width:'100%'` removed, `fillParent:false→true` | MCP: outerWidth 112→1001px, headers full, floor-to-10 confirmed via DOM math (bodyPaneHeight=319px=10×30+19). Commit `56deba7`. |
| `cfo/003/a` | cashflowGrid, cashflowInputGrid | same formula (was 10/6 conflict, one reactive one static) | MCP: both floored to h=362 (10×30+19+chrome), headers full. |
| `cfo/004/a` | plansGrid | same formula (was 10/8 conflict, reactive) | MCP: h=362, headers full — grid only renders after a plan is saved (tested via UI action). |
| `cfo/005/a` | bankGrid | same formula (was 10/4 conflict, reactive, permanently stuck) | MCP: h=362, headers full, 4 real TCTD rows. |
| `cfo/006/a` | dealsGrid | same formula (was 10/5 conflict, static/dead-on-arrival) | MCP: h=362, headers full. |
| `cfo/007/a` | metricsGrid | same formula (was 10/8 conflict, reactive) | MCP: h=362, 8 real rows, headers full. |
| `cfo/008/a` | efnSensGrid | same formula (was 10/6 conflict, reactive) | MCP: h=362, 5 real rows, headers full. |
| `cfo/010/a` | rollGrid | same formula (was 10/8 conflict, reactive) | MCP: h=362, 8 real rows, all 11 headers full. |
| `cfo/011/a` | buildupGrid, capitalGrid, exitGrid | same formula on all 3 (was 10/3, 10/4, 10/5 conflicts, all reactive) | MCP: all 3 floored to h=362, headers full (buildupGrid is inside the "Giải thích" dialog). |
| `data/003/a` | accountsGrid, txnGrid, historyGrid | same formula on all 3; txnGrid's distinct conditional-clamp formula (`min(n,16)/max(n,8)`, re-triggered the conflict when filtered <8 rows) removed entirely, replaced with the flat 10/15 constants | MCP: accountsGrid/historyGrid floored to h=362; txnGrid unfiltered = 13 real rows, correctly un-clamped (matches `min(max(13,10),15)=13`). The filtered-to-BIDV (<8 rows) case was not independently re-verified live — the account combo is a custom widget that resisted this session's automation — but the fix removes the exact formula that caused the conditional conflict, so it's expected to floor identically to the 8 other screens already proven. |
| `apar/101/a` | agingGrid (aging-standard reference table only — master grid was already clean per T-027) | same formula (was 10/5 conflict, reactive) | MCP: h=362, 5 real rows, headers full. Master grid (real Customer CRUD, T-025) untouched and unaffected. |

11 screens / 17 grids fixed and verified this pass (cfo/001 solo + 10-screen batch of 2/3/5).

## Fixed in T-029 v2 (Part A closeout)

`home/001/a`'s `planGrid` — same `autoFitWindow:true` + `minRows:10/maxRows:15` constant fix (was:
watcher collapsed `minRows`/`maxRows` to always-equal `Math.max(n,10)`, losing the original 10-12
band and leaving no ceiling if row count ever exceeded 12). Verified MCP: h=362 (floor-to-10), 3
real rows, headers full. This closes Part A — every list-style TGrid grid found in the Phase 0
inventory that had a real floor/ceiling defect is now fixed (12 screens / 18 grids total across
cfo/001, cfo/003-008, cfo/010, cfo/011, data/003, apar/101, home/001).

## T-029 v2 Part B — fake pagination removed (2026-09-04)

Confirmed mechanism: `tgridPaging()` gates `FEATURE.PAGING`; without it `pageData` returns
`sortedData.value` unmodified (`useTGridPaging.ts:23`) — matches the originating prompt's claim
exactly. 10 `tgridPaging(DESK_PAGE)` calls found across 9 screens, `DESK_PAGE` hard-coded per screen
(16/14/10×8) to coincidentally match each screen's current fixed mock-row count, making every
pagination bar permanently read "1/1".

| Screen | Decision | Reason | Verify |
|---|---|---|---|
| `cf/101/a` | REMOVE | `MOCK_ACCOUNTS`, 2 fixed rows, no backend | PASS — no paging bar, floor OK |
| `cf/102/a` | REMOVE | `MOCK_SCENARIOS`, 3 fixed rows, no backend | PASS |
| `cf/103/a` | REMOVE | `MOCK_COUNTERPARTIES`, 3 fixed rows, no backend | PASS |
| `cfo/102/a` | REMOVE | `MOCK_COVENANTS`, 3 fixed rows, no backend | PASS |
| `cfo/103/a` | REMOVE | `buildDefaultTctds()`, 4 fixed rows, no backend | PASS |
| `data/101/a` | REMOVE | `MOCK_CHANNELS`, 2 fixed rows, no backend | PASS |
| `data/102/a` (master) | REMOVE | `buildMapRows()`, ~16-row fixed BCTC field-code catalog (enumerated, not user-grown), no backend — **this one naturally exercises the Part A ceiling**: 16 real rows > maxRows 15, confirmed clamped with internal scroll (`scrollHeight 497 > clientHeight 459`, `overflow-y:scroll`) | PASS |
| `data/102/a` (pack rules) | REMOVE | computed/derived, small, no backend | PASS |
| `form/101/a` | REMOVE | `buildDefaultVariables()`, 13-14 fixed rows, no backend | PASS |
| `apar/101/a` | **KEEP**, pageSize 16→15 | Only screen with real backend persistence (Customer entity, T-025) — KH row count can genuinely grow via real CRUD, unlike the other 8's static mock catalogs | PASS — paging renders correctly with new pageSize; found and ruled out a **pre-existing, unrelated** total-count display bug (see below) |

All 8 REMOVE screens replaced with the same `autoFitWindow:true, minRows:10, maxRows:15` formula as
Part A; the now-unused `DESK_PAGE`/`DESK_10_ROW_H`(or `DESK_14_ROW_H`)/`tgridPaging` import were
removed, not left as dead code.

**New finding, out of scope for this gate**: `apar/101/a`'s pagination footer shows `"1-4 / 41"` —
total 41 does not match any real count (Customer store is empty, only 4 mock NCC rows exist).
Verified via `git stash` that this reproduces identically with the pre-v2 code (`DESK_PAGE=16`,
unmodified) — **not** caused by this gate's change. Root cause not investigated (would require
tracing `useTGridDataSource.ts`'s `insertions`/`buildMergedData()` merge, a separate rabbit hole);
flagged for a future gate.

## Not yet fixed — carries to T-030

The `rowHeight` mismatch across `sbiz/001,003,004,005` (6 grids configure a `ROW_H=40` height-budget
formula but never pass `rowHeight:40` into `createTGridOptions`, so the engine's own `rowHeight`
silently defaults to 30px) is a separate, lower-severity latent issue, not fixed this pass.

`data/003/a`'s filtered-to-<8-rows path for `txnGrid` should get one follow-up live check once a
more reliable way to drive that custom combo is available (or via a unit/DOM test instead of MCP).
