# 04 — Density

## Density classes
| Code | Use | Feel |
|------|-----|------|
| D1 Executive | Few metrics, large viz | More space |
| D2 Analytical | Trends, drivers, filters | Moderate |
| D3 Operational | Status, actions, workflows | Compact controls |
| D4 Data-intensive | Tables, filters, bulk | Compact rows |

## DENS-001 (P0)
Every screen has exactly one primary density class  

## DENS-002 (P0)
**MUST NOT** apply D1 spacing to D4 blotters or D4 density to executive Pulse  

## DENS-003 (P1)
UK: map D3/D4 → `14` chrome budget + `11` tokens; Pulse HOME → default density (ADR-FE-06)  

## DENS-004 (P1)
Information value / cognitive cost — more metrics ≠ better  
Align with **COMPLEXITY-001** (C1–C4) in `00-simplicity.md` — density class ≠ permission to dump  

## DENS-005 (P0) — Kinjirou
**MUST NOT** treat “D2 Analytical” as license for KPI×6 + chart×5 on one fold  
Every block still needs SIMP-003 justification
