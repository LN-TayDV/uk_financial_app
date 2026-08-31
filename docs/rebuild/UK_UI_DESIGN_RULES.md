# UK UI Design Rules (SSOT)

> Phase 5 deliverable · **STOP_AFTER_PLAN** · NO_CODE until `APPROVE_PLAN: true`  
> Primary SoT: [UK_AT_LAYOUT_GRAMMAR.md](../research/UK_AT_LAYOUT_GRAMMAR.md)  
> Secondary: [UK_COM_LAYOUT_GRAMMAR.md](../research/UK_COM_LAYOUT_GRAMMAR.md)  
> TC matrix: [UK_UI_RULE_TESTCASES.md](./UK_UI_RULE_TESTCASES.md) · [UK_UI_TESTCASE_MATRIX_90.md](./UK_UI_TESTCASE_MATRIX_90.md)

---

## 0. Supreme laws

1. **Business → IA → Screen Type → Pattern → Component → Style** — never reverse.
2. UK pattern exists → **REUSE**. Different data ≠ new layout. New pattern needs IA justification in `uk-design.md`.
3. Do not place a field unless: group? Table/Detail? Search vs business? Screen vs detail action? Relation to other fields?
4. Do not break business logic / API / validation / permission for UI cosmetics.
5. Do not “beautify” with ad-hoc CSS. Reconstruct grammar.

---

## 1. Shell & regions

| Shell | When | FN |
|-------|------|-----|
| ScreenLayout (base) | Main program | default |
| ScreenDialog | Modal sub-screen (`registerOnly`) | `ntsModal` / ScreenDialog |
| Workspace | Left nav ≠ table | `app-workspace-layout` |

| Region | Rule |
|--------|------|
| `#functions-area` | All screen commands via `#actions` Teleport |
| `#functions-area-bottom` | Dialog / footer actions — support required |
| `#contents-area` | Business body only · **C10:** inset **15px** (`--uk-app-content-inset`); desk/list content **full width** of host (no letterbox max-width) |
| Master left | Search + grid; green master chrome OK as system |
| Detail right | Forms / tabs |
| Form row | Label \| Input (`.uk-app-form-row`) |

### 1.1 C10 — Content fit viewport + inset 15px

- Shell `#contents-area` / `.one-panel`: `padding: var(--uk-app-content-inset, 15px)`.
- Desk/list/matrix: `app-page-layout` **không** `:max-width` (hoặc chỉ có hiệu lực khi `align="center"` — Pattern D form hẹp + ADR).
- Card `.uk-app-page`: `width: 100%`; `max-width: none` mặc định; fill chiều cao còn lại; scroll **trong** page/panel.
- **Cấm:** cột 960/1200 căn giữa trên biển canvas xám.

**Forbidden:** patch `routing-graph.generated.ts`.

---

## 2. Pattern catalog (one primary per screen)

| ID | Name | Structure | FN layout |
|----|------|-----------|-----------|
| A | TABLE/INQUIRY | Search → Table | `app-page` + `nts-t-grid` |
| B | TABLE+DETAIL | Table L · Detail R | `app-master-detail` |
| C | SETTING | B with config detail | `app-master-detail` |
| D | DETAIL FORM | Label\|Input column | `app-page` / `app-form` |
| E | SIDEBAR WS | Nav L · content R | `app-workspace` |
| F | HUB | panel-frame + gray + caret | `app-dashboard` |
| G | DIALOG | modal | ScreenDialog |
| H | WIZARD | steps | rare |
| I | REPORT | criteria + report table | page + `#actions` |
| J | ANALYTICS PAIR | Table‖Chart 50\|50 | `app-pair-layout` |
| K | MATRIX | permission/readiness | page + grid/ADR HTML |

**Modifiers:** M1 tabs in Detail · M2 nested grid · M3 master toggle · M4 filter above master · M5 gray panel header · M6 required · M7 bottom functions-area.

---

## 3. Reading & spacing

1. Read L→R, T→D.
2. Horizontal only for same semantic group (e.g. Code+Name).
3. Vertical hierarchy: Title → `#functions-area` → Search → Table → Detail → Tab/Secondary.
4. Gaps: Field &lt; Group &lt; Section — tokens `--uk-app-gap-xs`, `--uk-app-gap-sm`, `--uk-app-gap`.
5. Search sits **above** Table; no business block between Search and Table.

---

## 4. Table · Detail · Tab · Chart

1. Many records → `nts-t-grid` (catalog). No Card replacing table.
2. MD: Table left, Detail right.
3. Chart for Pattern A/B list screens: **[Biểu đồ]** top-right of Table → Modal → same table data.  
   Exceptions with MD justification: Pair **J**, Hub mini-viz **F**.
4. Detail: Label|Input column; `nts-form-label` + required.
5. Tabs only for independent business groups; inside Detail; **`nts-tab-panel` only** (no button chips).

---

## 5. Action bar · buttons

```text
#functions-area  50|50
  LEFT:  nts-button only (CRUD · Import-opens-dialog · Preview · Export · Publish…)
  RIGHT: nts-link-button only (navigation)
```

FN class: `.fn-actions.fn-actions--halves`.

### 5.1 RULE — `#actions` = BUTTONS ONLY (cứng)

**Allowed on `#actions` / `#functions-area`:**

- `nts-button` (and keyboard-equivalent command buttons)
- `nts-link-button` on the **RIGHT** half only

**Forbidden on `#actions` (move to Criteria / Search strip in `#contents-area`):**

- `nts-date-picker` / date-range / Kỳ combo / asOf / search / filter inputs
- `nts-file-upload` / `nts-multi-file-upload`
- Status badges (Nháp / Đã chốt) as bar controls
- Any input that **changes the displayed dataset**

Criteria strip sits under the function bar, before Table / Tabs / Report / Matrix.  
Pattern A/I/K: criteria strip. MD: M4 filter above master when needed.

**Verify:** strip every button from `#actions` — if a field remains → **FAIL**.

### 5.2 RULE — File upload / download (UK Pattern G)

Parent `#actions` = `nts-button` that **opens** a dialog.  
Upload/download UI lives only in `ScreenDialog` / `ntsModal` (contents = form-row label + `nts-file-upload`).  
REF: AT `kdl/055/a` · FN `ntsModal` / `ffr/001/b`.

### 5.3 Button semantics

| Rule | Detail |
|------|--------|
| Height | `var(--uk-app-action-height, 30px)` |
| Save / affirmative Publish | primary |
| Delete | danger |
| Other | neutral gray |
| Link | navigation only — not CRUD; never sandwich between Save and Export |
| Hub (F) | usually no CRUD halves — caret / `nts-link` on right; period/status meta → contents strip |
| Criteria / search | never in the same `#actions` flex as CRUD |

**Forbidden:** per-screen button height/color CSS · `!important` · negative margins · absolute field positioning · override `.nts-input` · orphan CRUD/nav under body outside `#actions` · Publish-as-`nts-button-link` / gray nav button on LEFT.
---

## 6. Stack

```text
@Bean → *.vm.ts → index.vue → ScreenLayout → #actions → app-* → nts-*
```

---

## 7. Catalog R-* (rule IDs for TC matrix)

Canonical IDs for [UK_UI_RULE_TESTCASES.md](./UK_UI_RULE_TESTCASES.md).  
Each rule maps 1:1 to `TC-<letter><n>` (e.g. R-P1 → TC-P1).

### R-P — Pattern / IA

| ID | Rule |
|----|------|
| **P1** | **Auto-classify tree** — classify each screen to one primary Pattern A–K (+ modifiers) from structure (list/MD/form/hub/dialog/wizard/report/pair/matrix), not from data volume alone. |
| **P2** | **RECLASS rules** — when auto-class conflicts with SoT job, reclass with justification. Known fleet RECLASS: `cf/003` K→I; `cfo/001` K→A+tabs+metric-strip; `cfo/004` K→A; `cfo/008` K→A chart→Modal. |
| **P3** | **Presets (override auto)** — fixed SoT pattern for named screens: `gov/001`=D+H · `data/003`=A+tabs · `apar/001`=A+Modal · `apar/003`=A+Modal · `cf/004`=A+tabs · `cf/102`=B. |

### R-L — Shell / lệnh / copy

| ID | Rule |
|----|------|
| **L1** | Screen commands live in `#actions` → Teleport into `#functions-area` (not body orphans). |
| **L2** | Content inset **15px** left = right (`--uk-app-content-inset` / C10). |
| **L3** | **No screen codes** in UI chrome/titles (e.g. no `APAR-01`, `CF004` as user-visible labels). |
| **L4** | System chrome: `ui-notification` + `nts-help-button` (Help entry), not ad-hoc banners. |
| **L5** | **Help ≠ lệnh** — Help/explain is not a command button; no orphan **Giải thích** in `#actions` or body as if it were CRUD. |
| **L6** | Criteria / search / filter inputs **not** in the action bar (`#actions` / `#functions-area`). |

### R-D — Anti-duplicate title / copy

| ID | Rule |
|----|------|
| **D1** | **One screen title only** (shell / page title). Forbid content H1/H2 repeating the same string or same meaning. |
| **D2** | Region headings = **job name** of that region (e.g. “Danh sách”, “Chi tiết”), not a second page title. |
| **D3** | No ≥2 controls that perform the **same action** (duplicate Save / Export / same nav). |
| **D4** | Audit duplicate visible text (labels, empty states, hints) that confuse hierarchy. |

### R-B — Button placement

| ID | Rule |
|----|------|
| **B1** | Inventory all command buttons/links on the screen (document intent + region). |
| **B2** | Screen-level commands → `#functions-area` via `#actions`. |
| **B3** | No orphan buttons in body/panels that belong in the action bar. |
| **B4** | Tab switches live in the **tab bar** (`nts-tab-panel`), not as loose buttons. |
| **B5** | After fix: **zero** misplacement; wizard **Prev/Next** only in wizard footer (not `#actions` as orphans). |

### R-C — Criteria / form

| ID | Rule |
|----|------|
| **C1** | Criteria strip: horizontal layout + wrap. |
| **C2** | Form-row vertical gap **10px** between rows. |
| **C3** | Field width / horizontal gaps follow tokens; no equal stretch that destroys label|input. |
| **C4** | Note / hint under criteria: **full width** under the strip (not squeezed into one field cell). |

### R-T — Table

| ID | Rule |
|----|------|
| **T1** | Desk / list: minimum **10** visible body rows (viewport). |
| **T2** | Vertical scroll inside grid if body rows &gt; 10. |
| **T3** | Column widths by **content**, not equal `1/N`. |
| **T4** | Grid **W×H** fits host panel (no letterbox / clipped chrome). |
| **T5** | Horizontal scroll **inside** the grid when columns overflow (not page-wide). |
| **T6** | Prefer `nts-t-grid`; number columns use catalog number format. |

### R-H — Chart

| ID | Rule |
|----|------|
| **H1** | Chart host height ≥ **320** px, or chart opens in **Modal**. |
| **H2** | Pattern **A + chart** → chart in **Modal** (button on table chrome), not side panel by default. |
| **H3** | No chart embedded in a form-row **value** cell. |
| **H4** | Table‖Chart **pair (J)** only if IA **justified**; else Modal / single pane. |

### R-M — Master-detail / wizard / tab

| ID | Rule |
|----|------|
| **M1** | Master–detail gap **20px** between panes. |
| **M2** | Wizard: **1 step = 1 panel** (no stacked hidden siblings as fake steps without sync). |
| **M3** | Wizard Prev/Next state **sync** with active step (disable / hide correctly). |
| **M4** | ≥2 SoT jobs on one screen → **separate tabs**; each tab filters only that entity’s data. |

### R-E — Help popup

| ID | Rule |
|----|------|
| **E1** | Help popup: wider than tall; width min **280–320**, max **360–420** (not a tall narrow strip). |

---

## 8. DoD (per screen)

Screen DoD is driven by the **TC matrix** ([UK_UI_TESTCASE_MATRIX_90.json](./UK_UI_TESTCASE_MATRIX_90.json)):

- [ ] Pattern (+ modifiers) correct per **R-P** / `uk-design.md`
- [ ] Every **applicable** TC cell is `PASS` or `N/A` (with reason)
- [ ] **`dod=YES`** iff no `FAIL` / `OPEN` among applicable (non-`N/A`) cells — see matrix builder
- [ ] Reading flow + Search/Table/Detail/Tab/Chart rules (R-T / R-H / R-M)
- [ ] Action 50|50 (or Hub justification) · R-L / R-B
- [ ] Button semantics + spacing tokens · R-C
- [ ] No CSS hacks
- [ ] Behavior preserved
- [ ] Status `implemented` only after verify + matrix `dod=YES`

---

## 9. Approval gate

```text
APPROVE_PLAN: true
APPROVE_FLEET: true
```
