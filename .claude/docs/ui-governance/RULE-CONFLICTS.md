# RULE CONFLICTS

| ID | Conflict | Resolution (contextual) | Status |
|----|----------|-------------------------|--------|
| C1 | Table “use available width” vs “content compact” vs “detail beside table” | **WHEN** table is sole primary & no persistent detail → may flex/full. **WHEN** MD coupled → table in selection or shared workspace with intentional cols; detail flex. **WHEN** short form → content width. | **RESOLVED** |
| C2 | Page max-width 2400 (fn-fill-width) vs SPACE-008 short forms | Page chrome wide for grid-primary Mains **KEEP**; inner forms/columns still intentional. | **RESOLVED** |
| C3 | “Design authority” in 3 places (Design Grammar / Engine / docs grammar) | Sole L0 = FINAL-UI-CONSTITUTION; L2 = docs/ui-grammar; others DERIVED. | **RESOLVED** |
| C4 | Product 01_final SOLE AUTHORITY vs UI layout SoT | Domains split: product ≠ `/fn-ui` layout. | **RESOLVED** |
| C5 | U1b JSF constitution vs U1 Vue | U1b evidence only; Vue follows U1. | **RESOLVED** (pre-existing) |
| C6 | Chart as financial default vs UK chart-scarce | Default REMOVE; allow with question. | **RESOLVED** |
| C7 | Fewer screens vs one-job-per-screen | Prefer more focused screens over one mega (SIMP-009). | **RESOLVED** |
| C8 | Dual lint IDs (LINT-* vs LAYOUT-*) | Map 1:1 in migration; single checklist entry in reports. | **RESOLVED** (process) |
| C9 | Archetype-first vs grammar-first | Grammar/task first; R-fin-L after. | **RESOLVED** |
| C10 | Engine “score ≥90” vs quality-gate 0–5 scorecard | Use Engine /100 for layout choice; quality-gate categories for PASS — both L5; don’t double-fail on scale mismatch. | **RESOLVED** |

**Unresolved conflicts: 0**
