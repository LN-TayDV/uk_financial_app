# UI GRAMMAR CONSOLIDATION

## Target model (post-governance)

```text
UI GRAMMAR (docs/ui-grammar)
1. SCREEN / PAGE      → LAYOUT-GRAMMAR · UI-GRAMMAR
2. REGION             → LAYOUT + SPATIAL
3. COMPONENT          → COMPONENT-GRAMMAR
4. RELATIONSHIP       → MD · TABLE-DETAIL · TABLE-CHART · REL principles
5. SPATIAL            → SPATIAL-GRAMMAR · SPACE principles
6. INTERACTION        → TOOLBAR · READING · engine phases (procedure)
7. DATA-DENSITY       → DENSITY · SIMP
8. RESPONSIVE         → annex 09 (thin)
9. ACCESSIBILITY      → annex 11 (owned separately)
10. ANTI-PATTERN      → ANTI-PATTERN-GRAMMAR · anti-patterns/
```

## What was consolidated (logical)

| Before (parallel) | After |
|-------------------|-------|
| Design Grammar + docs grammar + Engine axioms + UK-* ×2 | **L0 Constitution** + **L2 docs/ui-grammar** + Engine=procedure |
| SPACE + SPATIAL-GRAMMAR + 11-spatial-density | **L1 SPACE** + **L2 SPATIAL** (density contract = DERIVED) |
| REL + MD + TABLE-DETAIL + PG-MD | **L1 REL** + **L2 MD/TABLE-DETAIL** |
| CHART rules ×4 | **L2 CHART** |
| SIMP + HIER + “don’t stuff” ×N | **L1 SIMP** (HIER merge) |
| Validators + LAYOUT-001…015 | **L5 family** (map IDs; don’t invent third) |

## Relationship grammar (mandatory lens)

```text
Component → Purpose → Relationship → Spatial pattern
TABLE + selection + DETAIL → MASTER-DETAIL
TABLE + same dataset + CHART → analytical (PRIMARY declared)
FILTER + RESULT → filter-before / bound unit
```

No orphan table/chart/detail rule sets without relationship.
