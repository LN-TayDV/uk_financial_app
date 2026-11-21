# P11 — Regression & Integration Verification

## 1. Identity
- **ID**: P11
- **Tên**: Regression & Integration Verification
- **Mục tiêu**: Chạy toàn bộ kiểm thử BE + FE sau khi promote, xác nhận không regression, và bằng chứng bằng output thật.
- **Trạng thái**: **TODO**

## 2. Business Rationale
Sau promotion (P10), phải verify end-to-end: BE tests, FE type-check/build/test, domain/formula correctness, API contracts, navigation. Không bỏ qua bất kỳ lệnh nào.

## 3. Dependencies
- **Tiên quyết**: P10 (promotion completed + user approved)
- **Có thể chạy song song**: Không
- **Điều kiện mở khóa**: P10 = DONE (production written)

## 4. Scope
- **Được phép sửa**: `../evidence/P11-regression-verification.md`, `STATUS.md`, **minor fixes** nếu lỗi nhỏ trong phạm vi đã xác định
- **Loại trừ**: Không sửa code ngoài scope, không bỏ qua lệnh test nào

## 5. Sources of Truth
- Danh sách file đã sửa ở P09 + P10 (từ `evidence/`)
- `uk.core/pyproject.toml` — pytest config (`DJANGO_SETTINGS_MODULE=config.settings.test`, `testpaths=["tests"]`)
- `uk.core/tests/conftest.py`
- `uk.vue/src/main/webapp/package.json` — script `uk`
- `uk.vue/src/main/webapp/build/cli/uk.cjs` — lệnh `check` / `test` / `build`
- `.github/workflows/ci.yml` — CI chạy `cd uk.core && python -m pytest`
- `uk.vue/src/main/webapp/screen-runtime/CLAUDE.md` — gate `verify-architecture.cjs`

## 6. Current State
- **Pre-promotion baseline**: 
  - BE: 254 passed, 6 pre-existing fail (unrelated)
  - FE: vue-tsc 0 errors, vitest 1067 tests pass, vite build PASS
  - Generated types: EMPTY (will be regenerated after promotion)

## 7. Execution Steps
1. **Chạy đầy đủ, không lọc**:
   ```bash
   cd uk.core && python -m pytest
   cd uk.vue/src/main/webapp && npm run uk -- check
   cd uk.vue/src/main/webapp && npm run uk -- test
   cd uk.vue/src/main/webapp && npm run uk -- build
   ```
2. **Chạy riêng nhóm test FE** nếu tổng đỏ:
   - `--build`, `--ui`, `--runtime`, `--component`, `--tgrid`
3. **Chạy gate bắt buộc**:
   - `node build/cli/verify-architecture.cjs`
   - `node build/cli/run-runtime-tests.cjs`
4. **Kiểm tra regression**: Mỗi screen promoted phải có test và test PASS
5. **Kiểm tra domain/formula**: `python -m pytest tests/test_formula_*.py` → exit 0
6. **Kiểm tra API contract**: `curl /healthz` + `curl /api/v1/navigation/tree` sau promote
7. **Kiểm tra navigation**: Screen mới phải xuất hiện trong tree (nếu đã thêm vào `_PROGRAMS`)
8. **Dán output thật** của mọi lệnh. Không tóm tắt.
9. **Phân biệt lỗi**: code vs môi trường vs test chưa setup

## 8. Deliverables
- `../evidence/P11-regression-verification.md` with:
  - [V1] `python -m pytest` (uk.core) → exit 0, output
  - [V2] `npm run uk -- check` → exit 0 (verify-architecture + vue-tsc 4 config)
  - [V3] `npm run uk -- test` → exit 0, output + test count
  - [V4] `npm run uk -- build` → exit 0, output
  - [V5] `verify-architecture.cjs` → exit 0
  - [V6] `run-runtime-tests.cjs` → exit 0
  - [V7] `pytest tests/test_formula_*.py` → exit 0
  - [V8] `curl /healthz` → 200; `curl /navigation/tree` → valid JSON with new screens
  - [V9] Each promoted screen has test PASS — list screen + test name
  - [V10] Summary table: command | exit code | pass/fail | verdict
  - [V11] Evidence file
- `STATUS.md` updated (P11 = DONE)

## 9. Acceptance Criteria
- [ ] V1: BE pytest exit 0
- [ ] V2: FE check exit 0
- [ ] V3: FE test exit 0
- [ ] V4: FE build exit 0
- [ ] V5: verify-architecture exit 0
- [ ] V6: run-runtime-tests exit 0
- [ ] V7: Formula tests exit 0
- [ ] V8: Health + navigation tree OK with new screens
- [ ] V9: Each promoted screen has test PASS
- [ ] V10: Summary table complete
- [ ] V11: Evidence file, STATUS.md updated

## 10. Tests
All commands in Execution Steps (must run all, no `-x`/`--lf`)

## 11. Evidence
- `../evidence/P11-regression-verification.md`

## 12. Exit Conditions
- **PASS**: All V1–V11 met
- **FAIL**: Any command fails → STOP, document command, output, error classification, propose fix
- **BLOCKED**: Environment issue (missing dep, port busy) → BLOCKED: ENV, continue other commands
- **NOT_VERIFIED**: If baseline was red before → document baseline red, don't fix outside scope

## 13. Checkpoint
- Phase P11 = BLOCKED (waiting for P10)
- After P10 approval + write: P11 becomes READY

## 14. Next Task
P12 (after P11)

## 15. Legacy Mapping
- P11-regression-verification.md (T12 Prompt Pack)
- T01 (type errors) → part of vue-tsc check
- T04 (write tests) → part of test suite