# Layout lint

| Check | Signal | Severity |
|-------|--------|----------|
| LINT-L0 | No single primary job / multi-job mashup | P0 |
| LINT-L1 | No purpose sentence / “Để …” | P0 |
| LINT-L2 | Primary region ≠ stated task | P0 |
| LINT-L3 | >1 app-metric-strip first fold | P0 |
| LINT-L4 | >3 decision KPIs same fold **or** KPIs with no SIMP-003 justification | P1 |
| LINT-L5 | >1 nts-chart same fold w/o switch | P0 |
| LINT-L6 | Equal-weight multi-column without hierarchy note | P1 |
| LINT-L7 | FINAL-SIMP-TEST #14 YES (could remove 20–30%) | P0 |
| LINT-L8 | Complexity C4 without split plan | P0 |
| LINT-L9 | “Fewer screens” used to justify mega merge | P1 |
| LINT-S1 | No justification for position/size of major block | P0 |
| LINT-S2 | Leftover stretch / giant empty detail or table body | P0 |
| LINT-S3 | Short form or 3–5-col table vanity full-bleed | P1 |
| LINT-S4 | Filters after results / scattered context controls | P1 |
| LINT-S5 | 10+ equal buttons in `#actions` without grouping | P1 |
| LINT-R1 | No PRIMARY anchor / roles named on composite screen | P0 |
| LINT-R2 | Selection≠detail object · filter unbound from result | P0 |
| LINT-R3 | Table+chart+KPI+detail equal visual weight | P0 |
| LINT-R4 | Chart domain ≠ adjacent table domain (no mode switch) | P1 |

Machine assist: `vue-ui-components/_tools/audit_screen_shell.py` · `audit_chrome_density.py`
