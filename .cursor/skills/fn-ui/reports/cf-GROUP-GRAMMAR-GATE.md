# Gate validation — CF group (Dòng tiền) vs Design Grammar

> Post-grammar audit of prior `/fn-ui Dòng tiền` work.  
> **No new app UI edits in this pass** (grammar phase first). Re-run `/fn-ui` if FAIL items escalate.

**Grammar:** `FINANCIAL-UI-DESIGN-GRAMMAR.md`  
**Cycles already done on CF (pre-grammar):** ≥2 (spatial/relational redesign + Vite CSS fixes)  
**This cycle:** Grammar conformance review (cycle N+1 documentation)

---

## Group alignment

| Grammar requirement | CF status |
|---------------------|-----------|
| Group families (Vị thế / Dự báo / B03 / FX + SET) | KEEP — matches hub-of-journeys, not mega-dashboard |
| Shared spatial grammar | KEEP — `cf-group.spatial.css` SoT + inlined per screen |
| Design-from-zero vs preserve DOM | KEEP — CF-001 rebuilt table-first MD |
| Chart default REMOVE | KEEP — chart under “Phân tích thêm” |
| Tab-per-entity banned | KEEP — master-detail + search |
| Selection \< detail / no giant empty | KEEP — auto-select; compact empty |
| Action / journey links consistent | KEEP — cross-links + SET back-links |

---

## CF-001 scorecard (representative)

| Category | Score | Note |
|----------|------:|------|
| User Task Clarity | 4 | Vị thế / account ranking clear |
| Information Hierarchy | 4 | Table primary; KPI ≤2 |
| UK Pattern Fidelity | 4 | P-UK-002/003/004/011 discipline |
| Spatial Composition | 4 | CONTEXT→TABLE→progressive |
| Table Usability | 4 | Ranking + master grids capped rows |
| Detail Relationship | 4 | Auto-select; detail bound |
| Form Structure | 4 | Add-TK narrow form |
| Action Hierarchy | 3 | Journey links OK; watch scatter on long pages |
| Density | 4 | Progressive analysis |
| Whitespace | 4 | No leftover stretch mins removed on SET |
| Cognitive Load | 4 | Kinjirou-aligned |
| Financial Semantics | 4 | Balance / cash flow columns |
| Visual Consistency | 3 | Group CSS shared; verify all letters |
| Interaction Quality | 4 | Select→detail |
| Overall Professional Quality | 4 | |

**Hard FAIL?** No.

**PASS (grammar conformance):** Yes for representative CF-001 / group structure — with residual: re-verify cf/002–004 visual consistency under Grammar decision trees on next `/fn-ui` touch.

---

## Residual (optional next `/fn-ui Dòng tiền`)

1. Explicitly cite Grammar rule IDs in screen purpose comments.  
2. Re-score cf/002–004 with full gate table in group report.  
3. Confirm menu Java rebuild for renamed labels if not yet deployed.
