# P1 — Repository & Architecture Discovery

## 1. Identity
- **ID**: P1
- **Tên**: Repository & Architecture Discovery
- **Mục tiêu**: Xác minh kiến trúc thực tế: `uk.fn` + `uk.vue` + BE + Prototype scopes. Ghi nhận trạng thái T12 A–E, cảnh báo nơi view tree đã bị delete, xác định dependency cho phase sau.
- **Trạng thái**: **DONE** (2026-10-22)

## 2. Business Rationale
Cần hiểu rõ kiến trúc 3-stack song song (BE, FE shared, Prototype) trước khi thiết kế bất kỳ phase nào. Phân biệt prototype vs production là bắt buộc vì `uk.fn/fn.web/view/` đã bị xoá (commit f91e4f16).

## 3. Dependencies
- **Tiên quyết**: Không (P00 contract đã đọc)
- **Có thể chạy song song**: Không (phase đầu tiên)
- **Điều kiện mở khóa**: Đọc `CLAUDE.md` §Scope + `governance/fn-router.md` xong

## 4. Scope
- **Được phép sửa**: `.claude/work/STATUS.md` (cập nhật trạng thái)
- **Loại trừ**: Không sửa `uk.fn`, `uk.vue`, `.claude/screens`, backend, database

## 5. Sources of Truth
- `.claude/CLAUDE.md` — top-level entrypoint
- `.claude/governance/AGENTS.md` — routing, read policy
- `.claude/governance/fn-router.md` — skill mapping, lane definitions
- `.claude/governance/LAW.md` — living UI law (Lane C)
- `.claude/governance/fn-be-python-ddd.md` — DDD law cho `uk.core`, `uk.fn/fn.ctx`
- `.claude/governance/fn-formula.md` — FormulaCatalog SSOT
- `.claude/screens/PROTOTYPE-LAW.md` — prototype spec (REFERENCE)
- `.claude/screens/MATRIX.md` — screen registry
- `.claude/screens/REGISTRY.md` — screen registry contract
- `.claude/work/audit/domain_reality/audit_data_reality.md` — T12 audit
- `uk.vue/src/main/webapp/package.json` + `build/cli/uk.cjs`
- `uk.core/manage.py` + `config/settings/base.py`
- `uk.fn/fn.ctx/README.md` + `PARITY.md`

## 6. Current State (Verified)
- **Production `uk.fn/fn.web/view/`**: 0 files (dir exists, empty, deleted commit f91e4f16)
- **Prototype**: 86 screens (`index.vue` + `*.vm.ts`), 60 MOCK / 15 BACKEND / 0 EMPTY
- **Depth**: FULL 36, PARTIAL 32, SHELL 18 (artifact claims 36/32/18, actual count FULL 37/PARTIAL 36/SHELL 13 — discrepancy logged)
- **Generated types**: `routing-graph.generated.ts`, `screen-dev-loaders.generated.ts`, `screen-bean-ids.d.ts` = EMPTY
- **Backend**: Django 5.2.17 + Django Ninja, `db.sqlite3` = 0 bytes, git-ignored
- **FormulaCatalog**: `uk.fn/fn.ctx/fml/dom/formula/` (30+ modules), MAX=521
- **3 Financial books**: Verified present, metadata OK, text extraction works

## 7. Execution Steps (Completed)
1. Đọc toàn bộ governance files → ghi nhận precedence chain
2. Đọc audit artifact → phân loại depth
3. Xác minh production view tree empty
4. Xác minh generated types empty
5. Đọc fn.ctx README + PARITY → DDD layering
6. Đọc uk.vue package.json + uk.cjs → Node CLI dispatcher
7. Đọc PROTOTYPE-LAW.md → no auto-promote rule
8. Cập nhật STATUS.md

## 8. Deliverables
- `../evidence/FIN-P01-discovery.md` — architecture map, T12 A-E state, discrepancies
- `STATUS.md` updated (P01 = DONE)

## 9. Acceptance Criteria
- [x] T1: LAW.md precedence + boundary + MUST/MUST NOT recorded
- [x] T2: fn-router.md ownership + conflict resolution recorded
- [x] T3: Depth classification FULL 36 / PARTIAL 32 / SHELL 18 recorded
- [x] T4: MATRIX.md (68 groups / 83 SPECs) + REGISTRY.md recorded; production registry discrepancy noted
- [x] T5: 3 generated types EMPTY confirmed
- [x] T6: fn.ctx dom/app no Django, ws thin HTTP→app, Java→Python parity recorded
- [x] T7: uk.cjs Node CLI dispatcher; Gradle/JDK forbidden; Vite 4 + esbuild recorded
- [x] T8: Production view tree = 0 files confirmed
- [x] T9: No auto-promote prototype→production recorded

## 10. Tests
- No test commands required (discovery only)

## 11. Evidence
- `../evidence/FIN-P01-discovery.md`

## 12. Exit Conditions
- **PASS**: All T1–T9 acceptance criteria met, evidence file created
- **FAIL**: N/A (completed)

## 13. Checkpoint
- Phase P1 = DONE
- Next unlockable: P2, P3, P4, P5, P6, P7 (all depend only on P1)

## 14. Next Task
P2, P3, P4, P5, P6, P7 (can run in parallel after P1)

## 15. Legacy Mapping
- P01-repo-discovery.md (T12 Prompt Pack)
- FIN-P01-discovery.md (evidence)