# BR-05 — Verification, Regression & Change Execution: Backtesting / Risk Management / Kelly (Chan Ch1, Ch8)

## 1. Thông tin chung
- topic: Backtesting / Risk Management / Kelly / CPPI / Stop loss
- change_record_ids: BR-04-BACKTEST-001 (DOMAIN_GAP NEEDS_BUSINESS_DECISION) — Kelly/CPPI/stop loss/backtesting engine
- book/chapter/page: Chan, Algorithmic Trading, Wiley 2013, Ch1 p1-38, Ch8 p169-186
- trich_dan_chinh_xac: BR-02-chan-ch01-backtest.md, BR-02-chan-ch08-risk.md (DIRECTLY_VERIFIED); BR-03-validation-backtest-risk.md (APPLICABLE + NEEDS_BUSINESS_DECISION); BR-04-impact-backtest-risk.md
- validation_result_br03: APPLICABLE cho risk metrics chuẩn (VaR/drawdown/downside deviation/Sharpe); NEEDS_BUSINESS_DECISION cho Kelly/CPPI/stop loss/backtesting engine
- phan_loai_br04: DOMAIN_GAP NEEDS_BUSINESS_DECISION

## 2. Gate BR-04 check
- BR-04 DONE/PASS. Các đề xuất là DOMAIN_GAP cần quyết định nghiệp vụ, **KHÔNG có trạng thái APPLIED**.
- Quyết định: **KHÔNG TRIỂN KHAI**. Ghi blocker rõ ràng.

## 3. A. Book evidence consistency
- Chan Ch1: backtesting biases (look-ahead, data-snooping, survivorship) — khớp best practice.
- Chan Ch8: Kelly f=m/s^2, multi-portfolio F=C^{-1}M, half-Kelly, CPPI, stop loss — có căn cứ sách.
- Risk metrics (#221-223, #73) đã có và APPLICABLE.
- Kết luận A: **PASS** (nhất quán với bằng chứng; phạm vi cần quyết định rõ)

## 4. B. Entity, relationship và data contract
- Risk metrics hiện có. Kelly/CPPI/stop loss/backtesting engine không tồn tại trong FormulaCatalog/domain hiện tại.
- Không đủ bằng chứng/domain để thêm entity/API mà không có quyết định nghiệp vụ.
- Kết luận B: **NOT_VERIFIED** / **BLOCKED** (cần business decision; không tự tạo)

## 5. C. Calculation và expected result
- Risk metrics: có thể kiểm tra với existing tests nếu cần, nhưng không có thay đổi APPLIED.
- Kelly/CPPI/stop loss: không có expected result được chấp nhận trong BR-04; không tính toán để "áp dụng".
- Kết luận C: **NOT_RUN** (blocked bởi NEEDS_BUSINESS_DECISION)

## 6. D. Analytics, screen và component impact
- Screen ANL-001d Risk có liên quan risk metrics hiện tại.
- Kelly/CPPI/stop loss có thể ảnh hưởng lớn nhưng chưa được phê duyệt.
- Kết luận D: **NOT_VERIFIED** / **BLOCKED**

## 7. E. Test và dependency traceability
- Tests cho risk metrics hiện có. Không thêm test cho tính năng chưa được phê duyệt.
- Kết luận E: **NOT RUN** (blocked)

## 8. Test execution
- **NOT RUN** — không có quyền/điều kiện triển khai, tránh tạo test giả.

## 9. Kết quả tổng thể
| Tiêu chí | Kết quả | Ghi chú |
|---------|---------|---------|
| A | PASS | Nhất quán với sách |
| B | BLOCKED/NOT_VERIFIED | DOMAIN_GAP, cần quyết định nghiệp vụ |
| C | NOT_RUN | Blocked |
| D | BLOCKED/NOT_VERIFIED | Blocked |
| E | NOT RUN | Blocked |
| Test execution | NOT RUN | Blocked |

**Trạng thái:** `BLOCKED_PENDING_BUSINESS_DECISION` — không triển khai. Cần user/business quyết định: có muốn thêm Kelly/CPPI/stop loss/backtesting engine không? Nếu có, cần use case riêng, spec, evidence, và phê duyệt rõ ràng trước khi BR-05 có thể xác minh triển khai.

## 10. Điểm chưa xác minh / Blocker / Next steps
- Ghi nhận DOMAIN_GAP trong evidence-registry (đã được BR-04 ghi nhận). 
- Không tự thêm công thức/entity.
- Chuyển blocker sang STATUS/CHECKPOINT.
