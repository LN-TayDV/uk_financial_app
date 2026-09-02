# 22 — Implementation Plan

**Status: PLAN ONLY — NO CODE CHANGED, PER THE DIRECTIVE'S EXPLICIT INSTRUCTION.** Synthesizes
`01`-`21`. Ordered by real dependency (per the directive's §27 phase order), not by screen or module
convenience. **Do not begin implementation until this plan is approved.**

## Phase 0 — Interim safety fix (recommended out-of-order, flagged explicitly as an exception)

The directive's own dependency order says don't touch Alert before the data under it is real. One
finding is severe enough to warrant breaking that order for a narrow, low-risk interim fix, stated
here as a recommendation for approval, not performed:

- **WHAT**: `CFO_ZSCORE_DISTRESS_ZONE`, `CFO_COVENANT_HEADROOM_NARROW`, `CF_LIQUIDITY_THRESHOLD_BREACH`,
  `AR_CREDIT_LIMIT_NEAR_THRESHOLD` currently render as CRITICAL/WARNING in the global notification
  widget, built on 100% fabricated data, with zero disclosure (`14_ALERT_NOTIFICATION_AUDIT.md` §2).
- **WHY**: this is the one finding where the failure mode is actively misleading a user, not merely
  incomplete — a red CRITICAL card looks identical whether real or fake.
- **ROOT CAUSE**: this session built real alert plumbing on top of pre-existing mock data without
  adding a severity/disclosure gate.
- **WHERE**: `cfo002.a.vm.ts:218-246`, `cf002.a.vm.ts:189-200`, `apar001.a.vm.ts:313-322`.
- **DEPENDENCY**: none — purely a frontend severity/message-text change, doesn't wait on Phase E.
- **RISK**: low (message-text-only change); the alternative (leaving it as-is until Phase E lands,
  which could be weeks) carries higher user-trust risk.
- **VERIFICATION**: reload each of the 3 screens, confirm the notification now renders INFO severity
  with a "(minh hoạ)" disclosure matching `GOV_READINESS_MATRIX_MOCK`'s own honest pattern.
- **ACCEPTANCE**: no CRITICAL/WARNING notification exists anywhere in the app without either real
  underlying data or an explicit mock-provenance disclosure in its own message text.

## Phase A — Canonical Data Model

- **WHAT**: for every entity in `02_DOMAIN_ENTITY_REGISTRY.md` still lacking one, define a real
  typed shape (Python dataclass/dict schema + matching FE `*Body` type), following `SbizStore`'s
  proven shape exactly (id/fields/provenance/updatedAt).
- **WHY**: `SbizStore` is the only precedent in this codebase that is both real and consistently
  applied — reuse it rather than inventing a second pattern.
- **ROOT CAUSE**: N/A (forward-looking design step).
- **WHERE**: new `func/app/<domain>/` services for: Sys Settings, CFO Settings (WACC/covenant/
  facility/VB15), CF Settings (accounts/scenarios/counterparties), APAR credit-limit settings, Data
  governance thresholds/mapping, Form variable registry.
- **DEPENDENCY**: none — pure design, can start immediately.
- **RISK**: low. **VERIFICATION**: schema review against each screen's existing (currently-fake)
  field list in `03_SCREEN_REGISTRY.md`, confirm no field is dropped. **ACCEPTANCE**: one dataclass
  per domain, provenance-tagged, matching the SBIZ precedent.

## Phase B — Database/Repository

- **WHAT**: implement each Phase A entity as a `getXStore()` JSON-file-snapshot singleton
  (`_persist()`/`_loadFromDisk()`, gated by a `settings.X_STORE_PATH`), replacing the non-durable
  `fixtures.py` overlay tier for CFO/SysSettings and adding a store where none exists (CF/APAR/DATA/
  Form settings).
- **WHY**: this is a proven, low-risk pattern already used 3 times in this codebase (`InsightService`,
  `SbizStore`, `EconometricsRunStore`) — do not introduce Django ORM models for this (see `01`§3's
  finding that zero real ORM models exist anywhere; introducing the first one now would be a much
  larger, riskier change than extending the proven pattern).
- **ROOT CAUSE**: `06_SETTINGS_CRUD_AUDIT.md`'s BROKEN/OVERLAY classification for 18+ screens.
- **WHERE**: new `func/app/{sys,cfo,cf,apar,data,form}/*_store.py` files.
- **DEPENDENCY**: Phase A. **RISK**: low-medium (touches settings that other screens conceptually
  depend on — verify no live session relies on the current overlay's process-lifetime behavior).
- **VERIFICATION**: pytest per store, mirroring `test_sbiz_api.py`'s shape (seed-honesty,
  save-flips-provenance, roundtrip via `TestClient`). **ACCEPTANCE**: a PUT survives a process
  restart.

## Phase C — API/Service

- **WHAT**: (1) Ninja routers for each Phase B store, POST-only, one path per action — reuse
  `sbiz_web_service.py`'s exact convention (this session's own hard-won finding: `ajax()` always
  POSTs, a GET/POST pair on the same path is unreachable — do not rediscover this bug). (2) Fix the
  `DialogService` bootstrap gap: add `registerScreenDialogService()`'s call into
  `ensureCommonSyncBootstrap()` (`init-common.ts:76-82`).
- **WHY**: (1) is the mechanical layer connecting B to D. (2) is a standalone, cheap, high-value fix
  — currently 85 call sites across 35 files are one `getDialogService()` call away from a hard
  crash.
- **ROOT CAUSE**: (2) — `16_STATE_MANAGEMENT_AUDIT.md` — the wiring call was simply never added,
  confirmed by exhaustive grep, not a race condition.
- **WHERE**: (1) new `func/ws/{sys,cfo,cf,apar,data,form}/*_web_service.py` + `api.py` mounts. (2)
  `screen-runtime/src/mvvm/shell/init-common.ts`.
- **DEPENDENCY**: (1) depends on Phase B. (2) is independent, can happen immediately, any phase.
- **RISK**: (2) is very low risk (additive, one import + one call) but should be verified against
  the `demo/001/a` catalog's own separate dialog-service stub to confirm no conflict.
- **VERIFICATION**: (1) `pytest` per router. (2) reload any of the 35 affected screens, trigger a
  `getDialogService()` path, confirm no console error. **ACCEPTANCE**: zero
  `"DialogService is not registered"` errors anywhere in a full fleet click-through.

## Phase D — Settings / Master Data (wire existing UI to Phase C endpoints)

- **WHAT**: for each of the 18 BROKEN screens in `06_SETTINGS_CRUD_AUDIT.md`, replace the
  in-memory-mutation save/delete function body with a real `ajax()` call to its new Phase C
  endpoint, following `SBIZ004A`'s `editField`/`saveMaterial` pattern exactly.
- **WHY**: this is the largest-count, most mechanically-repetitive fix in the whole plan — same
  shape, 18 times.
- **ROOT CAUSE**: `06`'s full table.
- **WHERE**: `sys101-106.a.vm.ts`, `data101-103.a.vm.ts`, `apar101.a.vm.ts`, `cf101-103.a.vm.ts`,
  `cfo101-104.a.vm.ts`, `form101.a.vm.ts`.
- **DEPENDENCY**: Phase C (per-domain). **IMPLEMENTATION ORDER within this phase**: prioritize
  `APAR101A`, `CF101-103A`, `CFO102-104A` first — these are the ones already flagged
  `DISCONNECTED_CONFIGURATION` (a real downstream consumer screen exists and is waiting, see
  Phase L), so fixing these first unblocks the highest-value Phase L work sooner.
- **RISK**: low per-screen (isolated, mechanical), medium in aggregate (18 screens × review time).
- **VERIFICATION**: repeat `19_E2E_USER_JOURNEYS.md` Journey-2's exact test (edit → save → reload →
  confirm survives) per screen. **ACCEPTANCE**: `06`'s table has zero BROKEN rows remaining.

## Phase E — Input / CRUD (the actual business data, not settings)

- **WHAT**: two tracks. **Track 1 (connect, don't build — do this first)**: wire `APAR001-003A` and
  `DATA004A` to the already-real, already-orphaned `InsightService.aparAging()`; wire `CF002A` to
  `.cfForecast()`; wire `DATA003A` to `.liquidity()`; wire `CFO002A`'s covenant leg to `.covenant()`.
  **Track 2 (build new)**: for entities with no real backend method at all yet (CF001/003/004's
  transaction data, CFO003/006/009's project/M&A inputs, DATA001/002/005/006's BCTC/loan data),
  extend `InsightService` or add new domain services per the Phase A/B pattern.
- **WHY**: Track 1 is dramatically cheaper than Track 2 — the backend logic already exists,
  tested, and working; it just has zero callers. This is the single highest-leverage fix in the
  entire plan.
- **ROOT CAUSE**: `05_SOURCE_OF_TRUTH.md`'s orphaned-service finding; `09_ANALYTICS_ENGINE_AUDIT.md`
  §4.
- **WHERE**: `apar001-003.a.vm.ts`, `data003-004.a.vm.ts`, `cf002.a.vm.ts`, `cfo002.a.vm.ts` (Track
  1); the remaining MOCK screens' `.vm.ts` files (Track 2).
- **DEPENDENCY**: Track 1 depends on nothing new (the service exists) — can start immediately,
  independent of Phases A-D. Track 2 depends on Phase A/B for each new entity.
- **RISK**: Track 1 low (swap a data source, keep the same UI). Track 2 medium-high (new backend
  design per entity, larger surface).
- **VERIFICATION**: Track 1 — confirm the screen's numbers now come from the same real series
  `InsightService`'s own tests already validate; a change to the underlying `InsightService` data
  should visibly change the screen (the directive's own "input changes → result changes" proof,
  §7). **ACCEPTANCE**: `17_FAKE_DATA_FORENSICS.md`'s category-(b) list shrinks by exactly the
  screens fixed.

## Phase F — State Synchronization

- **WHAT**: nothing structurally new needed — `16`'s finding is that the refetch-on-mount pattern
  is architecturally sound for this app's shape (page-navigation SPA, not real-time collaborative).
  The one real state bug (DialogService) is fixed in Phase C.
- **VERIFICATION/ACCEPTANCE**: none beyond Phase C's own.

## Phase G — Analytics Engine

- **WHAT**: (1) point `func/ws/formula/formula_web_service.py`'s `/capital-structure/*`/`/scenario/*`
  dedicated routes at the already-real `FormulaCalculationAppService` methods instead of their
  current hardcoded stub returns. (2) Register `CFO003A`'s 3 break-even variants and `CFO007A`'s
  benchmark-scoring formula as new Formula Registry IDs (additive, same mechanism used for the
  #511-519 extension). (3) Resolve `CFO002A`'s Z-Score weights vs. catalog `#256`/`#257` — this is a
  documented pending BA decision, not purely an engineering task; needs a decision before code.
- **WHY**: (1) is a pure backend routing fix, zero frontend change, fixes a real
  `BROKEN ANALYTICS PIPELINE`. (2)/(3) unblock `CFO003A`/`CFO002A`'s Phase E work from staying
  "MIXED" forever.
- **ROOT CAUSE**: `09_ANALYTICS_ENGINE_AUDIT.md` §2/§3.
- **WHERE**: `func/ws/formula/formula_web_service.py:183-223` (1); `func/dom/formula/formula_catalog.py`
  + a new dispatch case (2).
- **DEPENDENCY**: (1) independent, can happen immediately. (2)/(3) should land before or alongside
  the corresponding Phase E screen work for `CFO002A`/`CFO003A`.
- **RISK**: (1) low (backend-only, additive correctness fix, no frontend change required since the
  route contract stays the same). **VERIFICATION**: call each of the 6 dedicated routes with real
  inputs, confirm the response now varies with input (today it's a constant regardless of body).
  **ACCEPTANCE**: zero hardcoded-constant-response endpoints remain under `/capital-structure/*`/
  `/scenario/*`.

## Phase H — Derived Data / KPI

- **WHAT**: no separate engineering — once Phase E/G land for a screen, its KPI strip (already
  correctly wired to read from the same `computed()` chain, per `10`) becomes real automatically.
- **VERIFICATION**: re-run the KPI value by hand against the now-real input, confirm it matches.

## Phase I — Tables / Charts

- **WHAT**: no separate engineering for read-only grids/charts — `10`/`11` confirmed the
  presentation layer is already correctly built (LAW.md-compliant grids, correctly-paired
  table‖chart, correct button-modal pattern where used) and will become real automatically once its
  underlying data source (Phase E) is real. **One exception**: upgrade `SBIZ001A`'s and `CBM101A`'s
  editable grids from `localStorage` to a real backend, once their entities have a Phase A/B store
  (SBIZ001A's Product entity needs its own store or an extension to `SbizStore`; CBM101A's
  assumption bridge is a larger, CBM-specific decision already deferred per
  `CBM_SCREEN_ARCHITECTURE_AUDIT.md`, not re-opened here).
- **DEPENDENCY**: Phase E (for the automatic case) or new Phase A/B work (for the 2 exceptions).

## Phase J — Reports

- **WHAT**: do not build a real report engine (PDF/Excel rendering) until the screen's underlying
  data is real (Phase E) — a real-looking PDF of fake numbers is a regression, not progress. Once a
  screen's data is real, replace its CSV-labeled-Excel / txt-labeled-PDF export with either (a) an
  honest CSV/txt export correctly labeled as such, or (b) a real report library integration, as a
  separate, explicitly-scoped decision per `13_REPORT_AUDIT.md`'s own conclusion.
- **DEPENDENCY**: Phase E, per screen. **This phase is intentionally last**, per the directive's own
  explicit ordering rule ("Không được sửa Report trước khi underlying derived data đúng").

## Phase K — Alert / Notification (full fix, superseding Phase 0's interim measure)

- **WHAT**: once Phase E lands for `CFO002A`/`CF002A`/`APAR001A`, remove Phase 0's interim
  severity-downgrade/disclosure and let the 4 notifications carry their real, data-backed severity.
  Additionally: fix `CFO002A`'s redundant local `cfo002-a-badge--*` (`14`§3) to read from the same
  global-store state rather than duplicating the condition inline.
- **DEPENDENCY**: Phase E (for the specific 3 screens), Phase 0 (interim measure being replaced).
- **ACCEPTANCE**: `14`'s table shows 7/7 codes either real or (for any still-mock case, e.g. an
  intentionally-deferred entity) explicitly disclosed — never silently CRITICAL-and-fake again.

## Phase L — Cross-Screen Integration

- **WHAT**: once both sides of a `DISCONNECTED_CONFIGURATION` pair are real (Phase D for the
  settings screen, Phase E/G for the consumer), wire the actual read: `APAR001A` reads
  `APAR101A`'s real credit-limit config; `CF001/002/004A` read `CF101-103A`'s real accounts/
  scenarios/counterparties; `CFO002/005/006A` read `CFO102-104A`'s real covenant/credit-limit/
  concentration params.
- **DEPENDENCY**: Phase D + Phase E, per pair. **RISK**: low (both sides already independently real
  by this point, this phase is pure wiring). **VERIFICATION**: change a setting on the settings
  screen, confirm the consumer screen's next load reflects it — the directive's own Phase 16
  Cross-Screen Mutation Test, repeated per pair.

## Phase M — E2E Verification

- **WHAT**: for every screen touched in Phases D-L, repeat `19_E2E_USER_JOURNEYS.md`'s exact
  methodology (live MCP browser test, real mutation, real reload, network-log confirmation) before
  marking it done — not a screenshot check, a real interaction + reload + persistence check.
- **ACCEPTANCE**: `21_SYSTEM_INTEGRITY_SCORE.md`'s "4 of 60 screens have a full real chain" figure
  is re-measured after each phase and shown to be increasing, with every claimed increase backed by
  a live test, not a code-reading inference.

## Explicit acceptance criteria (directive §29, rolled up)

Per-item status against the directive's own checklist, honestly stated as of this plan (all NOT MET
until the corresponding phase above ships):

- Settings CRUD thật/persist thật/consumers thật: **NOT MET** (18+ screens) → Phase D/L.
- Input thật/validation thật/persistence thật: **PARTIALLY MET** (SBIZ only) → Phase E.
- Analytics input/algorithm/result thật, truy được nguồn: **PARTIALLY MET** (formula engine real,
  most inputs fake) → Phase E/G.
- KPI/Table/Chart/Report/Alert thật: **PARTIALLY MET**, tightly coupled to Input — see Phase H-K.
- Cross-screen: Input→Analysis→Dashboard→Chart/Table→Report→Alert propagation: **NOT MET** for any
  chain except SBIZ Material (live-confirmed, `19`) → Phase L/M closes the remainder.
- No fake production data / no orphan state / no orphan setting / no disconnected analytics / no
  disconnected alert: **NOT MET**, this entire audit's core finding — every phase above
  incrementally closes one slice of this.
- Navigation đầy đủ: **MET** (`18`, zero orphans confirmed fresh).
