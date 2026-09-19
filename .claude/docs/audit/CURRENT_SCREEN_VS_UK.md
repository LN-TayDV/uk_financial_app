# CURRENT_SCREEN_VS_UK

> Audit of FN screens vs UK archetypes and FN layout system.  
> Updated during **UK Full Screen Refactor** (Phase 6–7) and **Design Pipeline** (Phase 0–1).

**Design MD pipeline:** [UK_SCREEN_DESIGN_PIPELINE_PROMPT.md](../rebuild/UK_SCREEN_DESIGN_PIPELINE_PROMPT.md) · Index: [docs/screens/README.md](../screens/README.md) · Grammar: [UK_COM_LAYOUT_GRAMMAR.md](../research/UK_COM_LAYOUT_GRAMMAR.md)

## Legend

| Column | Meaning |
|--------|---------|
| **UK Archetype** | Closest COM pattern (see `UK_SCREEN_ARCHETYPES.md`) |
| **Design MD** | `docs/screens/{ID}/uk-design.md` — draft / approved / implemented / — |
| **Reconstruction** | `Done` · `Partial` · `Pending` · `N/A` (FN extension) |
| **Architecture Gap** | Remaining structural deviation |

---

## Phase 6 — Minimum 7 screens

| Screen | UK Archetype | Reconstruction | Remaining gap |
|--------|--------------|----------------|---------------|
| **DATA001_A** | Data Readiness (FN) | **Done** | Matrix is FN-only; chrome W2 deferred |
| **CF002_A** | Metric + Chart + Grid | **Done** | Section toolbars for explain remain in body (secondary commands OK) |
| **APAR001_A** | Analytics + Grid | **Done** | `NtsScreenHeader` kept for period/export (UK header pattern) |
| **CFO001_A** | Tabbed + Chart | **Partial** | Commands → `#actions`; pair layout OK; Dupont still HTML table |
| **CFO002_A** | Table‖Chart + Tabbed | **Done** | Criteria row inline (`uk-app-criteria-row`); covenant tab OK |
| **HOME001_A** | Hub + Dashboard (FN) | **Done** | G0 teaser only — SIIF nav disabled by design |
| **SIIF001_A** | Explore Hub (FN) | **Partial** | Back-to-HOME in meta; hub toolbar title retained (dashboard pattern) |

---

## Phase 7 — Extended batch (in progress)

| Screen | UK Archetype | Reconstruction | Changes |
|--------|--------------|----------------|---------|
| **APAR003_A** | Table‖Chart pair | **Done** | `uk-app-split` → `app-pair-layout` |
| **CBM001_A** | Table‖Chart ×3 | **Done** | 3× `app-pair-layout`; bespoke tables retained (ADR-FE-07) |
| **CFO003_A** | MD + Table‖Chart | **Done** | DCF pair → `app-pair-layout` |
| **DATA002_A** | Pattern I+M1 REPORT | **Done** | Criteria strip · halves 50\|50 · orphan footer removed · HTML ADR |
| **DATA003_A** | Inquiry + Grid | **Done** | Button tabs → `nts-tab-panel` |
| **DATA004_A** | Inquiry + Grid | **Done** | AR/AP chips → `nts-tab-panel` |
| **GOV001_A** | Approval + Wizard | **Done** | Single/wizard chips → `nts-tab-panel` |
| **APAR101_A** | MD + Form | **Done** | Tab chips → `nts-tab-panel` |
| **CF003_A** | Report + Chart | **Done** | View-mode chips → `nts-radio-box-group` |
| **CFO005_A** | Credit limit analytics | **Done** | `nts-screen-header` → `#actions` |
| **CFO008_A** | Tabbed pro-forma | **Done** | Tab commands → `#actions` |
| **CFO009_A** | Tabbed dividend/IPO | **Done** | Export/explain → `#actions` |
| **CFO010_A** | CAPEX analytics | **Done** | `nts-screen-header` → `#actions` |
| **CFO011_A** | Build-up valuation | **Done** | `nts-screen-header` → `#actions` |
| **DATA005_A** | Driver import | **Done** | Toolbar → `#actions` |
| **DATA006_A** | Bulk history import | **Done** | Criteria + upload → `#actions` |
| **APAR002_A** | AP analytics | **Done** | `nts-screen-header` → `#actions` |
| **CF001_A** | Hub + Dashboard | **Done** | Criteria → `#actions`; nested `app-dashboard-layout` |
| **CFO004_A** | Tabbed what-if | **Done** | Scenario chips → `nts-radio-box-group`; save → `#actions` |
| **CFO006_A** | M&A form | **Done** | (already `#actions` via `app-form-layout`) |
| **CFO007_A** | Benchmark dashboard | **Done** | Criteria → `#actions` |
| **DATA003_A** | Bank inquiry | **Done** | `nts-screen-header` → `#actions` |
| **DATA004_A** | AR/AP inquiry | **Done** | `nts-screen-header` → `#actions` |
| **SYS104_A** | Permission matrix | **Done** | Inline actions → `#actions` |
| **FRP002_A** | Cash flow tabs | **Done** | Tab toolbars → `#actions` |

### Phase 8 — Kinjiro factory (2026-08-28)

| Screen | UK Archetype | Reconstruction | Changes |
|--------|--------------|----------------|---------|
| **SYS101_A** | Form Entry (8) | **Done** | Native `<input type="number">` → `nts-number-editor` |
| **SYS104_A** | Permission matrix (Mẫu 6) | **Done** | Grey panel head + `#actions`; matrix table retained (combo cells) |
| **CF003_A** | Report + criteria | **Done** | `app-report-layout` toolbar → `app-page-layout` `#actions` |

### Phase 7 — Module batches (cfo/101–104, cf/101–103, ffr/fst/frs) ✅

| Screen | Status | Notes |
|--------|--------|-------|
| **CFO101_A** | Done | `app-form-layout` + `#actions`; disabled stubs → `nts-button` |
| **CFO102_A** | Done | MD list CRUD → page `#actions` |
| **CFO103_A** | Done | Roadmap + TCTD commands → page `#actions` |
| **CFO104_A** | Done | (already `app-form-layout` + `#actions`) |
| **CF101_A** | Done | MD + `nts-t-grid` + `#actions` |
| **CF102_A** | Done | MD + `nts-t-grid` + `#actions` |
| **CF103_A** | Done | Tab + MD + `#actions` |
| **FFR001_A** | Done | Inline actions → `app-form-layout` `#actions` |
| **FFR001_B** | N/A | Dialog shell — `screen-dialog-footer` |
| **FFR003_A** | Done | Stub — `app-page-layout` OK |
| **FST001_B, FST002_B/C** | Done | Settings form + `#actions` |
| **FRS001_B/C, FRS004_B** | Done | Settings form + `#actions` |

### Phase 7 — Pending (~47 screens)

Remaining ~78 screens: mostly **Partial** — have `app-page-layout` + `#actions` but may retain bespoke HTML tables, inline toolbars, or `NtsScreenHeader` mix. Priority next: `CF001`, `CF003`, `CFO004`–`CFO011`, `CFO007`, `FOV001`, `FRP002`.

**Eliminated repo-wide:** all `uk-app-split` usages (0 remaining as of 2026-08-28).

---

## FN-only extensions (documented, not COM archetypes)

| Extension | Screens | Notes |
|-----------|---------|-------|
| `app-dashboard-layout` KPI wall | HOME001, SIIF001, CF001 | UK Hub analog `cps/018` — no KPI wall |
| Data Readiness matrix | DATA001 | Pack × source grid — product domain |
| AR/AP analytics pair | APAR001, APAR003 | Search+grid COM analog insufficient |

---

## Cross-cutting gaps

| Gap | Status | Impact |
|-----|--------|--------|
| Chrome shim drift (W2) | **Open** | 44/47 legacy-ref CONTENT-DIFF — deferred |
| Command placement | **Improving** | Phase 6–7 moved criteria/commands to `#actions` on data/cf/cfo screens |
| Bespoke HTML tables | **Open** | ~30 screens — migrate to grid only where density/behavior fits |
| Navigation tree | **PASS** | FN primary + COM fallback (Part I) |
| ECharts static path | **PASS** | `STATIC_REL.ECHARTS_JS` fixed |

---

## Screen registration health

All `@Bean` screens verified via `uk.core/scripts/audit_uk_screens.py` for Phase 6 minimum set:

```
HOME001_A PASS · CFO001_A PASS · CFO002_A PASS · CF002_A PASS
DATA001_A PASS · APAR001_A PASS · SIIF001_A WARN (prototype by design)
```

---

## Severity summary (updated)

| Severity | Screens |
|----------|---------|
| **P0 — shell/nav** | Shared — baseline locked Part I |
| **P1 — layout primitive** | CFO001 (table→grid), CF003 (view-mode chips) |
| **P2 — domain extension** | HOME, DATA001, SIIF — documented FN-only |
| **P3 — chrome fidelity** | Global W2 shim cuts — not screen-local |
