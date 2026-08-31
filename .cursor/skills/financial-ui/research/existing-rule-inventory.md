# Existing rule inventory (candidates)

> Every row is a **CANDIDATE** until evolution decision. Sources under `.cursor/fn-sceen` + rules.  
> Date: 2026-08-07 · Product: uk.fn SoI Vue.

| Rule ID | Current rule (summary) | Source | Purpose | Decision | Replacement / note |
|---------|------------------------|--------|---------|----------|-------------------|
| U1-I | screen-layout + one app-*-layout | `09` Art I | Shell | **KEEP** | Shell SoT |
| U1-II | Commands in `#actions` Teleport | `09` Art II | Zones | **KEEP** | — |
| U1-III | primary / danger / link | `09` Art III | Affordance | **KEEP** | — |
| U0-FV | ≤3 decision KPI + 1 viz first viewport | `CHECKLIST-vue-edit` | SoI focus | **MODIFY** | Cap when justified — **not** quota to fill; SIMP-002 minimal first; LAYOUT-DECISION-003 |
| U0-STRIP | ≤1 metric-strip first viewport | CHECKLIST | Density | **KEEP** | Aligns AP-FUI-003 |
| R-chrome-02 | ≤3 KPI pack compact | `14` | Chrome | **MODIFY** | KEEP as max pack; forbid inventing KPIs to fill pack (SIMP-003) |
| “Fewer screens better” | Implicit consolidation habit | various | Nav | **REPLACE** | SIMP-009 · LAYOUT-SPLIT-001 |
| Completeness-first | Show all data on Main | habit | IA | **DELETE** | SIMP priority stack |
| Kinjirou visual clone | Copy colors/chrome | — | — | **DELETE** | Philosophy only (`00-simplicity`) |
| R-fin-L-* | Archetype → layout stack | `13` | Pick layout | **MODIFY** | Must run **after** S-type + purpose (this skill) |
| R-comp-03 | Master list = t-grid row select | `15` | List→detail | **KEEP** | CF-001 lesson |
| R-comp-22 | nts-tab-panel for content tabs | `15` | Tabs | **MODIFY** | Forbid tab-per-entity N-scaling; tabs only same object / exclusive views |
| ADR-FE-06 | Pulse hub multi-tile OK | fleet | Hub | **KEEP** | Exception for HOME hub only |
| ADR-FE-07 | Matrix may keep `<table>` | fleet | Grid | **KEEP** | Temporary DEFER |
| 07-dash | KPI card / chart story patterns | `07` | Viz | **MODIFY** | Chart requires QUESTION/INSIGHT/ACTION; ban decorative pie for N entities |
| 16-classic | Prefer meta-row over metric-card | `16` | Density | **KEEP** | — |
| SPA Gate / FIN* | SPA quality gates | Lane E | Archive | **DEPRECATE** for Vue SoT | Do not apply Lane C |
| U1b JSF | Facelets constitution | UniversalK | Evidence | **DEPRECATE** for Vue | Evidence only |
| “All content above fold” | Implicit old UX | various | Fold | **REPLACE** | Progressive disclosure > arbitrary fold (`LAYOUT-DISCLOSE-001`) |
| Tab-per-bank (CF-001 old) | One NH = one tab | historical | Nav | **DELETE** | AP-FUI-008 · use MD + search |
| Equal card grid | Equal-weight cards | AI bias | Layout | **DELETE** | AP-FUI-005 |
| **Spatial leftover stretch** | Stretch C into remainder | habit | Layout | **DELETE** | SPACE-007 · AP-FUI-021 |
| Blind width:100% everywhere | Fill page | habit + misread `10` | Layout | **MODIFY** | SPACE-008; `10` = page family for grid Mains, not vanity columns |
| Independent components then CSS | Place without relationships | habit | Layout | **REPLACE** | REL-001/002 · AP-FUI-022 |
| Multiple equal visual anchors | Table+chart+KPI+detail compete | habit | Hierarchy | **REPLACE** | REL-004 · HIER-006 |
| Stop after first implement | One-pass ship | habit | Process | **REPLACE** | fn-ui ≥2 passes + critique |

## Inventory notes

- Strong shell rules (U1) stay; weak “always KPI/dashboard/completeness” softened or deleted.  
- `13` remains archetype map but is **downstream** of financial-ui type + Kinjirou minimal set.  
- Fleet W0–W6 proved purpose + focus; CF-001 proved entity-tabs fail; Kinjirou pass = task clarity > completeness.
