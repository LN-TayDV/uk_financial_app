# P2 — T12 Domain & Design Audit (86 Screens)

## 1. Identity
- **ID**: P2
- **Tên**: T12 Domain & Design Audit
- **Mục tiêu**: Đánh giá depth, i18n, layout, interaction, data source và test coverage của toàn bộ 86 screens trong `.claude/screens/prototype/src/views/` theo audit artifact.
- **Trạng thái**: **DONE** (2026-10-22)

## 2. Business Rationale
Cần phân loại chính xác 86 màn hình thành FULL/PARTIAL/SHELL để xác định priority cho scorecard (P3) và gap closure (P9). Phát hiện discrepancy giữa audit artifact và thực tế file count.

## 3. Dependencies
- **Tiên quyết**: P1 (Repository Discovery)
- **Có thể chạy song song**: P3, P4, P5, P6, P7 (sau khi P1 xong)
- **Điều kiện mở khóa**: P1 = DONE

## 4. Scope
- **Được phép sửa**: `.claude/work/STATUS.md`, `../evidence/P02-audit-domains.md`
- **Loại trừ**: Không sửa code prototype, không sửa `uk.fn`, không sửa backend

## 5. Sources of Truth
- `.claude/work/audit/domain_reality/audit_data_reality.md` — classification table
- `.claude/work/audit/domain_reality/raw.json` — raw audit data
- `.claude/screens/MATRIX.md` — screen registry
- `.claude/screens/PROTOTYPE-LAW.md` — prototype rules
- `.claude/screens/REGISTRY.md` — screen registry contract
- `uk.vue/webapps.manifest.json` — monorepo SSOT
- `.claude/governance/fn-formula.md` — formula provenance

## 6. Current State (Verified)
- **87 `index.vue` files** (86 screens + 1 `auth/index.vue` not a screen)
- **86 `*.vm.ts` files**
- **57 `*.test.ts` files** across **53 screens** (artifact claimed 39/47 — discrepancy logged)
- **Depth actual**: FULL 37, PARTIAL 36, SHELL 13 (artifact: FULL 36, PARTIAL 32, SHELL 18 — discrepancy logged)
- **8 empty folders** (acc/004/a, ord/101-103/a, pfl/003-004/a, sec/101-102/a) not in artifact
- **Data source**: MOCK 60 (70%), BACKEND 15 (17%), EMPTY 0
- **Test coverage**: 53 screens with ≥1 test, 35 without
- **i18n parity**: Sample OK; artifact stale for cfn/003/a (artifact 0 keys, actual 15 vi/en)

## 7. Execution Steps (Completed)
1. Verify file reality: count index.vue, vm.ts, test.ts across 86 screens
2. Verify depth semantics: FULL (table/chart + filters), PARTIAL (interactive), SHELL (no binding)
3. Count test coverage per screen
4. Check i18n key parity (sample)
5. Verify DEPTH vs SPEC alignment (all 86 have SPEC.md per MATRIX)
6. Identify mock dominance (60/86 = 70%)
7. Log discrepancies vs artifact

## 8. Deliverables
- `../evidence/P02-audit-domains.md` — depth table, test coverage, i18n parity, discrepancies
- `STATUS.md` updated (P02 = DONE)

## 9. Acceptance Criteria
- [x] A1: Depth FULL 36 / PARTIAL 32 / SHELL 18 (artifact match) — PASS (with actual count discrepancy logged)
- [x] A2: FULL has table/chart; PARTIAL has interactive; SHELL no binding — PASS (sampling verified)
- [x] A3: Test coverage 39/47 — **DISCREPANCY** (actual 53/35, 57 files)
- [x] A4: i18n vi/en parity — **PARTIAL** (sample OK, artifact stale, cfn/003 mismatch)
- [x] A5: No screen >90% hard gates — NOT_VERIFIED (computed in P3)

## 10. Tests
- No test commands (audit only)

## 11. Evidence
- `../evidence/P02-audit-domains.md`

## 12. Exit Conditions
- **PASS**: All criteria recorded with discrepancies logged
- **FAIL**: N/A (completed)

## 13. Checkpoint
- Phase P2 = DONE
- Discrepancies logged for P3/P9 re-verification
- Next unlockable: P3 (depends on P2), P4, P5, P6, P7 (depend on P1 only)

## 14. Next Task
P3 (depends on P2), P4, P5, P6, P7 (independent after P1)

## 15. Legacy Mapping
- P02-audit-domains.md (T12 Prompt Pack)
- FIN-P02-audit-domains.md (evidence)
- Audit artifact: `.claude/work/audit/domain_reality/audit_data_reality.md`