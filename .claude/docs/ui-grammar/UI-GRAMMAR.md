# UI-GRAMMAR

> Not visual style (button color). **Information + space organization.**  
> **Authority:** [`docs/ui-governance/FINAL-UI-CONSTITUTION.md`](../ui-governance/FINAL-UI-CONSTITUTION.md) v2 · executable cards [`CORE-RULES.md`](../ui-governance/CORE-RULES.md) · archetypes [`UK-ARCHETYPE-MAP.md`](../ui-governance/UK-ARCHETYPE-MAP.md).  
> Evidence: [UK-VIEW-COVERAGE.md](./UK-VIEW-COVERAGE.md) · Engine §5–6.

---

## Absolute

```text
USER TASK → INFORMATION HIERARCHY → RELATIONSHIP → LAYOUT → GEOMETRY
```

Never: available space · existing HTML · “dashboard convention”.

---

## Core structures (from UK frequency — not invented)

### Shell (HIGH — functions-area 404 / contents-area 465)

```text
#functions-area   → page actions
#contents-area    → work
```

### Master–Detail (HIGH — fixed-flex 66 + LEFT_RIGHT + MD_LIST_FORM ≥60 combined)

```text
MASTER
 ├── Search / Filter
 ├── List | Tree
 └── (stable selection)

DETAIL
 ├── Selected entity header
 ├── Core attributes / form
 ├── Facet tabs (groups of ONE entity)
 └── Detail-local actions
```

**Rule:** collection = context selector; detail = primary workspace; selection width subordinate.

### Search–List (MEDIUM — ntsSearchBox 78)

```text
SEARCH ⊏ LIST_UNIT → RESULT_GRID
```

### Form (HIGH — ntsFormLabel 282)

```text
SECTION
  Label ‖ Field   (aligned column)
  Related fields grouped by meaning
ACTION (page strip or form-adjacent Save)
```

### Dialog (HIGH — dialogSize 269)

```text
PARENT selection preserved
└── MODAL sub-task / picker / confirm
```

### Hub / workflow (WEAK count, STRONG negative for KPI walls)

```text
LARGE TASK BUTTONS → choose mode → navigate
≠ metric dashboard
```

### Chart (WEAK / near-absent)

Default: **do not include**. See CHART-GRAMMAR.

---

## Rule strength

| Level | Condition |
|-------|-----------|
| STRONG | Occurrences ≥40 or multi-type MEDIUM+ + deep exemplars |
| MEDIUM | Occurrences ≥15 same family |
| WEAK | Single/few screens — do not universalize |

---

## Decision outputs (every screen)

Must answer: which components appear/hide · order · L/R/T/B · width/height/gap · table with chart or detail · list with detail or form · filter/action placement · primary vs secondary action · hierarchy · split vs MD vs full table · card yes/no · chart yes/no · detail inline/modal/page · disclose/split.

If unanswered → layout incomplete.
