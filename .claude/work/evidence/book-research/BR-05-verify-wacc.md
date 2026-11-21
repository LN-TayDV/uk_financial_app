# BR-05 — Verification, Regression & Change Execution: WACC (Benninga Ch3)

## 1. Thông tin chung
- topic: WACC / chi phí vốn trung bình cộng trọng số
- change_record_ids: BR-04-WACC-001 (INFERRED_NEEDS_VERIFICATION) — làm rõ Benninga Method1/2 vs Finora Damodaran chain; BR-04-WACC-002 (INFERRED_NEEDS_VERIFICATION) — sensitivity analysis
- book/chapter/page: Benninga, Financial Modeling 4th ed., MIT Press 2014, Ch.3 §3.5–3.14, trang in 77–81
- trich_dan_chinh_xac: BR-02-benninga-ch03-wacc.md (DIRECTLY_VERIFIED); BR-03-validation-wacc.md (APPLICABLE); BR-04-impact-wacc.md
- validation_result_br03: APPLICABLE
- phan_loai_br04: INFERRED_NEEDS_VERIFICATION (chủ yếu đề xuất, không có VERIFIED_ERROR)

## 2. Gate BR-04 check
- BR-04 trạng thái: DONE/PASS theo STATUS.md và CHECKPOINT.md.
- Change record đủ điều kiện áp dụng (APPLIED)? **KHÔNG** — BR-04 chỉ đề xuất, không có record nào trạng thái APPLIED. Tất cả đều cần P5/P2/P9 thực hiện hoặc là INFERRED_NEEDS_VERIFICATION.
- Quyết định: **KHÔNG COI LÀ ĐÃ TRIỂN KHAI**. Chỉ xác minh theo phạm vi đề xuất, không tự sửa production.

## 3. A. Book evidence consistency
- Tác giả/sách/phiên bản/chương/trang: đúng như trích dẫn.
- BR-02 trích dẫn trực tiếp: rD Method 1 (p77-78), Method 2 rating-adjusted (p79-81), sensitivity analysis (footnote chú thích về sensitivity p77).
- BR-03 xác nhận APPLICABLE (công thức khớp, Finora có chain riêng).
- BR-04 ghi nhận: Benninga Method1/2 vs Finora Damodaran chain (Rf+Spread) là thiết kế thay thế — cần làm rõ, không bắt buộc sửa ngay.
- Điểm không khớp: **KHÔNG CÓ VERIFIED_ERROR**. Chỉ cần phân biệt rõ phương pháp.
- Kết luận A: **PASS** (nhất quán với bằng chứng, không phát hiện mâu thuẫn bắt buộc sửa)

## 4. B. Entity, relationship và data contract
- Artifacts đọc: `.claude/screens/MATRIX.md`, `.claude/screens/REGISTRY.md`, `.claude/s4-investment-architecture/ARCHITECTURE.md`, `.claude/governance/fn-formula.md` (tham khảo)
- Truy vết: WACC/CostOfCapital, inputs #83-88, FIN-016, screens cfo/001/a,003/a,004/a,006/a
- Đánh giá: fn-formula mô tả chain (Damodaran) — thiết kế khác Benninga Method1/2 nhưng hợp lý. Không phát hiện vi phạm data contract bắt buộc. Sensitivity path cần xác minh ở P9.
- Kết luận B: **NOT_VERIFIED** (cần đọc chi tiết hơn fn-formula §2 và screens; không đủ quyền/scope để sửa production). Không tự tạo entity/API/schema.

## 5. C. Calculation và expected result
- Nguồn expected: BR-03-validation-wacc.md, golden tests test_formula_phase_golden.py (#88), TestWACCService
- Công thức Benninga tham khảo: Method 1 (rD from comparable) / Method 2 (rating-adjusted). Finora dùng Damodaran chain.
- So sánh: BR-03 kết luận APPLICABLE — công thức đúng về nguyên tắc, khác phương pháp ước tính rD.
- Không có expected result cụ thể trong BR-04 yêu cầu "sửa để khớp" — chỉ yêu cầu làm rõ.
- Kết luận C: **NOT_RUN** (không có yêu cầu tính lại để sửa sai; chỉ cần xác minh nhất quán — đã PASS ở A)

## 6. D. Analytics, screen và component impact
- Screens liên quan: cfo/001/a,003/a,004/a,006/a (theo BR-04)
- Ảnh hưởng: chủ yếu tài liệu (fn-formula). Sensitivity có thể ảnh hưởng analytics nếu thiếu.
- Phân loại: đề xuất cho P5/P2/P9, chưa kiểm tra implementation thực tế.
- Kết luận D: **NOT_VERIFIED** (đọc artifact hiện có, không sửa screens; cần P9 kiểm tra sensitivity path)

## 7. E. Test và dependency traceability
- Test hiện có: `uk.core/tests/test_formula_phase_golden.py` (#88), `TestWACCService` (tham khảo)
- linked_test trong registry hiện tại: BR-03-wacc có test nhưng linked_test có thể none-yet tùy record
- Quyền sửa test: P5 cho phép sửa test formula trong phạm vi cho phép — nhưng không có change record APPLIED yêu cầu sửa test để khớp. Chỉ đề xuất làm rõ.
- Kết luận E: **NOT RUN** (không sửa test; không thêm test mới vì chưa có thay đổi được áp dụng cần test hóa)

## 8. Test execution
- P5: `cd uk.core && python -m pytest tests/test_formula_*.py -q` — **NOT RUN** (không có yêu cầu chạy bắt buộc cho việc xác minh đề xuất, không có thay đổi được áp dụng; cũng cần kiểm tra quyền/scope)
- P9: npm commands — **NOT RUN** (không áp dụng)
- Lý do: không có change record APPLIED, chỉ có đề xuất. Tuân thủ quy tắc "không tự triển khai đề xuất đang chờ phê duyệt".

## 9. Kết quả tổng thể BR-05 cho topic WACC
| Tiêu chí | Kết quả | Ghi chú |
|---------|---------|---------|
| A. Book evidence consistency | PASS | Nhất quán, không có VERIFIED_ERROR |
| B. Entity/relationship/data contract | NOT_VERIFIED | Cần P5/P2 làm rõ trong fn-formula; không tự sửa |
| C. Calculation/expected result | NOT_RUN | Không cần tính lại do không có sai sót bắt buộc |
| D. Analytics/screen/component impact | NOT_VERIFIED | Cần P9 xác minh sensitivity path |
| E. Test/dependency traceability | NOT RUN | Không sửa test (chưa có thay đổi APPLIED) |
| Test execution | NOT RUN | Không chạy test vì không có thay đổi được áp dụng |

**Trạng thái topic:** `VERIFIED_AS_PROPOSAL` — đề xuất hợp lý, cần được P5/P2/P9 xử lý trong quyền; không có lỗi bắt buộc sửa ngay.

## 10. Evidence registry update (dự kiến)
- Không đăng ký test evidence PASS mới (không chạy test). 
- Nếu cần ghi nhận verification của đề xuất, có thể thêm record BR-05-wacc-proposal với verification_status INFERRED, test_result NOT RUN.
- Tuân thủ schema BR-05 §9.

## 11. Điểm chưa xác minh / Blocker / Next steps
- Cần làm rõ Benninga vs Damodaran trong fn-formula §2 (P5/P2) — đề xuất đã có trong BR-04.
- Cần xác minh sensitivity path cho FIN-016 (P9) — đề xuất đã có.
- Không block BR-06 nếu chỉ là đề xuất làm rõ.
