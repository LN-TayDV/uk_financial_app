# BR-05 — Verification, Regression & Change Execution: Portfolio / Var-Cov / Efficient Frontier (Benninga Ch8–10)

## 1. Thông tin chung
- topic: Portfolio / Variance-Covariance / Efficient Frontier / GMVP / CML/SML
- change_record_ids: BR-04-PORT-001 (INFERRED_NEEDS_VERIFICATION) — GMVP short sales; BR-04-PORT-002 (INFERRED_NEEDS_VERIFICATION) — covariance data contract
- book/chapter/page: Benninga Ch8 p197-220, Ch9 p221-250, Ch10 p251-267
- trich_dan_chinh_xac: BR-02-benninga-ch08/09/10 (DIRECTLY_VERIFIED); BR-03-validation-portfolio-varcov.md (APPLICABLE); BR-04-impact-portfolio-varcov.md
- validation_result_br03: APPLICABLE
- phan_loai_br04: INFERRED_NEEDS_VERIFICATION

## 2. Gate BR-04 check
- BR-04 DONE/PASS. Không có change record APPLIED. Chỉ đề xuất làm rõ contract/giả định.
- Quyết định: **KHÔNG TRIỂN KHAI**, chỉ xác minh.

## 3. A. Book evidence consistency
- Toán học khớp: Var(rp)=x^T S x, GMVP xGMVP=S^{-1}1/(1^T S^{-1}1), envelope portfolios, CML/SML — khớp BR-02/BR-03.
- GMVP không ràng buộc short sales (Benninga Ch8-11) — khớp hiện trạng Finora (#431). Nếu muốn constrained frontier là mở rộng, không bắt buộc.
- Kết luận A: **PASS**

## 4. B. Entity, relationship và data contract
- Truy vết: Portfolio/Frontier, Assets/Weights/Covariance, formulas #76,#79,#206,#209,#210,#431,#434
- Data contract #76 nhận ma trận covariance — hợp lý (preprocessing). Cần làm rõ yêu cầu symmetric/PD.
- Kết luận B: **NOT_VERIFIED** (cần P5 làm rõ trong fn-formula/docs; không tự sửa)

## 5. C. Calculation và expected result
- BR-03 xác nhận APPLICABLE, tests golden có liên quan (#79,#206,#431,#434)
- Không có sai số bắt buộc; chỉ cần rõ contract.
- Kết luận C: **NOT_RUN**

## 6. D. Analytics, screen và component impact
- Screens: PFL-001/002, ANL-001 series, ANL-002
- Chủ yếu tài liệu/contract. Không phát hiện lỗi bắt buộc ảnh hưởng screens.
- Kết luận D: **NOT_VERIFIED**

## 7. E. Test và dependency traceability
- Tests hiện có liên quan formulas portfolio/varcov. Không có thay đổi APPLIED.
- Kết luận E: **NOT RUN**

## 8. Test execution
- P5/P9: **NOT RUN** (không có thay đổi APPLIED)

## 9. Kết quả tổng thể
| Tiêu chí | Kết quả | Ghi chú |
|---------|---------|---------|
| A | PASS | Toán học khớp sách |
| B | NOT_VERIFIED | Cần làm rõ contract (#76) |
| C | NOT_RUN | Không có yêu cầu sửa tính toán |
| D | NOT_VERIFIED | Chủ yếu docs |
| E | NOT RUN | Không sửa test |
| Test execution | NOT RUN | Không chạy |

**Trạng thái:** `VERIFIED_AS_PROPOSAL` — cần P5 làm rõ giả định/contract.

## 10. Điểm chưa xác minh / Next steps
- Ghi rõ GMVP cho phép short sales (cite Ch10 p259-261) trong fn-formula nếu cần
- Làm rõ yêu cầu covariance matrix (#76): symmetric, positive definite; xử lý lỗi nếu không PD
