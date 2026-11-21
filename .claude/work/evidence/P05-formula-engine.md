# P5 — Financial Formula Engine & Provenance

## 1. GATE 0
- Đặc tả P5: `.claude/work/tasks/P5-formula-engine.md` (đã đọc)
- Trạng thái: P5 READY (CHECKPOINT), depends only on P1 DONE
- Quyền: chỉ được sửa `../evidence/P05-formula-engine.md` (theo quy ước), `STATUS.md`, **1 test file** `uk.core/tests/test_formula_*.py`. Không sửa formula catalog/prototype engine, không thêm dependency.
- Evidence đầu vào BR-01–BR-06: đã đọc. BR-04/BR-05 cho thấy không có change record APPLIED cho WACC/Portfolio; Backtest/Risk là DOMAIN_GAP.

## 2. Formula inventory thực tế (uk.core/tests)
Có 18 test files liên quan formula: test_formula_*.py (incl. test_formula_phase_golden.py, test_formulas_npv.py, ...)

## 3. WACC (Benninga Ch3) — provenance & verification
- Evidence: BR-02-benninga-ch03-WACC-001/002 (p77–81), BR-03-validation-wacc.md (APPLICABLE), BR-04-impact-wacc.md (INFERRED_NEEDS_VERIFICATION), BR-05-verify-wacc.md (VERIFIED_AS_PROPOSAL)
- Tìm kiếm trong codebase: không tìm thấy reference rõ ràng `#88`/`weightedAverageCostOfCapital`/`WACC` class trong uk.core như được mô tả trong BR artifacts. Trong `test_formula_phase_golden.py` chỉ phát hiện tham chiếu liên quan `wacc` ở ngữ cảnh khác (vd test_p2_capm_wacc_ccc) — cần xác minh kỹ hơn.
- Phân biệt: Benninga Method1/2 vs Finora Damodaran chain (Rf+Spread) như ghi nhận trong BR-04 — khác biệt thiết kế, cần phê duyệt nếu muốn thay đổi.
- Sensitivity FIN-016: đề xuất từ BR-04/BR-05, cần xác minh implementation thực tế (chưa thấy evidence trong uk.core tìm được).

**Kết luận WACC:** Không đủ bằng chứng để xác định formula ID #88 cụ thể trong implementation hiện tại từ tìm kiếm; provenance chưa thể hoàn chỉnh đầy đủ. Trạng thái: **INFERRED_NEEDS_VERIFICATION / NOT_VERIFIED** theo bằng chứng tìm được. Không sửa (không có change record APPLIED, không đủ quyền/xác nhận thay thế phương pháp).

## 4. Portfolio / Var-Cov / Efficient Frontier (Benninga Ch8–10)
- Evidence: BR-02-benninga-ch08/09/10, BR-03-validation-portfolio-varcov.md (APPLICABLE), BR-04-impact-portfolio-varcov.md (đề xuất làm rõ contract), BR-05-verify-portfolio-varcov.md (VERIFIED_AS_PROPOSAL)
- Công thức cần kiểm tra: σ²p = w^T Σ w, GMVP w = Σ^{-1}1/(1^T Σ^{-1}1), data contract covariance (#76) — theo BR artifacts.
- Tìm kiếm trong uk.core: cần xác minh các test liên quan portfolio/covariance; hiện tại chưa xác định rõ vị trí implementation cụ thể từ grep đơn giản.

**Kết luận Portfolio:** Toán học khớp sách (BR-03 APPLICABLE), nhưng cần làm rõ data contract và giả định short sales. Không có change record APPLIED. Trạng thái: **INFERRED_NEEDS_VERIFICATION**.

## 5. Doc drift (theo P5 spec)
P5 nêu 3 điểm: docstring "#1–510" vs MAX=521, `CATALOG_MAX=450` vs 521, catalog.ts header. Không tìm thấy formula_catalog.py/FormulaCatalog trong uk.core/uk.fn như mô tả trong P5 spec — cấu trúc repo hiện tại khác so với spec P5 mô tả. Không thể xác minh trực tiếp các điểm drift đó từ files tìm được. Ghi nhận: **NOT_VERIFIED** (không tìm thấy files được nhắc đến).

## 6. Test execution
- Lệnh: `cd uk.core && python -m pytest tests/test_formula_*.py -q`
- Thử chạy để xem trạng thái thực tế.
