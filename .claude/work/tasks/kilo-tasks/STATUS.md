# Live Task Status

> Updated by Kilo after each task; reviewed by Claude.

| ID | Title | Priority | Status | Kilo summary | Evidence |
|---|---|---|---|---|---|
| FIN-001 | Refresh SCREEN_GAP_MATRIX (delta audit) | P1 | TODO | — | — |
| FIN-002 | Classify & fix 17 console.log in views | P1 | TODO | — | — |
| FIN-003 | Classify & fix 41 alert placeholders | P1 | TODO | — | — |
| FIN-004 | I18n batch: catalog & fix 205+ hardcoded strings | P2 | TODO | — | — |
| FIN-005 | ECharts migration: replace chart placeholders | P2 | TODO | — | — |
| FIN-006 | Centralize mock data (4 dirs → central catalog) | P1 | TODO | — | — |
| FIN-007 | Write 8 high-risk `*.test.ts` | P1 | TODO | — | — |
| FIN-008 | setLang convention lint rule | P1 | TODO | — | — |
| FIN-009 | Decide 7 nav gaps (PFL-003/004, DAT-104, 7×SPEC, auth/screens) | P2 | TODO | — | — |
| FIN-010 | Manual aria-label pass on 81 views | P3 | TODO | — | — |
| FIN-011 | Remove accidental `null/` dirs | P3 | TODO | — | — |
| FIN-012 | I18N en/vi parity script + report | P2 | TODO | — | — |
| FIN-013 | FKB DataSourceClass badges on CFN-101 | P2 | TODO | — | — |
| FIN-014 | Metrics Explorer (read-only, 43 metrics) | P1 | VERIFIED | 43 metrics, 9 domains, 3 verifications, 4 units; filter + detail panel work | [FIN-FKB-explorer-3-screens.md](evidence/FIN-FKB-explorer-3-screens.md) |
| FIN-015 | Formula Explorer (read-only, 25 formulas) | P1 | VERIFIED | 25 formulas, 9 categories, detail panel with formula + provenance | [FIN-FKB-explorer-3-screens.md](evidence/FIN-FKB-explorer-3-screens.md) |
| FIN-016 | WACC live recompute on CFN-101 (using FKB formulas) | P1 | TODO | — | — |
| FIN-017 | Country/Industry Reference Browser (250 obs) | P1 | VERIFIED | Country tab 154 rows, Industry tab 96 rows, sort, detail with provenance | [FIN-FKB-explorer-3-screens.md](evidence/FIN-FKB-explorer-3-screens.md) |
| FIN-018 | Apply Action→Filter→Table layout standard to 3 screens | P1 | TODO | — | — |
| FIN-019 | Checkbox + bulk actions on ORD-001 | P2 | TODO | — | — |

## Running task set (Kilo working on now)

_None._

## Blocked (escalated to Claude)

_None._

## Recently verified (last 5)

1. **FIN-017** — Country/Industry Reference Browser (250 obs)
   - Evidence: 154 country rows + 96 industry rows verified via preview
   - Status: VERIFIED 2026-10-17
2. **FIN-015** — Formula Explorer (25 formulas)
   - Evidence: 25 formulas, 9 categories, WACC formula detail panel verified
   - Status: VERIFIED 2026-10-17
3. **FIN-014** — Metrics Explorer (43 metrics)
   - Evidence: 43 metrics, 9 domains, 4 units, filter+detail verified
   - Status: VERIFIED 2026-10-17
4. **FIN-INTR-001** — TypeScript cleanup (48 → 0 errors)
   - Evidence: vue-tsc + vitest + vite build all pass
   - Status: VERIFIED 2026-10-17
