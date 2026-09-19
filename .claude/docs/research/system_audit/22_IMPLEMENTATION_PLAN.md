# 22 — Implementation Plan (rewritten, dependency-based)

**Status: PLAN ONLY — NO CODE CHANGED.** Supersedes the original `22_IMPLEMENTATION_PLAN.md`
(phase-narrative version). This version is task-based, per the review directive's §16 template, and
incorporates `SYSTEM_CANONICAL_DATA_GRAPH.md` §1's correction (InsightService's stub methods are
not "real, just uncalled" — canonicalizing onto them reduces duplication but does not create
realness by itself).

Every task is classified as exactly one of **CONNECT** / **CANONICALIZE** / **REPAIR** / **IMPLEMENT**
/ **REMOVE**, per the review directive's mandatory taxonomy. Priority follows the directive's own
definitions (P0 = fabricated alerts/fake success/data corruption/disconnected DB/wrong financial
result/conflicting sources of truth; P1 = broken CRUD/disconnected analytics/duplicated algorithms/
cross-screen inconsistency; P2 = refresh/stale-state/navigation/loading-error gaps; P3 = polish).

---

## P0 — System integrity / trust

### T-001 — Downgrade the 4 fake-data-backed CRITICAL/WARNING notifications
- **CLASSIFICATION**: REPAIR
- **PROBLEM**: `CFO_ZSCORE_DISTRESS_ZONE`, `CFO_COVENANT_HEADROOM_NARROW`,
  `CF_LIQUIDITY_THRESHOLD_BREACH`, `AR_CREDIT_LIMIT_NEAR_THRESHOLD` render as CRITICAL/WARNING with
  zero disclosure, built on 100% fabricated data (`ALERT_TRUST_RECONSTRUCTION.md`).
- **ROOT CAUSE**: real alert plumbing (this session's own work) was wired onto pre-existing mock
  data with no severity/disclosure gate.
- **CURRENT DATA FLOW**: hardcoded array/constant → `computed()` → `publishNotification(severity:
  CRITICAL/WARNING)`.
- **TARGET DATA FLOW**: same, but `severity: INFO` and `message` includes an explicit mock-provenance
  disclosure, matching `GOV_READINESS_MATRIX_MOCK`'s existing pattern — until T-008/009/010/012 make
  the underlying data real, at which point severity reverts to real.
- **AFFECTED DOMAIN**: none (frontend-only). **AFFECTED API**: none. **AFFECTED DATABASE**: none.
- **AFFECTED FRONTEND**: `cfo002.a.vm.ts`, `cf002.a.vm.ts`, `apar001.a.vm.ts`.
- **AFFECTED SCREENS**: `CFO002A`, `CF002A`, `APAR001A` (producers); every screen (consumer, via the
  global widget).
- **DEPENDENCIES**: none — can start immediately.
- **IMPLEMENTATION ORDER**: first, out of strict dependency order (see `ALERT_TRUST_RECONSTRUCTION.md`).
- **RISKS**: none identified — pure text/severity change, no behavior change.
- **MIGRATION REQUIREMENTS**: none.
- **TEST STRATEGY**: unit test asserting severity + message content for each of the 3 producing
  screens' `.vm.test.ts`.
- **LIVE VERIFICATION**: reload each screen, confirm the notification renders INFO with disclosure
  text, matching `19_E2E_USER_JOURNEYS.md`'s methodology.
- **ACCEPTANCE CRITERIA**: zero CRITICAL/WARNING notifications exist without either real data or
  explicit disclosure.

### T-002 — Wire `registerScreenDialogService()` into production bootstrap
- **CLASSIFICATION**: REPAIR
- **PROBLEM**: `getDialogService()` throws unless `setDialogService()` was called first; the real
  implementation exists but is never invoked (`16_STATE_MANAGEMENT_AUDIT.md`).
- **ROOT CAUSE**: the wiring call was never added to `ensureCommonSyncBootstrap()`.
- **CURRENT DATA FLOW**: N/A (a missing call, not a data flow).
- **TARGET DATA FLOW**: `ensureCommonSyncBootstrap()` calls `registerScreenDialogService()` once at
  app boot, before any screen mounts.
- **AFFECTED DOMAIN/API/DATABASE**: none.
- **AFFECTED FRONTEND**: `screen-runtime/src/mvvm/shell/init-common.ts`.
- **AFFECTED SCREENS**: all 35 files (85 call sites) that call `getDialogService()`.
- **DEPENDENCIES**: none.
- **IMPLEMENTATION ORDER**: immediately, any time, independent of every other task.
- **RISKS**: verify no conflict with `demo/001/a`'s own separate dialog-service stub (different
  scope, should be unaffected, but confirm).
- **MIGRATION REQUIREMENTS**: none.
- **TEST STRATEGY**: existing `*.vm.test.ts` files that mock `setDialogService()` should continue
  passing unchanged (they set up their own test-scoped instance regardless).
- **LIVE VERIFICATION**: trigger any settings screen's save/delete flow, confirm no
  `"DialogService is not registered"` console error.
- **ACCEPTANCE CRITERIA**: zero such errors anywhere in a full fleet click-through.

### T-003 — Point the 6 hardcoded `/capital-structure/*`/`/scenario/*` routes at the real engines
- **CLASSIFICATION**: REPAIR
- **PROBLEM**: dedicated REST routes return hardcoded constants; the real engines they're named
  after exist and are reachable only via the generic `/evaluate` endpoint (`09_ANALYTICS_ENGINE_AUDIT.md`
  §2, `ANALYTICS_CANONICALIZATION_PLAN.md`).
- **ROOT CAUSE**: the dedicated routes were apparently scaffolded before the real engines were wired
  into `FormulaCalculationAppService`, and never updated.
- **CURRENT DATA FLOW**: request → hardcoded literal response.
- **TARGET DATA FLOW**: request → `FormulaCalculationAppService.debtCapitalScenarios`/
  `findMinimumWaccScenario`/`apvDebtCapitalScenarios`/`findMaximumApvScenario`/
  `rebalanceToTangency`/`integratedAnalysis` → real response.
- **AFFECTED DOMAIN**: none (already exists). **AFFECTED API**: `func/ws/formula/formula_web_service.py:183-223`.
- **AFFECTED DATABASE**: none (stateless). **AFFECTED FRONTEND**: none (same response contract).
- **AFFECTED SCREENS**: none directly today (no screen currently calls these 6 routes — confirmed no
  hit in `03_SCREEN_REGISTRY.md`'s per-screen ajax imports); this is a pure backend correctness fix
  ahead of any screen adopting them.
- **DEPENDENCIES**: none.
- **RISKS**: low — confirm response shape compatibility for any hidden caller not caught by this
  session's grep (**PENDING** a `grep -r` for the 6 route paths across the whole `view/` tree before
  merging, to be safe).
- **MIGRATION REQUIREMENTS**: none.
- **TEST STRATEGY**: `pytest` per route, asserting response varies with input (today it's constant).
- **LIVE VERIFICATION**: call each route with 2 different input sets, confirm 2 different results.
- **ACCEPTANCE CRITERIA**: zero hardcoded-constant-response endpoints remain.

### T-004 — Fix the 4 `ScreenModal` import dialogs' unconditional fake success
- **CLASSIFICATION**: REPAIR
- **PROBLEM**: `proceedImport()` always reports `imported:true` with no validation, no upload, no
  `ajax()` call; the parent's toast literally says "(mô phỏng)" (`12_MODAL_AUDIT.md`).
- **ROOT CAUSE**: the import backend (`POST /data/bctc/import`, real, confirmed) was never wired to
  this dialog.
- **CURRENT DATA FLOW**: button click → `closeWith({imported:true})` → mock validate → fake toast.
- **TARGET DATA FLOW**: file selected → real upload/validate → real `ajax()` call to
  `/bctc/import` → real response branched on → honest success/failure.
- **AFFECTED DOMAIN**: `InsightService.importBulk()` (already real, confirmed in `01`§2).
  **AFFECTED API**: `insight_web_service.py:58` (already exists). **AFFECTED DATABASE**: `InsightService`'s
  JSON store (already real).
- **AFFECTED FRONTEND**: `data/002/003/004/006/b/*.vm.ts`, and each's parent `data/00N/a/*.vm.ts`'s
  `importFile()`.
- **AFFECTED SCREENS**: `DATA002-004A`, `DATA006A`.
- **DEPENDENCIES**: none — the backend endpoint already exists.
- **RISKS**: medium — this is the first real file-upload flow in the app; needs real client-side
  validation added, not just a backend call swapped in.
- **MIGRATION REQUIREMENTS**: none.
- **TEST STRATEGY**: unit test for validation branches (valid file, invalid file, empty file).
- **LIVE VERIFICATION**: upload a real file, confirm the resulting `PeriodFact` data is real and
  persists across reload — this is also the fix that would finally give `GOV001A`'s checklist and
  `InsightService.liquidity()` real data to run on (`SYSTEM_CANONICAL_DATA_GRAPH.md` §1).
- **ACCEPTANCE CRITERIA**: `imported:true` only when a real backend call actually succeeded.

---

## P1 — Broken CRUD / disconnected analytics / duplication

### T-005 — Build durable stores for CFO/Sys settings (replace `fixtures.py` overlay)
- **CLASSIFICATION**: IMPLEMENT
- **PROBLEM**: `CFO101-104A`/`SYS101-106A` save to an in-process overlay dict, lost on restart
  (`06_SETTINGS_CRUD_AUDIT.md`).
- **ROOT CAUSE**: `fixtures.py` was never extended past the demo/seed-with-overlay pattern.
- **CURRENT DATA FLOW**: PUT → `_overlay[key] = value` (memory only).
- **TARGET DATA FLOW**: PUT → `getXStore().saveY()` → JSON-file `_persist()`, matching `SbizStore`
  exactly.
- **AFFECTED DOMAIN**: new `func/app/cfo_settings/`, `func/app/sys_settings/` stores.
  **AFFECTED API**: `func/ws/cfo/cfo_web_service.py`, `func/ws/syssettings/syssettings_web_service.py`
  (swap `fixtures.py` calls for the new store). **AFFECTED DATABASE**: new `CFO_SETTINGS_STORE_PATH`/
  `SYS_SETTINGS_STORE_PATH` JSON files.
- **AFFECTED FRONTEND**: none yet (T-007 wires screens to it).
- **AFFECTED SCREENS**: none directly (backend-only).
- **DEPENDENCIES**: none.
- **RISKS**: low-medium — verify no other code path depends on the overlay's process-lifetime-only
  behavior (unlikely, but not exhaustively checked).
- **MIGRATION REQUIREMENTS**: none (no existing durable data to migrate from).
- **TEST STRATEGY**: `pytest` mirroring `test_sbiz_api.py`'s shape.
- **LIVE VERIFICATION**: PUT, restart the Django process, GET, confirm the value survived.
- **ACCEPTANCE CRITERIA**: a setting change survives a process restart.

### T-006 — Build stores + routers for CF/APAR/Data/Form settings (currently no backend at all)
- **CLASSIFICATION**: IMPLEMENT
- **PROBLEM**: `CF101-103A`, `APAR101A`, `DATA101-103A`, `FORM101A` have zero backend endpoint of
  any kind (`06`).
- **ROOT CAUSE**: never built.
- **CURRENT/TARGET DATA FLOW**: same shape as T-005.
- **AFFECTED DOMAIN**: 4 new `func/app/*` stores. **AFFECTED API**: 4 new `func/ws/*` routers +
  `api.py` mounts.
- **AFFECTED FRONTEND**: none yet. **AFFECTED SCREENS**: none directly.
- **DEPENDENCIES**: none, can run in parallel with T-005.
- **RISKS**: low (net-new, no existing behavior to preserve).
- **TEST STRATEGY / LIVE VERIFICATION / ACCEPTANCE**: same shape as T-005, per store.

### T-007 — Wire all 18 BROKEN settings screens to their new real endpoints
- **CLASSIFICATION**: CONNECT
- **PROBLEM**: `06`'s full table — every save/delete function mutates local state only.
- **ROOT CAUSE**: no backend existed to connect to (now fixed by T-005/T-006).
- **CURRENT DATA FLOW**: save → in-memory mutation → fake toast.
- **TARGET DATA FLOW**: save → real `ajax()` → new store → real toast only after real success,
  matching `SBIZ004A`'s `editField`/`saveMaterial` pattern exactly.
- **AFFECTED FRONTEND**: `sys101-106.a.vm.ts`, `data101-103.a.vm.ts`, `apar101.a.vm.ts`,
  `cf101-103.a.vm.ts`, `cfo101-104.a.vm.ts`, `form101.a.vm.ts`.
- **AFFECTED SCREENS**: all 18.
- **DEPENDENCIES**: T-005 (for CFO/Sys), T-006 (for CF/APAR/Data/Form).
- **IMPLEMENTATION ORDER**: prioritize `APAR101A`, `CF101-103A`, `CFO102-104A` first (unblocks
  T-013 sooner, per `ANALYTICS_CANONICALIZATION_PLAN.md`'s own sequencing note).
- **RISKS**: low per-screen, medium in aggregate (18 × review time).
- **MIGRATION REQUIREMENTS**: none.
- **TEST STRATEGY**: per-screen `.vm.test.ts` save/delete round-trip.
- **LIVE VERIFICATION**: repeat `19`'s Journey-2 methodology (edit → save → reload → confirm
  survives) per screen.
- **ACCEPTANCE CRITERIA**: `06`'s table has zero BROKEN rows remaining.

### T-008 — Canonicalize AR/AP aging/DSO/DPO (5 fake sources → 1)
- **CLASSIFICATION**: CANONICALIZE
- **PROBLEM**: `APAR001-003A`, `DATA004A` each independently fabricate aging data;
  `InsightService.aparAging()` is a 5th, uncalled, also-fake source (`CANONICAL_SOURCE_OF_TRUTH.md`).
- **ROOT CAUSE**: no real invoice/transaction entity exists anywhere (correction from
  `SYSTEM_CANONICAL_DATA_GRAPH.md` §1) — this task does NOT make the data real, it consolidates the
  fakeness to one place and gives the UI an honest "not yet connected" label.
- **CURRENT DATA FLOW**: 4 independent hardcoded arrays.
- **TARGET DATA FLOW**: all 4 screens call `InsightService.aparAging()`; the method itself returns
  its existing `stubApp: true` flag; each screen renders an explicit "Dữ liệu minh hoạ — chưa kết
  nối" state instead of presenting the numbers as live (matching `GOV_READINESS_MATRIX_MOCK`'s
  pattern).
- **AFFECTED DOMAIN**: none (method exists). **AFFECTED API**: `insight_web_service.py:94` (exists).
  **AFFECTED DATABASE**: none.
- **AFFECTED FRONTEND**: `apar001-003.a.vm.ts`, `data004.a.vm.ts`.
- **DEPENDENCIES**: none (can start now) — but see T-019 for the real fix this sets up.
- **RISKS**: medium — 4 screens' UI needs new empty/stub-disclosure states, not just a data-source
  swap.
- **TEST STRATEGY**: confirm all 4 screens now read from one shared call.
- **LIVE VERIFICATION**: change `InsightService`'s seed data, confirm all 4 screens change together
  (proves single-source, even while still fake).
- **ACCEPTANCE CRITERIA**: `CANONICAL_SOURCE_OF_TRUTH.md`'s aging row goes from ×5 to ×1.

### T-009 — Canonicalize cash forecast (2 fake sources → 1)
- **CLASSIFICATION**: CANONICALIZE. Same shape as T-008, for `CF002A` ↔ `InsightService.cfForecast()`.
- **DEPENDENCIES**: none. **RISKS/TEST/VERIFICATION/ACCEPTANCE**: same shape as T-008.

### T-010 — Canonicalize covenant (3 fake sources → 1) + wire `CFO102A` as its real editor
- **CLASSIFICATION**: CANONICALIZE + CONNECT (two-part task: consolidate `CFO002A`'s inline hardcode
  and `InsightService.covenant()`'s stub into one; then make `CFO102A`'s settings screen the actual
  writer of that one seed, closing a `DISCONNECTED_CONFIGURATION` finding at the same time).
- **DEPENDENCIES**: T-007 (for `CFO102A`'s own real persistence first).
- Same RISKS/TEST/VERIFICATION/ACCEPTANCE shape as T-008, plus: live-verify that editing a threshold
  on `CFO102A` changes `CFO002A`'s displayed (still-fake, but now single-source) covenant numbers —
  this is `CROSS_SCREEN_DEPENDENCY_MATRIX.md`'s first closed row.

### T-011 — Connect `CFO001/003/004/006A` to `CFO101A`'s WACC seed
- **CLASSIFICATION**: CONNECT
- **PROBLEM/ROOT CAUSE**: 4 screens independently fabricate WACC input instead of reading `CFO101A`'s
  saved value (`CANONICAL_SOURCE_OF_TRUTH.md`).
- **CURRENT DATA FLOW**: each screen's own hardcoded capital-structure constants → `#88`.
- **TARGET DATA FLOW**: `CFO101A`'s saved value (real once T-005/T-007 land) → `#88`, shared.
- **AFFECTED FRONTEND**: `cfo001,003,004,006.a.vm.ts`.
- **DEPENDENCIES**: T-005 + T-007 (CFO101A must be real first).
- **RISKS**: low (read-only consumption of an already-real value).
- **TEST/VERIFICATION**: change `CFO101A`'s WACC input, confirm all 4 consumer screens' `#88` output
  changes — the directive's own named acceptance test for this exact scenario.
- **ACCEPTANCE CRITERIA**: `CROSS_SCREEN_DEPENDENCY_MATRIX.md`'s WACC row flips from NO to YES.

### T-012 — Connect `CFO002A`'s Z-Score to catalog `#256`/`#257`
- **CLASSIFICATION**: CONNECT
- **PROBLEM**: inline 6.56/3.26/6.72/1.05 weights instead of the real catalog formula
  (`09_ANALYTICS_ENGINE_AUDIT.md` §3).
- **ROOT CAUSE**: a documented, deliberate ADR pending BA reconciliation — **not purely an
  engineering task**, needs a business decision first.
- **DEPENDENCIES**: BA sign-off (outside this codebase's control) — flagged, not scheduled.
- **RISKS**: changing a displayed Z-Score value without BA sign-off could contradict a previously
  communicated number. **Do not implement without that sign-off**, regardless of engineering
  readiness.

---

## P2 — Cross-screen consistency / secondary connections

### T-013 — Wire remaining `DISCONNECTED_CONFIGURATION` pairs (APAR101, CF101-103 → their consumers)
- **CLASSIFICATION**: CONNECT. Same shape as T-011/T-010, applied to the remaining pairs in
  `CROSS_SCREEN_DEPENDENCY_MATRIX.md`. **DEPENDENCIES**: T-007 per pair's settings screen.

### T-014 — Upgrade `SBIZ001A` Product from `localStorage` to `SbizStore`
- **CLASSIFICATION**: IMPLEMENT (new `SbizProduct` collection in `SbizStore`) + CONNECT (`SBIZ001A`
  reads/writes it instead of `sbiz-products.ts`).
- **PROBLEM**: real persistence, wrong tier (`07_INPUT_DATA_AUDIT.md`) — not shared/cross-device.
- **DEPENDENCIES**: none technically, but should be sequenced alongside the A03-extension work
  already flagged in `SMALL_BUSINESS_IMPLEMENTATION_PROGRESS.md` (Code/Category/Active/Unit fields)
  rather than as two separate migrations of the same entity.
- **RISKS**: medium — needs a one-time migration of whatever's currently in a user's `localStorage`
  (in practice, dev-only seed data today, low real risk).
- **LIVE VERIFICATION**: repeat `19`'s Journey-1 methodology for Product specifically.

### T-015 — Register `CFO003A`'s break-even variants + `CFO007A`'s benchmark scoring as Formula IDs
- **CLASSIFICATION**: IMPLEMENT. **DEPENDENCIES**: none. **RISKS**: low (additive catalog extension,
  same mechanism as the existing `#511-519` precedent).

### T-016 — Resolve the orphaned `_shared/insight-api.ts`
- **CLASSIFICATION**: **DECISION NEEDED** — either CONNECT (wire `HOME001A` to it for real KPI data,
  matching its own documented purpose) or REMOVE (if superseded by the per-module `*-api.ts` pattern
  established since). **Not classified further without that decision** — flagged in
  `05_SOURCE_OF_TRUTH.md`, not resolved here.

---

## P3 — Polish / deferred

### T-017 — Real report engine (PDF/Excel)
- **CLASSIFICATION**: IMPLEMENT. **DEPENDENCIES**: the underlying screen's data must be real first
  (T-008 through T-014, per screen). Explicitly last — a real-looking report of fake data is a
  regression.

### T-018 — Report label honesty fix (CSV called "Excel", txt called "PDF")
- **CLASSIFICATION**: REPAIR. **DEPENDENCIES**: none, can happen independently and immediately if
  desired — purely a label/string change, zero data-flow risk. Low priority only because it's
  cosmetic, not because it's blocked.

### T-019 — Real transaction-capture entities (invoices, bank transactions)
- **CLASSIFICATION**: IMPLEMENT. **PROBLEM**: this is the actual fix for T-008/009/010's remaining
  fakeness — no real transaction source exists anywhere in the app. **DEPENDENCIES**: Phase A/B
  patterns (proven `SbizStore` shape) + real Input/CRUD screens to capture the data (a new,
  significant scope, comparable in size to SBIZ's own Input Data phase — see
  `SMALL_BUSINESS_SCREEN_COUNT_PROPOSAL.md`'s Group D for the analogous SBIZ-side pattern to reuse).
  **This is intentionally the largest, last-sequenced item in the whole plan** — everything else is
  either free-standing or explicitly designed to not require this to land first.

---

## Dependency-ordered phase summary

```
P0 (T-001..004): independent, start immediately, any order among themselves
        ↓
P1-Infra (T-005, T-006): independent of each other, start immediately
        ↓
P1-Connect (T-007): depends on T-005/T-006
        ↓
P1-Canonicalize (T-008, T-009, T-010, T-011, T-012): T-010/T-011 depend on T-007 for their
        settings-screen half; T-008/T-009 depend on nothing new; T-012 depends on a BA decision
        ↓
P2 (T-013, T-014, T-015, T-016): depend on T-007 (per pair) / independent (T-014, T-015) / blocked
        on a product decision (T-016)
        ↓
P3 (T-017, T-019): T-017 depends on the relevant P1/P2 task per screen; T-019 is the large,
        independently-scoped foundation for making T-008/009/010 genuinely real, not just
        canonicalized
```

## Explicit REUSE vs. REBUILD check (review directive §13, applied to every IMPLEMENT task above)

Every IMPLEMENT task above (T-005, T-006, T-014's store half, T-015, T-019) explicitly reuses the
`SbizStore` JSON-file-singleton pattern — no task in this plan proposes introducing Django ORM
models, a new state-management library, or a new API convention. This was checked against the full
repository (`01_SYSTEM_ARCHITECTURE_CURRENT.md` §3) before writing this plan, not assumed.
