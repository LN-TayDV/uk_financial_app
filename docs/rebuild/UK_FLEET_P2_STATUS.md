# UK Fleet P2 status

> `APPROVE_FLEET: true` · updated 2026-08-29 (NAV N1–N4 + RULE 1.1/1.2)

## Navigation (WAVE 0 gate)

| Check | Result |
|-------|--------|
| FN tree masters | **1** |
| Group order N2 | HOME→CF→APAR→CFO→DATA→GOV→SYS→FORM→FUNC→SIIF |
| FORM / FUNC labels | Công thức · Máy tính công thức (split) |
| FE fetch | FN-first + `normalizeNavigationTree` + COM fallback |
| COM compat router | `/nts.uk.com.web/webapi/navigation/tree` |
| Orphan footer DATA002/004 | Removed |

## RULE 1.1 / 1.2

| Check | Result |
|-------|--------|
| CRITERIA_IN_ACTIONS (product) | **0** |
| Import dialogs | DATA002_B · 003_B · 004_B · 006_B |
| ui-notification | Flex strip SoT (UI-MSG-002) |

## Fleet RULE 1.1 batch (subagent)

cf/001 · cf/002 · cfo/007 · apar/001 · apar/002 · data/102 — criteria → contents; `#actions` buttons-only.

## Remaining (optional)

- Cosmetic unwrap `*-a-actions` wrappers inside halves (CFO001/009)
- DEMO / R11 skipped
