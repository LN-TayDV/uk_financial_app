# FINAL UI CONSTITUTION

> **Authority for the `/fn-ui-governance` and `/fn-ui` (group reconstruct) workflows only** —
> layout / IA / spatial / grammar abstraction pipeline (`uk.fn/**/view/**`).
> Version: **2.0** · 2026-08-07 · Command: `/fn-ui-governance` maintains · `/fn-ui` consumes.  
> Pipeline: **UK SOURCE → OBSERVE → ABSTRACT → FORMALIZE → AUDIT SPA → APPLY**.
>
> **Status (thống nhất 2026-08-31, xem `CONSOLIDATION.md` Round 4):** `.claude/LAW.md` là SSOT cho
> routine screen edit (Lane C) — file này KHÔNG còn là "sole authority" cho toàn bộ `uk.fn`, chỉ là
> authority trong phạm vi hẹp của chính pipeline `/fn-ui-governance`/`/fn-ui` (group-wide grammar
> reconstruct). Sửa 1 màn đơn lẻ → đọc LAW.md, không phải file này.

**Not this file:** Product Decision OS (`skills/rules/01-constitution/01_final`) · pixel-copy UK chrome · SPA Lane E as SoT.

**Test case ≠ SoT:** Dòng tiền (CF) validates grammar. **UK is evidence. Grammar is abstraction. This file is authority.**

---

## 0. Authority stack

```text
L0  THIS CONSTITUTION (layers 1–7 below + CORE-RULES)
L1  PRINCIPLES — constitution/00 · 13 · 12  (SIMP · REL · SPACE)
L2  UI GRAMMAR PACK — docs/ui-grammar/*  + UK-VIEW-COVERAGE + CORE-RULES
L3  OPERATIONAL ANNEX — financial-ui/constitution 01–11 (derived; no parallel SoT)
L4  PATTERNS / ANTI-PATTERNS — financial-ui/patterns · anti-patterns
L5  LINT — UI-LAYOUT-LINT (LAYOUT-001…015) + validators
L6  PROCEDURE — Skill(fn-ui-stack) · grammar-engine · U0/U1 shell
```

Lower level MUST NOT silently override higher.  
**Forbidden:** Competing “design authority” in Engine / Design Grammar / Skills — those are **DERIVED**.

---

## LAYER 1 — DESIGN PRINCIPLES

| ID | Principle | Operational meaning |
|----|-----------|---------------------|
| P-TASK | Task first | Current HTML = INPUT. Design from user job, not leftover space. |
| P-STRUCT | Structure before container | Layout = relationships. Cards/frames are secondary and rare. |
| P-ONE | One primary job | One dominant workspace; progressive disclosure for the rest. |
| P-REL | Relationship before placement | Pair selection↔detail, filter↔result, action↔object before coordinates. |
| P-OWNER | Action ownership | Every control answers: what object? what scope? |
| P-UK | UK = evidence | Frequency + deep exemplars → grammar. Never pixel template. |
| P-FIN | Financial emphasis | Amount / time / entity / status guide hierarchy **within** the task. |
| P-SMALL | Small strong law | Prefer merge/demote over new rules. Abstraction Test before ADD. |
| P-SHARED | Shared Component > Page CSS | Page must not reshape shared components (Warning, grids, Function Area…). Need different behavior → intentional grammar variant, not page CSS override. |

Primary text: `00-simplicity.md` · `13-relational.md` · `12-spatial.md`.

---

## LAYER 2 — INFORMATION ARCHITECTURE

Every component gets **one semantic role** before placement  
(see `docs/ui-grammar/SEMANTIC-REGION-GRAMMAR.md` · **UI-IA-002**):

`INFORMATION · INPUT · SETTING · ACTION · RESULT · DETAIL · NAVIGATION`

Canonical flow (omit unused tiers):

```text
INFORMATION → INPUT/FILTER → SETTING → PRIMARY RESULT → DETAIL/SUPPORTING
ACTION by ownership (page strip / control / table / detail / field)
```

Design order (**UI-FLOW-001** — reverse is forbidden):

```text
USER TASK → INFORMATION HIERARCHY → LAYOUT → SEMANTIC REGION → COMPONENT → CSS
```

Every screen declares **regions** with **one responsibility each**:

| Region | Responsibility | NOT |
|--------|----------------|-----|
| PAGE IDENTITY | What screen / entity context | Actions, filters |
| ACTION AXIS | Page-level mutations (`#functions-area` / `#actions`) | Local field edits, journey spam |
| FILTER / SEARCH | Narrow the result set it owns | Page Save |
| PRIMARY WORKSPACE | Table **or** Form **or** Detail (the job) | Decorative KPI wall |
| SECONDARY | Supporting analysis (progressive) | Competing primary |
| MESSAGE | Feedback bound to region | Hero content |
| JOURNEY / NAV | Cross-screen links (utility) | Equal to primary actions |

### Information levels (must not flatten)

```text
PRIMARY   → what the job needs now
SECONDARY → inspect / compare after selection
SUPPORTING → help, lineage, rare analysis
STATUS    → sync / lock / validation
ACTION    → owned by scope (page | selection | detail | field)
```

If information does not serve the current job → **REMOVE** or **MOVE** to detail/secondary.

---

## LAYER 3 — LAYOUT GRAMMAR

### 3.1 Shell (UK-CORE · HIGH)

```text
#functions-area  → page actions
#contents-area   → work
```

Evidence: `#functions-area` ~404 · `#contents-area` ~465 (UK `view/`).

### 3.2 Archetypes (map A–M → UK)

See `UK-ARCHETYPE-MAP.md`. Decision uses **task**, not screen name.

| When user needs… | Default layout |
|------------------|----------------|
| Compare / select many rows | Full-width **TABLE** |
| Select → inspect/edit same entity | **LIST/TABLE + DETAIL** (direct split) |
| Configure one policy object | **FORM** (+ page Save) |
| Rare sub-task / picker | **DIALOG** |
| Exclusive mode choice | **HUB** (large task buttons ≠ KPI dashboard) |
| Facets of **one** selected entity | **TABS** inside detail |

### 3.3 Structure vs container (UK-CORE)

```text
STRUCTURE FIRST
CONTAINER SECOND
```

WHEN selection + detail of the same item:  
→ direct `[LIST|TABLE | DETAIL]` relationship.  
→ **MUST NOT** wrap both in a decorative outer card “to clarify sections”.

Evidence: among 202 UK screens in MD/TABLE/FORM focus patterns, **200/202** have **no** `card` token; deep exemplars `cmm/001/a`, `cas/001/a`, `cps/016/a` = card **0**.

### 3.4 Axes

```text
ACTION → FILTER → PRIMARY → SECONDARY
```

Do not place by leftover viewport. Declare width/height intent: fixed | flex | content | full.

Full geometry: `LAYOUT-GRAMMAR.md` · `SPATIAL-GRAMMAR.md`.

---

## LAYER 4 — COMPONENT GRAMMAR

Canonical pack: `docs/ui-grammar/*` · executable cards: `CORE-RULES.md`.

| Topic | Owner file | Core rule IDs |
|-------|------------|---------------|
| Table | TABLE-GRAMMAR | UI-TBL-* |
| Semantic regions / reading flow | SEMANTIC-REGION-GRAMMAR | UI-IA-002 · UI-FLOW-001 |
| Table + Detail | TABLE-DETAIL-GRAMMAR | UI-TD-* |
| List + Detail / MD | MASTER-DETAIL-GRAMMAR | UI-MD-* |
| Form | FORM-GRAMMAR | UI-FORM-* |
| Toolbar / Button | TOOLBAR-GRAMMAR | UI-ACT-* |
| Search / Filter | UI-GRAMMAR + REL | UI-SRCH-* |
| Chart | CHART-GRAMMAR | UI-CHART-* |
| Message / Warning | MESSAGE-GRAMMAR + CORE-RULES | UI-MSG-001 · UI-MSG-002 |
| Modal | anti-modal + UK dialog | UI-MOD-* |
| Empty | MD / Engine notes | UI-EMPTY-* |
| Navigation | group journey pattern | UI-NAV-* |
| Dashboard / Hub | UI-GRAMMAR hub | UI-HUB-* |

**Chart default:** UK chart hits ~16 / 561 → **do not include** unless named business question (UI-CHART-001).

---

## LAYER 5 — INTERACTION GRAMMAR

1. **Selection ownership** — selected row/list item drives detail; empty detail is compact, not wallpaper.  
2. **Action ownership** — GLOBAL / SELECTION / DETAIL / FIELD (see UI-ACT-001).  
3. **Progressive disclosure** — secondary chart/analysis behind explicit open.  
4. **Tabs** — facets of **current** entity only (never tab-per-entity as navigation).  
5. **Modal** — preserves parent selection; for rare sub-task / confirm / picker.  
6. **Destructive** — separated, enable-gated, confirm when irreversible.  
7. **KEEP / REMOVE / MOVE / MERGE / ADD / RESTRUCTURE** — evaluate every existing component under `/fn-ui` (current layout is INPUT).

---

## LAYER 6 — SPACING / ALIGNMENT

Goal: new screens feel like **one UI system**, not one-off art.

| Concern | Rule of thumb (intent, not px law) |
|---------|--------------------------------------|
| Page padding | Shell / `app-page-layout` tokens |
| Section gap | Between axes only — not between every widget |
| Label ‖ field | Aligned column (UK `ntsFormLabel` ~282) |
| Table↔Detail gap | Shared split gutter; visual continuity (caret/rail OK) |
| Button gap | Group by ownership; primary distinct |
| Row / header height | Content-sized grids; avoid vanity stretch |
| Scroll | One owner per pane (list **or** detail **or** page) |

Px values demote to **tokens / implementation**. Law = **alignment axes + ownership**.

---

## LAYER 7 — EXCEPTIONS

| Class | Meaning |
|-------|---------|
| **UK-CORE** | Consistent across UK → STRONG rule |
| **UK-PATTERN** | Common with exceptions → WHEN/MUST with Applicability |
| **PROJECT-RULE** | Financial Vue adaptation (shell `#actions`, journey strip) |
| **EXCEPTION** | Written, task-evidenced, time-boxed |

No evidence → **not** a UK rule. Single-screen UK quirks → Observation only.

---

## Compressed operational law (must remain true)

1. Never place because space remains.  
2. Never treat current HTML/CSS as design SoT.  
3. One dominant visual anchor per composite screen.  
4. Selection↔detail coupled → persistent MD; selection width subordinate.  
5. Filter/search bound to its result.  
6. Chart only with named question; else remove.  
7. Tabs = facets of current entity.  
8. Actions: Function Area row — main then supporting links as **one cluster** (Primary/Secondary/Danger + support gap); no chrome-edge orphan (UI-ACT-003).  
9. Width/height justified — not vanity 100%.  
10. Shared Component > Page CSS — never reshape Warning/Alert (or other shared chrome) from page CSS; variants only via component grammar (UI-MSG-002 · P-SHARED).  
11. `/fn-ui <Group>` = all screens in group; shared axes for shared patterns.  
12. **No decorative outer card around Table|Detail.**  
13. Button placement from **action ownership**, not “right side for balance”.  
14. Judge UI by **region recognition** (Function / Input / Info / Result / Supporting) — not “pretty” or “enough components”.

---

## Decision path for `/fn-ui`

```text
FINAL-UI-CONSTITUTION (L0)
  → L1 Principles
  → L2 CORE-RULES + grammar + UK-VIEW-COVERAGE (NOT_ANALYZED=0)
  → Archetype (A–M) from task
  → Relationships + layout pattern
  → Spatial decision
  → UI-DECISION (≥3 options)
  → KEEP/REMOVE/MOVE/MERGE/ADD/RESTRUCTURE
  → Implement (U0/U1)
  → L5 Lint + visual audit
  → Iterate until group PASS
```

A **new** screen must be **derivable** from this stack without case-by-case reminders.

---

## Change control (Abstraction Test)

ADD a rule only if: **important · repeated · actionable · stable · evidenced · not expressible** by existing L1–L2.  
Else: Observation / Pattern / Example.  
MERGE duplicates · RESOLVE conflicts into WHEN · DEMOTE px · OPERATIONALIZE vague text.  
**Do not** solve gaps by adding hundreds of micro-rules.

---

## Pack index

| Doc | Role |
|-----|------|
| [CORE-RULES.md](./CORE-RULES.md) | Formal WHEN/MUST cards |
| [UK-ARCHETYPE-MAP.md](./UK-ARCHETYPE-MAP.md) | A–M ↔ UK frequency |
| [SPA-VIOLATION-AUDIT.md](./SPA-VIOLATION-AUDIT.md) | Reverse-test on Vue |
| [UK-RULE-CROSSWALK.md](./UK-RULE-CROSSWALK.md) | UK ↔ rules |
| `../ui-grammar/` | L2 detail + coverage + lint |
| [GOVERNANCE-FINAL-REPORT.md](./GOVERNANCE-FINAL-REPORT.md) | Consolidation status |
