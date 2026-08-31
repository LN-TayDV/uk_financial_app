# RULE GAPS / UI-GRAMMAR-GAP-ANALYSIS

> Gaps = decisions Cursor still may not make. Prefer extend L2 grammar lightly or patterns — **not** Constitution spam.

| Area | Covered? | Primary owner | Gap action |
|------|----------|---------------|------------|
| Page structure / header | Partial | LAYOUT-GRAMMAR · U1 | OK — cite U1 for chrome |
| Toolbar | Yes | TOOLBAR | OK |
| Filter | Yes | REL-005 · UI-GRAMMAR | OK |
| Navigation (group) | Partial | NAV annex · fn-ui group | Strengthen via **pattern** in group model, not new L0 |
| Master-detail | Yes | MD grammar | OK |
| Table / table-detail / table-chart | Yes | TABLE* | OK |
| Chart-detail | Thin | TABLE-CHART | Observation only until repeated need |
| Form / form-table | Yes | FORM | OK |
| KPI / summary | Thin | SIMP-003 · summary notes | Keep high bar; no new KPI constitution |
| Tabs | Yes | PG-TAB / anti tabs | OK |
| Modal / dialog | Yes | UK dialog · anti modal | OK |
| Empty / loading / error | Partial | Empty in MD/Engine; loading/error thin | **GAP:** loading/error → Implementation guidance / U1 — not L0 |
| Action hierarchy | Yes | TOOLBAR | OK |
| Spacing / width / height / align | Yes | SPATIAL | OK |
| Scrolling ownership | Partial | SPATIAL · MD | Add as **grammar note** when CF cases need — not new rule flood |
| Responsive | Thin | RESP annex | **GAP:** keep thin; case-by-case |
| Density | Yes | DENSITY · SIMP | OK |
| Reading order | Yes | READING | OK |
| Information hierarchy | Yes | SIMP · REL · HIER merge | OK |
| Accessibility | Yes | 11-a11y | OK (separate from layout SoT) |

## Missing abstractions (approved as notes, not new L0 rules)

1. **Scroll ownership** — which pane scrolls (list vs detail vs page).  
2. **Loading/error regional states** — bind to region responsibility.  
3. **Chart↔Detail** — rare; stay Observation.

**Do not ADD** Constitution rules for these until repeated failures under `/fn-ui`.
