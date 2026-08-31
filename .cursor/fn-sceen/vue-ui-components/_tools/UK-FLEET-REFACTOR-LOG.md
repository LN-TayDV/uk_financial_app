# UK-FLEET-REFACTOR-LOG

| Wave | Date | Screens | Result |
|------|------|---------|--------|
| Phase 0 | 2026-08-07 | docs | Inventory + Role Map + Wave plan |
| W0 | 2026-08-07 | cf/002 | **SEAL** gold |
| W1 | 2026-08-07 | cf/001, cfo/001, apar/001, data/001, gov/001 | Partial then completed remainder |
| W1b | 2026-08-07 | cfo/002, cf/003, home/001 | Purpose · ≤3 KPI · 1 chart; hub ADR note |
| Menu | 2026-08-07 | ProgramSubGroup / ProgramGroup | **Demote SET** (user OK) — routes kept |
| W2 | 2026-08-07 | data/002–006 | Purpose lines; SET via DATA-01 links |
| W3 | 2026-08-07 | cfo/003–011 | Purpose all; trim KPI 003/007/010/011; chartFocus 011; ADR-FE-07 DEFER |
| W4 | 2026-08-07 | cf/004, apar/002–003, SET cf/101–103, apar/101 | Purpose; KPI trim; aging chart-first; SET deep-link labels |
| W5 | 2026-08-07 | form/*, sys/101–106 | Purpose; SYS103 → SET-CF-01 label; ADR-FE-07 matrices kept |
| W6 | 2026-08-07 | func/001 | Fill-width shell; purpose; `#actions` → FORM-01 |
| Fix | 2026-08-07 | cf/001 | **UK list→detail** — bỏ tab-per-NH; ranking grid + master-detail + Top-N bar |

## Menu demote detail

Files: `ProgramSubGroup.java`, `ProgramGroup.java` (uk.fn).  
ProgramsManager entries **unchanged** → `navigateToScreenId` still works.

## DEFER / ADR

| Item | Reason |
|------|--------|
| home/001 multi-tile | ADR-FE-06 Pulse hub |
| cfo/002, cf/003, cfo/003–006, gov/001 `<table>` | ADR-FE-07 |
| SYS103 merge stub → CF101 | Route kept; menu hidden — full redirect optional later |

## Gold pattern

`cf/002/a`: filters‖actions · alert · ≤3 KPI · switch/tabs · chart‖grid · `#actions` · set-modal · purpose “Để …”.
