# UK Screen Inventory

> **UK_REFERENCE_IMPLEMENTATION**  
> `C:\Users\tay.dv_3si\Documents\uk-space\UniversalK\nts.uk\uk.com\com.web\nts.uk.com.web\src\main\webapp\view`  
> Corpus: **~561 `.xhtml`**, **~471 `.css`**, **~9595 files**, modules `cmm|cps|cas|ccg|cmf|kcp|…`  
> Method: structural scan + multi-screen anatomy (not filename-only).  
> Authority: **observation → pattern → principle**. Do **not** copy UK pixels into Financial Vue.

---

## 0. UK view system anatomy (platform)

Almost every real screen uses the master shell:

```text
master/base.xhtml
  ├── #functions-area     ← page actions (register / delete / export / jump)
  └── #contents-area      ← primary work region
```

Evidence frequencies (xhtml containing marker):

| Marker | Screens (approx) | Meaning |
|--------|-----------------:|---------|
| `#functions-area` | **404** | Action bar is the default page chrome |
| `ntsGridList` | **141** | Selectable list/table workspace |
| `ntsSearchBox` | **78** | Search bound to a list/grid |
| `fixed-flex-layout` | **66** | Official L↔R master-detail shell |
| `bg-green caret-right` | **57** | Visual “selection rail” cue |
| `ntsTabPanel` | **20** | Attribute groups inside detail (not nav-of-entities) |
| Charts in xhtml | **~0** in com.web view sample | Charts are **rare**; not a UK default |

Shared building blocks:

| Path | Role |
|------|------|
| `view/kcp/*` | Catalogued selection components (employment/workplace/employee lists, trees) |
| `view/ccg/share`, `ccg/025` | Shared search / panel components |
| `view/share` | Shared models/icons |
| `view/wizard` | Multi-step catalog demos / wizards |
| Letter folders `a/b/c/…` under a program | Main vs dialog vs sub-flow screens |

---

## 1. Classification taxonomy (for Financial `/fn-ui`)

Map UK screens into these types (user prompt §4). A program may have multiple letters (a=Main, e=Dialog, …).

| Code | Type | UK signal |
|------|------|-----------|
| T01 | MASTER | Single entity form, no selection rail |
| T02 | LIST | Grid/list primary; little or no persistent detail |
| T03 | LIST + DETAIL | List selects → adjacent detail/form |
| T04 | SEARCH + LIST | SearchBox/filter above or above-bound to grid |
| T05 | LIST + FORM | List + edit form (often same as T03) |
| T06 | MASTER + DETAIL | Hierarchical master (tree/history) + detail |
| T07 | TABLE + DETAIL | Grid row ↔ detail panel |
| T08 | TABLE + CHART | Rare in UK com.web; do not invent |
| T09 | SUMMARY + TABLE | KPI/summary strip + table (uncommon in UK masters) |
| T10 | HISTORY + DETAIL | Date-range / history panel drives detail (e.g. CMM011) |
| T11 | MULTI-STEP | Wizard / sequential screens |
| T12 | COMPLEX WORKFLOW | Hub with large mode buttons (e.g. CMF001) |
| T13 | MODAL-DRIVEN | Sub-letters open dialogs for pickers / sub-config |
| T14 | DASHBOARD | Not a UK master default |
| T15 | CONFIGURATION | Role/permission/category settings |
| T16 | DATA ENTRY | Dense form tables (label‖field rows) |
| T17 | REPORT | Export-centric |
| T18 | OTHER | Sample/catalog (`kcp`, `sample`) |

---

## 2. Representative screens (multi-example, not one-off)

### T03/T07 — LIST/TABLE → DETAIL (persistent selection)

| Screen | Purpose | Primary task | Selection | Detail | Layout |
|--------|---------|--------------|-----------|--------|--------|
| **CMM001/a** | Company master | Find company → edit attributes | `ntsSearchBox` + `ntsGridList` (10 rows) left | Form + **vertical** `ntsTabPanel` attribute groups | `fixed-flex-layout` L/R; left `bg-green caret-right` |
| **CAS001/a** | Person role auth | Select role category → configure permissions | Panel + search + grid left (~310px) | Form/tables right (~850px) | `#content-left` / `#content-right` |
| **CPS016/a** | Selection-item master | Filter → search → select item → edit | Combo filter + search + grid left | Form right (`with: selectedItem`) | `fixed-flex-layout` |
| **CPS001/a** | Employee personal info | Select employee → edit layout fields | `employee-list` + left tabs | `right-area` layout control (~870px) | left ~280px / right ~870px |
| **CMM011/a** | Workplace/dept master | History context → tree select → edit | History panel + tree left | Form right | `fixed-flex-layout` + tree DnD |

**Constants across these:**

1. Actions live in `#functions-area` **above** content (not floating in detail).  
2. Selection stays **visible** while detail changes.  
3. Selection width is **constrained**; detail is the **expanding work area**.  
4. Search is **bound to the same list** it filters (`targetKey` / `comId`).  
5. Detail often uses **tabs for attribute groups of one entity**, not for switching entities.

**What changes:** absolute px (220–450 left; ~850+ right), tree vs flat list, nested panels (history above tree).

### T12 — COMPLEX WORKFLOW / HUB

| Screen | Purpose | Pattern |
|--------|---------|---------|
| **CMF001/a** | External import hub | `#functions-area` thin; body = large mode buttons (execute / setting by domain / CSV) — **task chooser**, not mega-dashboard |

### T13 — MODAL-DRIVEN

UK routinely uses letter screens (`e`, `c`, …) as dialogs opened from Main `a`. Pickers and sub-settings leave the Main selection context intact.

### T11 — MULTI-STEP

`view/wizard/**` and ELM multi-letter flows: step content inside `#contents-area`, not parallel competing panels.

### T02/T04 — LIST / SEARCH+LIST (component catalogs)

`kcp/001…` document reusable list/tree controls used **inside** master screens — evidence that UK treats selection UI as a **shared grammar**, not one-off markup.

---

## 3. Per-screen anatomy template (filled for CMM001)

```text
GLOBAL HEADER          (master chrome — outside screen)
        ↓
#functions-area        Reset · Register(proceed) · Setting · Export
        ↓
#contents-area.fixed-flex-layout
  ├── LEFT  selection rail (search + grid, ~stable)
  └── RIGHT detail workspace (identity fields + vertical tabs of groups)
```

Attention flow:

```text
SEE actions available
  → FIND company in left list (search if needed)
  → SELECT row
  → EDIT primary identity on right
  → SWITCH tab only for secondary attribute groups
  → REGISTER
```

Task hierarchy:

| Level | Tasks |
|-------|-------|
| PRIMARY | Maintain selected company |
| SECONDARY | Attribute groups (tax, address, payroll…) |
| UTILITY | Search, filter abolished, export, help `?` |
| DESTRUCTIVE | (dialog/setting) — not scattered as primary chrome |

---

## 4. Inventory sampling map (by module)

| Module | ~xhtml | Dominant roles observed |
|--------|-------:|-------------------------|
| `cmm` | 101 | Company/org masters — heavy MD + forms |
| `ccg` | 96 | Common components / portals / shared UI |
| `cps` | 70 | Person/employee info — MD + layout control |
| `cmf` | 69 | Import/export workflows + settings |
| `cas` | 30 | Auth/role configuration — MD |
| `cdl` | 40 | Dialogs / pickers |
| `kcp` | 19 | Selection control catalog |
| `elm` | 32 | Multi-step / tabs workflows |
| others | … | OEM, KAL, CSP, wizard, sample |

Full enumeration of all 561 xhtml is unnecessary for grammar extraction; **pattern saturation** was reached via ≥5 independent MD examples + frequency counts + hub/wizard contrasts.

---

## 5. What UK is NOT (important negatives)

- Not a KPI/card dashboard product.  
- Not chart-first.  
- Not “stretch leftover whitespace with widgets”.  
- Not tab-per-entity for 100 entities (tabs = **groups of fields** for current selection).  
- Not equal-weight multi-panel dashboards.

These negatives are as authoritative as positive patterns for Financial UI.

---

## 6. Financial mapping (preview)

| UK pattern | Financial application |
|------------|----------------------|
| Company list → company form | Account list → account cash/position detail |
| Employee list → layout fields | Counterparty list → exposure detail |
| Role category → permission tables | Scenario list → assumption form |
| Import hub large buttons | Cash ops: Position / Forecast / B03 / FX as **task families**, not one mega screen |
| Dialog letter screens | SET / picker modals off Main |
