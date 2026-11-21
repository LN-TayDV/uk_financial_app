# BR-03 — Theory & Financial-Method Validation

## 1. Identity
- **ID**: BR-03
- **Tên**: Theory & Financial-Method Validation
- **Nhóm**: C — Theory and financial-method validation
- **Mục tiêu**: Xác định lý thuyết/phương pháp nào thực sự liên quan đến use case Finora; kiểm tra công thức, giả định, biến số, dữ liệu đầu vào, điều kiện sử dụng; phân biệt nội dung sách nêu trực tiếp với diễn giải/suy luận/quyết định thiết kế của Finora; đối chiếu nhiều nguồn; xây dựng ví dụ kiểm chứng/test case có expected result khi đủ dữ liệu và căn cứ.
- **Trạng thái**: **TODO**
- **Depends on**: BR-02 (cần bằng chứng chương từ sách trước khi validate)

## 2. Business Rationale
Không tự động áp dụng machine learning, algorithmic trading hoặc phương pháp tài chính chỉ vì sách đề cập đến chúng. Chỉ.validate những thứ có nhu cầu nghiệp vụ xác thực của Finora. Phân rõ ranh giới: sách nói gì (evidence) vs Finora đính diễn giải/quyết định thế nào (design decision). Không âm thầm hợp nhất các định nghĩa khác nhau giữa sách — phải ghi nhận khác biệt.

## 3. Dependencies
- **Tiên quyết**: BR-02 = DONE (có ít nhất một bằng chứng chương)
- **Có thể chạy song song**: Có thể đối chiếu nhiều sách cho một vấn đề nghiệp vụ thực sự cần nhiều nguồn.
- **Điều kiện mở khóa**: BR-02 = DONE
- **Lưu ý**: Không bắt đầu nghiên cứu đại trà toàn bộ ba cuốn nếu chưa xác định nhu cầu nghiệp vụ.

## 4. Scope
- **Được phép sửa**: `.claude/work/evidence/book-research/BR-03-validation-<topic>.md`, `.claude/work/evidence/book-research/evidence-registry.md`, `.claude/work/STATUS.md`, `.claude/work/CHECKPOINT.md`
- **Loại trừ**: KHÔNG tự áp dụng ML/algo-trading/phương pháp tài chính chỉ vì sách nhắc tới, KHÔNG tạo domain/entity/công thức/API (đó là BR-04/P5/P9), KHÔNG sửa code production

## 5. Sources of Truth
- Bằng chứng chương từ BR-02 (`.claude/work/evidence/book-research/BR-02-*.md`)
- Domain/use case hiện tại của Finora: `.claude/screens/MATRIX.md`, `.claude/screens/REGISTRY.md`, `.claude/s4-investment-architecture/ARCHITECTURE.md`, `.claude/governance/fn-formula.md`
- Các cuốn sách tại `.claude/knowledge/books/` (xem inventory BR-01)

## 6. Current State
- Chưa có bản ghi validation nào. BR-02 sẽ cung cấp bằng chứng chương.
- Các topic đề xuất ưu tiên validate (liên quan trực tiếp domain Finora):
  - WACC / chi phí vốn (Benninga Ch3) → Finora FormulaCatalog WACC (FIN-016)
  - Danh mục đầu tư, hiệu ranh giới, ma trận phương sai–covariance (Benninga Ch8–10)
  - Backtesting, quản lý rủi ro, Kelly formula (Chan Ch1, Ch8)
  - Cấu trúc dữ liệu tài chính, labeling, triple-barrier (AML Ch2, Ch3) — **chỉ validate nếu Finora có nhu cầu ML, không áp dụng tự động**

## 7. Execution Steps (lặp lại cho mỗi topic)
1. Xác định lý thuyết/phương pháp và sách/chapter/trang liên quan (từ BR-02).
2. Ghi nội dung sách nêu trực tiếp: công thức, biến, đơn vị, giả định, điều kiện áp dụng, kèm trích dẫn số trang.
3. Xác định use case Finora tương ứng (nếu có); ghi rõ đây là use case nghiệp vụ hay suy luận của团队.
4. Phân biệt: nội dung sách nêu trực tiếp vs. diễn giải/suy luận/quyết định thiết kế của Finora.
5. Đối chiếu nhiều nguồn nếu cùng vấn đề xuất hiện ở >1 sách; ghi nhận khác biệt định nghĩa/giả định/phạm vi áp dụng, KHÔNG hợp nhất âm thầm.
6. Kiểm tra công thức, giả định, biến số, dữ liệu đầu vào, điều kiện sử dụng có khớp với use case Finora không.
7. Xây dựng ví dụ kiểm chứng/test case có expected result khi đủ dữ liệu và căn cứ (trích dẫn từ sách).
8. Gán kết quả: `APPLICABLE` / `NOT_APPLICABLE` / `NEEDS_BUSINESS_DECISION` / `INSUFFICIENT_EVIDENCE`.
9. Đăng ký vào evidence-registry với `linked_domain_usecase` và `linked_test`.
10. Ghi checkpoint: topic, sách/chapter/trang đã validate, kết quả.

## 8. Deliverables
- `.claude/work/evidence/book-research/BR-03-validation-<topic>.md` — bản validate topic, schema:
  - `topic`, `book/chapter/page`, `noidung_sach_nen_truc_tiep` (+ trích dẫn), `finora_usecase`, `dien_giai_su_luan_cua_finora`, `doi_chieu_da_nguon` (khác biệt nếu có), `cong_thuc_giai_thich_bien_giai_thich`, `dieu_kien_ap_dung`, `ket_qua_APPLICABLE_NOT_APPLICABLE_NEEDS_BUSINESS_DECISION_INSUFFICIENT_EVIDENCE`, `vi_du_kiem_chung_expected_result` (hoặc `none`).
- `.claude/work/evidence/book-research/evidence-registry.md` — thêm bản ghi validation.

## 9. Evidence-registry schema (validation)
- `evidence_id`: BR-03-<topic>-<seq>
- `book`, `chapter`, `page`
- `content_supported`
- `verification_status`: DIRECTLY_VERIFIED / INFERRED / NOT_VERIFIED / NOT_EXTRACTABLE
- `linked_domain_usecase`: use case Finora (hoặc `none-yet`)
- `linked_test`: test kiểm chứng (hoặc `none-yet`)
- `validation_result`: APPLICABLE / NOT_APPLICABLE / NEEDS_BUSINESS_DECISION / INSUFFICIENT_EVIDENCE
- `source_file`: file artifact BR-03

## 10. Tests
- Không lệnh test build. Kiểm tra: mỗi bản validate có `ket_qua` rõ ràng, đã phân biệt sách-nói vs Finora-diễn-giai, và nếu `validation_result = APPLICABLE` thì phải có `vi_du_kiem_chung_expected_result` hoặc lý do ghi `none` có căn cứ.

## 11. Evidence
- `.claude/work/evidence/book-research/BR-03-validation-*.md`
- `.claude/work/evidence/book-research/evidence-registry.md`

## 12. Exit Conditions
- **PASS**: Ít nhất một topic liên quan đến Finora đã được validate với kết quả rõ ràng, đã phân biệt sách vs Finora, đã đăng ký evidence-registry, checkpoint ghi topic đã xử lý.
- **FAIL**: Tự áp dụng phương pháp chỉ vì sách nhắc, hoặc âm thầm hợp nhất định nghĩa khác nhau, hoặc không ghi trích dẫn số trang.
- **BLOCKED**: Nếu thiếu dữ liệu/căn cứ để build ví dụ kiểm chứng → ghi `INSUFFICIENT_EVIDENCE`, không bịt khoảng trống bằng trạng thái "đã validate".

## 13. Checkpoint
- Ghi tại đây: topic / sách-chapter-trang / kết quả validation đã xử lý.
- Next unlockable: BR-04 (depends on BR-03)

## 14. Next Task
BR-04 (depends on BR-03)

## 15. Legacy Mapping
- Mới (không trùng P1–P12): BR-03 là responsibility chưa có.
- Integration point: BR-03 kết quả `APPLICABLE` → cung cấp căn cứ cho BR-04 domain impact; kết quả `NOT_APPLICABLE` → không thay đổi domain.
