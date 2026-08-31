# FINAL-RULE-COVERAGE

| Rule | Source | Purpose | Lint | Status |
|------|--------|---------|------|--------|
| SIMP-001…010 · COMPLEXITY | constitution/00 | Kinjirou simplicity P0 | LINT-L0/L7/L8 · IA-* | **Active P0** |
| SPACE-001…015 | constitution/12 | Spatial position/size P0 | LINT-S1…S5 · AP-021 | **Active P0** |
| REL-001…011 | constitution/13 | Relational pairs + one anchor | LINT-R1…R4 · AP-022 | **Active P0** |
| PURPOSE-001 | 01 | Purpose = one job | LINT-L1 | Active |
| LAYOUT-DECISION-003 | 01 | Primary = task | LINT-L2 | Active |
| LAYOUT-SPLIT-001 | 01 | Prefer focused screens | IA-7 | Active |
| LAYOUT-DISCLOSE-001 | 01 | Fold ≠ dump | SIMP-006 | Active |
| HIER-* | 02 | Weight + removal | LINT-L6 | Active |
| NAV-SCALE-001 | 10 | No entity tabs | AP-008 | Active |
| CHART-001/SCALE | 07 | Chart meaning/scale | LINT-L5 | Active |
| TABLE-FIRST-001 | 06 | Table as L1 when needed | — | Active |
| KPI via U0/14 | inventory **MODIFY** | ≤3 = **cap**, not quota | LINT-L4 | Active |
| DENS-005 | 04 | Density ≠ museum | — | Active |
| U1 shell | KEEP | Zones | audit_screen_shell | Active |
| R-fin-L | MODIFY order | After type + minimal | — | Active |
| SPA Gate | DEPRECATE Vue | — | — | Deprecated Lane C |
| Completeness-first | DELETE | — | — | Deleted |
| Fewer-screens-as-goal | REPLACE | SIMP-009 | LINT-L9 | Replaced |
| Entity-tab pattern | DELETE | — | AP-008 | Deleted |
| AP-001 Mega screen | anti-patterns | Multi-job dump | LINT-L0 | Active P0 |

Rule count target: **lean P0 set** + pointers to U0/U1/13/14 — not 400 duplicates. Kinjirou = philosophy + executable SIMPs, not cloned UI.
