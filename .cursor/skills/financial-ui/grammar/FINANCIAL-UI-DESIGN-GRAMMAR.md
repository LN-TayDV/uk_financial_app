# FINANCIAL UI DESIGN GRAMMAR

> **DERIVED** narrative under `docs/ui-governance/FINAL-UI-CONSTITUTION.md`.  
> **Do not treat as competing SoT.** Prefer `docs/ui-grammar/*` for L2 topic grammar.  
> Kept for continuity / deep sections; on conflict, L0 → L1 → L2 win.

```text
UK SOURCE → OBSERVATION → PATTERN → GRAMMAR → FINANCIAL RULE → /fn-ui EXECUTE
```

**Not authority:** current screen DOM · existing CSS · vague UX slogans · cosmetic UK copy.

**Authority stack:** L1 User task → L2 UK grammar → L3 Financial semantics → L4 This file / SIMP-REL-SPACE → L5 U1 shell zoning → L6 Implementation.

---

## 0. How to use a rule

Every executable rule answers: **WHAT · WHEN · WHERE · WHY · HOW · WHEN NOT · ANTI · VALIDATION**.  
Canonical block:

```text
RULE-ID:
CATEGORY:
SOURCE:
EVIDENCE:
USER-PROBLEM:
RULE:
WHEN-TO-USE:
WHEN-NOT-TO-USE:
SPATIAL-CONSTRAINT:
INTERACTION-CONSTRAINT:
FINANCIAL-APPLICATION:
ANTI-PATTERN:
VALIDATION:
```

---

## 1. Global Layout Grammar

```text
PAGE = ACTION_STRIP + WORK_REGION
WORK_REGION = (optional CONTEXT_STRIP) + PRIMARY_ANCHOR + (optional SUPPORT) + (optional DETAIL)
```

- Exactly **one** PRIMARY visual anchor (table | form | detail canvas | summary — not all).  
- Action strip is page-level (UK `#functions-area` ↔ Financial `#actions`).  
- No leftover stretch. Whitespace separates roles.

---

## 2. Page Grammar

Classify each screen (UK T-codes ∪ Financial S-types): pick **one primary**.

Then:

```text
DESIGN FROM ZERO using task + pattern
COMPARE to current (INPUT only)
REBUILD
```

---

## 3. Navigation Grammar

- Nav follows **user journey / family**, not package folders.  
- Group shares interaction model (selection, tables, actions).  
- Cross-links for adjacent families; do not duplicate full screens.

---

## 4. Action Grammar

```text
RULE-ID: FUI-ACT-001
CATEGORY: Action
SOURCE: UK P-UK-001
EVIDENCE: #functions-area ~404 screens; proceed/danger classes
USER-PROBLEM: Users cannot find or trust primary operations
RULE: Place primary/secondary/destructive/utility actions in one page-level action region above the work region; visual weight proceed > utility > danger separated
WHEN-TO-USE: Any mutating or exporting Main
WHEN-NOT-TO-USE: Read-only embedded widget with no page actions
SPATIAL-CONSTRAINT: Action band vertically before content; do not scatter
INTERACTION-CONSTRAINT: Enable states reflect selection/mode
FINANCIAL-APPLICATION: Save forecast, export B03, open SET, delete account
ANTI-PATTERN: Save in card footer + export floating + delete under table
VALIDATION: User finds primary action in <2s without scanning whole page
```

Ordering: **Primary (proceed) → Secondary → Utility (export) → Navigation links → Destructive (danger)**.

---

## 5. Search Grammar

```text
RULE-ID: FUI-SRCH-001
CATEGORY: Search
SOURCE: UK P-UK-003
EVIDENCE: ntsSearchBox bound to grids ~78
USER-PROBLEM: Cannot locate record in long lists
RULE: Bind search to the list it filters; place search inside the selection unit
WHEN-TO-USE: Selectable lists with more rows than one viewport
WHEN-NOT-TO-USE: Lists of ≤5 static options
SPATIAL-CONSTRAINT: Search ⊏ selection column / result unit
INTERACTION-CONSTRAINT: Query updates same list; selection key stable
FINANCIAL-APPLICATION: Account / bank / counterparty search
ANTI-PATTERN: Orphan global filter
VALIDATION: Typing filters visible results without leaving selection region
```

---

## 6. Filter Grammar

Filters that control a result sit **before/above** that result (REL-005).  
Clear/reset near filters. Result count near results.  
Do not stack 8 filters if 2 decide 95% of cases — progressive disclosure.

---

## 7. List Grammar

Lists are **selection instruments** (P-UK-004).  
Show identity columns; communicate selected row; finite viewport + inner scroll.

---

## 8. Table Grammar

```text
RULE-ID: FUI-TBL-001
CATEGORY: Table
SOURCE: UK grid practice + Financial table constitution
EVIDENCE: ntsGridList ~141; rows:10 common
USER-PROBLEM: Need row-wise compare / select / act
RULE: Use a table when the job is compare or select among records; primary columns first; height from workspace need not leftover fill
WHEN-TO-USE: Ranking, journals, positions, line items
WHEN-NOT-TO-USE: Single-record inspect (use form/detail); pure trend (consider chart)
SPATIAL-CONSTRAINT: Table may be PRIMARY anchor; avoid empty giant body
INTERACTION-CONSTRAINT: If selection drives detail, bind clearly
FINANCIAL-APPLICATION: Cash position by account; AP/AR aging lines
ANTI-PATTERN: Excel dump of all fields; decorative table with one column
VALIDATION: User states what a row means and what happens on select
```

---

## 9. Master–Detail Grammar

```text
RULE-ID: UK-MD-001
CATEGORY: Master / Detail
SOURCE: UK view analysis
EVIDENCE: CMM001,CAS001,CPS001,CPS016,CMM011; fixed-flex ~66; caret rail ~57
USER-PROBLEM: Frequent move across records needing retained context
RULE: When record selection and detail inspection/edit are tightly coupled, keep selection spatially adjacent and persistently visible beside the detail workspace; selection width subordinate to detail
WHEN-TO-USE: High-frequency row↔detail navigation
WHEN-NOT-TO-USE: Detail is an independent multi-step workflow (use navigate/modal)
SPATIAL-CONSTRAINT: selection_area < primary_working_area; selection stable
INTERACTION-CONSTRAINT: Select updates detail immediately
FINANCIAL-APPLICATION: Account list → account financial detail
ANTI-PATTERN: Tiny list + oversized unexplained blank detail; full-page replace each click
VALIDATION: User identifies selected record and matching detail without searching
```

---

## 10. Table–Detail Grammar

Same as UK-MD-001 with table as selection instrument.  
Detail may be beside (default for frequency) or below (when table needs full width and detail is short).  
**Choose by interaction cost**, not fashion.

---

## 11. Table–Chart Grammar

```text
RULE-ID: FUI-CHART-001
CATEGORY: Table / Chart
SOURCE: UK P-UK-011 + Financial semantics
EVIDENCE: Charts near-absent in UK com.web masters
USER-PROBLEM: Pattern/trend hard to see in rows alone
RULE: Add chart only if it answers a named business question; prefer SUPPORTING role under/near table; default REMOVE
WHEN-TO-USE: Trend, composition, variance pattern recognition
WHEN-NOT-TO-USE: No clear question; vanity analytics
SPATIAL-CONSTRAINT: Chart must not outrank table if table is primary job
INTERACTION-CONSTRAINT: Selection may filter chart or vice versa — declare direction
FINANCIAL-APPLICATION: Cash balance trend beside position table (progressive)
ANTI-PATTERN: Chart-first finance screens
VALIDATION: Remove chart — if job still complete for primary task, chart was optional (disclose)
```

Decision:

```text
Does the chart answer a business question?
  NO → REMOVE CHART
  YES → Is job row-compare?
          YES → TABLE primary, CHART supporting
          NO  → CHART may be primary only if overview decision
```

---

## 12. Summary Grammar

Summary/KPI only if it **changes a decision** before reading rows (SIMP-003).  
Place **above** table when it scopes attention; never a wall of 8+ equal KPIs.  
UK evidence: sparse — treat as Financial-only privilege with high bar.

---

## 13. Form Grammar

- Label column aligned (S-UK-004).  
- Field width = data width (S-UK-005).  
- Group by user meaning, not DTO order (SPACE-010).  
- Required indication consistent.  
- Validation near field.  
- Short forms: content width (≠ page stretch).

---

## 14. Modal Grammar

Sub-tasks / pickers / SET → modal or routed SET with back-link (P-UK-007).  
Preserve parent selection.  
Do not modal the primary job.

---

## 15. History Grammar

Period / as-of / version context **above** the selection it constrains (P-UK-009 / CMM011).

---

## 16. Empty State Grammar

Communicate state compactly inside the role region (list empty / no selection / no result).  
**ANTI:** Huge white void + tiny text; KPI wallpaper.

---

## 17. Error State Grammar

Field errors near fields; blocking errors before proceed enable (UK `errors.isEmpty` gating).  
Do not only toast if field-level fix is needed.

---

## 18. Responsive Grammar

Composite MD may require min width (S-UK-007).  
If viewport too narrow: redesign to sequential select-then-detail — do not crush both.  
Mobile is not an excuse to keep a broken desktop dump.

---

## 19. Spacing Grammar

```text
section_gap > field_gap
action_band separated from data
related controls share alignment
unrelated blocks separated
```

No decorative multi-shadow card stacks.

---

## 20. Width Grammar

```text
selection < detail   (when coupled)
form fields content-sized
page may be wide for grid-primary mains (project `10`)
inner columns still intentional
```

**Forbidden as law:** `left = 300px` without relational reason.  
**Allowed as parameter:** start from UK-like ~280–350px selection when MD applies, then justify.

---

## 21. Alignment Grammar

One alignment strategy per region.  
Numeric columns right-aligned for money.  
Labels share column edge.

---

## 22. Density Grammar

Goal: **maximum useful information, minimum unnecessary cognitive load**.  
Detect overload: competing anchors, redundant nav, needless cards, duplicate filters.  
C4 → redesign IA (SIMP), do not polish.

---

## 23. Visual Hierarchy Grammar

Match task hierarchy: PRIMARY > SECONDARY > UTILITY > DESTRUCTIVE.  
One anchor. Tabs only for facets of current entity (P-UK-005).

---

## 24. Interaction Grammar

Follow I-UK-001 flow.  
Selection updates detail.  
Mode (new/edit) reflected in enables.  
≥2 review cycles on `/fn-ui`.

---

## 25. Financial Information Grammar

UK gives **spatial/interaction** foundation. Financial adds semantics:

| Concept | UI implication |
|---------|----------------|
| Monetary importance | Emphasize amount columns; careful color for risk |
| Time range | Context strip / history above results |
| Balance / cash / variance | Table primary; chart only for trend question |
| Account / transaction | MD or drill — not tab-per-account |
| Forecast / scenario | Clear mode; assumptions in detail/SET |
| Risk / decision | Decision + evidence near action |

```text
UK spatial grammar + Financial semantics = Financial screens
≠ UK pixel copy
```

---

## 26. Cognitive Load Grammar

Kinjirou: SIMPLE · STRUCTURED · TASK-ORIENTED · PREDICTABLE · SPATIALLY CONSISTENT.  
Not: many cards / panels / charts / buttons / tabs / metrics / decorations.  
Financial system ≠ information dump.

---

## 27. Screen Splitting Grammar

If screen packs TASK A+B+C+D, evaluate frequency, relationship, cognitive load, nav cost, info/interaction dependency:

| Decision | When |
|----------|------|
| KEEP TOGETHER | Same selection context; frequent cross-glance |
| SPLIT | Independent jobs / C4 overload |
| PROGRESSIVE DISCLOSURE | Secondary facets of same entity |
| MODAL | Rare sub-task |
| TAB | Attribute groups of **current** entity only |

---

## 28. Progressive Disclosure Grammar

Default fold = minimal set for primary job (SIMP-002).  
“Phân tích thêm” / tabs / accordion for secondary.  
Do not hide primary action behind disclosure.

---

## 29. Component placement decision trees

### Selection

```text
Does the user select data?
  NO → single workspace (form/report/hub)
  YES → Does selection control another area?
          NO → LIST/TABLE primary
          YES → Is selection frequent?
                  YES → persistent Master/Table → Detail (UK-MD-001)
                  NO  → navigate or modal detail
```

### Chart

```text
Business question for chart?
  NO → REMOVE
  YES → row-compare primary? → TABLE + optional chart support
```

### Table

```text
Need row-by-row compare/select?
  YES → TABLE
  NO  → form/detail/summary
```

### Split

```text
Multiple unrelated primary tasks on one screen?
  YES → SPLIT or family nav
  NO  → keep; disclose secondary
```

---

## 30. Refactoring levels (`/fn-ui`)

| Lv | Scope |
|----|-------|
| 1 | Component arrangement |
| 2 | Section arrangement |
| 3 | Layout structure |
| 4 | Interaction structure |
| 5 | Information architecture |
| 6 | Screen boundary |
| 7 | Group boundary |

May escalate 1→7. **Do not stop at CSS.**

---

## 31. Group-level grammar

`/fn-ui XXXX` = entire parent group:

- Shared navigation, hierarchy, selection, table, detail, action, spacing models.  
- Merge near-duplicates; split overload; remove redundant; add missing.  
- One spatial grammar CSS/doc per group when implementing.

---

## 32. No anchoring

```text
Current UI = INPUT
UK = REFERENCE (rules, not copy)
This Grammar = DESIGN AUTHORITY
User task = FINAL AUTHORITY
```

Start: *If designed from zero with this grammar, how?* Then compare.

---

## 33. Annex mapping

| Topic | Detail annex (subordinate) |
|-------|----------------------------|
| Kinjirou tests | `constitution/00-simplicity.md` |
| REL tests | `constitution/13-relational.md` |
| SPACE tests | `constitution/12-spatial.md` |
| Tables/charts/… | `constitution/05–07` etc. |
| Shell tags | U0 / U1 |
| Gate scores | `grammar/UI-REFACTOR-QUALITY-GATE.md` |

On conflict with annex prose: **this Grammar wins** (except L1 task correctness and U1 shell zoning safety).
