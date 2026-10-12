# Screen Audit Plan — Phase 1: Core Financial Screens

## Context

Previous audit sessions fixed 6 screens (ACC-101, ACC-102, ANL-001, ANL-002, APA-001, APA-002).
77 screens remain. This plan covers Phase 1: 14 Core Financial screens.

## Approach

For each screen:
1. Read `SPEC.md` → understand wireframe §4, I18N §13, domain trace §10
2. Read `i18n/vi.json` + `i18n/en.json` → verify key count and parity
3. Read HTML file → check I18N layer, DOM alignment, component patterns
4. Fix: I18N keys mismatch, missing wireframe elements, domain trace gaps
5. Update `SPEC.md` §13 if I18N was modified
6. Commit per screen or per phase group

## Screens — Phase 1

| # | Screen | File | Priority | Notes |
|---|---|---|---|---|
| 1 | HOM-001 | `HOM/001/a/hom-001.html` | P0 | Home Dashboard |
| 2 | CFN-001 | `CFN/001/a/cfn-001.html` | P0 | Cash Flow Overview |
| 3 | CFN-002 | `CFN/002/a/cfn-002.html` | P0 | Cash Flow Forecast |
| 4 | CFN-003 | `CFN/003/a/cfn-003.html` | P1 | Cash Flow Scenarios |
| 5 | CFN-004 | `CFN/004/a/cfn-004.html` | P1 | Liquidity |
| 6 | CAS-001 | `CAS/001/a/cas-001.html` | P0 | Cash Position |
| 7 | CAS-002 | `CAS/002/a/cas-002.html` | P1 | Cash Reconciliation |
| 8 | CAS-003 | `CAS/003/a/cas-003.html` | P1 | Bank Feeds |
| 9 | SEC-001 | `SEC/001/a/sec-001.html` | P0 | Securities Overview |
| 10 | SEC-002 | `SEC/002/a/sec-002.html` | P1 | Security Details |
| 11 | SEC-003 | `SEC/003/a/sec-003.html` | P2 | Securities Settings |
| 12 | TSX-001 | `TSX/001/a/tsx-001.html` | P0 | Transactions |
| 13 | TSX-002 | `TSX/002/a/tsx-002.html` | P1 | Transaction Details |
| 14 | TSX-003 | `TSX/003/a/tsx-003.html` | P2 | Recurring Transactions |

## Verification

After each screen:
- Open HTML file in browser (live preview if dev server available)
- Verify: page loads, i18n renders correctly, KPI/data visible
- Check: no console errors, no broken i18n keys

## Commit Strategy

- Commit per screen group (max 5 screens per commit)
- Message format: `fix(screen-audit): Phase 1 — [screen list]`
- Push after each commit

## Exit Criteria

- All 14 Phase 1 screens: PASS
- All commits pushed to remote
- MATRIX.md updated with new status markers (optional)
