# TEMPLATE — Component Interaction Review Matrix

> **Dùng cho:** mỗi màn hình, điền vào `.claude/screens/SCREEN_MASTER/review/screens/{SCREEN_ID}.md`.
> **Phạm vi:** **chỉ những component thực sự xuất hiện trên màn hình này.** Một component
> không có trong màn thì không có dòng ở đây. Một component có trong màn mà không có
> dòng ở đây → review **chưa hoàn tất**.
>
> **Phân loại theo 4 nhóm** (A Button/Actions · B Input/Selection · C Data Presentation ·
> D Overlay/Secondary). Không bỏ nhóm nào có dòng.
>
> **Nguồn hành vi component:** `s7/12-component-interaction-behavior.md` ·
> `s7/15-component-selection-matrix.md` · `LAW.md`.
> Ma trận này **không** định nghĩa lại hành vi primitive — nó phán xử **màn hình này
> dùng primitive đó đúng không**.

---

## A. Button & Action

| # | Component / Action | Type | Needed? | Placement | Size & presentation | Naming | Clarity | States complete | Redundant / missing | Better alternative | Design-system consistent | Behaviour verified | Verdict | Finding ID |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| A1 | | Add/Create | | | | | | | | | | | | | |
| A2 | | Edit | | | | | | | | | | | | | |
| A3 | | Delete | | | | | | | | | | | | | |
| A4 | | Save | | | | | | | | | | | | | |
| A5 | | Cancel | | | | | | | | | | | | | | |
| A6 | | Confirm | | | | | | | | | | | | | | | |
| A7 | | Apply | | | | | | | | | | | | | | | | |
| A8 | | Reset | | | | | | | | | | | | | | | | | |
| A9 | | Refresh | | | | | | | | | | | | | | | | | |
| A10 | | Export | | | | | | | | | | | | | | | | |
| A11 | | Import | | | | | | | | | | | | | | | | |
| A12 | | Navigation | | | | | | | | | | | | | | | |
| A13 | | Contextual action | | | | | | | | | | | | | | | |

## B. Input & Selection

| # | Component | Type | Needed? | Placement | Size & presentation | Naming | Clarity | States complete | Redundant / missing | Better alternative | Design-system consistent | Behaviour verified | Verdict | Finding ID |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| B1 | | Input | | | | | | | | | | | | | |
| B2 | | Textarea | | | | | | | | | | | | | | |
| B3 | | Combobox | | | | | | | | | | | | | | |
| B4 | | Select | | | | | | | | | | | | | | |
| B5 | | Multi-select | | | | | | | | | | | | | |
| B6 | | Dropdown | | | | | | | | | | | | | | | |
| B7 | | Searchable dropdown | | | | | | | | | | | | | | | |
| B8 | | Date picker | | | | | | | | | | | | | | |
| B9 | | Range picker | | | | | | | | | | | | | | |
| B10 | | Checkbox | | | | | | | | | | | | | |
| B11 | | Radio | | | | | | | | | | | | | | |
| B12 | | Switch | | | | | | | | | | | | | | | |

## C. Data Presentation

| # | Component | Type | Needed? | Placement | Size & presentation | Naming | Clarity | States complete | Redundant / missing | Better alternative | Design-system consistent | Behaviour verified | Verdict | Finding ID |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| C1 | | Table | | | | | | | | | | | | | |
| C2 | | Financial table | | | | | | | | | | | | | |
| C3 | | Ledger | | | | | | | | | | | | | | |
| C4 | | Matrix | | | | | | | | | | | | | |
| C5 | | Chart | | | | | | | | | | | | | | |
| C6 | | KPI | | | | | | | | | | | | | | |
| C7 | | Summary | | | | | | | | | | | | | | |
| C8 | | Pagination | | | | | | | | | | | | | | |
| C9 | | Sorting | | | | | | | | | | | | | |
| C10 | | Filtering | | | | | | | | | | | | | | |
| C11 | | Column configuration | | | | | | | | | | | | | | |

## D. Overlay & Secondary

| # | Component | Type | Needed? | Placement | Size & presentation | Naming | Clarity | States complete | Redundant / missing | Better alternative | Design-system consistent | Behaviour verified | Verdict | Finding ID |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| D1 | | Modal | | | | | | | | | | | | | |
| D2 | | Nested modal | | | | | | | | | | | | | | |
| D3 | | Confirmation dialog | | | | | | | | | | | | | | | |
| D4 | | Popover | | | | | | | | | | | | | | | | |
| D5 | | Tooltip | | | | | | | | | | | | | | | |
| D6 | | Context menu | | | | | | | | | | | | | | | | | |
| D7 | | Setting menu | | | | | | | | | | | | | | | | |
| D8 | | Drawer | | | | | | | | | | | | | | | | | |
| D9 | | Accordion | | | | | | | | | | | | | | | | | |
| D10 | | Tab | | | | | | | | | | | | | | | | |
| D11 | | Filter panel | | | | | | | | | | | | | | | |

---

## Coverage declaration (bắt buộc)

| Declaration | Value |
|---|---|
| Component types present in the prototype (enumerated by reading the template) | |
| Component types present in the SPEC (enumerated from §4 slot sheet + §5) | |
| **Present in one but not the other** (spec/code drift — list) | |
| Rows filled | __ / __ |
| Rows with `Verdict = FAIL` | __ |
| Rows with `Behaviour verified = NO` | __ (→ each becomes a `FUNCTIONAL_PASS` blocker) |
