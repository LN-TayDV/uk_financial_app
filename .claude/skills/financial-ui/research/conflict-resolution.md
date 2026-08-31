# Conflict resolution

| Rule A | Rule B | Conflict | Wins | Why | Replacement |
|--------|--------|----------|------|-----|-------------|
| **SIMP / Kinjirou P0** | “Show all metrics available” | Clarity vs completeness | **SIMP** | Priority stack | SIMP-003 |
| **SIMP / LAYOUT-SPLIT** | “Fewer screens = better UX” | Split vs merge | **SPLIT** default | Burden on complex screen | SIMP-009 |
| U0 ≤3 KPI first viewport | Empty minimal operational table-first | Cap vs mandate | **Task** | ≤3 is max when KPIs needed, not quota | LAYOUT-DECISION-003 |
| U0 1 viz | Multiple charts for “completeness” | Museum | **A + SIMP** | One question per fold | CHART-001 |
| R-fin-L-01 Pulse | Table-first operational | Archetype vs task | **Task** | Primary region = task | LAYOUT-DECISION-003 |
| R-comp-22 tabs | Scale N entities as tabs | Tabs vs MD | **MD / NAV-SCALE-001** | Shell must scale | AP-FUI-008 |
| ADR-FE-06 hub tiles | ≤1 strip / ≤3 KPI | Hub exception | **ADR-FE-06** on HOME only | Documented exception | inventory |
| 14 chrome budget | Decorative metric cards | Density | **14** | Compact meta-row | 16-classic |
| External Carbon dashboard | UK `#actions` zones | Chrome port | **U1** | External = method only | source-analysis |
| Aesthetic equal columns | Hierarchy L1 vs L4 | Grid | **Hierarchy** | Grid follows IA | constitution/03 |
| “Everything above the fold” | Progressive disclosure | Fold myth | **SIMP-006** | Fold ≠ dump | LAYOUT-DISCLOSE-001 |
| Visual beauty polish | C4 multi-job screen | Polish vs IA | **IA redesign** | Don’t polish C4 | COMPLEXITY-001 |
| **SPACE intentional width** | Blind `10` / width:100% | Stretch vs reason | **SPACE-008** + R-fill family | Page 2400 for grid Mains KEEP; form/cols intentional | 12-spatial · 10 |
| Leftover stretch C | Equal visual “fullness” | Arbitrary layout | **SPACE-007** | Zones first | AP-FUI-021 |
| DB field order | User workflow form | Order | **SPACE-010** | Semantic groups | 12-spatial |
| Independent widgets | Relational pairs | Composition | **REL-001** | Relationships first | 13-relational |
| Multi equal anchors | One PRIMARY | Hierarchy | **REL-004** | If all important, none are | AP-FUI-022 |

## Resolution order (P0)

1. **Kinjirou / SIMP** task clarity (constitution/00)  
2. **Relational** component pairs + one anchor (constitution/13)  
3. **Spatial** position/size justification (constitution/12)  
4. U1 shell zoning (non-negotiable chrome)  
5. Business purpose / decision flow  
6. Information hierarchy  
7. Financial readability  
8. Accessibility  
9. Interaction cost  
10. Implementation constraints (`10` fill-width family)  
11. Screen-count reduction  
12. Aesthetics (last)
