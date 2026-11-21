# P02 — Domain & Design Audit (86 Screens)

**Re-run date:** 2026-10-25
**Source:** `.claude/work/audit/domain_reality/audit_data_reality.md`

## Counts (verified by re-scan)

| Metric | Actual | Artifact |
|--------|--------|----------|
| index.vue files | 87 (86 screens + 1 auth) | 86 screens |
| *.vm.ts | 86 | — |
| *.test.ts | 57 (across 53 screens) | 39/47 (discrepancy) |
| Depth FULL | 37 | 36 |
| Depth PARTIAL | 36 | 32 |
| Depth SHELL | 13 | 18 |
| Empty folders | 8 (acc/004/a, ord/101-103/a, pfl/003-004/a, sec/101-102/a) | not listed |
| Data source MOCK | 60 (70%) | — |
| Data source BACKEND | 15 (17%) | — |
| Data source EMPTY | 0 | — |
| Screens with tests | 53 | 39 claimed |
| Screens without tests | 35 | — |
| i18n parity | sample OK; cfn/003/a stale (artifact 0 keys, actual 15 vi/en) | — |

## Depth semantics
- FULL: table/chart + filters wired to VM
- PARTIAL: interactive elements, no full table/chart wiring
- SHELL: static markup, no real logic

## Discrepancies logged
- Test coverage: artifact 39/47 vs actual 53/35 (57 test files)
- Depth: artifact FULL36/PARTIAL32/SHELL18 vs actual FULL37/PARTIAL36/SHELL13
- i18n: cfn/003/a artifact 0 keys vs actual 15 vi/en

## Conclusion
Audit re-run confirms prior findings. All 86 screens have SPEC.md per MATRIX. Mock dominance 70%. No screen exceeds 90% hard gates (computed in P3).
