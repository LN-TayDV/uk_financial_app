# 13 — Relational Layout (P0)

> **Annex to** `grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md`.  
> Components are **not** independent. Relationships are architecture.  
> Spatial position follows **semantic links** between neighbors (`12-spatial` applies after this).

## REL-001 — Relationships mandatory (P0)

**WHEN** designing any composite screen  
**MUST** explicitly analyze applicable pairs:

```text
FILTER ↔ RESULT
TABLE ↔ DETAIL · TABLE ↔ CHART · TABLE ↔ KPI
CHART ↔ DETAIL · CHART ↔ TABLE
LIST ↔ DETAIL · LIST ↔ FORM
MASTER ↔ DETAIL
SUMMARY ↔ DETAIL
KPI ↔ ANALYSIS
ACTION ↔ RESULT
```

**MUST NOT** place components independently then “connect” with CSS.  
Position **partly determined** by neighbor relationships.

## REL-002 — Relationship first (P0)

Before layout, answer:

```text
PRIMARY component?
What explains it?
What filters it?
What summarizes it?
What provides detail?
What allows action?
```

Then choose spatial structure.  

```text
FILTER → TABLE → DETAIL
```

≠

```text
FILTER → CHART → TABLE
```

**MUST** follow the semantic chain of the primary job.

## REL-003 — Role classes (P0)

Every major block on a composite screen:

| Class | Role |
|-------|------|
| **PRIMARY** | Visual + task anchor (owns space) |
| **SUPPORTING** | Explains / trends / compares primary |
| **CONTEXTUAL** | Scope: period, currency, entity, filters |
| **DETAIL** | Selected-object depth |
| **ACTION** | Operate on result / selection |

Example (cash): Table=PRIMARY · Trend chart=SUPPORTING · Account panel=DETAIL · Date/currency=CONTEXT · Export=ACTION.

**MUST** record roles in design note / purpose comment when reconstructing (`/fn-ui`).

## REL-004 — One primary visual anchor (P0)

**MUST** have exactly **one** dominant anchor among: TABLE · CHART · FORM · DETAIL · DASHBOARD SUMMARY.  
**MUST NOT** let table + chart + KPI + detail + form compete equally.  
If everything is important → **nothing is** (HIER-002 · AP-FUI-005).

## REL-005 — FILTER ↔ RESULT (P0)

Filters control a result set → filters **before / above** that result (SPACE-014).  
**MUST** make the controlled result obvious (same region / shared edge).  
**MUST NOT** filter panel orphaned from its table/chart.

## REL-006 — MASTER/LIST/TABLE ↔ DETAIL (P0)

Selection → detail of **that** item must be visually obvious.

Preferred:

```text
┌─────────────┬──────────────────┐
│ MASTER/LIST │ DETAIL           │
│  (select)   │  selected item   │
└─────────────┴──────────────────┘
```

or stacked LIST ↓ DETAIL when width/task requires.

**MUST:** selection state visible · detail updates with selection · empty detail = light prompt (SPACE-011), not giant void.  
**MUST NOT:** unrelated detail beside list · two competing masters · detail for a different object than selection.  
UK: `app-master-detail-layout` + `selectionMode: 'row'` (R-comp-03).

## REL-007 — TABLE ↔ CHART (P1)

Same question/object family: chart **supports** table or table **supports** chart — one is PRIMARY (REL-004).  
Linked selection/highlight **SHOULD** when both show same entities.  
**MUST NOT** chart of domain A beside table of domain B on same fold without mode switch.

## REL-008 — TABLE/KPI ↔ ANALYSIS (P1)

KPI/summary **SHOULD** sit above or beside the evidence that explains it (chart/table).  
**MUST NOT** orphan KPIs from their analysis (AP-FUI-003).  
KPI ↔ ANALYSIS: drill from signal → driver → rows.

## REL-009 — LIST ↔ FORM (P1)

List selects entity → form edits **that** entity (same MD pattern as REL-006).  
**MUST NOT** show create/edit form for a different id than selection without explicit “new” mode.

## REL-010 — ACTION ↔ RESULT (P0)

Primary action operates on visible result/selection.  
**MUST** place actions in predictable zone (`#actions` / contextual) related to that result (IX-001 · SPACE-014).  
**MUST NOT** primary action that affects unseen data without confirmation/context.

## REL-011 — SUMMARY ↔ DETAIL (P1)

Summary answers *what*; detail answers *which/why*.  
Progressive: summary visible → detail on select/drill (SIMP-007).  
**MUST NOT** duplicate full summary and full detail at equal weight.

## REL-TEST (P0 gate)

1. Primary component named?  
2. Each neighbor’s relationship named (filter/explain/detail/action)?  
3. One visual anchor only?  
4. Selection→detail obvious?  
5. Filter clearly bound to its result?  
6. Chart/table/KPI same semantic object?  
7. Actions bound to visible result?  

Fail any → redesign relationships before CSS.
