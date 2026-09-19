# UK AT Layout Grammar

> Phase 0 — reverse-engineered from **UK AT (Kinjiro)** source (read-only).  
> Generated: 2026-08-29 · **Primary SoT** for FN UK Design Grammar Reconstruction.  
> COM grammar (`UK_COM_LAYOUT_GRAMMAR.md`) remains **secondary** (shell/portal chrome).

**AT paths (read-only):**

- Master: `...\uk.at\at.web\nts.uk.at.web\src\main\webapp\master\`
- View: `...\uk.at\at.web\nts.uk.at.web\src\main\webapp\view\`

**Mandatory REFs:**

| Pattern | AT screen | File |
|---------|-----------|------|
| Shell | base | `master/base.xhtml` |
| Dialog shell | dialog | `master/dialog.xhtml` |
| Sidebar shell | sidebar | `master/sidebar.xhtml` |
| **B** TABLE+DETAIL | kmk/003/a | `view/kmk/003/a/index.xhtml` |
| **D** DETAIL FORM | kdw/006/c | `view/kdw/006/c/index.xhtml` |
| **F** HUB | kmf/001/a | `view/kmf/001/a/index.xhtml` |
| **E** SIDEBAR WS | ksm/004/a | `view/ksm/004/a/index.xhtml` |

---

## 1. Shell stack (AT)

```text
master/base.xhtml
  ui-master-notification
  ui-master-header
  ui-master-content  ← <ui:insert name="content"/>
  ui-portal-menu
  ntsErrorDialog (kiban)

master/dialog.xhtml  → composition base → #master-content (modal body)
master/sidebar.xhtml → composition base → #sidebar table (#sidebar-area | .sidebar-content)
```

**Evidence:** `base.xhtml` L29–44; `dialog.xhtml` L10–16; `sidebar.xhtml` L9–36.

**FN map:** `ScreenLayout` / `ScreenDialog` / `app-workspace-layout` — never invent a fourth shell.

---

## 2. Region glossary (AT → FN)

| AT region | Role | AT evidence | FN equivalent |
|-----------|------|-------------|---------------|
| `#functions-area` | Top command bar | kmk003 L110; kdw006 L27; kmf001 L21 | `#actions` Teleport → `#functions-area` |
| `#functions-area-bottom` | Footer actions (dialog / long forms) | AT dialog screens (heavy) | Must support; FN underused |
| `#contents-area` | Business body | all base screens | `app-*-layout` body |
| `.screen-content-left` | Master (green) | kmk003 L124–168 | `app-master-detail #master` |
| `.screen-content-right` | Detail | kmk003 L182+ | `#detail` |
| `.bg-green` + caret | Master chrome | kmk003 L125 | Master pane styling (system token) |
| `ntsGridList` + `ntsSearchBox` | Catalog master | kmk003 L168 | `nts-t-grid` + `nts-search-box` |
| `.left-content` / `.right-content` | Form row Label\|Input | kdw006 L40–52 | `.uk-app-form-row` |
| `.panel.panel-frame` + `.panel-gray-bg` | Hub card | kmf001 L30–32 | `app-dashboard-tile` |
| `.setting_caret.caret-right` | Hub navigation affordance | kmf001 L36–37 | tile caret / link |
| `#sidebar` / `.navigator` | Workspace nav ≠ table | ksm004 L23–28 | `app-workspace-layout #sidebar` |
| `.sidebar-content-header` | Local actions in WS | ksm004 L33–40 | workspace header actions (not global CRUD mix) |

---

## 3. Pattern B — TABLE+DETAIL (kmk/003/a)

```text
#functions-area     ← CRUD / export / link
#contents-area
  table
    .screen-content-left.bg-green
         search + ntsGridList     ← MASTER
    .screen-content-right
         form / tabs              ← DETAIL (M1 vertical/horizontal tabs OK)
```

**Rules extracted:**

1. Master LEFT, Detail RIGHT — fixed IA.
2. Search belongs **on Master**, above grid — never between Search and unrelated business blocks.
3. Detail may host `ntsTabPanel` for independent business groups (**M1**).
4. List of many records = grid, never Card stack.

**FN:** `app-master-detail-layout` · gold ref **CF101_A**.

---

## 4. Pattern D — DETAIL FORM (kdw/006/c)

```text
#functions-area     ← goback (ntsLinkButton) + proceed (Save)
#contents-area
  header-text
  hr
  .left-content  (ntsFormLabel) | .right-content (control)
  … repeated rows …
```

**Rules:**

1. One vertical column of Label|Input pairs — reading top→down.
2. Code+Name (or paired switches) stay one semantic unit — not infinite horizontal strip.
3. Link navigation ≠ Save — Save uses `.proceed`.
4. No master grid on this pattern.

**FN:** `app-page-layout` or `app-form-layout` + `.uk-app-form-row` · gold ref **SYS101_A**.

---

## 5. Pattern F — HUB / SETTING PORTAL (kmf/001/a)

```text
#functions-area     ← optional export / open dialogs (NOT full CRUD halves)
#contents-area
  columns of .panel.panel-frame
    .panel-gray-bg  title
    explanation label
    button + .setting_caret.caret-right   ← navigate to child screen
```

**Rules:**

1. Hub navigates — does not edit master records in place.
2. Gray header + caret is the hub affordance (**M5**).
3. Do not force `.fn-actions--halves` CRUD on pure hubs.

**FN:** `app-dashboard-layout` + tiles · gold ref **HOME001_A**.

---

## 6. Pattern E — SIDEBAR WORKSPACE (ksm/004/a)

```text
template: master/sidebar.xhtml
  #sidebar-area > .navigator (Company / Workplace / Class)
  .sidebar-content
       .sidebar-content-header  (local Save/Delete/Print)
       calendar / panels
```

**Rules:**

1. Left nav is **not** a data table master.
2. Actions often live in content header (workspace-local), not only top `#functions-area`.
3. FN almost unused today (`app-workspace` only on DEMO) — real E candidates must justify IA.

**FN:** `app-workspace-layout`.

---

## 7. Action / button grammar (AT)

| Class / control | Meaning | Placement |
|-----------------|---------|-----------|
| `.proceed` | Primary save/commit | Left cluster of `#functions-area` |
| `.danger` | Delete | Left cluster, not beside Export |
| `ntsLinkButton` / `.goback` | Navigation | Separate from Save |
| Export / print buttons | Secondary commands | Left cluster after CRUD, or hub-specific |
| Dialog footer | `#functions-area-bottom` | Dialog / long AT forms |

**Height:** UK action controls target **30px** — FN token `--uk-app-action-height`.

**FN 50|50:** `.fn-actions.fn-actions--halves` — Left CRUD+Excel · Right `nts-link-button`.

---

## 8. Reading & spacing grammar

1. Read L→R, T→D — no endless single horizontal row of unrelated fields.
2. Horizontal only for same semantic group (Mã+Tên).
3. Gap hierarchy: Field &lt; Group &lt; Section → tokens `--uk-app-gap-xs/sm`, `--uk-app-gap`.
4. Forbidden per-screen CSS: `!important`, negative margin, absolute field hacks, per-screen button height.

---

## 9. Pattern catalog A–K (AT-rooted)

| ID | Name | AT prototype | FN layout |
|----|------|--------------|-----------|
| A | TABLE/INQUIRY | inquiry grids | page + search + `nts-t-grid` |
| B | TABLE+DETAIL | **kmk/003/a** | `app-master-detail` |
| C | SETTING (MD) | B with config detail | `app-master-detail` |
| D | DETAIL FORM | **kdw/006/c** | page/form + form-row |
| E | SIDEBAR WS | **ksm/004/a** | `app-workspace-layout` |
| F | HUB PORTAL | **kmf/001/a** | `app-dashboard-layout` |
| G | DIALOG | **dialog.xhtml** | `ScreenDialog` |
| H | WIZARD | rare AT stepped | page + steps |
| I | REPORT | criteria + report table | page + `#actions` + table |
| J | ANALYTICS PAIR | FN extension | `app-pair-layout` |
| K | MATRIX | permission/readiness | grid/page + ADR HTML OK |

**Modifiers:** M1 tabs in Detail · M2 nested grid · M3 master toggle · M4 filter above master · M5 panel gray header · M6 required · M7 functions-area-bottom.

---

## 10. Law

```text
Business → IA → Screen Type → Pattern → Component → Style
```

UK pattern exists → **REUSE**. New pattern only with IA justification in MD/plan.
