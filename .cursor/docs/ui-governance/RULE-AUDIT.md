# RULE AUDIT (summary)

> Method: each major rule family scored for purpose · scope · evidence · conflict · duplication · confidence.  
> Detail IDs remain in source files; governance decides **tier** and **disposition**.

| Family | Source | Purpose | Evidence | Conf | Disposition |
|--------|--------|---------|----------|------|-------------|
| SIMP-001…010 | 00-simplicity | One job / minimal / split | CF-001 tabs; Kinjirou | HIGH | **KEEP L1** |
| REL-001…011 | 13-relational | Pairs + anchor | UK MD corpus | HIGH | **KEEP L1** |
| SPACE-001…015 | 12-spatial | Why here / no stretch | UK + CF spatial | HIGH | **KEEP L1** |
| LAYOUT-* (01-layout) | constitution/01 | Page layout ops | Mixed | MED | **MERGE → L2 LAYOUT-GRAMMAR** (no parallel) |
| HIER-* | 02-hierarchy | Hierarchy | Overlaps SIMP/REL | MED | **MERGE → SIMP + REL** |
| GRID-* | 03-grid | Grid | Over-spec / arbitrary risk | MED | **DEMOTE L6** or pattern note |
| DENS-* | 04-density | Density | Overlaps DENSITY-GRAMMAR | MED | **MERGE → L2 DENSITY** |
| FIN-DATA-* | 05 | Money/time semantics | Financial need | HIGH | **KEEP L3** under P-FIN |
| TABLE-* (06) | 06-tables | Table ops | Overlaps TABLE-GRAMMAR | MED | **MERGE → L2 TABLE** |
| CHART-* (07) | 07-charts | Chart ops | Overlaps CHART-GRAMMAR | MED | **MERGE → L2 CHART** |
| INTERACT-* | 08 | Interaction | Overlaps engine/I-UK | MED | **MERGE → L2 / engine procedure** |
| RESP-* | 09 | Responsive | Thin | MED | **KEEP L3 thin** / gap note |
| NAV-* | 10 | Nav | Group nav | MED | **KEEP L3** group |
| A11Y-* | 11 | A11y | Needed | HIGH | **KEEP L3** (not layout SoT) |
| docs TABLE/MD/CHART… | docs/ui-grammar | Relationship grammar | UK coverage | HIGH | **KEEP L2 primary** |
| Design Grammar mega | FINANCIAL-UI-DESIGN-GRAMMAR | Narrative SoT | Duplicates L2 | MED | **DEMOTE pointer** |
| Engine §0–63 | grammar-engine | Procedure + axioms | Duplicates L0–L2 | MED | **DEMOTE L6**; axioms cite L0 |
| UK-UI-GRAMMAR + UK-* | engine + fin grammar | Living UK | Overlap docs | MED | **MERGE evidence → coverage + L2** |
| LAYOUT-001…015 | UI-LAYOUT-LINT | Detect | Good | HIGH | **KEEP L5** |
| LINT-* validators | validators/ | Detect | Overlap LAYOUT-* | MED | **MERGE checklist** (map IDs) |
| AP-FUI-* | anti-patterns | Negative | Good | HIGH | **KEEP L4/L5** |
| fill-width 2400 | fn-fill-width | Anti shrink | Conflicts compact forms | MED | **CONTEXTUALIZE** (grid Main vs form) |
| R-fin-L archetypes | fn-financial-layout | Templates | Abuse if first | MED | **AFTER L2 only** |
| U1 shell articles | 09 constitution | Zones/tags | Vue SoT shell | HIGH | **KEEP L6 shell** |
| U1b UK JSF | UniversalK-UI… | Evidence | Not Vue law | HIGH | **LEGACY evidence** |
| Product 01_final | 01_final | Product | Wrong domain if used as layout | HIGH | **SEPARATE domain** |
| Vague “clean/UK style” | scattered | None | None | LOW | **REMOVE** as law |

## Confidence promotion rule

STRONG only if repeated + actionable. One UK screen ≠ Constitution.
