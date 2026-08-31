# UniversalK UI Design Constitution

> ## DO NOT APPLY TO VUE (`uk.fn`) — **U1b evidence only**
> **JSF Facelets + Knockout.** Luật UI màn FN Vue = **U1**  
> [`fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md`](./fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md).  
> **Cấm** copy `.xhtml` / `data-bind="nts*"` / Knockout vào `.vue`.  
> Router: `.claude/rules/fn-router.mdc` · **U0:** `CHECKLIST-vue-edit.md`.
>
> **Scope:** Presentation Layer only — reverse engineered from  
> `uk.com/com.web/nts.uk.com.web/src/main/webapp/view/**`  
> (+ `webapp/master/**` shell templates)  
> **Date:** 2026-08-04  
> **Method:** Corpus scan (561 `.xhtml`, 1533 `.js`, 1383 `.ts`, 471 `.css`) + representative screen sampling.  
> **Out of scope:** Business logic, Domain, API contracts.  
> **Evidence rule:** Every rule cites path and/or frequency.  
> **Framework CSS:** `com.web` checkout lacks `nts.uk.ui*.css`; visual tokens taken from sibling checked-in `uk.hc/.../nittsu/ui/common/base.css` (proxy for BASIC set loaded by `master/base.xhtml`).  
> **Enrichment:** Cross-checked with deep scans — [UI layout folder patterns](056526f0-1174-49e3-9e25-feb6309d7991), [Component dialog button stats](b47974b1-46f6-4e9d-b324-489bc4a2fb7f), [CSS form grid validation](89b9bd02-b119-44a2-bbfd-250e0a43ffe0).

---

## 00 — Executive Summary

### What this UI framework is

UniversalK COM UI is a **JSF Facelets + Knockout + nts.uk.ui widget** stack:

| Layer | Technology | Evidence |
|-------|------------|----------|
| Page shell | Facelets `ui:composition` → `master/*.xhtml` | `master/base.xhtml`, 561 xhtml |
| Bindings | Knockout `data-bind="nts*"` | 643× `ntsTextEditor`, 391× `ntsComboBox`, … |
| Grid | Prefer `ntsGridList` / `ntsGrid` over raw `igGrid` | `ntsGridList` ~172–237; `ntsGrid` ~252; `igGrid` ~53–208 |
| Dialogs | `nts.uk.ui.windows` + `nts.uk.ui.dialog` | 2712 / 2534 matches |
| Loading | `nts.uk.ui.block` | 1192 matches |
| Validation | `constraint` + `nts.uk.ui.errors` + `ValidatorScript` | 2155 / 1169 / 182 files |

### Canonical screen skeletons

**Full page** (`master/base.xhtml`, ~205 refs):

```
ui-master-header
ui-master-content
  ├─ #functions-area           (TOP toolbar)     ← ~404–410 files
  └─ #contents-area            (body)            ← ~465–480 files
       ├─ left: list / search (often bg-green + caret-*)
       └─ right: form / detail / grid
```

**Dialog / child** (`master/dialog.xhtml`, **~264 refs — majority of panels**):

```
#contents-area
#functions-area-bottom         (FOOTER toolbar)  ← ~206–209 files
```

**Why screens look this way:** Chrome is owned by master templates. Commands and body are strictly separated. Dialogs flip the toolbar to the **bottom**. Among classified leaves (n≈357 in cmm|cps|ccg|cmf|cas|qam|kcp), the single largest exclusive pattern is **Dialog + FA + simple form (~36%)**, not master–detail.

### Corpus size (by module, `index.xhtml` count)

| Module | Screens | Module | Screens |
|--------|--------:|--------|--------:|
| cmm | 98 | ccg | 92 |
| cps | 68 | cmf | 53 |
| cdl | 40 | cas | 30 |
| elm | 22 | link | 15 |
| kcp | 14 | (others) | ≤9 each |
| **Total `index.xhtml`** | **500** | **Total `.xhtml`** | **561** |

### Design Constitution (one-liners)

1. Full screens → `master/base.xhtml`; child dialogs → `master/dialog.xhtml` (**dialog template is more common**).
2. Body → `#contents-area`. Commands → `#functions-area` (top, full page) or `#functions-area-bottom` (dialog footer).
3. Primary = `proceed` (**#1973B5**); destructive = `danger` (**#DB4F51**); nav = `goback` / `goout` / `ntsLinkButton`. Close in dialogs often `normal right`.
4. Forms = `ntsFormLabel` + `nts*Editor` with `constraint` + `required` + `tabindex`.
5. Save is gated by `$root.errors.isEmpty`.
6. Async work = `block.grayout|invisible` → work → `block.clear`.
7. User messages = `dialog.alert|alertError|info|confirm` with `messageId` (`Msg_15` save OK, `Msg_18` delete confirm, `Msg_16` deleted).
8. Child screens open via `windows.sub.modal` + `setShared` / `getShared`.
9. Employee/org search reuses **CCG001 / KCP** shared components — do not reinvent.
10. Desktop-first; responsive `@media` exists but is **sparse** (~31 hits) and screen-local — not a mobile-first system.

---

## 01 — Layout Rules

### 1.1 Master templates

| Template | Role | Frequency (`view/**` refs) | Evidence |
|----------|------|---------------------------:|----------|
| `master/base.xhtml` | Full app: header + content + error dialog | **205** | `master/base.xhtml` |
| `master/dialog.xhtml` | Dialog/child composition over base | **264** | `master/dialog.xhtml` |
| `master/freelayout.xhtml` | No chrome header (`body.no-header`) | **10** | `master/freelayout.xhtml`, `view/common/error/system` |
| `master/sidebar.xhtml` | Two-column sidebar navigator | **5** | `master/sidebar.xhtml` (`#sidebar` + `ntsSideBar`) |
| `master/noheader.xhtml` / `dialogsidebar` / `masterpage` | Specialized shells | rare | `webapp/master/` |

**Rule:** New **top-level** screens → `base.xhtml`. New **modal child** screens → `dialog.xhtml`. Error / free pages → `freelayout.xhtml`.

### 1.2 Shell structure (`base.xhtml`)

Evidence: `master/base.xhtml`

```
h:head
  viewport width=device-width
  stylefile set=BASIC
  scriptfile set=BASIC
  ui:insert htmlHead
h:body
  vm: content
    ui-master-notification
    ui-master-header
    ui-master-content → ui:insert content
  kb: kiban → ntsErrorDialog
```

### 1.3 Application content zones

| Zone | ID / class | Approx. files | Rule |
|------|------------|--------------:|------|
| Command / toolbar (full page) | `#functions-area` | **~404–410** | First zone under `content` on base screens |
| Command / toolbar (dialog) | `#functions-area-bottom` | **~206–209** | **Footer** bar on dialog screens |
| Body | `#contents-area` | **~465–480** | Main work surface; framework pad **`10px 47px`** (dialogs often `10px 0 0 0`) |
| Left pane | `#left-content`, `.left-content`, `.fixed-flex-layout-left`, `.bg-green`, `.caret-right` | common | List / tree / employee |
| Right pane | `#right-contents`, `.right-content`, `.fixed-flex-layout-right` | common | Detail form |
| Flex helper | `.fixed-flex-layout` | **~67–90** | Horizontal label+control or L/R split |
| Sidebar header toolbar | `.sidebar-content-header` | ~15 | Title + actions on sidebar template |

**Absent as chrome (0–2 hits):** `breadcrumb`, `footer-area`, class `toolbar`, class `search-panel` (search is binding-driven).

**Canonical full-page flow (Master–Detail):**

```
Header (framework)
    ↓
#functions-area   (新規 / 登録 / 削除 / 出力 …)
    ↓
#contents-area
    ├─ LEFT  list (bg-green / caret-*)
    └─ RIGHT form fields
```

**Example:** `view/cmm/008/a/index.xhtml`, `view/cmm/001/a/index.xhtml`, `view/cas/012/a`.

**Canonical dialog flow:**

```
#contents-area (form / grid)
    ↓
#functions-area-bottom  (登録 proceed → 削除 danger → 閉じる normal right)
```

**Example:** `view/cdl/034/d/index.xhtml`, `view/cpg/009/b/index.xhtml`.

**Variant (Search + Tabs + Detail):** `view/cps/001/a/index.xhtml`

```
#functions-area
#contents-area
  #ccgcomponent          (employee search strip)
  employee-list
  .left-area → layout-tabs
  .right-area → base-date + ntsLayoutControl
```

### 1.4 Why this layout

- **Separation of command vs data** is universal (`functions-area` vs `contents-area`).
- **Left→Right master–detail** matches Japanese enterprise HR/payroll mental model (select entity → edit attributes).
- **Header is not owned by screens** — prevents inconsistent titles/menus.

---

## 02 — Component Rules

### 2.1 Inventory (Knockout widgets in `view/**`)

| Component | Files | Matches | When to use | When not |
|-----------|------:|--------:|-------------|----------|
| `ntsError` | 387 | **2577** | Field/error binding surface | — (pervasive) |
| `ntsTextEditor` | 211 | **643** | Single-line text / codes | Long text → multiline |
| `ntsEditor` | 81 | 613 | Generic editor binding | Prefer specific editors when available |
| `ntsCheckBox` | 143 | 535 | Boolean flags | Mutual exclusive → radio |
| `ntsGridList` | ~172 | **~237–238** | **Default selectable list-grid** | Tiny static → FixedTable; rich edit → ntsGrid |
| `ntsGrid` / `igGrid` | ~198–252 | ~325–431 / ~133–534 | Rich/editable grids | Prefer GridList for simple selection lists |
| `ntsComboBox` | 157 | **391** | Closed/open lists | Tree hierarchy → KCP tree |
| `ntsRadioButton` | 38 | 305 | Exclusive choice (few options) | Many options → combo |
| `ntsSwitch` | 105 | 225 | On/Off mode toggles | Simple yes/no may use checkbox |
| `ntsNumberEditor` | 63 | 209 | Numeric | — |
| `ntsSearchBox` | 160 | 186 | Code/name search box in panels | Full employee search → CCG001 |
| `ntsDatePicker` | 107 | 167 | Dates | Periods often pair two pickers |
| `ntsRadioBox` | 107 | 159 | Radio group container | — |
| `ntsFixedTable` | 52 | 152 | Small fixed header tables | Large data → ntsGrid |
| `ntsTimeEditor` | — | 73 | Time values | — |
| `ntsMultilineEditor` | — | 61 | Memo / remarks | — |
| `ntsImageEditor` | — | 62 | Image | — |
| `ntsTabPanel` | 41 | 47 | Multi-section same entity | Wizard → dedicated wizard module |
| `ntsFileUpload` | — | 40 | Attachments | — |
| `ntsListBox` | 27 | 37 | Multi select lists | — |
| `ntsAccordion` | 26 | 35 | Collapsible groups | Prefer tabs for peer sections |
| `ntsColorPicker` | — | 17 | Color | Rare |
| `ntsTreeView` / `ntsTreeGrid` | 3–5 | 11 | Trees | Prefer **KCP** shared tree |
| `ntsButton` | 4 | 7 | Rare KO button helper | Prefer native `<button>` + classes |
| `ntsLabel` | 6 | 3 | Rare | Prefer `ntsFormLabel` |
| `ntsDialog` (binding) | 0 | 0 | — | Use `nts.uk.ui.dialog` / windows API |
| `ntsFormLabel` | — | **1333** | Form labels (required/constraint) | **Standard** |
| `ntsLinkButton` | — | 94 | In-app navigation links | — |

### 2.2 Shared composite components (mandatory reuse)

| Composite | Matches | Purpose |
|-----------|--------:|---------|
| **CCG001** employee search | **441** (`ccg001`) | Quick/detail employee filter strip |
| **KCP** list/tree | **965** (`kcp`) | Workplace/department/employee lists |
| `view/ccg/share/*` | shared CSS/JS | Search panel styling (`ccg001-label` width **96px**) |
| `view/kcp/share/list.js`, `tree.js` | pulled by many screens | List/tree behaviors |

**Rule:** If the screen needs employee / workplace / department selection → embed CCG001/KCP; do not invent a new search UI.

### 2.3 Script sets

Screens declare capability packs in `htmlHead`:

- `<com:scriptfile set="BASIC" />` — from master (always)
- `<com:scriptfile set="IGNITE" />` — when grids needed (e.g. CMM008, CPS001)
- `<com:ValidatorScript>` — domain constraint classes (182 files)

---

## 03 — Grid Rules

### 3.1 Stack

- **Default list UI:** Knockout **`ntsGridList`** (`rows`, `dataSource`/`options`, `primaryKey`, `columns`, `multiple`, `value`, optional `height`) — ~172 files / ~238 hits.
- **Rich / editable grid:** `$().ntsGrid({…})` wrapping Ignite — often `virtualization` / `rowVirtualization`, `features`, `ntsControls`.
- **Engine under the hood:** Infragistics `igGrid` (raw `.igGrid(` still ~53 files).
- **Small frozen header tables:** `$().ntsFixedTable({ height })` (~27 files).

### 3.2 Feature frequency (clues in `view/**`)

| Feature keyword | Matches | Interpretation |
|-----------------|--------:|----------------|
| `Selection` | high | Row selection is default expectation |
| `virtualization` / `rowVirtualization` | ~159 | Used for large lists — **prefer over Paging** for business lists |
| `Sorting` | ~93 | Common |
| `Paging` | ~13–44 | Present but **not** the production default |
| `Filtering` | ~26 | Less common than sort |
| `ColumnFixing` | ≤13 | Occasional frozen columns |
| `Updating` | ~25 | Inline edit subset |
| `RowSelectors` | ~8 | Rare explicit |
| `rowHeight` literals | ~34 | Occasional explicit row height |

### 3.3 Rules

1. Prefer **`ntsGridList`** for master left-lists and simple multi-select results.
2. Use **`ntsGrid`** when editable cells / rich `ntsControls` are required.
3. Use **`ntsFixedTable`** for small, non-paged reference tables.
4. Prefer **virtualization** over paging for large business lists.
5. Column widths are declared in column defs / CSS (common control widths: 80 / 100 / 120 / 150 / 200px).

**Anti-pattern:** Custom HTML `<table>` for primary business grids; sample-lab heavy Paging/ColumnFixing as if it were the default.

---

## 04 — Form Rules

### 4.1 Anatomy (standard row)

Evidence: `view/cmm/008/a/index.xhtml`

```
.fixed-flex-layout
  ├─ .fixed-flex-layout-left.w-120  + data-bind="ntsFormLabel: { required, constraint }"
  └─ .fixed-flex-layout-right       + input data-bind="ntsTextEditor: { name, value, constraint, option.width, required, enable }"
```

### 4.2 Label rules

| Rule | Evidence |
|------|----------|
| Use **`ntsFormLabel`** | 1333 matches |
| Mark required via `{ required: true }` | Same files; `required` 3530 matches |
| Attach domain `constraint` names | `constraint` 2155 matches |
| Label column width often **95–120px** | `cmm008.a.main.css` `.width-label { width: 95px }`, `.w-120 { width: 120px }` |
| CCG search labels **96px** | `view/ccg/share/style.css` `.ccg001-label { width: 96px }` |

### 4.3 Control width

- Declared per control in binding: `option: { width: '35px' | '150px' | '86px' }` (CMM008).
- Textareas use explicit CSS `width`/`height` (e.g. memo `446px × 180px`).
- **No single global control width** — width is field-semantic (code short, name longer).

### 4.4 Spacing

From `cmm008.a.main.css` (typical master form):

| Token | Value |
|-------|-------|
| Row padding | `12px` top/bottom |
| Right pane top | `20px` |
| Section rule | `#ruled-line` margin-top `25px`, color `#7f7f7f` |

### 4.5 Grouping

- Horizontal rule `<hr id="ruled-line">` separates identity block vs attributes.
- `visible:` bindings (1169 matches) show/hide whole groups.
- Accordion (35) / TabPanel (47) for denser forms.

### 4.6 Required mark & colon

Rendered by **`ntsFormLabel`** widget (framework BASIC CSS) — screens pass `required: true` rather than hard-coding `*`.

---

## 05 — Search Rules

### 5.1 Dominant pattern: CCG001 strip

- Embedded as `#ccgcomponent` or equivalent (CPS001).
- Shared styles: `view/ccg/share/style.css`
- Quick actions use icon buttons (All employees / Only me / Workplace / …).
- Input width example: `.ccg001-inp { width: 216px }`

### 5.2 Typical control order (employee search)

Observed in CCG share + CPS/CMM consumers:

1. Base date / period / closure (contextual)
2. Quick search buttons (reference range)
3. Advanced: Employment / Department / Workplace / Classification / Job title
4. Result list (KCP) → selection feeds main screen

### 5.3 Local search

- `ntsSearchBox` (186 matches) inside panels for filtering an already-loaded list.
- Do not replace CCG001 with only `ntsSearchBox` for company-wide employee query.

### 5.4 Alignment

- Label column ≈ **96px** in CCG (`ccg001-label`).
- Panels use `padding-left: 10px` (`.contentkcp`).

---

## 06 — Dialog Rules

### 6.1 Types

| Mechanism | Matches | Use |
|-----------|--------:|-----|
| `nts.uk.ui.windows` | **2712** | Open child screens / transfer data |
| `windows.sub.modal` | **491** | **Standard** modal child |
| `windows.sub.modeless` | **10** | Rare non-blocking |
| `windows.setShared` / `getShared` | 870 / 842 | Parent↔child payload |
| `nts.uk.ui.dialog.*` | **2534** | Alert / confirm / info (message) |
| Facelets `master/dialog.xhtml` | **264** screens | Child page template |

### 6.2 Child screen lifecycle (standard)

```
Parent VM:
  nts.uk.ui.windows.setShared(KEY, payload)
  nts.uk.ui.windows.sub.modal("/view/{mod}/{nnn}/{x}/index.xhtml")
    .onClosed(() => { getShared…; refresh })

Child:
  template master/dialog.xhtml
  getShared on start
  setShared result on close
```

Evidence examples: `view/cas/021/a/cas021.a.vm.ts`, `view/cli/001/a/cli001.a.vm.ts`.

### 6.3 Message dialogs (not Facelets pages)

| API | Role | Frequency signal |
|-----|------|------------------|
| `dialog.alert` / `alertError` | Blocking error | alert **1678**; alertError **1408** |
| `dialog.info` | Success / notice | **1005**; `Msg_15` **680** |
| `dialog.confirm` | Yes/No | **387**; `Msg_18` **270** |
| `dialog.bundledErrors` | Multi-error | **88** |
| `$dialog.*` helpers | Newer VM style | cas021 etc. |

**Constitutional message IDs (high frequency):**

| ID | Typical meaning | Matches |
|----|-----------------|--------:|
| `Msg_15` | Saved successfully | 680 |
| `Msg_18` | Confirm delete | 270 |
| `Msg_16` | Deleted | 254 |

### 6.4 Rules

1. **Data dialogs** = Facelets child + `windows.sub.modal`.
2. **Message dialogs** = `nts.uk.ui.dialog` — never invent browser `alert()`.
3. Prefer **modal** over modeless (491 vs 10).
4. Always clear block UI in `onClosed` / `finally` paths.

---

## 07 — Button Rules

### 7.1 Classes (HTML buttons)

| Class | Role | Frequency |
|-------|------|----------:|
| *(none)* / default | Secondary / utility | common |
| `proceed` | **Primary** (登録 / 実行) — color **`#1973B5`** | **~393** xhtml |
| `danger` | Destructive (削除) — color **`#DB4F51`** | **~125** |
| `large` / `x-large` / `small` | Size variants | ~436 / ~181 / ~42 |
| `normal right` | Dialog **閉じる**, right-aligned | dialog footers |
| `goback` | Back navigation | **~57–64** |
| `goout` | Jump out to related screen | **~14–22** |

Evidence: `cmm/001/a`, `cmm/008/a`, `cps/001/a`, `cps/020/a`, `cdl/034/d`.

**Implementation rule:** Prefer **native `<button>`** + classes — **`ntsButton` is almost unused** (~5 hits).

### 7.2 Placement

1. **Full page:** `#functions-area` (top).
2. **Dialog:** `#functions-area-bottom` (footer) — do not put dialog primary actions only at top.
3. **Sidebar page:** `.sidebar-content-header` holds title + same button classes.
4. **Typical order (full page, L→R):**  
   `[goback]` → 初期化/クリア → **`proceed` 登録** → secondary → **`danger` 削除** → export → `goout` links.  
   Evidence: `cps/020/a`, `cmm/001/a`, `ccg/018/b`.
5. **Typical order (dialog footer, L→R):**  
   **`proceed` 登録** → **`danger` 削除** (optional) → **`normal right` 閉じる**.  
   Evidence: `cdl/034/d`, `cpg/009/b`.

### 7.3 Enable / disable

| Pattern | Matches | Rule |
|---------|--------:|------|
| `enable:` in bindings | **~2500–3029** | Standard KO enable |
| `enable: $root.errors.isEmpty` | **~159** | **Primary save disabled while errors** |
| `visible:` | **~1169** | Hide unavailable actions |
| `readonly` / `readOnly` | ~113 / ~50 files | Secondary; prefer `enable:false` for editors |

**Rule:** Register/Save buttons **must** bind `enable` to error emptiness (or equivalent), as in CMM008/CPS001/ELM005.

### 7.4 Links as actions

- `ntsLinkButton: { jump: '/view/...' }` for screen jumps (94 matches).
- Styled as `goback` / `goout` anchors inside `#functions-area`.

---

## 08 — Tab Rules

| Mechanism | Matches | Rule |
|-----------|--------:|------|
| `ntsTabPanel` | 47 | Framework tab strip for peer sections |
| Custom KO components (`layout-tabs`, cps-tabs) | CPS001 | Domain-specific tab UIs allowed when layout engine needs it |
| CCG tab panel `#tab-1` width 400px | `ccg/share/style.css` | Search UI tabs |

**Rules:**

1. Use **`ntsTabPanel`** for standard multi-panel forms.
2. Nested tabs are uncommon — prefer accordion or separate dialog.
3. Tab content still sits **inside** `#contents-area`, never replacing `#functions-area`.

---

## 09 — Validation Rules

### 9.1 Pipeline

```
<com:ValidatorScript> DomainConstraintClass…
        ↓
nts*Editor { constraint, required, name }
        ↓
nts.uk.ui.errors  (1169 matches)
        ↓
$root.errors.isEmpty → enable Save
        ↓
ntsErrorDialog / func-notifier-errors  (error list UI)
```

### 9.2 Evidence

| Mechanism | Count | Notes |
|-----------|------:|-------|
| `constraint` | 2155 | Primitive/domain names |
| `required` | 3530 | Field required |
| `ValidatorScript` files | 182 | Head declaration |
| `nts.uk.ui.errors` | 1169 | Error service usage |
| `ntsError` | 2577 | Error display binding |
| `func-notifier-errors` | 20 | “エラーがあります” opener |
| `dialog.bundledErrors` | 88 | Batch error dialog |

### 9.3 Rules

1. Declare constraints in **`ValidatorScript`** and reference by **name string** in bindings.
2. Always set `name: '#[SCREENnn_xx]'` (i18n) for error captions.
3. Do not enable primary save when `$root.errors` is non-empty.
4. Server-side failures → `dialog.alertError({ messageId })`.

---

## 10 — Navigation Rules

| Pattern | API / markup | Rule |
|---------|--------------|------|
| Menu → screen | Framework header | Outside screen code |
| In-app jump | `ntsLinkButton.jump` | Same webapp path `/view/.../index.xhtml` |
| Child modal | `windows.sub.modal(path)` | Prefer relative `/view/...` |
| Data handoff | `setShared` / `getShared` | Typed keys per screen pair |
| Back | `class="goback"` + link/button | Top-left of functions-area |
| Close dialog | Child closes window; parent `onClosed` | Always refresh parent as needed |

**Path convention:** `/view/{module}/{number}/{letter}/index.xhtml`  
Example: `/view/cdl/032/a/index.xhtml`.

---

## 11 — CSS Rules

### 11.1 Layering

1. **BASIC / nittsu `base.css`** (via `com:stylefile set="BASIC"`) — buttons, functions-area, widgets, form-label.
2. **Shared module CSS** — e.g. `view/ccg/share/style.css`.
3. **Screen CSS** — `{screen}.{panel}.style.css` / `.main.css` (~471 css files).

> **Note:** `com.web` tree often has only `lib/nittsu/*.d.ts`. Token values below are from sibling checked-in  
> `uk.hc/.../nittsu/ui/common/base.css` (proxy for deployed BASIC). Confirm against `/nts.uk.com.js.web/lib/nittsu/ui/...` for pixel parity.

### 11.2 Canonical design tokens (`base.css`)

| Token | Value |
|-------|-------|
| Font | `'Noto Sans JP', sans-serif` · **14px** · weight 400 |
| Body | `color:#000` · `background:#FFF` · `overflow:hidden` |
| `#contents-area` pad | **`10px 47px`** (dialog variant tighter) |
| Button height | **25px** · pad `0 8px` · radius **3px** · default bg `#CFCFCF` |
| **Proceed** | `#1973B5` / hover `#12588a` · text `#FFF` |
| **Danger / required** | `#DB4F51` |
| Disabled btn | bg `#FFF` · text `#D2D2D2` |
| Link | `#0066CC` |
| Required mark `.span-require` | `#DB4F51` · 9px · `margin-left: 3px` |
| Label `.form-label` | height 27px · pad `10px 10px 0 0` |
| Helper text | `#949494` · 10px · `margin-left: 22px` |
| Grid selected | `#C5F1F7` |
| Grid/field error | `#ffaaaa` |
| Functions bar | `#F5F5F5` · width habit **~88%** |
| Clearfix | **`.cf`** |
| Spacing habit | **8 / 10 / 12 / 15 / 20 / 25 / 30 / 47px** |
| Screen width habit | inline/CSS **~1200–1300px** (e.g. CAS013 `width:1300px`) |

### 11.3 Common practices in screen CSS

| Practice | Evidence |
|----------|----------|
| ID-based layout hooks | `#functions-area`, `#functions-area-bottom`, `#contents-area` |
| Utility widths | `.w-120`, `.w-100`, `.w-150` (sparse) |
| Section separators | `#ruled-line` gray `#7f7f7f` (CMM008) |
| Search chrome | `.ccg001-btn` bg `#6C6C6C` / hover `#8C8C8C` |
| Control width peaks | 100 / 200 / 150 / 120 / 300 / 80 / 250 px |

### 11.4 Rules

- Keep screen CSS to **geometry** (width/height/padding); do **not** restyle `.proceed` / header.
- Do not assume Bootstrap `form-group` / `form-control` (rare / unused).
- Framework `.two-column-layout` exists in base.css but is **unused** in com.web views (0 hits) — use `left-content`/`right-content` or `fixed-flex-layout` instead.

---

## 12 — Responsive Rules

| Finding | Evidence |
|---------|----------|
| Viewport meta present | `master/base.xhtml` `width=device-width` |
| `@media` in view CSS | **~31** matches — **low** |
| Occasional breakpoints | 768 / 800 / 1024 / 1080 / 1280 / 1300 / 1366 px; also `max-height: 600|700|768` |
| IE/Edge hacks | `-ms-high-contrast`, `min-width:0\0` |

**Constitution:** UniversalK COM UI is **desktop-first**. Responsive tweaks are **local exceptions**, not a grid breakpoint system. New screens must be designed for typical desktop widths (≈1280+); do not assume mobile layout support.

---

## 13 — Accessibility

| Feature | Matches | Rule |
|---------|--------:|------|
| `tabindex` | **3604** | **Mandatory** explicit tab order on interactive controls |
| `aria-*` | **43** (24 files) | Sparse — not a strong ARIA culture |
| `accesskey` | **0** | Not used |

**Rules:**

1. Assign sequential `tabindex` in reading order (functions-area → search → fields).
2. Use `tabindex="-1"` for non-tab stops (e.g. list hosts).
3. Do not rely on ARIA; prefer native controls + nts widgets.
4. Focus management after dialog close is parent VM responsibility.

---

## 14 — Naming Convention

### 14.1 Screen ID

```
{MODULE}{NUMBER}{PANEL}
  MODULE  = cmm | cps | ccg | cmf | cas | cdl | …
  NUMBER  = 001, 008, 020 …
  PANEL   = a | b | c | … (child dialogs)
```

URL: `/view/{module}/{number}/{panel}/index.xhtml`  
Files: `{module}{number}.{panel}.{vm|service|start|style}.ts/css`

Examples: `cmm008.a.vm.ts`, `cps001.a.style.css`, `cas021.a.vm.ts`.

### 14.2 i18n keys

`{SCREENID}_{n}` → `CMM008_1`, `CPS001_4` via `#{i18n.getText(...)}` or `#[CMM008_7]` inside bindings.

### 14.3 DOM ids

- Shell: `functions-area`, `contents-area` (platform reserved).
- Fields: camelCase semantic ids (`empCode`, `empName`).
- Avoid inventing alternate toolbar ids.

### 14.4 ViewModel

- Namespace-style TS modules under `nts.uk.view.{screen}.*` (typical).
- Files: `*.vm.ts` (viewmodel), `*.service.ts` (ajax), `*.start.ts` (boot).

### 14.5 Shared keys

`windows.setShared` keys are screen-pair contracts — name explicitly (do not reuse casually).

---

## 15 — Folder Convention

### 15.1 Tree

```
view/
  {module}/           # cmm, cps, ccg, …
    {number}/         # 001, 008, …
      {panel}/        # a, b, c, …
        index.xhtml
        {mod}{num}.{panel}.vm.ts|.js|.map
        {mod}{num}.{panel}.service.ts|.js|.map
        {mod}{num}.{panel}.start.ts|.js|.map
        {mod}{num}.{panel}.style.css   (or .main.css)
      shr/ | cm/ | share/   # optional shared bits
  share/ | common/ | wizard/ | kcp/ | ccg/share/
master/
  base.xhtml, dialog.xhtml, freelayout.xhtml, sidebar.xhtml, …
```

### 15.2 Minimal file set (standard panel)

| File | Required | Role |
|------|----------|------|
| `index.xhtml` | **Yes** | Markup + Facelets head |
| `*.vm.ts` | **Yes** | ViewModel |
| `*.start.ts` | **Yes** | Binding bootstrap |
| `*.service.ts` | Usual | Server calls |
| `*.style.css` | Usual | Screen geometry |
| `*.js` + `.map` | Build output | Compiled |

**Multi-panel screens** (CPS001): folders `a`…`r` each with full set; plus `cm/` KO components.

### 15.3 Head includes pattern

```xml
<ui:define name="htmlHead">
  <com:scriptfile set="IGNITE" />           <!-- if grid -->
  <com:stylefile path="....css" />
  <com:scriptfile path="....service.js" />
  <com:scriptfile path="....vm.js" />
  <com:scriptfile path="....start.js" />
  <com:ValidatorScript> ... </com:ValidatorScript>
</ui:define>
```

---

## 16 — Pattern Library

Frequencies from exclusive classification of **n≈357** leaves in `cmm|cps|ccg|cmf|cas|qam|kcp` (deep layout scan), plus global template counts.

### Ranking (exclusive, n≈357)

| # | Pattern | Share | Shell |
|---|---------|------:|-------|
| 1 | Dialog · FA + simple form | **~36% (130)** | `dialog.xhtml` + top FA or bottom FA |
| 2 | Base · FA + simple form | **~16% (56)** | `base.xhtml` |
| 3 | Dialog · FA + Grid | **~12% (44)** | dialog |
| 4 | Master–detail (BASE) | **~12% (43)** | base L/R |
| 5 | Base · CA only (no FA) | **~6% (23)** | kcp demos / embeds |
| 6 | Master–detail (DIALOG) | **~4% (14)** | dialog L/R |
| 7 | Sidebar tabs | **~1% (5)** | `sidebar.xhtml` |
| 8 | Wizard | rare (1+) | `ntsWizard` / step panels |
| 9 | Other / hybrid | **~11% (41)** | — |

### Pattern A — Master–Detail (full page)

```
Header → #functions-area → #contents-area [ LEFT list | RIGHT form ]
```

- **Share:** ~12% exclusive among sampled leaves; still the **canonical CRUD master** shape.  
- **Example:** `view/cmm/001/a`, `cmm/008/a`, `cas/012/a`  
- **Use when:** CRUD on coded master entities.

### Pattern B — Search strip + Detail

```
Header → #functions-area → #contents-area
           CCG001 / search
           list + detail / tabs
```

- **Example:** `view/cps/001/a/index.xhtml`  
- **Use when:** Person/employee-centric editing.

### Pattern C — Dialog child (most common panel type)

```
Parent modal open → child (dialog.xhtml)
  #contents-area form/grid
  #functions-area-bottom (登録 / 削除 / 閉じる)
→ onClosed refresh parent
```

- **Prevalence:** **~264** dialog templates globally; **~36%** of classified leaves are dialog+form.  
- **Use when:** Selection helpers (CDL*), sub-editors.

### Pattern D — Sidebar navigator

```
sidebar.xhtml → #sidebar-area | .sidebar-content (+ .sidebar-content-header)
```

- **Prevalence:** **5** template refs.  
- **Example:** `cmm/018/a`, `ccg/018/a`.

### Pattern E — Freelayout / error

```
freelayout.xhtml (no header) → free content + error notifier
```

- **Prevalence:** **~10**.  
- **Example:** `view/common/error/system`.

### Pattern F — Grid-centric result

```
#functions-area → conditions → ntsGridList / ntsGrid
```

- Pair with `block.grayout` during query; prefer virtualization over paging.

### Pattern G — Tabbed body

```
#contents-area → ntsTabPanel (or ntsSideBar) → panels
```

- `ntsTabPanel` ~31–41 files; vertical direction appears in denser masters (e.g. CMM048).

### Practical ranking for new screens

1. **C** Dialog child (if subflow)  
2. **A** Master–Detail full page (if master CRUD)  
3. **B** Search + Detail (if employee-centric)  
4. **F** Grid inquiry  
5. **G** Tabs  
6. **D/E** Specialty shells  

---

## 17 — Best Practices

1. Start from **Pattern A or B** for full pages; extract subflows to **Pattern C** (dialog is the most common *panel* type).
2. Put commands in **`#functions-area`** (top) or **`#functions-area-bottom`** (dialog) with correct button classes.
3. Wire **`constraint` + ValidatorScript + errors.isEmpty`** before Save.
4. Wrap every ajax path: `block.grayout/invisible` → `clear` in both success and fail.
5. Reuse **CCG001/KCP** for people/org picking.
6. Use **messageId** dialogs (`Msg_15/16/18` family) for standard CRUD feedback.
7. Keep screen CSS to **layout only**; do not restyle `.proceed` / header.
8. Maintain **tabindex** order matching visual order.
9. Name files strictly `{mod}{num}.{panel}.*`.
10. Prefer `windows.sub.modal` + `setShared` over ad-hoc popups.

---

## 18 — Anti-Patterns

| Anti-pattern | Why wrong | Do instead |
|--------------|-----------|------------|
| Skip `#functions-area` / put Save only at bottom on **full pages** | Breaks platform command model | Top `#functions-area` |
| Put dialog actions only at top (ignore `#functions-area-bottom`) | Breaks dialog convention | Footer `#functions-area-bottom` |
| `window.alert` / `confirm` | Inconsistent UX | `nts.uk.ui.dialog.*` |
| Custom employee search UI | Duplicates CCG001 | Embed CCG001/KCP |
| Save enabled while errors exist | Data corruption risk | `enable: $root.errors.isEmpty` |
| Forget `block.clear` | UI stuck masked | `try/finally` or promise `always` |
| modeless child by default | State races | `sub.modal` |
| Redefine global button colors in screen CSS | Theme drift | Use `proceed`/`danger` classes only |
| Missing `tabindex` | Keyboard regression | Explicit indices |
| Business grid as raw `<table>` | No virtualization/features | `ntsGrid` |
| Invent new shell instead of master templates | Breaks header/errors | `base` / `dialog` / `freelayout` |

---

## 19 — Design Constitution (Normative)

### Article I — Shell

> All screens SHALL compose a `master/*.xhtml` template. Full screens SHALL use `base.xhtml`. Modal children SHOULD use `dialog.xhtml`.

### Article II — Zones

> Primary content SHALL reside in `#contents-area`. Command controls SHALL reside in `#functions-area` on full pages, or `#functions-area-bottom` on dialog screens.

### Article III — Actions

> Primary affirmative actions SHALL use `proceed` (framework blue `#1973B5`). Destructive actions SHALL use `danger` (`#DB4F51`). Navigation leaves SHALL use `goback`/`goout` or `ntsLinkButton`. Dialog close SHOULD use `normal right` in the footer bar.

### Article IV — Forms

> Labels SHALL use `ntsFormLabel`. Inputs SHALL use `nts*Editor` widgets with `constraint`/`required`/`name`/`tabindex`.

### Article V — Validation

> Screens declaring editable constrained fields SHALL include `ValidatorScript`. Save SHALL be disabled when `errors` is non-empty.

### Article VI — Feedback

> User notifications SHALL use `nts.uk.ui.dialog` with resource `messageId`s. Loading SHALL use `nts.uk.ui.block` and MUST clear.

### Article VII — Navigation

> Child flows SHALL use `nts.uk.ui.windows.sub.modal` with `setShared`/`getShared`. Paths SHALL follow `/view/{module}/{number}/{panel}/index.xhtml`.

### Article VIII — Reuse

> Employee and organization selection SHALL reuse CCG/KCP shared components.

### Article IX — Grid

> Selectable business lists SHOULD use `ntsGridList`. Rich/editable grids SHALL use `ntsGrid`. Small static tables MAY use `ntsFixedTable`. Prefer virtualization over paging.

### Article X — Responsive & A11y

> Layout SHALL target desktop widths. Screens SHALL provide explicit `tabindex` order. Mobile-complete responsive behavior is NOT required unless product explicitly expands scope.

### Article XI — Naming & Files

> Artifacts SHALL follow `{module}{number}.{panel}.{vm|service|start|style}` naming and one folder per panel.

### Article XII — Change control

> New patterns MUST be justified against Pattern Library frequencies. One-off layout experiments MUST NOT become unmarked alternatives to Articles I–III.

---

## Appendix A — Evidence index (key paths)

| Topic | Path |
|-------|------|
| App shell | `webapp/master/base.xhtml` |
| Dialog shell | `webapp/master/dialog.xhtml` |
| Freelayout | `webapp/master/freelayout.xhtml` |
| Sidebar shell | `webapp/master/sidebar.xhtml` |
| Master–Detail sample | `view/cmm/008/a/index.xhtml`, `cmm008.a.main.css` |
| Search + tabs sample | `view/cps/001/a/index.xhtml` |
| Search shared CSS | `view/ccg/share/style.css` |
| Block/dialog usage | `view/assy/updhist/vm.ts`, `view/cas/021/a/cas021.a.vm.ts` |
| Modal open | `view/cli/001/a/cli001.a.vm.ts` |

## Appendix B — Corpus counters (snapshot)

```
xhtml                561
index.xhtml          500
js / ts           1533 / 1383
css                  471

#functions-area         ~404–410 files
#functions-area-bottom  ~206–209 files   ← dialog footer
#contents-area          ~465–480 files
master/base               205 refs
master/dialog             264 refs       ← majority panel shell

ntsFormLabel            ~1283–1333
ntsError                ~1303–2577
ntsTextEditor            ~626–643
ntsGridList              ~237–238        ← default list
ntsGrid / igGrid     ~325–431 / ~133–534
ntsComboBox              ~364–391
tabindex                    ~3604

windows.*                  high
dialog.*                   high
block.* / $blockui         high
errors.*                   high

proceed (xhtml)            ~393
danger (xhtml)             ~125
sub.modal                  ~241–491
sub.modeless               ~7–10
@media (css)               ~31
```

## Appendix C — Method limits

1. **BASIC** CSS may be absent from `com.web` checkout; tokens proxied from `uk.hc/.../nittsu/ui/common/base.css`.
2. Counts may include `.js`+`.ts` duplicates — treat as **ranking**, not unique runtime calls.
3. Exclusive pattern % from n≈357 module subset; global template counts (264 dialog / 205 base) remain authoritative for shell choice.
4. No business-rule interpretation was attempted by design.
5. Deep-scan agents: [UI layout folder patterns](056526f0-1174-49e3-9e25-feb6309d7991) · [Component dialog button stats](b47974b1-46f6-4e9d-b324-489bc4a2fb7f) · [CSS form grid validation](89b9bd02-b119-44a2-bbfd-250e0a43ffe0).

---

*End of UniversalK UI Design Constitution — Presentation Layer*
