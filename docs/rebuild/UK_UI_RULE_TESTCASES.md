# UK UI Rule Test Cases (SoT)

> Source of rules: [UK_UI_DESIGN_RULES.md](./UK_UI_DESIGN_RULES.md) § Catalog R-*  
> Matrix: [UK_UI_TESTCASE_MATRIX_90.md](./UK_UI_TESTCASE_MATRIX_90.md) · builder `_build_testcase_matrix_90.cjs`  
> Cell statuses: `PASS` · `FAIL` · `OPEN` · `N/A` (+ reason). Screen **`dod=YES`** iff no `FAIL`/`OPEN` among applicable cells.

---

## TC-P1 — Auto-classify pattern tree

| Field | Content |
|-------|---------|
| **Rule ID** | R-P1 |
| **Name** | Auto-classify to Pattern A–K |
| **Applicable when** | Every `index.vue` under FN `view/` (all 90). |
| **Steps** | 1. Open screen + `uk-design.md` if present. 2. Walk structure: list? MD? form-only? hub? dialog letter? wizard? report? pair? matrix? 3. Assign one primary Pattern (+ modifiers). 4. Compare to fleet gate / auto tree. |
| **Pass criteria** | Primary pattern matches SoT auto-classify tree for that structure; modifiers documented when used. |
| **Fail examples** | List/inquiry marked K; dialog `/b` marked A; MD settings marked D with no master. |

---

## TC-P2 — RECLASS rules

| Field | Content |
|-------|---------|
| **Rule ID** | R-P2 |
| **Name** | RECLASS when auto-class ≠ SoT job |
| **Applicable when** | Screens with documented RECLASS or where auto-class conflicts with business job. Always applicable for audit of known set: `cf/003`, `cfo/001`, `cfo/004`, `cfo/008`. |
| **Steps** | 1. Note auto pattern. 2. Check SoT job (report / Dupont tabs / list / chart→Modal). 3. Confirm RECLASS target + reason in gate/log. |
| **Pass criteria** | Known RECLASS applied: `cf/003`→I; `cfo/001`→A+tabs+metric-strip; `cfo/004`→A; `cfo/008`→A chart→Modal. Other conflicts have written justification. |
| **Fail examples** | `cf/003` still K; RECLASS without reason; wrong target pattern. |

---

## TC-P3 — Pattern presets

| Field | Content |
|-------|---------|
| **Rule ID** | R-P3 |
| **Name** | Fixed pattern presets |
| **Applicable when** | Preset paths: `gov/001`, `data/003`, `apar/001`, `apar/003`, `cf/004`, `cf/102` (and child letter screens inherit parent SoT where applicable). Other screens: N/A with reason “not a preset path”. |
| **Steps** | 1. Resolve screen path. 2. If preset, verify implemented pattern matches table. |
| **Pass criteria** | `gov/001`=D+H · `data/003`=A+tabs · `apar/001`=A+Modal · `apar/003`=A+Modal · `cf/004`=A+tabs · `cf/102`=B. |
| **Fail examples** | `gov/001` without wizard H; `cf/102` not B; `apar/001` pair J instead of Modal. |

---

## TC-L1 — `#actions` → `#functions-area`

| Field | Content |
|-------|---------|
| **Rule ID** | R-L1 |
| **Name** | Screen lệnh via `#actions` Teleport |
| **Applicable when** | Screen has screen-level commands (CRUD / nav / export). Hub with only caret links: still verify placement. |
| **Steps** | 1. Find `#actions` / Teleport target. 2. Confirm commands render in `#functions-area`. 3. Confirm body has no duplicate screen commands. |
| **Pass criteria** | All screen commands originate from `#actions` and appear in `#functions-area`. |
| **Fail examples** | Save button only in `#contents-area`; Teleport missing; commands in random toolbar. |

---

## TC-L2 — Inset 15px L=R

| Field | Content |
|-------|---------|
| **Rule ID** | R-L2 |
| **Name** | Content inset 15px equal L/R |
| **Applicable when** | Main program / dialog content host (`#contents-area` / `.one-panel` / page layout). |
| **Steps** | 1. Inspect padding / `--uk-app-content-inset`. 2. Compare left vs right. 3. Check no letterbox max-width defeating full host width (desk). |
| **Pass criteria** | Inset 15px (token) left = right; desk content full width of host. |
| **Fail examples** | padding 0 or asymmetric; 960px centered letterbox on gray canvas. |

---

## TC-L3 — No screen codes

| Field | Content |
|-------|---------|
| **Rule ID** | R-L3 |
| **Name** | No screen codes in UI copy |
| **Applicable when** | Always (titles, breadcrumbs, section headers, empty states, buttons). |
| **Steps** | 1. Scan visible strings + i18n keys used as labels. 2. Flag program codes (`APAR-01`, `CF004`, bean ids as titles). |
| **Pass criteria** | No screen/program codes shown as user-facing chrome. |
| **Fail examples** | Title “APAR-001”; subtitle “Màn CF004_A”. |

---

## TC-L4 — ui-notification / nts-help-button

| Field | Content |
|-------|---------|
| **Rule ID** | R-L4 |
| **Name** | System notification + Help chrome |
| **Applicable when** | Screens that show toast/alert or Help entry (almost all main programs). Dialogs may N/A Help if parent owns it — document reason. |
| **Steps** | 1. Confirm notifications use `ui-notification` (or shell equivalent). 2. Confirm Help via `nts-help-button`, not custom banner. |
| **Pass criteria** | Alerts/help use catalog chrome; no ad-hoc alert strip replacing them. |
| **Fail examples** | Custom red `<div>` toast; Help as plain text link styled as banner. |

---

## TC-L5 — Help ≠ lệnh

| Field | Content |
|-------|---------|
| **Rule ID** | R-L5 |
| **Name** | Help is not a command; no orphan Giải thích |
| **Applicable when** | Any screen with Help / “Giải thích” / explain affordance. |
| **Steps** | 1. Locate Help/Giải thích. 2. Ensure it is Help chrome, not LEFT `#actions` CRUD. 3. No orphan explain button in body. |
| **Pass criteria** | Help only via help control; not mixed as screen lệnh; no orphan Giải thích. |
| **Fail examples** | “Giải thích” as `nts-button` in `#actions` LEFT; lone Giải thích under table. |

---

## TC-L6 — Criteria not in action bar

| Field | Content |
|-------|---------|
| **Rule ID** | R-L6 |
| **Name** | Criteria/filter outside `#actions` |
| **Applicable when** | Screen has date/kỳ/search/filter/file that changes dataset. Else N/A “no criteria”. |
| **Steps** | 1. List inputs that change dataset. 2. Verify none sit inside `#actions` flex. 3. Confirm criteria strip in contents. |
| **Pass criteria** | `#actions` = buttons/links only; criteria in contents strip. |
| **Fail examples** | `nts-date-picker` in `#functions-area`; search combo between Save and Export. |

---

## TC-D1 — One screen title only

| Field | Content |
|-------|---------|
| **Rule ID** | R-D1 |
| **Name** | Single screen title (shell/pg) |
| **Applicable when** | Always. |
| **Steps** | 1. Note shell/page title. 2. Scan content H1/H2 / bold titles. 3. Flag same string or same meaning. |
| **Pass criteria** | Exactly one screen title; content does not repeat it. |
| **Fail examples** | Shell “Dòng tiền” + H1 “Dòng tiền”; H2 restating page name. |

---

## TC-D2 — Region headings = job name

| Field | Content |
|-------|---------|
| **Rule ID** | R-D2 |
| **Name** | Region headings name the job |
| **Applicable when** | Screen has region/section headings (master, detail, tabs panels). Pure dialog with no regions: may N/A. |
| **Steps** | 1. List region headings. 2. Check each names the region job, not the page title. |
| **Pass criteria** | Headings like “Danh sách” / “Chi tiết” / job labels; not duplicate page title. |
| **Fail examples** | Detail panel titled with full screen name again. |

---

## TC-D3 — No duplicate same-action controls

| Field | Content |
|-------|---------|
| **Rule ID** | R-D3 |
| **Name** | Unique action per intent |
| **Applicable when** | Screen has ≥1 command control. |
| **Steps** | 1. Inventory actions (Save, Delete, Export, nav). 2. Group by intent. 3. Fail if ≥2 controls same intent without IA reason. |
| **Pass criteria** | One control per action intent (or justified pair, e.g. toolbar + row — documented). |
| **Fail examples** | Two Save buttons (bar + footer); twin Export. |

---

## TC-D4 — Audit duplicate text

| Field | Content |
|-------|---------|
| **Rule ID** | R-D4 |
| **Name** | Duplicate text audit |
| **Applicable when** | Always. |
| **Steps** | 1. Collect visible labels/empty/hints. 2. Flag near-duplicate strings that blur hierarchy. |
| **Pass criteria** | No confusing duplicate copy; empty/hint text distinct from titles. |
| **Fail examples** | Empty state repeats page title; two identical “Không có dữ liệu” stacked. |

---

## TC-B1 — Button inventory

| Field | Content |
|-------|---------|
| **Rule ID** | R-B1 |
| **Name** | Inventory all commands |
| **Applicable when** | Always (document “none” if hub with only links). |
| **Steps** | 1. List every button/link command. 2. Note region + intent. 3. Keep inventory for B2–B5. |
| **Pass criteria** | Complete inventory exists (matrix note / uk-design / audit). |
| **Fail examples** | Missed body orphan; inventory omitted. |

---

## TC-B2 — Screen cmds → functions-area

| Field | Content |
|-------|---------|
| **Rule ID** | R-B2 |
| **Name** | Screen commands in functions-area |
| **Applicable when** | Screen-level commands exist. |
| **Steps** | 1. From B1 inventory, tag screen-level vs detail/row. 2. Verify screen-level in `#functions-area`. |
| **Pass criteria** | All screen-level cmds in `#functions-area`. |
| **Fail examples** | Screen Export only under table chrome outside bar. |

---

## TC-B3 — No orphan buttons

| Field | Content |
|-------|---------|
| **Rule ID** | R-B3 |
| **Name** | No orphan screen buttons |
| **Applicable when** | Always when buttons exist. |
| **Steps** | 1. Scan body/panels for CRUD/nav that belong in bar. 2. Confirm detail-only actions stay in detail (OK). |
| **Pass criteria** | No orphan screen-level buttons in body. |
| **Fail examples** | Floating Save under form outside `#actions`. |

---

## TC-B4 — Tabs in tab bar

| Field | Content |
|-------|---------|
| **Rule ID** | R-B4 |
| **Name** | Tab switches only in tab bar |
| **Applicable when** | Screen has multiple views/tabs. Else N/A “no tabs”. |
| **Steps** | 1. Find view switchers. 2. Confirm `nts-tab-panel` (or catalog tab bar). 3. Fail button-chip tabs. |
| **Pass criteria** | Tabs only in tab bar component. |
| **Fail examples** | Three `nts-button` acting as tabs above content. |

---

## TC-B5 — Zero misplacement + wizard footer

| Field | Content |
|-------|---------|
| **Rule ID** | R-B5 |
| **Name** | Zero misplacement after fix; wizard Prev/Next in footer |
| **Applicable when** | Always for placement audit; wizard screens must verify footer. |
| **Steps** | 1. Re-check B2–B4. 2. If wizard: Prev/Next only in wizard footer. 3. Confirm no leftover orphans. |
| **Pass criteria** | Zero misplaced screen cmds; wizard nav in footer only. |
| **Fail examples** | Prev/Next in `#actions`; residual orphan after “fix”. |

---

## TC-C1 — Criteria horizontal + wrap

| Field | Content |
|-------|---------|
| **Rule ID** | R-C1 |
| **Name** | Criteria strip horizontal wrap |
| **Applicable when** | Criteria/search strip present. Else N/A. |
| **Steps** | 1. Locate strip. 2. Check flex/row + wrap. 3. Resize narrow viewport. |
| **Pass criteria** | Fields lay out horizontally and wrap cleanly. |
| **Fail examples** | One field per full-width row without wrap group; vertical stack of 8 filters. |

---

## TC-C2 — Form-row vertical gap 10px

| Field | Content |
|-------|---------|
| **Rule ID** | R-C2 |
| **Name** | Form-row gap 10px |
| **Applicable when** | Form rows / label|input stacks present. Else N/A. |
| **Steps** | 1. Measure gap between consecutive `.uk-app-form-row` (or equiv). 2. Confirm ~10px token. |
| **Pass criteria** | Vertical gap between form rows is 10px. |
| **Fail examples** | 0px / 24px ad-hoc; margin collapse to flush rows. |

---

## TC-C3 — Field width / gaps

| Field | Content |
|-------|---------|
| **Rule ID** | R-C3 |
| **Name** | Field width and gaps |
| **Applicable when** | Forms or criteria fields present. |
| **Steps** | 1. Check label|input proportions. 2. Check horizontal gaps vs tokens. 3. Fail equal-stretch destroying grammar. |
| **Pass criteria** | Widths/gaps follow UK form grammar tokens. |
| **Fail examples** | All inputs `width:100%` in a row; gaps overridden with `!important`. |

---

## TC-C4 — Note full-width under strip

| Field | Content |
|-------|---------|
| **Rule ID** | R-C4 |
| **Name** | Note full width under criteria |
| **Applicable when** | Note/hint under criteria strip. Else N/A “no note”. |
| **Steps** | 1. Find note under strip. 2. Confirm full width of strip host, not one cell. |
| **Pass criteria** | Note spans full width under criteria. |
| **Fail examples** | Note squeezed into last field column. |

---

## TC-T1 — Desk min 10 body rows

| Field | Content |
|-------|---------|
| **Rule ID** | R-T1 |
| **Name** | Minimum 10 visible body rows |
| **Applicable when** | Desk/list/grid present. Else N/A “no table/grid”. |
| **Steps** | 1. Open desk at default height. 2. Count visible body rows. |
| **Pass criteria** | ≥10 body rows visible (or grid height sized for ≥10). |
| **Fail examples** | Grid shows 4 rows with large empty chrome below. |

---

## TC-T2 — V-scroll if >10

| Field | Content |
|-------|---------|
| **Rule ID** | R-T2 |
| **Name** | Vertical scroll inside grid when >10 |
| **Applicable when** | Table/grid present. |
| **Steps** | 1. Load/simulate >10 rows. 2. Confirm scroll inside grid, not whole page only. |
| **Pass criteria** | Body scrolls inside grid when rows exceed viewport (≥10). |
| **Fail examples** | Page grows indefinitely; grid never scrolls. |

---

## TC-T3 — Column widths by content

| Field | Content |
|-------|---------|
| **Rule ID** | R-T3 |
| **Name** | Column widths by content not 1/N |
| **Applicable when** | Table/grid with ≥2 columns. |
| **Steps** | 1. Inspect column defs/widths. 2. Fail equal `1/N` for mixed code/name/amount. |
| **Pass criteria** | Widths reflect content type (narrow code, wider name, amount fit). |
| **Fail examples** | All columns `flex:1` equal; amount truncated while code wastes space. |

---

## TC-T4 — W×H fit host

| Field | Content |
|-------|---------|
| **Rule ID** | R-T4 |
| **Name** | Grid fits host W×H |
| **Applicable when** | Table/grid present. |
| **Steps** | 1. Check grid fills host panel. 2. No letterbox / clipped headers. |
| **Pass criteria** | Grid width/height fit host; chrome usable. |
| **Fail examples** | Grid half-width centered; clipped last column without H-scroll. |

---

## TC-T5 — H-scroll in grid

| Field | Content |
|-------|---------|
| **Rule ID** | R-T5 |
| **Name** | Horizontal scroll inside grid |
| **Applicable when** | Table/grid present (esp. many columns). |
| **Steps** | 1. Narrow host or many columns. 2. Confirm H-scroll on grid viewport. |
| **Pass criteria** | Overflow scrolls horizontally inside grid, not whole app shell. |
| **Fail examples** | Body page scrolls sideways; grid clips with no scroll. |

---

## TC-T6 — nts-t-grid + number format

| Field | Content |
|-------|---------|
| **Rule ID** | R-T6 |
| **Name** | Catalog grid + number format |
| **Applicable when** | Tabular data (prefer grid). ADR HTML matrix: document allowlist. |
| **Steps** | 1. Confirm `nts-t-grid` unless ADR. 2. Check numeric columns format. |
| **Pass criteria** | Catalog grid used (or ADR); numbers formatted per catalog. |
| **Fail examples** | Card list replacing desk grid; raw unformatted floats. |

---

## TC-H1 — Chart height ≥320 or Modal

| Field | Content |
|-------|---------|
| **Rule ID** | R-H1 |
| **Name** | Chart height floor or Modal |
| **Applicable when** | Chart present. Else N/A “no chart”. |
| **Steps** | 1. Find chart host. 2. Measure height or confirm Modal presentation. |
| **Pass criteria** | Host ≥320px **or** chart opens in Modal. |
| **Fail examples** | Inline chart 180px tall; squeezed sparkline as main chart. |

---

## TC-H2 — A+chart → Modal

| Field | Content |
|-------|---------|
| **Rule ID** | R-H2 |
| **Name** | Pattern A chart in Modal |
| **Applicable when** | Pattern A (or A+tabs) with chart. Else N/A. |
| **Steps** | 1. Confirm pattern A family. 2. Chart via table chrome button → Modal with same data. |
| **Pass criteria** | Chart in Modal, not default side pair. |
| **Fail examples** | A screen with permanent 50\|50 pair; chart always visible beside table without Modal. |

---

## TC-H3 — No chart in form-row value

| Field | Content |
|-------|---------|
| **Rule ID** | R-H3 |
| **Name** | Chart not in form-row value |
| **Applicable when** | Chart or form present (always check if either). N/A only if neither chart nor form-row value embedding possible — prefer apply when chart exists. |
| **Steps** | 1. Scan form-row value cells. 2. Fail if chart/widget embedded there. |
| **Pass criteria** | No chart inside form-row value. |
| **Fail examples** | Sparkline inside label\|input value cell. |

---

## TC-H4 — Pair only if J justified

| Field | Content |
|-------|---------|
| **Rule ID** | R-H4 |
| **Name** | Pair layout only with J justification |
| **Applicable when** | Table‖Chart pair or `app-pair-layout` present; or Pattern J claimed. Screens without pair: N/A “no pair”. |
| **Steps** | 1. Detect pair. 2. Require IA justification as Pattern J. 3. Else expect Modal. |
| **Pass criteria** | Pair only when J justified; otherwise Modal/single. |
| **Fail examples** | Unjustified pair on A list; pair leftover after Modal migration. |

---

## TC-M1 — MD gap 20px

| Field | Content |
|-------|---------|
| **Rule ID** | R-M1 |
| **Name** | Master–detail gap 20px |
| **Applicable when** | Master–detail / Pattern B/C (`app-master-detail`). Else N/A “no master-detail”. |
| **Steps** | 1. Confirm MD layout. 2. Measure gap between panes = 20px. |
| **Pass criteria** | Gap between master and detail is 20px. |
| **Fail examples** | 0px flush panes; 40px ad-hoc. |

---

## TC-M2 — Wizard 1 step = 1 panel

| Field | Content |
|-------|---------|
| **Rule ID** | R-M2 |
| **Name** | One wizard step per panel |
| **Applicable when** | Wizard / Pattern H / step state. Else N/A “no wizard”. |
| **Steps** | 1. Map steps to panels. 2. Confirm one active panel per step (v-show/v-if sync). |
| **Pass criteria** | 1 step ↔ 1 panel; no fake multi-panel stack without step sync. |
| **Fail examples** | All steps visible; `hidden` class leftovers not tied to step. |

---

## TC-M3 — Wizard Prev/Next sync

| Field | Content |
|-------|---------|
| **Rule ID** | R-M3 |
| **Name** | Prev/Next sync with step |
| **Applicable when** | Wizard present. Else N/A “no wizard”. |
| **Steps** | 1. Walk steps with Prev/Next. 2. Check enable/disable and panel sync. |
| **Pass criteria** | Prev/Next correctly bound to step index/boundaries. |
| **Fail examples** | Next on last step still enabled without finish; panel out of sync. |

---

## TC-M4 — ≥2 SoT jobs → separate tabs

| Field | Content |
|-------|---------|
| **Rule ID** | R-M4 |
| **Name** | Separate tabs per SoT job; filter entity |
| **Applicable when** | Screen hosts ≥2 SoT jobs/entities in one chrome, or claims tabs for multi-job. Single-job: N/A unless tabs misused. |
| **Steps** | 1. Identify SoT jobs. 2. If ≥2, require separate tabs. 3. Each tab filters only that entity. |
| **Pass criteria** | Multi-job → tabs; tab content scoped to that entity only. |
| **Fail examples** | Two jobs mixed in one table; tab shows unfiltered other entity. |

---

## TC-E1 — Help popup size

| Field | Content |
|-------|---------|
| **Rule ID** | R-E1 |
| **Name** | Help popup wider/shorter |
| **Applicable when** | Help popup / `nts-help-button` content. Else N/A “no help popup”. |
| **Steps** | 1. Open Help. 2. Measure width vs height. 3. Width in min 280–320 … max 360–420 band. |
| **Pass criteria** | Popup wider than tall; width within 280–320 min floor and 360–420 max cap guidance. |
| **Fail examples** | Tall narrow 200×480 popup; full-page help overlay. |

---

## Index

| Family | TC ids | Count |
|--------|--------|------:|
| R-P | TC-P1…P3 | 3 |
| R-L | TC-L1…L6 | 6 |
| R-D | TC-D1…D4 | 4 |
| R-B | TC-B1…B5 | 5 |
| R-C | TC-C1…C4 | 4 |
| R-T | TC-T1…T6 | 6 |
| R-H | TC-H1…H4 | 4 |
| R-M | TC-M1…M4 | 4 |
| R-E | TC-E1 | 1 |
| **Total** | | **37** |
