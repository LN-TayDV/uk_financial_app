# UK COM Layout Grammar

> Phase 0 reverse-engineering from Universal K COM source (read-only).  
> Generated: 2026-08-28 · SSOT for Phase 1 `uk-design.md` per screen.

Liên quan: [UK_SCREEN_ARCHETYPES.md](./UK_SCREEN_ARCHETYPES.md) · [UK_COMPONENT_TAXONOMY.md](./UK_COMPONENT_TAXONOMY.md) · [UK_SCREEN_DESIGN_PIPELINE_PROMPT.md](../rebuild/UK_SCREEN_DESIGN_PIPELINE_PROMPT.md)

**UK paths (read-only):**

- View: `C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp\view`
- Master: `...\master\`
- Style (chrome): `...\lib\nittsu\ui\style\sass`

---

## 1. Application shell diagram

```text
┌─────────────────────────────────────────────────────────────┐
│ ui-master-notification  (optional banner)                     │
├─────────────────────────────────────────────────────────────┤
│ ui-master-header        logo · search · user · screen title  │
├─────────────────────────────────────────────────────────────┤
│ ui-master-content  ← screen insert                          │
│   ┌─ #functions-area ───────────────────────────────────┐   │
│   │ goback · proceed · danger · export · float-right nav │   │
│   └──────────────────────────────────────────────────────┘   │
│   ┌─ #contents-area ────────────────────────────────────┐   │
│   │  business regions (MD / inquiry / hub panels)         │   │
│   └──────────────────────────────────────────────────────┘   │
├─────────────────────────────────────────────────────────────┤
│ ui-portal-menu          mega menu (portal.js)               │
└─────────────────────────────────────────────────────────────┘
         ntsErrorDialog (kiban stack — global)
```

**FN mapping:** `ScreenLayout.vue` → `UiKibanLayout` + `UiMasterLayout` + `HeaderNavigationMenu` + Teleport `#actions` → `#functions-area` + `NtsErrorDialog`.

**Rule:** Shell never holds screen Save/Delete — only chrome + navigation.

---

## 2. Region glossary

| UK region / ID | Role | Typical contents | FN equivalent |
|----------------|------|------------------|---------------|
| `#functions-area` | Screen command bar | `.proceed`, `.danger`, `ntsLinkButton`, export | `app-page-layout #actions` or `app-form-layout #actions` (Teleport) |
| `#contents-area` | Business body | layouts, panels, grids | Body of `app-*-layout` |
| `#content-left` | Master pane | search + `ntsGridList` | `app-master-detail-layout #master` |
| `#content-right` | Detail pane | form rows, accordion, matrix | `#detail` |
| `#left-area` / `#right-area` | Inquiry split | condition lists + builder | `app-inquiry-layout` or page + criteria in `#actions` |
| `#sidebar-area` | Workspace nav | selected nav item | `app-workspace-layout #sidebar` |
| `.sidebar-content` | Workspace body | form + local commands | default slot |
| `.panel.panel-frame` | Hub card | grey header + redirect | `app-dashboard-tile` |
| `.panel-gray-bg` | Widget header | Kinjiro section title | tile title / panel head class |
| `.btn-redirect` | Hub navigation | open sub-screen (not Save) | `nts-button` in tile (navigation) |
| `.div_line` + `ntsFormLabel` | Form row | label + control | `.uk-app-form-row` |
| `auth_table` | Permission matrix | combo per cell | `nts-t-grid` or table + ADR |

---

## 3. UK → FN mapping (extended)

| UK construct | KO / class | FN layout | FN component |
|--------------|------------|-----------|--------------|
| `master/base.xhtml` | ui-master-* | (injected) `ScreenLayout` | — |
| `master/sidebarpage.xhtml` | `#sidebar` table | `app-workspace-layout` | nav list / vertical tab |
| `master/dialog.xhtml` | modal shell | `ScreenDialog` | `screen-dialog-footer` |
| `#functions-area` | `.proceed` / `.danger` | `#actions` | `nts-button-link`, `nts-button` |
| `#content-left` + `#content-right` | MD split | `app-master-detail-layout` | `#master` / `#detail` |
| `#left-area` + `#right-area` | Inquiry | `app-inquiry-layout` | search + grid |
| Hub columns | `.panel.panel-frame` | `app-dashboard-layout` | `app-dashboard-tile` |
| `ntsGridList` | master catalog | `#master` | `nts-t-grid` (new) / `nts-grid-list` (legacy) |
| `ntsSearchBox` | filter master | `#master` header | `nts-search-box` |
| `ntsFormLabel` | form row label | form body | `nts-form-label` |
| `ntsAccordion` | collapsible section | detail body | `nts-accordion` |
| `ntsTabPanel` | record tabs | detail | `nts-tab-panel` |
| `ntsLinkButton` | cross-screen | `#actions` or body link | `nts-link-button` / `nts-button-link` |

**Teleport evidence:** `AppFormLayout.vue`, `AppPageLayout.vue`, `ScreenLayout.vue` — `#actions` → `#functions-area .button-group`.

---

## 4. REF screen region dumps

### REF-SHELL — `master/base.xhtml`

| Line | Element | Notes |
|------|---------|-------|
| L29 | `ui-master-notification` | Hidden by default |
| L30 | `ui-master-header` | Green header chrome |
| L33–35 | `ui-master-content` | `<ui:insert name="content"/>` |
| L38 | `ui-portal-menu` | Mega menu |
| L40–44 | `ntsErrorDialog` | Global error stack |

### REF-SIDEBAR — `master/sidebarpage.xhtml`

| Region | Structure |
|--------|-----------|
| `#sidebar` | Table row: `#sidebar-area` + content cell |
| `.sidebar-navigator` | `<ui:insert name="sidebar"/>` |
| `.sidebar-content` | `<ui:insert name="sidebar-content"/>` |

### REF-MD-01 — `view/cas/001/a/index.xhtml`

| Region | Lines | Components / commands |
|--------|-------|------------------------|
| `#functions-area` | L30–46 | `goback` ntsLinkButton; `.proceed` save; export; float-right nav link |
| `#content-left` | L49–79 | ntsPanel; `ntsSearchBox`; `ntsGridList` (category master, 10 rows) |
| `#content-right` | L81+ | `ntsFormLabel` rows; `ntsAccordion`; auth matrix (`auth_table`) |
| ValidatorScript | L12–14 | `RoleName` domain |

### REF-HUB — `view/cps/018/a/index.xhtml`

| Region | Lines | Notes |
|--------|-------|-------|
| `#functions-area` | L19–21 | **Commented out** — hub is contents-only |
| `#contents-area` | L22+ | `max-width: 1280px`; flex columns |
| Panels | L24+ | `.panel.panel-frame` + `.panel-gray-bg` headers |
| Navigation | L35+ | `.btn-redirect` + `.caret-right` (no Save) |

### REF-INQUIRY — `view/cps/010/a/index.xhtml`

| Region | Lines | Components / commands |
|--------|-------|------------------------|
| `#functions-area` | L47–69 | New; `.proceed` save; `.danger` delete; copy |
| `#contents-area` | L70+ | `#left-area` — search condition lists |
| ValidatorScript | L22–24 | `SearchConditionName` |

### REF-FORM — `view/cmm/001/a/index.xhtml`

| Region | Lines | Components / commands |
|--------|-------|------------------------|
| `#functions-area` | L51–65 | Reset; `.proceed` register; settings; export |
| `#contents-area` | L66+ | `fixed-flex-layout-left` master + large form |
| Master | L67+ | checkbox filter; search; `ntsGridList` company list |
| ValidatorScript | L10–42 | Extensive domain validators |

### REF-DIALOG — `master/dialog.xhtml`

| Region | Notes |
|--------|-------|
| `#master-content` | Minimal wrapper; screen content insert |
| Commands | Footer in dialog VM — not in base shell |

---

## 5. Archetype frequency (UK COM corpus)

Inventory: **502** `view/**/index.xhtml` screens under COM webapp.

| Signal | Count | ~% | Archetype hint |
|--------|-------|-----|----------------|
| `#functions-area` present | 202 | 40% | Form / MD / Inquiry / CRUD |
| `#contents-area` present | 450 | 90% | Nearly all business screens |
| `#functions-area` absent (contents-only) | ~300 | 60% | Hub, wizard steps, embedded, or commands elsewhere |
| `#content-left` + `#content-right` | common in CAS/CMM | — | Master-Detail (5) |
| `#left-area` | CPS inquiry family | — | Inquiry (4) |
| `.panel.panel-frame` | CPS/018 hub | — | Hub Landing (7) |
| `sidebarpage` template | settings modules | — | Sidebar Workspace (3) |

**Top KO bindings (qualitative from REF set):** `ntsGridList`, `ntsFormLabel`, `ntsSearchBox`, `ntsAccordion`, `ntsLinkButton`, `ntsCheckBox`, Ignite grids in dense desks.

---

## 6. FN fleet gap summary (2026-08-28)

**Fleet:** 86 `index.vue` · audit 7-key screens PASS (SIIF001 WARN by design).

| Gap | Status | Notes |
|-----|--------|-------|
| `#actions` / function bar | **Improving** | Phase 7 moved commands for DATA/APAR/CFO/HOME/SIIF; 21 screens still without `#actions` (demo catalog, stubs, CF003 report layout) |
| `nts-screen-header` | **Eliminated** | 0 repo-wide after APAR001 migration |
| `uk-app-split` | **Eliminated** | Replaced by `app-pair-layout` |
| HTML tables (business list) | **Open** | CFO001 Dupont, CBM bespoke tables — ADR-FE-07 |
| Button-tab chips | **Mostly fixed** | Remaining scan per screen |
| `nts-grid-list` vs `nts-t-grid` | **Mixed** | Legacy MD screens; new catalog should use `nts-t-grid` per CHECKLIST |
| Dev entry HTML importmap | **Fixed** | Build restored via `restoreDevEntryHtml()` in layer-03 |
| Per-screen design MD | **Not started** | `docs/screens/` empty — Phase 1 next |

**FN-only extensions (document, do not force Kinjiro portal):**

- `HOME001_A`, `SIIF001_A`, `CF001_A` — dashboard KPI hub
- `DATA001_A` — data readiness matrix
- `CFO001/002`, `CF002` — financial analytics density

---

## 7. Phase 1 batch order (from pipeline)

1. SYS101–106, DATA103 — settings forms  
2. DATA101–102, CF101–103 — MD  
3. DATA001–006 — inquiry/matrix  
4. APAR*, GOV001  
5. CF001–004, FRP*  
6. CFO001–011, CFO101–104  
7. HOME001, SIIF001, CF001  
8. CBM*, FFR*, FST*, FRS*, FORM*, FUNC*, DEMO*, HBM*

---

## 8. Next steps

1. **Phase 1:** Write `docs/screens/{SCREEN_ID}/uk-design.md` per batch (MODE B).  
2. **Phase 2:** Implement only after `status: approved` in MD (MODE C).  
3. **Hotfix path:** [UK_SCREEN_FACTORY_PROMPT.md](../rebuild/UK_SCREEN_FACTORY_PROMPT.md) when archetype already known.
