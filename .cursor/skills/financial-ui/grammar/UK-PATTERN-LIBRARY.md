# UK Pattern Library

> Patterns extracted from **multiple** UK screens. Each pattern states constants, variables, conditions, and Financial application.  
> Evidence base: `UK-SCREEN-INVENTORY.md`.

---

## P-UK-001 — Action Bar Above Content

**Evidence:** `#functions-area` in ~404 screens (CMM001, CPS001, CAS001, CPS016, CMM011, CMF001, …).

**Constants:** Primary/secondary/destructive actions sit in a dedicated strip **above** `#contents-area`. Proceed = positive class; danger = delete.

**Variables:** Number of buttons; goback/goout links; print/export; license warnings.

**Condition:** Any Main that mutates data or jumps workflows.

**Principle:** Actions are **page-level**, not buried inside detail panels or random corners.

**Financial:** Register/save, export, open SET, group navigation links → `#actions` / action region first — never scatter.

**Anti-pattern:** Save inside a card footer while Export floats top-right and Delete sits under a table.

---

## P-UK-002 — Persistent Selection ↔ Expanding Detail

**Evidence:** CMM001, CAS001, CPS001, CPS016, CMM011, ≥66 `fixed-flex-layout`, ≥57 `bg-green caret-right`.

**Constants:**

- Selection remains visible after pick.  
- Detail updates in place.  
- Selection region width constrained; detail expands.  
- Visual cue that left is “rail” (green caret / panel).

**Variables:** List vs tree; absolute px; optional history strip above selection.

**Condition:** High-frequency move across many records of same type.

**Principle:** Selection is **context**, detail is **workspace**. Context must stay cheap to re-access.

**Financial:** Account ranking ↔ account detail; bank list ↔ cash position; scenario ↔ assumptions.

**Anti-pattern:** Full-page replace on every row click with no retained list; or giant empty detail waiting for click.

---

## P-UK-003 — Search Bound to Its List

**Evidence:** `ntsSearchBox` ~78; always wired with `comId` / `targetKey` / `items` / `selected` to a grid (CMM001, CAS001, CPS016).

**Constants:** Search sits **with** the selection region, immediately above or beside the list it filters.

**Principle:** FILTER ↔ RESULT is one spatial unit (matches Financial REL-005).

**Financial:** Account search above account table — not a global filter orphaned from results.

**Anti-pattern:** Global filter bar disconnected from the table it claims to control.

---

## P-UK-004 — Grid as Selection Instrument

**Evidence:** `ntsGridList` ~141; typical `rows: 10` viewport with scroll for more.

**Constants:** Row identity columns first; selection value drives `with:` / detail binding; finite visible rows (not infinite blank body).

**Principle:** Table is an **interaction workspace for choosing and comparing rows**, not a decorative dump.

**Financial:** Rank accounts by balance/risk; select one for detail. Height follows meaningful workspace, not leftover viewport fill.

**Anti-pattern:** 500px empty table body for 4 rows; 20 useless columns at equal weight.

---

## P-UK-005 — Tabs = Attribute Groups of Current Entity

**Evidence:** CMM001 vertical `ntsTabPanel` (tax, address, payroll…); CPS001 layout vs category modes.

**Constants:** Tabs switch **facets of the selected record**, not the record itself.

**Condition:** One entity has many attribute groups that would overload a single scroll form.

**Principle:** Progressive disclosure **within** detail after selection is stable.

**Financial:** Account detail tabs: Overview / Transactions / Limits — **not** one tab per bank.

**Anti-pattern:** Tab-per-entity (CF-001 historical failure).

---

## P-UK-006 — Label ‖ Field Form Rhythm

**Evidence:** CMM001 / CAS001 form tables: fixed label column (~130–180px) + field column; required via `ntsFormLabel`; field widths sized to content (code 50px, name 360px…).

**Constants:** Horizontal label-field alignment; content-sized inputs; grouped related fields.

**Principle:** Form width follows **data semantics**, not viewport stretch.

**Financial:** Account code / currency / amount fields stay narrow; narrative memo may widen.

**Anti-pattern:** Four short fields stretched to 100% page width.

---

## P-UK-007 — Dialog for Sub-Tasks

**Evidence:** CMM001 `openEDialog`; CPS016 `openDialogCps017`; letter folders; `dialogSize` in CPS016.

**Constants:** Sub-configuration / pickers open modal; Main selection preserved underneath.

**Principle:** Do not inflate Main with rare secondary workflows.

**Financial:** SET screens, pickers, confirm-destroy → modal or separate SET route with back-link.

---

## P-UK-008 — Hub of Large Task Buttons (rare, intentional)

**Evidence:** CMF001 — large buttons for exclusive modes (execute vs configure).

**Condition:** User must **choose a workflow branch** before data work.

**Principle:** Mode selection ≠ dashboard of metrics.

**Financial:** Group landing only if journeys diverge; prefer menu/family nav over KPI wall.

**Anti-pattern:** Hub of decorative cards that do not start tasks.

---

## P-UK-009 — History / Period Context Above Selection

**Evidence:** CMM011 history date range + config button above workplace tree.

**Constants:** Temporal/version context sits **before** the selectable hierarchy.

**Financial:** As-of date / closing period above position table.

---

## P-UK-010 — Nested Master Rails (advanced)

**Evidence:** CPS017 nested `fixed-flex-layout` (outer list → inner list → detail).

**Condition:** Two-level selection dependency (category → item → fields).

**Principle:** Each selection level stays subordinate to the next workspace; do not flatten into equal columns.

**Financial:** Bank → Account → Transaction detail (only if frequency justifies persistence).

---

## P-UK-011 — Charts Are Not Default

**Evidence:** Near-zero chart usage in com.web `view/**/*.xhtml` sample vs hundreds of grids/forms.

**Principle:** Chart only when it answers a **business pattern question** that rows cannot.

**Financial:** Default table-first for cash ranking; chart under progressive disclosure.

**Anti-pattern:** Chart because “finance looks analytical”.

---

## Pattern decision index

| User need | Pattern |
|-----------|---------|
| Maintain many similar records | P-UK-002 + P-UK-003 + P-UK-004 |
| Many attribute groups on one record | P-UK-005 + P-UK-006 |
| Rare side workflow | P-UK-007 |
| Choose exclusive workflow | P-UK-008 |
| Versioned org structure | P-UK-009 |
| Hierarchical pick | P-UK-010 |
| Trend recognition | Only if justified — else P-UK-011 remove |
