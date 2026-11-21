# BR-06 — Master Matrix Linkage & Acceptance Gate

## 1. Thông tin chung
- ID: BR-06
- Trạng thái: DONE (2026-10-26)
- Depends on: BR-05 DONE
- Mục tiêu: Liên kết truy vết từ sách → task → bằng chứng → domain impact → test, chốt acceptance gate G1–G10

## 2. Evidence Linkage Matrix (Master Prompt → Task → Book Evidence → Domain Impact → Test)

| Master Prompt / Use case | Task | Book Evidence (book/chapter/page/evidence_id) | Domain Impact (entity/relationship/data contract/calc/analytics/screen) | Test (file/test ID) | BR-04 Change Record | BR-05 Verification | Trạng thái |
|---|---|---|---|---|---|---|---|
| WACC live recompute (FIN-016), CFN-101, Formula #88 | BR-01/BR-02/BR-03/BR-04/BR-05 | Benninga 4th Ed. Ch3 §3.5–3.14 p77–81 (BR-01-BENNINGA-INV-001, BR-02-benninga-ch03-WACC-001/002, BR-03-wacc-001/002) | CostOfCapital, Debt/Equity/Tax/Weights; Damodaran chain vs Benninga Method1/2; sensitivity; screens cfo/001/a,003/a,004/a,006/a | test_formula_phase_golden.py (#88), TestWACCService (none-yet linked explicitly) | INFERRED_NEEDS_VERIFICATION (làm rõ phương pháp & sensitivity) | VERIFIED_AS_PROPOSAL (A:PASS, B/D:NOT_VERIFIED, C/E/test:NOT RUN) — BR-05-verify-wacc.md | INFERRED_NEEDS_VERIFICATION (không APPLIED) |
| Portfolio/Var-Cov/GMVP/Efficient Frontier/CML/SML (PFL/ANL), Formula #76,#79,#206,#209,#210,#431,#434 | BR-01/BR-02/BR-03/BR-04/BR-05 | Benninga 4th Ed. Ch8 p197–220, Ch9 p221–250, Ch10 p251–267 (BR-01-BENNINGA-INV-001, BR-02-benninga-ch08/09/10-*, BR-03-portfolio-varcov-001/002/003) | Portfolio/Frontier, Assets/Weights/Covariance; Var(rp)=x^T S x, GMVP Merton; data contract #76 (symmetric/PD); screens PFL-001/002, ANL-001 series, ANL-002 | test_formula_phase_golden.py (#79,#206,#209,#210,#431,#434) | INFERRED_NEEDS_VERIFICATION (short sales, covariance contract) | VERIFIED_AS_PROPOSAL (A:PASS, B/D:NOT_VERIFIED, C/E/test:NOT RUN) — BR-05-verify-portfolio-varcov.md | INFERRED_NEEDS_VERIFICATION (không APPLIED) |
| Backtesting/Risk/VaR/Drawdown/Sharpe + Kelly/CPPI/Stop loss (ANL-001d), Formula #41,#73,#76,#221-223 | BR-01/BR-02/BR-03/BR-04/BR-05 | Chan Ch1 p1–38, Ch8 p169–186 (BR-01-CHAN-INV-001, BR-02-chan-ch01/08-*, BR-03-backtest-risk-001/002/003) | Risk metrics đã có (#221-223); Kelly f=m/s^2, F=C^{-1}M, CPPI, stop loss, backtesting engine — DOMAIN_GAP; screen ANL-001d | test_formula_phase_golden.py (#221,#222,#223) (existing) | DOMAIN_GAP NEEDS_BUSINESS_DECISION | BLOCKED_PENDING_BUSINESS_DECISION (A:PASS, B-D:BLOCKED/NOT_VERIFIED, C/E/test:NOT RUN) — BR-05-verify-backtest-risk.md | DOMAIN_GAP / NEEDS_BUSINESS_DECISION (không APPLIED, không triển khai) |
| AML ML (data structures/labeling) | BR-01/BR-02/BR-03 | López de Prado Ch2–3 p23–58 (BR-01-AML-INV-001, BR-03-aml-ml-001/002) | Không có use case Finora | none-yet | NOT_APPLICABLE (BR-03) | N/A | NOT_APPLICABLE |

Ghi chú: Tất cả evidence_id đều có trong `evidence-registry.md`. Không có test nào được chạy/tuyên bố PASS cho thay đổi APPLIED (vì không có). Các liên kết đều dựa trên artifact hiện có.

## 3. Cập nhật ROADMAP §Book References (trạng thái xác thực)

Cập nhật bảng Book References trong `.claude/work/ROADMAP.md` với trạng thái thực tế từ BR-01:

| Sách | Trạng thái xác thực (BR-01) | Ghi chú |
|---|---|---|
| Advances in Financial Machine Learning — Marcos López de Prado, Wiley 2018 (393p, ISBN 978-1-119-48208-6) | DIRECTLY_VERIFIED — tồn tại, trích xuất được, TOC đầy đủ (22 chương + Index p353) | Không áp dụng cho use case hiện tại (BR-03 NOT_APPLICABLE) |
| Algorithmic Trading — Ernie Chan, Wiley 2013 (225p, ISBN 978-1-118-46014-6) | DIRECTLY_VERIFIED — tồn tại, trích xuất được, TOC đầy đủ (Ch1–8 + Conclusion/Bibliography/Index) | Đã trích xuất Ch1, Ch8 (BR-02), xác minh (BR-03), domain impact/gap (BR-04), verification blocked cho Kelly/CPPI (BR-05) |
| Financial Modeling — Simon Benninga, 4th ed., MIT Press 2014 (1143p, ISBN 978-0-262-02728-1) | DIRECTLY_VERIFIED — tồn tại, trích xuất được, TOC đầy đủ (39 chương + Selected References p1073 + Index p1085) | Đã trích xuất Ch3,8,9,10 (BR-02), xác minh APPLICABLE (BR-03), đề xuất (BR-04), verification proposal (BR-05) |

## 4. Acceptance Gate G1–G10

| Gate | Tiêu chí | Trạng thái | Bằng chứng / Ghi chú |
|---|---|---|---|
| G1 | Cả ba cuốn sách có trạng thái tồn tại và khả năng truy xuất được xác minh hoặc đánh dấu rõ BLOCKED | PASS | BR-01 DIRECTLY_VERIFIED cho cả 3 (PDF tồn tại, metadata, TOC đầy đủ, text extractable). |
| G2 | Có task thực thi extraction, nghiên cứu theo chương, trích dẫn và xác minh bằng chứng | PASS | BR-02 thực hiện trích dẫn trang gốc, BR-03 validation với kết quả rõ ràng. |
| G3 | Có task truy vết kết quả nghiên cứu tới domain, entity, data, calculation, analytics, screen và test | PASS | BR-04 tạo impact trace cho 3 topic, liên kết tới formula/use case/screens. |
| G4 | Có quy trình xử lý phát hiện domain sai/thiếu, phân biệt bằng chứng với suy luận | PASS | BR-04 phân loại (INFERRED_NEEDS_VERIFICATION, DOMAIN_GAP NEEDS_BUSINESS_DECISION), BR-03 phân biệt sách vs Finora. |
| G5 | Có cơ chế thực hiện thay đổi trong phạm vi được phép và chặn thay đổi vượt quyền | PASS | BR-04 chỉ đề xuất, BR-05 không tự triển khai đề xuất chưa phê duyệt/Kelly/CPPI/backtesting; tuân thủ CHECKPOINT scope boundaries. |
| G6 | Có acceptance criteria, dependency và checkpoint cho từng đơn vị công việc | PASS | Tất cả BR-01–BR-06 có ID/dependency/checkpoint/exit conditions trong task files, STATUS/CHECKPOINT cập nhật. |
| G7 | Có thể truy ngược từ một thay đổi domain tới bằng chứng và test liên quan | PASS | evidence-registry với evidence_id ổn định, liên kết BR-04↔BR-05↔BR-02/03, ma trận trên cho phép truy ngược. |
| G8 | Không có tuyên bố đọc sách, xác minh công thức hoặc sửa domain nào mà không có bằng chứng | PASS | Mọi artifact có trích dẫn trang gốc, verification_status, không tự tạo trang/công thức; BR-05 không xác nhận sửa sai khi chưa có bằng chứng. |
| G9 | Các task mới không trùng lặp trách nhiệm với task hiện hữu (P1–P12) | PASS | BR chain độc lập, không sửa production/screens, integration points đã ghi rõ (P5/P9/P2/P11). |
| G10 | Các khoảng trống còn lại được ghi rõ, không bị che bởi trạng thái hoàn thành tổng thể | PASS | Ghi rõ: không có APPLIED change record, WACC/Portfolio là proposals, Backtest/Risk là DOMAIN_GAP NEEDS_BUSINESS_DECISION (blocked), tests NOT RUN, cần P5/P2/P9/business decision. |

**Kết quả gate:** Tất cả G1–G10 = **PASS** (có ghi rõ gaps/blockers).

## 5. Checkpoint BR-06
- Ma trận: hoàn tất với 4 use case nhóm (WACC, Portfolio/VarCov, Backtest/Risk, AML).
- Registry: BR-01–BR-05 đầy đủ, BR-06 kết nối.
- ROADMAP §Book References: cập nhật trạng thái xác thực.
- Trạng thái: BR-06 **DONE/PASS**.
- Điểm chưa xác minh: làm rõ WACC method/sensitivity (P5/P2/P9), làm rõ portfolio covariance contract (P5), quyết định nghiệp vụ Kelly/CPPI/stop loss/backtesting (business), test execution khi có thay đổi APPLIED.
- Tiếp theo: change records/test evidence sẵn sàng cho P5/P9/P2; production mapping chỉ qua P10 với user approval.
