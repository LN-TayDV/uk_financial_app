# Source analysis (external = REFERENCE)

| Source | Take (method) | Do NOT take |
|--------|---------------|-------------|
| IBM Carbon | Dashboard hierarchy; linked charts; dense tables; filter/sort; a11y | Carbon components/CSS; port chrome |
| U.S. WDS | Chart selection by question; cognitive load; plain language | USWDS components as SoT |
| DMiner-style layout mining | Patterns from observed dashboards; position/size coordination | Blind copy of mined grids |
| Stripe Dashboard | Job nav; progressive disclosure; strip before canvas | Configurable widget home |
| Bloomberg/FactSet | Density; linked context (method) | Free-float; FAB; dual toolbar |
| Existing uk.fn U1/00/13/14 | Verified shell + Teleport + archetypes | Contradictory “always dashboard” habits |
| Fleet CF-001 failure | Entity-as-tab does not scale | — |

## Synthesis rule

```text
External evidence
  + Product decision flow (FIRDE / SCREEN-ROLE-MAP)
  + Corpus failures (museum, entity tabs)
  → Constitution rule
```

If external conflicts with UK zones or VN financial workflow → document in conflict-resolution; adapt; do not copy.
