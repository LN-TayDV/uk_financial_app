# SCREEN_REBUILD_PLAN

> Ordered recovery plan for UI architecture. **Documentation only** — no screen Vue edits in this pass.

## Gate B prerequisite

**Do NOT rebuild individual screens until Gate B is acknowledged.**

Gate B deliverables (this research pass):

1. UK Application Shell mapped
2. Layout hierarchy documented
3. Screen archetypes cataloged from source
4. Shared UI component taxonomy mapped
5. Current UI damage assessed (audit table)
6. This reconstruction plan approved

---

## Reconstruction sequence

Rebuild **bottom-up through shared layers first**, then archetypes, then screens.

### Phase 0 — Baseline lock (Part I) ✅ proven

- [x] BE `:8082` healthz
- [x] FE gateway `:8085`
- [x] Proxy FN+COM webapi → BE
- [x] HOME URL loads
- [x] Navigation tree API (FN primary, COM fallback)
- [x] ECHARTS static path fix

**Gate:** Re-run smoke after any `vue-ui` / `screen-runtime` change. See `architecture/DEV_STACK_CANONICAL.md`.

---

### Phase 1 — Application Shell ✅ verified

- [x] `mount-screen.ts` wraps `@Bean` entries with `ScreenLayout`
- [x] `HeaderNavigationMenu` + non-empty nav tree
- [x] Error dialog scope in `ScreenLayout.vue`
- [x] `#actions` → `#functions-area` teleport via `AppPageLayout`

**Exit:** PASS — all screens share header/mega menu/error chrome.

---

### Phase 2 — Navigation ✅ verified

- [x] FN webapi + COM fallback tree
- [x] `navigateToScreenId` smoke on Phase 6 screens
- [x] `audit_uk_screens.py` registration check PASS

---

### Phase 3 — Global Layout primitives ✅ partial

- [x] 16 layouts registered in `register-screen-layouts.ts`
- [x] **`app-pair-layout` adopted** — all `uk-app-split` removed repo-wide
- [ ] `financial-layout-guide.ts` FN-only archetypes formalized in code comments
- [x] Pair vs split decision: **`app-pair-layout` wins**

---

### Phase 4 — Shared Components ⏳ deferred (W2)

- [x] `NtsChart` + `STATIC_REL.ECHARTS_JS` on chart screens
- [ ] uk-chrome-inventory W2 shim cuts
- [ ] Screen CSS chrome overrides audit

---

### Phase 5 — Archetype templates ⏳ optional

Reference screens exist in production (HOME, CFO002, DATA001) — demo stubs not blocking.

---

### Phase 6 — Individual screens ✅ (7 minimum)

| Screen | Status |
|--------|--------|
| DATA001_A | ✅ Done |
| CF002_A | ✅ Done |
| APAR001_A | ✅ Done |
| CFO001_A | ⚠ Partial (table→grid deferred) |
| CFO002_A | ✅ Done |
| HOME001_A | ✅ Done |
| SIIF001_A | ⚠ Partial (explore/hidden nav by design) |

---

### Phase 8 — Kinjiro factory prompt 🔄 active

- [x] `docs/rebuild/UK_SCREEN_FACTORY_PROMPT.md` — master prompt + map Mẫu 1–6
- [ ] SYS module đại tu (101–106) theo Form / Matrix archetype
- [ ] CF003 criteria → `#actions` (function bar)
- [ ] Remaining screens — chạy prompt với block `TARGET`

**Prompt:** [UK_SCREEN_FACTORY_PROMPT.md](./UK_SCREEN_FACTORY_PROMPT.md)

---

### Phase 7 — Full repo refactor 🔄 in progress

- [x] Scan 86 `index.vue` under `view/**`
- [x] Eliminate `uk-app-split` (APAR003, CBM001, CFO003)
- [x] DATA module batch (002, 003, 004, 005, 006) + GOV001 + APAR101/002
- [x] CFO batch (005, 008, 009, 010, 011) + CF003 view-mode
- [x] CFO101–104 + CF101–103 + FFR/FST/FRS settings batch
- [ ] Remaining ~47 screens — `fov/*`, `func/*`, `demo/*`, `hbm/*`, `form/*`, `apar001`, …
- [ ] Final smoke + `npm run uk -- verify-dev`

**Build evidence:** `npm run uk -- build --force` PASS (46 built, 2026-08-28).

---

## Gate B summary (for parent agent)

1. **UK Application Shell** — Recovered from `master/base.xhtml`: header, content, portal menu, kiban errors → `ScreenLayout` + `UiMasterLayout` + `HeaderNavigationMenu`.

2. **Layout Hierarchy** — Shell (`ScreenLayout`) → content layout (`app-*-layout`) → sections (tiles, strips, tabs) → `nts-*` components. UK in-screen: `#functions-area` + `#contents-area`.

3. **Screen Archetypes** — 10 UK COM archetypes documented with real paths; 4 FN-only extensions (dashboard, metric strip, analytics pair, data readiness matrix).

4. **Shared UI Components** — Full taxonomy: 50+ `nts-*` / `ui-*` from `registry.ts`; 16 `app-*` layouts from `register-screen-layouts.ts`; `@Bean` registration FN-only.

5. **Current UI Damage Assessment** — Part I stack OK; per-screen gaps: command placement drift, chrome shim overrides, CFO002 pair uses CSS not layout component, G0 is HOME subsection not SIIF screen, dashboard patterns have no UK COM source.

6. **Proposed Reconstruction Plan** — Shell → Navigation → Layout primitives → Shared chrome → Archetype refs → Individual screens (7 ordered). **Hold screen rebuild until Gate B ack.**

---

## Blockers

| Blocker | Status |
|---------|--------|
| UK path missing | **Clear** — `uk-space/UniversalK/.../view` accessible (~5519 files) |
| SIIF001_A/G0 ambiguous | **Open** — no `siif/001/g/`; G0 is HOME001 teaser. Need BA decision for separate screen. |
| UK dashboard archetype | **Ambiguous by design** — UK has Hub (`cps/018`), not KPI dashboard; FN `app-dashboard-layout` is product extension |
| Chrome recovery scope | **Large** — 44/47 legacy-ref files differ from UK SoT; needs phased W2 shim cuts before screen polish |

---

## Commands reference (each phase)

```powershell
# After shell/runtime/vue-ui changes
cd uk.vue\src\main\webapp
npm run vite:common

# After screen view changes
npm run uk -- build --force   # or targeted build

# Smoke
# http://127.0.0.1:8085/nts.uk.fn.web/view/home/001/a/
# POST .../webapi/navigation/tree
```

---

## Document index

| Doc | Path |
|-----|------|
| Dev stack | `docs/architecture/DEV_STACK_CANONICAL.md` |
| Screen system | `docs/architecture/UK_SCREEN_SYSTEM.md` |
| Source map | `docs/research/UK_UI_SOURCE_MAP.md` |
| Archetypes | `docs/research/UK_SCREEN_ARCHETYPES.md` |
| Components | `docs/research/UK_COMPONENT_TAXONOMY.md` |
| Audit | `docs/audit/CURRENT_SCREEN_VS_UK.md` |
