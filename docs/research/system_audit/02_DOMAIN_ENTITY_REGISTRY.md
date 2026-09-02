# 02 — Domain Entity Registry

**Status: RESEARCH — NO CODE CHANGED.** Every entity below is a real class/dict-shape found in
source this session (backend entities via `[BACKEND-AUDIT]`, a fresh background-agent pass;
frontend/screen columns via this session's own SBIZ/notification work `[SESSION]` plus the prior
same-session fleet audit `[FLEET]`/`[CAPMAP]`, dated 2026-09-01, marked **STALE-PENDING-REFRESH**
where the screen-inventory agent's fresh count hasn't landed yet). No entity list was invented —
this is exactly what `01_SYSTEM_ARCHITECTURE_CURRENT.md` §4/§6 found, reorganized entity-first.

| Entity | Source of Truth | Persistence tier (see `01` §3) | Writers | Readers | Derived data | Screens |
|---|---|---|---|---|---|---|
| **PeriodFact** (BCTC period + cert status) | `InsightService.by_org` dict | JSON-file singleton (`INSIGHT_STORE_PATH`) | `insight_web_service.py` `/bctc/import`, `/certify`, `/reopen` | `/periods`, `/dupont`, `/zscore`, `/covenant`, `/liquidity`, `/roic`, `/home-pulse` | ROE (DuPont #30), Z-Score-adjacent (#261), covenant headroom, liquidity ratios — all real formula calls on this entity's data | `gov/001/a` (certify workflow, UI-only, doesn't call `certify()` — see `06`), `home/001/a` (`home-pulse`, real call) |
| **InsightService** itself (org→periods/cashflow/apar/covenant) | `func/app/insight/insight_app_service.py:141` | JSON-file singleton | Same router as above | Same | Aging (`aparAging()`), cash forecast (`cfForecast()`), liquidity (`liquidity()`), covenant (`covenant()`) — **4 real methods with zero confirmed screen callers**, per `[CAPMAP]` §3/§5 (STALE-PENDING-REFRESH — not re-verified this session) | None confirmed calling these 4 methods |
| **SbizBusiness** (business profile) | `SbizStore.business` dict | JSON-file singleton (`SBIZ_STORE_PATH`) | `SBIZ002A` (`sbiz/002/a`) via `saveBusiness()` | `SBIZ002A` on mount | None | `SBIZ002A` |
| **SbizMaterial** | `SbizStore.materials` dict | JSON-file singleton | `SBIZ004A` (`sbiz/004/a`) via `saveMaterial()`/`deleteMaterial()` | `SBIZ004A`; referenced by `unitCode` string (not FK) from `SbizUnit` | None yet (BOM cost rollup not built) | `SBIZ004A` |
| **SbizUnit** | `SbizStore.units` dict | JSON-file singleton | `SBIZ003A` (`sbiz/003/a`) | `SBIZ003A`; `SBIZ004A`'s material rows reference unit codes as free text, not a real FK/dropdown | None | `SBIZ003A` |
| **SbizCategory** | `SbizStore.categories` dict | JSON-file singleton | `SBIZ003A` | `SBIZ003A` only — no product/material screen actually filters by category yet (SBIZ001A's product master lacks a category field per `SMALL_BUSINESS_SCREEN_BY_SCREEN_SPEC.md` A03's known gap) | None | `SBIZ003A` |
| **SbizSupplier** / **SbizChannel** | `SbizStore.suppliers`/`.channels` dicts | JSON-file singleton | `SBIZ005A` | `SBIZ005A` | None | `SBIZ005A` |
| **SbizProduct** (name/fixedCost/price/variableCost) | `sbiz-products.ts`'s `loadProducts()`/`saveProducts()` — **NOT `SbizStore`, a separate, unrelated persistence mechanism** | **`localStorage`**, browser-local, not backend at all | `SBIZ001A` (`sbiz/001/a`) | `SBIZ001A`, `SBIZ009A` (break-even reads `fixedCost`/`price`/`variableCost` per selected product) | Break-even units/revenue (`#137`/`#138`/`#396`, real Formula Registry calls) | `SBIZ001A`, `SBIZ009A` |
| **ModelSpec** / **RegistryStatus** (econometrics model catalog) | `model_registry.py`'s `MODEL_REGISTRY` dict | Static code constant, no persistence, no mutation | None (read-only registry) | `econometrics_web_service.py`'s `/registry`, `/eligibility`, `/estimate` | Eligibility decisions, `ineligibility_reason_vi` | `FUNC002A` (`func/002/a`) |
| **ModelRunRecord** / **QuantificationRecord** | `EconometricsRunStore` | JSON-file singleton (`MODEL_RUN_STORE_PATH`) | `/estimate`, `/quantify` | `/runs`, `/runs/{id}`, `/quantifications` | Full regression/estimation output, persisted with `engine_id`/`data_source_refs`/`reliability_label` provenance metadata (the fleet's richest provenance shape, per `[FLEET]` §3) | `FUNC002A` |
| **CFO settings** (WACC params, covenant floors, facility book, VB15 params) | `application/web/fixtures.py`'s in-process `_overlay` dict | **In-process overlay — lost on process restart** (§3 of `01`) | `cfo_web_service.py`'s `PUT` endpoints | Same router's `GET` endpoints; consumed by `CFO101_A`/`CFO102_A`/`CFO103_A`/`CFO104_A` (STALE-PENDING-REFRESH on which screens actually call these) | WACC (#88), Hamada relevering (#89/90), Z-Score-adjacent | `CFO101_A`-`CFO104_A` |
| **SysSettings** (enterprise/tax/COA/RBAC/period/locale) | `application/web/fixtures.py`'s `_overlay` dict | **In-process overlay — lost on process restart** | `syssettings_web_service.py`'s `PUT` endpoints | Same router's `GET` endpoints | None confirmed | `SYS101A`-`SYS106A` |
| **CashFlowActual / CashFlowForecast / CashFlowSetting** (`ffr` bounded context) | `ffr/dom/cashflow/*.py` aggregates | `Fake…Repository`/in-memory only | `ffr.ws.cashflow` router (mounted at `/api/v1/cf`) | Same | None confirmed reaching a screen — `CF001A-CF004A` are separately confirmed **MOCK** (local hardcoded data, not calling this router at all) per `[FLEET]` §5, STALE-PENDING-REFRESH | None confirmed as a real consumer |
| **FinancialOrder** (`ffr` bounded context) | `ffr/dom/order/financial_order.py` | `InMemoryOrderRepository` | `ffr.ws.order` router — **confirmed in a prior pass as built but never mounted in `api.py`** (`[CAPMAP]` §11), NOT independently re-confirmed this session, flagged **PENDING re-verification** | N/A if unmounted | N/A | None |
| **UkNotification** (id/code/severity/title/message/source/timestamp/read/resolved) | `notification-service-state.ts`'s `notificationServiceState.notifications` array | In-memory only, per-SPA-session (no backend persistence — a notification is regenerated by its producing screen's own `watch()` on reload, not stored server-side) | Every screen with a `publishNotification()` call — full site list **PENDING** the notification agent | `UkNotificationWidget.vue` (every screen via `ScreenLayout.vue`), `home/001/a`'s grouped feed | None | All screens (consumer), producers TBD |
| **CBM `_SERIES`** (period/revenue/ebitda/cash) | `cbm_web_service.py:57-64`, a hardcoded Python list | None — static constant | None (read-only) | `/series` endpoint | None | Unclear which CBM screen calls `/series` vs. reading static JSON bundles directly — **PENDING** verification against `CBM_SCREEN_ARCHITECTURE_AUDIT.md`'s own finding that `cbm/001-006/a` mostly read `catalog.wave3.json`/`charts.wave10.json` directly, not this endpoint |
| **CbmPilotEngine** (live 3-statement recompute) | `cbm-pilot-engine.ts` (frontend TS, not backend) | `localStorage` via `cbm-assumptions-bridge.ts` | `cbm/101/a` (assumption edits) | `cbm/001/a` (18 live SET drivers), `cbm/101/a` | `ratioRows` (engine-native ratio computation — a confirmed 3rd independent ratio source alongside `func/001/a`'s canonical formulas and `cbm/005/a`'s frozen catalog copy, `[CBM]` §3d) | `cbm/001/a`, `cbm/101/a` |
| **`django.contrib.auth.User`** | Stock Django ORM, real SQL DB | Real relational DB (the only one in this app) | `accounts/api.py` login/demo-user endpoints | Same | None | None (no screen displays user-management UI found this session) |

## Notes on entity-registry gaps (stated per the directive's honesty rule, not silently omitted)

- **No entity for "Product" that spans both cost and master-data concerns cleanly** — `SbizProduct`
  (localStorage) mixes what `SMALL_BUSINESS_SCREEN_COUNT_PROPOSAL.md` already flagged as a
  Settings/Input-Data scope conflict (name+category = master data, fixedCost/price/variableCost =
  transactional-ish input) inherited from before this session's stricter reading of that boundary.
- **No canonical "Revenue"/"Cost"/"Profit"/"Working Capital" entity exists anywhere** — confirmed by
  `[CAPMAP]` §6-9 (STALE-PENDING-REFRESH, but this is a negative finding, less likely to have
  changed): every occurrence of these concepts is either a raw statement field
  (`DATA002_A`'s B01/B02/B03 viewer) or an inline formula-input component, never an independently
  computed, named, reusable entity. This means the directive's own worry ("CFO screen → hardcode
  Revenue, Data screen → hardcode Revenue") does not manifest as two competing *entities* — it
  manifests as no shared entity existing at all for these four concepts, each screen re-deriving
  what it needs inline.
- **`InsightService.aparAging()` / `.cfForecast()` / `.liquidity()` / `.covenant()`** are real methods
  with (per the 2026-09-01 pass) zero screen callers — the single largest concentration of "domain
  logic exists, nothing reads it" in this registry. Re-verification of "zero callers" is **PENDING**
  the screen-inventory agent's fresh grep.
