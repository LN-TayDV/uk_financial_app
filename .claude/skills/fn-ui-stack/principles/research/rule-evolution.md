# Rule evolution log

| OLD | STATUS | NEW | REASON | MIGRATION |
|-----|--------|-----|--------|-----------|
| First viewport = always KPI strip | **MODIFIED** | LAYOUT-DECISION-003 | Operational/table-first screens need table as L1 | Update U0 wording via pointer |
| nts-tab-panel for any list of entities | **REPLACED** | NAV-SCALE-001 + AP-FUI-008 | 100 banks / products break shell | CF-001 already fixed |
| Pie/donut for composition of N entities | **MODIFIED** | CHART-SCALE-001 | Pie fails at large N; Top-N bar + Khác or table | Chart mode CF-001 |
| R-fin-L pick first | **MODIFIED** | Order: purpose→S-type→pattern→R-fin-L | Archetype without purpose = template abuse | Skill order |
| SPA dashboard quality as SoT | **DEPRECATED** | Lane E only | Vue SoT = uk.fn | fn-router |
| U1b JSF copy into .vue | **DEPRECATED** | U1 Vue only | Stack mismatch | CONSOLIDATION |
| Cards as default grouping | **REPLACED** | CARD-001 | Cards only if semantic group | anti-patterns/card-overload |
| Above-the-fold everything | **REPLACED** | LAYOUT-DISCLOSE-001 + SIMP-006 | Fold = task+context+action only | constitution/00–01 |
| 07 “use KPI cards on dashboards” | **MODIFIED** | KPI-001 + SIMP-003 | Meaningless KPI wall | anti-patterns/meaningless-kpi |
| U0 ≤3 KPI as *mandate to show KPIs* | **MODIFIED** | Cap when KPIs justified; start empty via SIMP-002 | Kinjirou: don’t fill slots | U0 + PATTERN-001 |
| “Dashboard = many charts/KPIs” | **REPLACED** | SIMP + PATTERN-001 = one decision domain | Completeness anti-goal | 00-simplicity |
| Optimize fewer screens | **REPLACED** | SIMP-009 · LAYOUT-SPLIT-001 | 10 simple > 1 giant | IA lint |
| Force completeness on one Main | **DELETED** (as goal) | SIMP priority stack | Task clarity > completeness | 00-simplicity |
| HIER remove-one vs SIMP removal | **MERGED** | HIER-004 = SIMP-004 | One removal pass | 02-hierarchy |
| D2 = license for dense museum | **MODIFIED** | DENS-005 | Density ≠ dump | 04-density |
| Stop after first implement / polish-only | **REPLACED** | Skill(fn-ui-stack) loop ≥2 passes | Looks better ≠ is better | skills/fn-ui |
| `/fn-ui` = single screen only | **REPLACED** | Group-wide: entry → parent group → all screens | XXXX ≠ scope | skills/fn-ui SKILL §0 |
| Leftover flex stretch / fill empty | **REPLACED** | SPACE-007 · AP-FUI-021 | Position from task, not remainder | constitution/12-spatial |
| TABLE-005 = always full bleed | **MODIFIED** | Adequate workspace + intentional cols | Conflict with vanity 100% | 06-tables + SPACE-008 |
| `10` fill-width vs short form 2400 | **MODIFIED** | R-fill form 560–960; grid Mains 2400 KEEP | Anti shrink-bug ≠ stretch form | conflict-resolution |
| Components designed independently | **REPLACED** | REL-001…011 + REL-TEST | Relationships are architecture | constitution/13-relational |
| Equal-weight table+chart+KPI+detail | **MERGED** | REL-004 + HIER-002/006 | One visual anchor | AP-FUI-022 |
| “Apply UK style” / cosmetic UK | **REMOVED** | `grammar/FINANCIAL-UI-DESIGN-GRAMMAR.md` | Observation→pattern→rule; no pixel copy | grammar/ + conflict matrix |
| Pixel law `left=300px` / arbitrary % split | **WEAKENED** | UK-MD-001 relational (selection\<detail) | UK px = params not principles | UK-SPATIAL-GRAMMAR |
| Chart/KPI default on finance Mains | **REMOVED** | FUI-CHART-001 default REMOVE | UK masters are grid/form, not chart-first | grammar §11–12 |
| Legacy constitution as sole `/fn-ui` authority | **REPLACED** | Grammar as design authority; 00/12/13 annex | Prompt §36–37 | fn-ui + financial-ui SKILL |
| Start from “improve existing layout” | **REPLACED** | Design-from-zero then compare | Anti-anchoring | fn-ui pipeline |
| `/fn-ui` may start by editing CSS/HTML | **REPLACED** | Grammar Engine Phases 0–10; UI-DECISION before code | Decision system not taste | financial-ui-grammar-engine + fn-ui |
| Place component because leftover space | **REMOVED** | Ultimate rule: USER REASON only | Engine §63 | grammar-engine |

## Kinjirou pass (2026-08-07)

Re-audit: any rule implying more info / more components / fewer screens / everything visible → challenged. Survivors must serve **task clarity**.

## Principle

Prefer **MERGE/REPLACE** over new IDs. New P0 only when failure mode is proven (CF-001 tabs · Kinjirou overload).
