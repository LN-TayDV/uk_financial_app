# Grammar gap closed — Semantic region + table columns

User finding: collage IA + equal-width tables ≠ “style unlike UK”.

## Added (GLOBAL)

| Artifact | What |
|----------|------|
| `docs/ui-grammar/SEMANTIC-REGION-GRAMMAR.md` | Roles · reading flow · design order ban |
| CORE `UI-IA-002` · `UI-FLOW-001` · `UI-TBL-002` · `UI-TBL-003` | Formal cards |
| Constitution L2 | Semantic roles + design order |
| `/fn-ui` skill + `fn-ui.mdc` | Mandatory block |
| Lint LAYOUT-016…018 | Equal columns · collage · flat roles |
| TABLE-GRAMMAR | `stretch: 'content'` note for nts-t-grid |

## Applied to Dòng tiền (proof)

- All CF `nts-t-grid`: `stretch: 'content'` + explicit widths + `dataType: 'number'` on amounts  
- cf002: reading order Purpose → Control → Alert → KPIs → Nav → Result  

Root cause of equal columns: `createTGridOptions` defaults `stretch: 'fill'`.
