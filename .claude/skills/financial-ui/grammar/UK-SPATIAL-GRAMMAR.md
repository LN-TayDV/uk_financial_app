# UK Spatial Grammar

> Relational space rules reverse-engineered from UK. Prefer **relationships** over pixel dogma.  
> Pixel values below are **implementation parameters** observed in UK CSS — cite as evidence of proportion, not as Financial hard codes.

---

## S-UK-000 — Shell zones

```text
┌─────────────────────────────────────────────┐
│ #functions-area   (fixed action strip)      │  height ~50px class of screens
├─────────────────────────────────────────────┤
│ #contents-area                              │
│   ┌──────────────┬────────────────────────┐ │
│   │ SELECTION    │ DETAIL / WORKSPACE     │ │
│   │ (constrained)│ (expands)              │ │
│   └──────────────┴────────────────────────┘ │
└─────────────────────────────────────────────┘
```

**Rule:** Action strip is vertically **before** work. Work splits horizontally when selection↔detail is coupled.

---

## S-UK-001 — Selection subordinate to workspace

**RULE:** When selection and detail are tightly coupled,  
`width(selection) < width(detail)` and `role(selection)=CONTEXT`, `role(detail)=PRIMARY workspace`.

**Evidence:**

| Screen | Selection | Detail |
|--------|-----------|--------|
| CAS001 | `#content-left` **310px** | `#content-right` **850px** |
| CPS001 | `.left-area` **280px** | `.right-area` **870px** |
| CMM001 | left rail + search 260px field; left height ~500px content | right form + tabs expand |
| CPS016 | search/grid width **300px** | right `with: selectedItem` |

**WHY:** User glances left to retain place; spends time right editing/inspecting.

**WHEN NOT:** Pure list/report with no persistent detail — then table may own full width.

**ANTI:** 50/50 vanity split; or 20% list + 80% blank detail.

**FINANCIAL:** Account list rail vs cash/forecast detail canvas.

---

## S-UK-002 — Stable selection, flexible detail

**RULE:** Selection region behaves as a **stable navigation context**; detail is the region allowed to grow with attribute complexity (tabs, nested tables).

**Evidence:** Left `bg-green caret-right caret-background` across ~57 screens — persistent visual identity of the rail. Right hosts tab panels / auth tables / layout controls.

**SPATIAL:** Do not resize selection dramatically when detail content changes.

---

## S-UK-003 — Search lives inside selection unit

**RULE:** Search/filter for a list is spatially **inside** the selection column (or immediately attached), not in a distant page header unrelated to the list.

**Evidence:** CMM001 search inside `#ntsleft`; CAS001 search above `#A2_008` grid; CPS016 search in left flex column.

---

## S-UK-004 — Form label column shared alignment

**RULE:** Related fields share one label-column width (~130–180px observed) so the eye tracks a vertical rhythm.

**Evidence:** CMM001 `.th-col1` 150px; CAS001 `.fix-width-lable` min 130px.

**FINANCIAL:** One label strategy per form; do not mix label-top and label-left arbitrarily in the same section.

---

## S-UK-005 — Field width = data width

**RULE:** Input width encodes expected content length.

**Evidence:** CMM001 companyCode ~50px; companyName ~360px; companyNameKana ~450px; postal 70px; address ~180px.

**ANTI:** All inputs `width:100%` of a 1700px panel.

**Vue SoT (`NtsTextEditor`):**
- `constraint.maxLength` = **validate** length only — never treat as display width.
- Prop `width` = **UI** width (number px or CSS string); overrides auto.
- Auto from maxLength (legacy): `maxLength × 9px`, **capped** ~90–360px (không cho 160×9=1440).
- SET form tiers (align right edge of control column): code ~110px · token/combo/chỉ tiêu ~300px · tên ~340px · mô tả cùng cột (~340px).

---

## S-UK-006 — List viewport is finite

**RULE:** Visible list rows are capped (`rows: 10` common); overflow scrolls **inside** the list, not by inventing empty row space.

**Evidence:** CMM001 / CAS001 / CPS016 `rows: 10`.

**FINANCIAL:** Table height from data workspace need — not leftover stretch (SPACE-007).

---

## S-UK-007 — Min page width for composite MD

**RULE:** Composite MD screens declare a **minimum** working width so left+right do not crush (CPS001 `min-width: 1260–1280px`).

**FINANCIAL:** Prefer horizontal scroll / breakpoint redesign over crushing selection into unreadability. Do not fake “responsive” by stacking if task is simultaneous select+edit (see Responsive Grammar).

---

## S-UK-008 — Whitespace is structural, not filler

**RULE:** Gaps separate **action vs content**, **selection vs detail**, **field groups**. UK does not fill voids with KPI tiles.

**Evidence:** Dense forms + constrained rails; CMF001 uses large buttons as **tasks**, not metrics wallpaper.

---

## S-UK-009 — Nested rails deepen, don’t equalize

**RULE:** Nested MD (CPS017) keeps each left rail narrower / more contextual than its right child workspace.

**ANTI:** Three equal columns of competing content.

---

## Relational summary (export to Financial)

```text
selection_area  <  primary_working_area
detail_expands  >  navigation_stable
section_gap     >  field_gap
action_group    ≠  data_content   (different vertical band)
related_controls share horizontal alignment
filter          ⊏  result_list     (spatially contained)
```
