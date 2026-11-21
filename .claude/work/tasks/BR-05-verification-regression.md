# BR-05 — Verification, Regression & Change Execution

## 1. Identity
- **ID**: BR-05
- **Tên**: Verification, Regression & Change Execution
- **Nhóm**: F — Verification và regression
- **Mục tiêu**: Mỗi thay đổi domain được chấp nhận (từ BR-04) phải có phương pháp xác minh tương ứng: nhất quán với bằng chứng nghiên cứu, kiểm tra entity/quan hệ/data contract, kiểm tra phép tính + expected result, kiểm tra ảnh hưởng analytics/screen/component, cập nhật test + truy vết phụ thuộc, chạy validator/test trong phạm vi cho phép, ghi PASS/FAIL/NOT RUN + điểm chưa xác minh.
- **Trạng thái**: **TODO**
- **Depends on**: BR-04 (cần change record đã được chấp nhận)

## 2. Business Rationale
Không tuyên bố domain đã được hiệu chỉnh thành công chỉ vì đã cập nhật SPEC hoặc tài liệu. Mọi thay đổi domain phải được xác minh tương ứng và có bằng chứng test. Không chạy test/build ngoài phạm vi được phép.

## 3. Dependencies
- **Tiên quyết**: BR-04 = DONE (có change record APPLIED hoặc PENDING)
- **Có thể chạy song song**: Mỗi change record xác minh độc lập.
- **Điều kiện mở khóa**: BR-04 = DONE
- **Integration point**: Kết quả xác minh BR-05 được P11 (regression verification) và P9 sử dụng. BR-05 KHÔNG tự chạy full production test suite ngoài phạm vi cho phép.

## 4. Scope
- **Được phép sửa**: `.claude/work/evidence/book-research/BR-05-verify-<topic>.md`, `.claude/work/evidence/book-research/evidence-registry.md` (test evidence), `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`; **1 test file** chỉ khi change record được phê duyệt và nằm trong phạm vi P5/P9 cho phép (xem CHECKPOINT Scope Boundaries)
- **Loại trừ**: KHÔNG tự sửa production uk.fn/uk.vue/uk.core ngoài quyền đã phê duyệt, KHÔNG chạy test/build làm hỏng production, KHÔNG tuyên bố domain đã hiệu chỉnh chỉ vì SPEC/tài liệu đã cập nhật

## 5. Sources of Truth
- Change records BR-04 (`.claude/work/evidence/book-research/BR-04-impact-*.md`)
- Bằng chứng nghiên cứu BR-02/BR-03
- Domain artifacts: `.claude/screens/MATRIX.md`, `.claude/screens/REGISTRY.md`, `.claude/s4-investment-architecture/ARCHITECTURE.md`, `.claude/governance/fn-formula.md`
- Test files hiện có: `uk.core/tests/test_formula_*.py` (P5), prototype `*.test.ts` (P3/P9)

## 6. Current State
- Chưa có bản ghi xác minh domain-change nào từ sách. BR-04 sẽ cung cấp change record cần xác minh.
- Phạm vi test được phép: P5 cho phép 1 test file `uk.core/tests/test_formula_*.py`; P9 cho phép thêm `*.test.ts` trên prototype. BR-05 chỉ chạy trong những phạm vi này.

## 7. Execution Steps (lặp lại cho mỗi change record APPLIED từ BR-04)
1. **Kiểm tra nhất quán với bằng chứng nghiên cứu**: thay đổi domain có phù hợp với trích dẫn sách (tác giả, sách, phiên bản, chapter, trang) không? Ghi các điểm chưa khớp.
2. **Kiểm tra entity, quan hệ, data contract**: entity/quan hệ còn nhất quán không? Data contract (API/persistence) có thay đổi không? Nếu có, ghi ảnh hưởng.
3. **Kiểm tra phép tính + expected result**: nếu change record liên quan công thức, tính toán lại bằng ví dụ kiểm chứng từ BR-03, ghi expected result và kết quả thực tế. PASS nếu khớp, FAIL nếu không.
4. **Kiểm tra ảnh hưởng analytics/screen/component**: screen/bảng/ma trận/biản đồ/form liên quan có cần thay đổi không? Component nào bị ảnh hưởng? Ghi kết quả.
5. **Cập nhật test + truy vết phụ thuộc**: thêm/cập nhật `*.test.ts` (prototype, trong quyền P9) hoặc test formula (P5) tương ứng; ghi ID test liên kết với evidence_id change record.
6. **Chạy validator/test trong phạm vi cho phép**:
   - P5: `cd uk.core && python -m pytest tests/test_formula_*.py -q` (exit 0)
   - P9: `cd uk.vue/src/main/webapp && npm run uk -- check` + `npm run uk -- test` (exit 0) — chỉ cho file/screens đã sửa
7. Ghi kết quả: `PASS` / `FAIL` / `NOT RUN` + lý do + điểm chưa xác minh.
8. Đăng ký test evidence vào evidence-registry với `linked_test` và `evidence_id` change record.
9. Ghi checkpoint: change record, kết quả verify (PASS/FAIL/NOT RUN), điểm chưa xác minh.

## 8. Deliverables
- `.claude/work/evidence/book-research/BR-05-verify-<topic>.md` — bản verify, schema:
  - `change_record_id`, `book/chapter/page`, `nhat_quan_vo_bang_chung` (PASS/FAIL/NOT RUN), `entity_quan_he_data_contract` (PASS/FAIL/NOT RUN), `phep_tinh_expected_result` (PASS/FAIL/NOT RUN + expected vs actual), `anh_huong_analytics_screen_component` (PASS/FAIL/NOT RUN), `test_cap_nhat` (file test + ID), `ket_qua_chay` (PASS/FAIL/NOT RUN + lệnh + exit code), `diem_chua_xac_minh`.
- `.claude/work/evidence/book-research/evidence-registry.md` — thêm test evidence.

## 9. Evidence-registry schema (test evidence)
- `evidence_id`: BR-05-<topic>-<seq>
- `linked_change_record_id`: BR-04-...
- `book`, `chapter`, `page`
- `content_supported`
- `verification_status`: DIRECTLY_VERIFIED / INFERRED / NOT_VERIFIED / NOT_EXTRACTABLE
- `linked_domain_usecase`: use case Finora
- `linked_test`: file test + ID test
- `test_result`: PASS / FAIL / NOT RUN
- `source_file`: file artifact BR-05

## 10. Tests
- P5 (nếu trong quyền): `cd uk.core && python -m pytest tests/test_formula_*.py -q` → exit 0
- P9 (nếu trong quyền): `cd uk.vue/src/main/webapp && npm run uk -- check` + `npm run uk -- test` → exit 0
- Per-change test: `*.test.ts` hoặc test formula tương ứng.

## 11. Evidence
- `.claude/work/evidence/book-research/BR-05-verify-*.md`
- `.claude/work/evidence/book-research/evidence-registry.md`

## 12. Exit Conditions
- **PASS**: Mọi change record APPLIED đã được xác minh (entity/data contract, phép tính+expected result, analytics/screen, test), kết quả ghi PASS/FAIL/NOT RUN, test evidence đăng ký, checkpoint ghi điểm chưa xác minh.
- **FAIL**: Tuyên bố domain đã hiệu chỉnh chỉ vì SPEC/tài liệu cập nhật, hoặc không có test evidence, hoặc chạy test ngoài quyền.
- **BLOCKED**: Nếu cần sửa production vượt quyền → ghi `NOT RUN` + lý do, không coi là PASS.

## 13. Checkpoint
- Ghi tại đây: change record / kết quả verify PASS-FAIL-NOT RUN / điểm chưa xác minh.
- Next unlockable: BR-06 (depends on BR-05)

## 14. Next Task
BR-06 (depends on BR-05)

## 15. Legacy Mapping
- Mới (không trùng P1–P12): BR-05 là responsibility chưa có.
- Integration point: P11 (regression verification) đọc BR-05 test evidence; P9 đọc BR-05 screen/analytics impact.
