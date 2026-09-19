# VUE SPA Performance Plan

> **Status:** PLAN ONLY — NO implementation until `APPROVE_SPA_PERF: true`  
> **Date:** 2026-08-29  
> **Scope:** FN Vue shell + screen-runtime + production bundles  
> **Constraint:** Must preserve [UK Design Grammar](./UK_UI_DESIGN_RULES.md) · Do not invent parallel nav architecture  
> **Baseline stack:** [DEV_STACK_CANONICAL.md](../architecture/DEV_STACK_CANONICAL.md)

---

## 0. Executive verdict

FN is **already a hybrid SPA**, not a classic multi-page full reload by design:

| Layer | Mechanism |
|-------|-----------|
| Shared runtime | `common.bundle.js` via import map (cached across soft-nav) |
| Screen code | Per-screen esbuild chunk under `screen-runtime/dist/{module}/assets/` |
| Navigation | Custom **soft-nav** (`soft-navigation.ts`) + `history.pushState` — **not** Vue Router |
| Flag | `window.__UK_SOFT_NAV__ = true` in every prod HTML head |

**Primary pain is not “86 screens in one bundle.”** Product screen chunks are small (≈2–40 KB).  
**Primary suspects for “minutes until usable”:**

1. **`common.bundle.js` ≈ 2.84 MB** — includes **full ECharts** (static import via global `NtsChart` registry).  
2. Soft-nav still **`unmount()` + `createApp()`** every transition → App Shell re-init (not keep-alive shell).  
3. Soft-nav **failure → full page reload** (re-download/parse shell path).  
4. Possible **API / i18n / constraint / nav-tree** latency (must be measured separately from Vue).  
5. Dev-mode / cold gateway / stale bundle — not production budget.

SPA goal for this product:

```text
Load Shell once → Soft-nav client-side → Lazy screen chunk → On-demand data
→ Keep ScreenLayout / header / nav host alive when possible
```

**Not:** eager-load all 86 screens. That anti-pattern is largely already avoided.

---

## 1. Current Architecture

```text
Browser
  → HTML per screen (home/001/a/index.html …)
       ├─ __UK_SOFT_NAV__=true
       ├─ common.bundle.css / .js  (importmap: @common/screen, nts.uk.vue.web)
       ├─ vue.runtime.esm-bundler.js
       ├─ i18n script (async)
       └─ screen chunk  (*.prod-entry → mountScreen / mountBean)

mountScreen()
  → initCommon()          // i18n, theme, soft-nav wire, constraint hydrate
  → createApp(#app)
  → ScreenLayout + Index.vue + ScreenDialogHost
  → HeaderNavigationMenu (nav tree fetch)

Soft-nav A → B
  → teardown lifecycle
  → unmountScreen()       // destroy entire Vue app
  → dynamic import(B chunk)
  → mountScreen() again   // new createApp
  → pushState
  On error → location.assign (FULL RELOAD)
```

**There is no `vue-router`.** Routing catalog is codegen (`routing-graph` / `screenRoutingCatalog`).  
**Do not patch `routing-graph.generated.ts` by hand.**

Key files:

| Concern | Path |
|---------|------|
| Soft-nav | `screen-runtime/src/navigation/soft-navigation.ts` |
| Shell mount | `screen-runtime/src/mvvm/shell/mount-screen.ts` |
| Common init | `screen-runtime/src/mvvm/shell/init-common.ts` |
| Prod entry | `build/cli/lib/screen-prod-esbuild.cjs` (`mountScreen` export) |
| HTML head | `build/paths/screen-html-head.cjs` |
| Chart | `vue-ui/.../charts/NtsChart.vue` (static `import * as echarts`) |
| Dynamic echarts helper (unused by NtsChart today) | `vue-ui/.../charts/load-echarts.ts` |

---

## 2. Current Loading Flow

### Cold open (first URL)

```text
HTML
 → download/parse common.bundle (~2.84 MB JS) + CSS (~0.46 MB)
 → Vue runtime
 → i18n
 → screen chunk (small)
 → initCommon (i18n await, theme, wire soft-nav)
 → background warmup: jQuery UI, datepicker, accordion, spectrum
 → mount ScreenLayout + first screen
 → fetch navigation tree (FN then COM)
 → screen VM start / APIs
 → READY
```

### Soft-nav (intended)

```text
Click internal <a>
 → preventDefault
 → unmount current app
 → import target chunk
 → remount app + ScreenLayout
 → screen data
```

### Hard nav (failure / disabled / middle-click)

```text
Full document load — entire cold path again (common.bundle from HTTP cache, but JS re-exec)
```

---

## 3. Initial Load Analysis (artifact measure — wall-clock TBD)

### Measured on disk (2026-08-29, production artifacts)

#### BEFORE (Phase A)

| Artifact | Size | Notes |
|----------|-----:|-------|
| `common.bundle.js` | **2.84 MB** (2,973,260 B) | Contained full ECharts |
| `common.bundle.css` | 0.46 MB | |

```text
BEFORE

Initial Load (DOMContentLoaded):     ___ sec  (browser — pending user capture)
JS transferred (document critical):  ~2.84 MB common.bundle (+ screen chunk)
JS parsed+compiled (Main):           ___ sec  (browser — pending)
Initial Requests (count):            ___      (browser — pending)
Largest JS Chunk:                    2.84 MB (common.bundle.js)
First Screen Ready (HOME usable):    ___ sec  (browser — pending)
Soft-nav HOME→CFO001 (p50):          ___ sec  (browser — pending)
```

#### AFTER Phase B — lazy ECharts (2026-08-29)

| Artifact | Size | Notes |
|----------|-----:|-------|
| `common.bundle.js` | **1.38 MB** (1,451,545 B) | **−1.45 MB (−51%)** |
| `lib/generic/echarts/echarts.min.js` | **0.99 MB** (1,034,102 B) | Loaded **on first `<nts-chart>` only** |
| ECharts signatures in common.bundle | **0** | Verified |

```text
AFTER (Phase B — bundle only; wall-clock still pending)

Largest Chunk (common.bundle.js):    1.38 MB   (was 2.84 MB)
ECharts on-demand script:            0.99 MB   (not on HOME cold path if no chart)
Budget target <1.2 MB common:        NOT YET (1.38) — further slim in Phase C+
```

Product screen chunks (home/cf/sys/data sample) remain **2–10 KB**. Good route-level split.

---

## 4. Router Analysis

| Question | Finding |
|----------|---------|
| Vue Router? | **No** — custom soft-nav + History API |
| History mode? | `pushState` / `popstate` |
| Nested routes? | Flat view paths (`home/001/a`) |
| Guards? | Soft-nav `canSoftNavigate()` + registry checks |
| Lazy screens? | **Yes** — dynamic `import(entry.js)` |
| Shell persistence? | **No** — full Vue app teardown/remount |
| Failure mode? | **Full reload** (high cost) |

Gaps vs target SPA:

1. Shell should stay mounted; only **default slot / screen root** swaps.  
2. Reduce hard-reload fallbacks (fix mountScreen export coverage, error surfacing).  
3. Prefetch on hover/intent already partially present (`prefetchScreenAssetsForPath`) — verify coverage.

---

## 5. Bundle Analysis

### Top heavy items (known)

| Rank | Item | Approx | Action class |
|-----:|------|-------:|--------------|
| 1 | `common.bundle.js` (ECharts + all nts-* + layouts) | 2.84 MB | **P0 split** — lazy ECharts |
| 2 | `nittsu.bundles.js` (if loaded) | 4.48 MB | **Audit** — remove from critical path if unused |
| 3 | Legacy screen chunks FRP/FOV… | 0.1–0.35 MB | Out of product fleet; leave |
| 4 | Per-product screens | &lt;0.04 MB | OK |
| 5 | `common.bundle.css` | 0.46 MB | Review unused CSS later |

### Anti-pattern confirmed

```text
registry.ts → import NtsChart.vue → import * as echarts from 'echarts'
→ ECharts in every initial common.bundle download
```

There is already `load-echarts.ts` for dynamic load — **NtsChart does not use it**.

---

## 6. API Waterfall Analysis (to measure)

Hypothesis list (not proven until Network waterfall):

| Call | When | Risk |
|------|------|------|
| `POST …/navigation/tree` | Shell / header | Blocks mega menu; should not block first paint of screen body |
| `loadI18nResources` | initCommon await | Blocks mount |
| `loadPrimitiveConstraints` | parallel with initCommon | OK if cached |
| Screen VM APIs | after mount | Screen-scoped — OK if not fan-out |
| Duplicate tree / constraints on every soft-nav remount | Each nav | **Likely** if remount re-fetches |

**Measure:** Chrome Network for HOME cold + soft-nav to CF101.  
Separate **TTFB** (BE) vs **download/parse** (FE).

---

## 7. Data Loading Analysis

| Rule | Current state | Target |
|------|---------------|--------|
| No all-screens data at startup | Mostly true | Keep |
| Search → API → Table | Mixed by screen | Enforce Pattern A/I |
| MD Detail on select | CF101 gold OK | Fleet follow |
| Chart on demand | **Violated at bundle level** (ECharts always) | Lazy chart component |
| Tab lazy data | Partial | Prefer on tab activate when IA allows |

UK Grammar stays: Chart→Modal for list A/B; Pair J / Report I exceptions already ADR’d.

---

## 8. Table Performance Analysis

| Concern | Guidance |
|---------|----------|
| `nts-t-grid` | Prefer over HTML for catalogs; desk height formulas exist |
| Pagination | Audit high-row screens (DATA*, CFO*) — server-side if BE ready |
| Virtualization | Only after measure proves DOM row count pain |
| HTML matrices | ADR keep (SYS104, CF003, DATA002 BCTC) — not “fix with t-grid” |

---

## 9. State Management Analysis

| Scope | Today | Target |
|-------|-------|--------|
| Session / i18n / constraints cache | session helpers exist | Expand carefully |
| Nav tree | fetched per session / remount | Cache until logout / explicit refresh |
| Screen VM | `@Bean` instance per mount | Keep local; destroy on soft-nav teardown |
| Global reactive mega-store | Not primary model | **Do not invent Pinia mega-store** |

---

## 10. Component Loading Analysis

| Component class | Load strategy today | Target |
|-----------------|---------------------|--------|
| Layout / button / form / grid | In common.bundle | Keep shared |
| Chart (ECharts) | **Eager in common** | Dynamic import when first `<nts-chart>` mounts |
| PDF / Spectrum / Datepicker | Warmup / on demand | Keep off critical path |
| Screen Index.vue | Lazy chunk | Keep |

---

## 11. Current Bottlenecks (ranked hypothesis)

| # | Bottleneck | Evidence class | Likely impact |
|---|------------|----------------|---------------|
| B1 | ECharts inside common.bundle | Code + bundle grep | High — every cold start |
| B2 | Soft-nav destroys Vue app / ScreenLayout | `unmountScreen` + `createApp` | High — nav feels like restart |
| B3 | Soft-nav → hard reload fallback | catch in soft-navigation | High when frequent |
| B4 | initCommon awaits i18n every remount | init-common + mountScreen | Medium |
| B5 | Nav tree / constraints refetch on remount | To measure | Medium |
| B6 | Backend TTFB | To measure | Unknown — may dominate “minutes” |
| B7 | Dev stack / stale bundle | Ops | Confounds measurement |

---

## 12. Root Causes (working)

1. **Shell is not a persistent SPA host** — soft-nav only avoids *re-fetching* common.bundle, not *re-creating* the app.  
2. **Shared bundle is “kitchen sink”** — chart engine paid on every first paint.  
3. **Failure path is MPA** — any soft-nav bug returns to full reload (minutes if cold cache / slow BE).  
4. **“Minutes” may be BE or network** — must prove with TTFB before blaming Vue alone.

---

## 13. Target SPA Architecture

```text
                    ┌─────────────────────────────┐
                    │     PERSISTENT APP SHELL     │
                    │  createApp ONCE per session  │
                    │  Header · Nav · DialogHost   │
                    │  Router/soft-nav controller  │
                    │  Shared nts-* (no ECharts)   │
                    └──────────────┬──────────────┘
                                   │  swap only
                                   ▼
                         ┌─────────────────┐
                         │  Screen outlet  │
                         │  lazy chunk     │
                         │  local VM state │
                         └────────┬────────┘
                                  │
                    on demand: data · chart · heavy tab
```

Preserve UK regions: `#functions-area`, `#contents-area`, `#actions` Teleport, ScreenLayout.

---

## 14. Code Splitting Strategy

| Bundle | Contents |
|--------|----------|
| `common.bundle` (slim) | Vue glue, layouts, forms, grids, soft-nav, dialogs — **no ECharts** |
| `echarts.chunk` | Loaded on first chart mount / chart modal |
| `screen/{path}.js` | Already split — keep |
| Optional later | PDF, spectrum, heavy editors |

---

## 15. Lazy Loading Strategy

1. **Screens** — already lazy (keep).  
2. **ECharts** — change `NtsChart` to `await loadEcharts()` (existing helper).  
3. **Chart UI** — Pattern A/B: button → modal → then load chart chunk (aligns UK grammar).  
4. **Tabs** — load tab panel body data on first activate when IA allows.  
5. **Do not** lazy-load Button/Table/Form used on every screen.

---

## 16. Data Loading Strategy

```text
Open screen → mount UI chrome → criteria (if any)
  → user Search OR justified initial page (paginated)
  → Table page
  → row select → Detail (reuse row payload if sufficient)
  → Chart only on demand
```

No global master dump at startup.

---

## 17. Cache Strategy

| Data | Class | Policy |
|------|-------|--------|
| User / viewContext | session | Keep |
| i18n | session / immutable | Already load once ideally — avoid remount reload |
| Constraints | session cache helpers exist | Prefer hit |
| Navigation tree | session | Cache after first success; refresh on demand |
| Screen table rows | screen-scoped | Drop on soft-nav leave |
| Chart option | screen/modal scoped | Drop when modal closes |

No blind Service Worker caching in P0.

---

## 18. Migration Plan (after approve)

### Phase A — Measure (½ day)

1. Prod build + hard refresh HOME.  
2. Fill BEFORE metrics (§3 + §20 protocol).  
3. Soft-nav HOME→CFO001 / CF101; count hard-reload fallbacks.  
4. Network: mark BE vs FE.

### Phase B — P0 Wins (no UK grammar break)

1. **Lazy ECharts** via `load-echarts.ts` in `NtsChart`.  
2. Rebuild `vite:common`; re-measure common.bundle size.  
3. Instrument soft-nav success/fail counter (console or perf mark).  
4. Confirm `__UK_SOFT_NAV__` + `mountScreen` export on all product HTML entries.

### Phase C — Persistent Shell (architecture)

1. Refactor `mount-screen` / soft-nav: **one** `createApp`; outlet component swaps Index only.  
2. Keep ScreenLayout / HeaderNavigationMenu / DialogHost alive.  
3. Re-run UK Grammar smoke on CF101 / SYS101 / HOME / CF003.  
4. Avoid refetching nav tree / i18n on every swap.

### Phase D — Data & table (screen-by-screen)

1. Audit top slow screens (Network).  
2. Pagination / limit where datasets large.  
3. Chart button→modal where Pattern A/B and no ADR.

### Phase E — Verify

1. Fill AFTER metrics.  
2. Soft-nav regression: 10 product hops, 0 unexpected full reloads.  
3. UK Design Grammar DoD unchanged.

**Out of scope P0:** Web Workers, virtualization everywhere, Pinia rewrite, DEMO catalog.

---

## 19. Performance Budget (targets — adjust after BEFORE)

| Metric | Budget (prod, warm cache OK for soft-nav) |
|--------|-------------------------------------------|
| `common.bundle.js` | **&lt; 1.2 MB** after ECharts split (stretch &lt; 800 KB) |
| Cold HOME First Meaningful Paint | **&lt; 3 s** on laptop / LAN (stretch &lt; 2 s) |
| Soft-nav screen swap (chunk cached) | **&lt; 500 ms** UI chrome stable |
| Soft-nav hard-reload rate | **0%** on happy path |
| Initial product screen chunk | keep **&lt; 100 KB** |

If AFTER still &gt; budget and TTFB dominates → backend track, not more FE micro-opts.

---

## 20. Verification Plan

### Protocol

1. `npm run vite:common` + rebuild touched screens.  
2. `npm run uk -- run` with BE up ([DEV_STACK_CANONICAL](../architecture/DEV_STACK_CANONICAL.md)).  
3. Chrome Incognito → `http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/`.  
4. Performance + Network panels; disable cache for cold; enable for soft-nav.  
5. Record marks: `screen:mount:*`, `soft-nav:*` (already in runtime).  
6. Repeat 3 cold runs; take median.

### AFTER template

```text
AFTER

Initial Load:              ___ sec
JS:                        ___ MB  (common.bundle + first screen)
Initial Requests:          ___
Largest Chunk:             ___ MB
First Screen Ready:        ___ sec
Soft-nav p50:              ___ sec
Hard-reload fallbacks /10: ___
```

### Regression checklist

- [ ] Soft-nav does not full-reload on CF101 / CFO001 / DATA001 / SYS101  
- [ ] Mega menu still populated once  
- [ ] Modal screens (`registerOnly`) still use ntsModal, not soft-nav  
- [ ] UK Pattern refs still correct (CF101 B, SYS101 D, HOME F, CF003 I)  
- [ ] No business API contract change  

---

## 21. Relationship to UK Design Grammar

| Grammar | Perf interaction |
|---------|------------------|
| Pattern A/B Chart→Modal | Enables lazy chart chunk |
| Pattern J Pair | Chart may load with screen — justified |
| Pattern I Report charts | May stay inline — ADR; still lazy ECharts lib |
| `#actions` / halves | Shell persistence must keep Teleport target `#functions-area` |
| No CSS hacks | Perf work is runtime/bundle — not per-screen CSS |

---

## 22. Definition of Done (this initiative)

Matches user DoD §XXVI — summary:

- [ ] Soft-nav SPA path is default; hard reload exceptional  
- [ ] App Shell initializes once per session (Phase C)  
- [ ] Screens lazy; ECharts not in initial common  
- [ ] Data / chart / heavy tab on demand where IA allows  
- [ ] Bundle analyzed + BEFORE/AFTER recorded  
- [ ] API vs Vue bottlenecks distinguished  
- [ ] UK Design Grammar intact  
- [ ] No business logic rewrite for speed theater  

---

## 23. Gate

```text
APPROVE_SPA_PERF: true
PHASE_B_LAZY_ECHARTS: done
PHASE_C_PERSISTENT_SHELL: done
PHASE_D_DATA_TABLE: done
```

### Phase C delivered

- `mount-screen.ts`: one `createApp(PersistentShellRoot)` per session; soft-nav bumps `ScreenOutlet` key only.
- Soft-nav teardown no longer calls `unmountScreen()`.

### Phase D delivered

See `docs/rebuild/UK_PHASE_D_DATA_STATUS.md`.

- MD catalog **client paging** (CF101 family + DATA/CFO/FORM/APAR settings masters).
- **DATA005** chart → `[Biểu đồ]` + `table-chart-modal` (ADR updated).
- `NtsChart.deferUntilVisible` on APAR001/002 below-fold charts.
- Helper + `app-shell-dialog` registration sealed.

Next: Phase E verify / browser AFTER timings.

---

## 24. Final principle

> SPA here means: **Shell once → navigate client-side → load screen on demand → load data on demand.**  
> It does **not** mean load all screens, all charts, and all APIs on the first paint.
