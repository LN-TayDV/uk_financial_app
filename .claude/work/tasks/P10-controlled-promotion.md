# P10 — Controlled Promotion (Prototype → Production)

## 1. Identity
- **ID**: P10
- **Tên**: Controlled Promotion
- **Mục tiêu**: Chọn batch màn hình đạt ≥90% + đủ hard gates, chuẩn bị diff promotion vào `uk.fn/fn.web/.../view/`, có rollback plan. **Cần user phê duyệt trước khi ghi file production.**
- **Trạng thái**: **TODO**

## 2. Business Rationale
Production `uk.fn/fn.web/view/` hiện EMPTY (đã xoá commit f91e4f16). Promotion phải theo batch nhỏ, review diff, user approval, rollback plan. Không tự động promote.

## 3. Dependencies
- **Tiên quyết**: P3, P4, P5, P6, P7, P8, P9 (ALL must be DONE)
- **Có thể chạy song song**: Không
- **Điều kiện mở khóa**: P9 = DONE (có ≥5 promotion candidates)

## 4. Scope
- **Được phép sửa**: `../evidence/P10-controlled-promotion.md`, `STATUS.md`, **diff proposal file** (markdown), **KHÔNG** ghi `uk.fn/fn.web/.../view/` trước khi được duyệt
- **Loại trừ**: Không ghi production view trước khi có `OK PROMOTE TO PRODUCTION`

## 5. Sources of Truth
- `evidence/P03-quality-scorecard.md` — promotion candidates
- `evidence/P09-gap-closure.md` — screens raised, pass status
- `evidence/P04-shared-component-integration.md` — Finora* → Nts* mapping
- `evidence/P06-backend-api-integration.md` — endpoint map
- `evidence/P07-data-realness.md` — data lineage
- `uk.vue/src/main/webapp/screen-runtime/CLAUDE.md` — runtime contract (bắt buộc)
- `uk.vue/src/main/webapp/screen-runtime/src/mvvm/registration/screen-registration.ts` — `defineScreenRegistration`
- `uk.vue/src/main/webapp/screen-runtime/src/mvvm/registration/screen-bean.decorator.ts` — `@Bean`
- `uk.vue/src/main/webapp/screen-runtime/src/mvvm/README.md`
- `uk.vue/src/main/webapp/screen-runtime/types/README.md` — routing-graph.generated.ts SSOT
- `uk.vue/src/main/webapp/build/cli/scaffold-screen.cjs` — scaffold chuẩn
- `uk.vue/webapps.manifest.json` — monorepo SSOT (`viewRelativePath`, `programsJsonRelativePath`)
- `uk.core/application/web/navigation/navigation_tree_builder.py` — `_PROGRAMS` 62 entries = registry production
- `.claude/governance/fn-be-python-ddd.md` — DDD law
- `.claude/governance/LAW.md` — path-scope `uk.fn/**/view/**` (prototype KHÔNG auto-attach)
- `.claude/screens/PROTOTYPE-LAW.md` §8 — khác biệt vs LAW.md
- `uk.vue/src/main/webapp/build/cli/uk.cjs` — lệnh `scaffold`, `sync`, `platform`, `list`

## 6. Current State
- **Production view tree**: EMPTY (0 files)
- **Generated types**: `routing-graph.generated.ts`, `screen-dev-loaders.generated.ts`, `screen-bean-ids.d.ts` = EMPTY
- **programsJsonRelativePath**: Points to deleted `programs.json` (finding)
- **No promotion candidates yet** (P9 not done)

## 7. Execution Steps
1. **Bước 1 — Chọn batch**: Từ P3 promotion candidates (sau P9 ≥5 screens). Batch đầu 3–5 screens.
2. **Bước 2 — Chuẩn bị diff** (KHÔNG ghi production):
   - Dùng `npm run uk -- scaffold <modulePath> <screenId>` tạo cấu trúc chuẩn
   - Map component: `Finora*` → `Nts*` theo P4. **Không copy máy móc**.
   - Map API: prototype service → endpoint Ninja thật theo P6.
   - Map i18n: key vi/en đầy đủ.
   - Map state: loading/error/empty/validation.
   - Map route: screen ID convention production = `CF001A` (no separator) vs prototype `CFN/001/a` → ánh xạ vào `_PROGRAMS`.
3. **Bước 3 — Trình bày diff cho user**: Markdown diff prototype vs production, checklist tương thích (component, API, state, route, data contract).
4. **Bước 4 — Chờ phê duyệt**: `OK PROMOTE TO PRODUCTION` từ user là điều kiện BẮT BUỘC (PROTOTYPE-LAW.md note cuối).
5. **Bước 5 — Ghi production + rollback plan**: Chỉ sau khi được duyệt.
   - Rollback: `git reset --hard HEAD~1` + khôi phục `STATUS.md`.
   - Sau khi tạo view mới: `npm run uk -- sync` để regenerate types. Nếu generator không hỗ trợ layout mới → BLOCKER.

## 8. Deliverables
- `../evidence/P10-controlled-promotion.md` with:
  - [R1] Batch 1 list (3–5 screens) + selection rationale (score%, gates, tests)
  - [R2] Compatibility matrix per screen: component mapping, API mapping, route mapping, i18n key count, state coverage
  - [R3] Diff proposal (markdown/file diff) per screen — **chưa ghi production**
  - [R4] Rollback plan: exact commands + affected files
  - [R5] `npm run uk -- sync` impact assessment (regenerate types? generator gaps?)
  - [R6] Finding: `programsJsonRelativePath` points to deleted file
  - [R7] **STOP HERE** with report + request approval. **KHÔNG tự ghi production.**
  - [R8] Evidence file
- `STATUS.md` updated (P10 = AWAITING_APPROVAL or DONE after approval)

## 9. Acceptance Criteria
- [ ] R1: Batch list with rationale
- [ ] R2: Compatibility matrix complete per screen
- [ ] R3: Diff proposal ready for review (not applied)
- [ ] R4: Rollback plan specific and tested (dry-run)
- [ ] R5: Codegen sync assessment documented
- [ ] R6: programsJsonRelativePath finding recorded
- [ ] R7: Report delivered, awaiting `OK PROMOTE TO PRODUCTION`
- [ ] R8: Evidence file, STATUS.md updated

## 10. Tests
- Dry-run rollback: `git reset --hard HEAD~1` (verify no data loss)
- `npm run uk -- sync` (dry-run, check generator)

## 11. Evidence
- `../evidence/P10-controlled-promotion.md`
- Diff proposal file(s)

## 12. Exit Conditions
- **PASS**: All R1–R8 met, user approval received
- **AWAITING_APPROVAL**: Report delivered, waiting for user
- **BLOCKED**: Scaffold unavailable, codegen gap, no promotion candidates
- **FAIL**: Any criterion not met

## 13. Checkpoint
- Phase P10 = BLOCKED (waiting for P9 completion)
- After P9: P10 becomes READY

## 14. Next Task
P11 (after P10 approval + production write)

## 15. Legacy Mapping
- P10-controlled-promotion.md (T12 Prompt Pack)
- PROTOTYPE-LAW.md §8 (no auto-promote)
- T12 F-10 (programs.json deleted intentionally)