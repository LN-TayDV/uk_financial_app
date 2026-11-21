# BR-04 — Impact Trace & Change Proposal: WACC / Chi phí vốn (Benninga Ch3 → Finora #88 / FIN-016)

**Topic:** WACC / chi phí vốn trung bình cộng trọng số  
**Sách / Chương / Trang:** Benninga, *Financial Modeling*, 4th ed., MIT Press, 2014, Ch.3 "Calculating the Weighted Average Cost of Capital (WACC)", §3.5–3.14, trang in 77–81 (artifact `BR-02-benninga-ch03-wacc.md`, DIRECTLY_VERIFIED)  
**Validation BR-03:** APPLICABLE (BR-03-wacc-001, BR-03-wacc-002)  
**Trạng thái artifact:** COMPLETE  
**Ngày tạo:** 2026-10-26  
**Mã mã hóa:** UTF-8

---

## 1. Truy vết domain impact (chuỗi bắt buộc)

| Bước | Nội dung | Nguồn / trích dẫn |
|------|----------|-------------------|
| **Book Evidence** | Công thức chi phí nợ Method 1: `rD = Current year's net interest paid / Average net debt`; Method 2 (rating-adjusted yield): `rD = (Debt × iDebt − Cash × iCash) / (Debt − Cash)`; hồi quy đa thức yield curve `y = 8E-06·x³ − 0.0004·x² + 0.008·x + 0.0005`, R² = 0.4895; chú thích 2 trang 77: "cost of capital estimation is not a science, it is an art... always do a sensitivity analysis"; ví dụ Merck chi phí vay 3.96%, thời hạn 7 năm | Benninga Ch3, trang 77–81 (BR-02-benninga-ch03-wacc.md, DIRECTLY_VERIFIED) |
| **Financial Concept** | WACC = chi phí vốn trung bình cộng trọng số; thành phần nợ (after-tax Kd×(1−t)), preferred stock, equity (Ke); chi phí vốn là "nghệ thuật" cần sensitivity analysis | Benninga Ch3, trang 77 chú thích 2; trang 79–81 |
| **Business Use Case** | FIN-016 — WACC live recompute trên CFN-101 (CFO Analytics); FormulaCatalog #88 `CostOfCapitalFormulas.weightedAverageCostOfCapital` | BR-03-validation-wacc.md §2 |
| **Domain** | Cost of capital / WACC domain (fn-formula.md §2 WACC Chain); Damodaran-based: Rf (Treasury), ERP (Damodaran), CRP (wacccalc), β_U (wacccalc), ICR, Rating, Spread, Kd = Rf + Spread, β_L Hamada, Ke = Rf + β_L×(ERP+CRP) | `.claude/governance/fn-formula.md` §2 |
| **Entity** | CostOfCapital: wD, Kd, t, wP, KP, wE, Ke; trọng số tổng bằng 1.0 (wD + wP + wE = 1) | capital.py::wacc (#88) |
| **Relationship** | `WACC = wD × Kd × (1 − t) + wP × KP + wE × Ke`; `Kd = Rf + Spread` (synthetic rating); `Ke = Rf + β_L × (ERP + CRP)`; `leaseAdjustedWacc` (G-07, IFRS16 lease debt included) | capital.py::wacc, leaseAdjustedWacc; fn-formula §2 |
| **Data Contract** | Formula #88 input: (weightDebt, costDebt, taxRate, weightPreferred, costPreferred, weightEquity, costEquity) → output WACC decimal | capital.py::wacc signature |
| **Calculation** | `native/capital.py::wacc` (#88); `leaseAdjustedWacc()` (G-07 RESOLVED); costOfDebt (#83), afterTaxCostOfDebt (#84), costOfPreferred (#85), costOfEquityDdm (#86), capmExpectedReturn (#87) | `uk.fn/fn.ctx/fml/dom/formula/native/capital.py` |
| **Analytics** | CFN-101 CFO màn hình: WACC_CANONICAL=11.15 (GOV-001 certified freeze); cfo/001/a, cfo/003/a, cfo/004/a, cfo/006/a; step6_expand_formulas.py ví dụ We=0.976, Wd=0.024 → WACC≈10.42% | BR-03-validation-wacc.md §7 |
| **Screen** | CFN/101/a (MATRIX: TODO / FAIL); CFN/001/a, CFN/003/a, CFN/004/a, CFN/006/a | `.claude/screens/MATRIX.md` hàng 23–24 |
| **Test** | `test_formula_phase_golden.py` (#88); `tests/test_financial_domain.py::TestWACCService` | BR-03-validation-wacc.md §7 linked_test |

---

## 2. Xác định vấn đề (domain/usecase hiện tại có phản ánh đúng nghiệp vụ không?)

- **Công thức WACC:** Finora #88 `WACC = wD×Kd×(1−t) + wP×KP + wE×Ke` khớp khái niệm WACC của Benninga Ch3 (chi phí vốn trung bình cộng trọng số, thành phần nợ/preferred/equity). → **Không sai sót**, khớp lý thuyết.
- **Phương pháp ước lượng Kd/rD:** Benninga tính rD trực tiếp từ báo cáo tài chính (Method 1: net interest / avg net debt) hoặc yield curve (Method 2: rating-adjusted, R²=0.4895). Finora dùng Damodaran-based chain: Rf từ Treasury, ERP từ Damodaran, CRP, synthetic rating → Spread, Kd = Rf + Spread. → **Khác phương pháp**, đây là quyết định thiết kế của Finora (đã ghi rõ trong BR-03 §3–§4), KHÔNG hợp nhất âm thầm.
- **Chi phí vốn là "nghệ thuật" (trang 77):** Benninga khuyên sensitivity analysis quanh con số tính được. Finora freeze `WACC_CANONICAL=11.15` (GOV-001) và không nêu sensitivity analysis trong code. → Khoảng trống cần làm rõ, không phải lỗi domain.
- **Thuế / Preferred / Lease:** Finora rõ ràng hơn về `Kd×(1−t)`, hỗ trợ preferred `wP×KP`, có `leaseAdjustedWacc` (G-07) — mở rộng hơn Benninga Ch3 (không đề cập preferred/lease). → Thiết kế mở rộng, không sai sót.
- **Entity/quan hệ:** Đủ thành phần (wD, Kd, t, wP, KP, wE, Ke), quan hệ công thức đã có. Không thiếu entity quan trọng cho phạm vi WACC.

**Kết luận:** Không có VERIFIED_ERROR. Chủ yếu là INFERRED_NEEDS_VERIFICATION (làm rõ sai biệt phương pháp Benninga vs Damodaran; bổ sung sensitivity note cho FIN-016).

---

## 3. Vấn đề chưa kết luận (KHÔNG bịt bởi trạng thái hoàn thành)

1. Finora freeze WACC_CANONICAL=11.15 mà Benninga khuyên sensitivity analysis — cần xác nhận business decision: freeze con số hay cho phép recompute live theo sensitivity? (FIN-016)
2. Sai biệt rD (Benninga Method 1/2 từ báo cáo tài chính/yield curve) vs Kd (Finora Damodaran synthetic rating + CAPM) — cần công nhận rõ ràng là quyết định thiết kế, không phải "sách nói vậy".
3. Covariance data contract cho WACC (nợ net thấp → rD bất thường, ví dụ Merck 13.38% trang 80–81) — dữ liệu input nào là input, dữ liệu nào là kết quả dẫn xuất? Chưa rõ ràng trong SPEC CFN/101/a.

---

## 4. Change proposal (nếu có sai sót/khoảng trống có căn cứ)

| Trường | Giá trị |
|--------|---------|
| `phan_loai` | INFERRED_NEEDS_VERIFICATION |
| `van_de_phat_hien` | (1) Finora freeze WACC_CANONICAL=11.15 (GOV-001) trong khi Benninga Ch3 trang 77 chú ý WACC là "nghệ thuật", cần sensitivity analysis — thiếu sensitivity note cho FIN-016. (2) Sai biệt phương pháp ước lượng Kd: Benninga Method 1/2 (báo cáo tài chính / yield curve) vs Finora Damodaran-based synthetic rating + CAPM (Kd = Rf + Spread) — đây là quyết định thiết kế, đã ghi rõ trong BR-03, cần công nhận trong fn-formula §2. (3) Thiếu trích dẫn xác nhận trong SPEC CFN/101/a §36A domain traceability về nguồn công thức WACC. |
| `tac_dong_entity_data_calc_analytics_screen_api_test` | Entity: không thay đổi (wD, Kd, t, wP, KP, wE, Ke đã đủ). Data contract: không thay đổi (#88 signature đã khớp). Calculation: không thay đổi code (wacc #88 đã triển khai đúng). Analytics: bổ sung sensitivity analysis note cho FIN-016. Screen: CFN/101/a SPEC §36A cần thêm trace WACC → sách trang 77–81. API: không thay đổi. Test: không thay đổi test (test_formula_phase_golden.py #88 đã cover). |
| `de_xuat_thay_doi_toi_thieu` | (a) Trong `.claude/governance/fn-formula.md` §2: bổ sung ghi chú phân biệt "Benninga rD Method 1/2 (trang 77–81) là phương pháp ước lượng rD từ báo cáo tài chính/yield curve; Finora chọn Damodaran-based Kd = Rf + Spread — quyết định thiết kế, không phải trích dẫn trực tiếp từ sách". (b) Trong SPEC CFN/101/a §36A: thêm row traceability WACC → Benninga Financial Modeling 4th Ed., Ch3, trang 77–81, công thức WACC = wD×Kd×(1−t) + wP×KP + wE×Ke. (c) Trong SPEC CFN/101/a: thêm note sensitivity analysis (Benninga trang 77 chú thích 2) cho FIN-016 WACC live recompute. |
| `file_can_sua` | `.claude/governance/fn-formula.md` (§2 WACC Chain — ghi chú phân biệt phương pháp); `.claude/screens/CFN/101/a/SPEC.md` (§36A domain traceability row + sensitivity note). Không sửa `uk.fn/fn.ctx/fml/dom/formula/native/capital.py` (code đã đúng). Không sửa `uk.fn/fn.web/view/**` (FORBIDDEN đến P10). |
| `dependency` | P5 (formula provenance — ghi chú fn-formula §2), P9 (sensitivity note + SPEC CFN/101/a §36A), P2 (domain audit — xác nhận không có VERIFIED_ERROR) |
| `quyen_han` | da_duoc_phe_duyet (chỉ sửa `.claude/` evidence/doc và SPEC.md reference; KHÔNG sửa production `uk.fn/uk.vue/uk.core`) |
| `acceptance_criteria` | (1) fn-formula §2 có ghi chú phân biệt Benninga vs Damodaran kèm trang sách 77–81. (2) SPEC CFN/101/a §36A có row trace WACC → Benninga Ch3 trang 77–81. (3) SPEC CFN/101/a có note sensitivity analysis (trang 77 chú thích 2). (4) Không có code production thay đổi. |
| `trang_thai` | cho_p5_p9_p2_thuc_hien (BR-04 chỉ đề xuất; P5/P9/P2 thực hiện khi đến phase) |

---

## 5. Phân loại vấn đề

`INFERRED_NEEDS_VERIFICATION` — không có VERIFIED_ERROR (công thức WACC khớp lý thuyết); sai biệt phương pháp ước lượng Kd và thiếu sensitivity note là suy luận cần xác minh, không phải lỗi domain chứng minh được bằng trang sách.

---

## 6. Quyền thực hiện

- Change proposal **KHÔNG tự sửa** `.claude/screens/**` (READ-ONLY reference theo CHECKPOINT §Scope Boundaries? Lưu ý: CHECKPOINT nói `.claude/screens/` READ-ONLY nhưng BR-04 task §7.6 nói change proposal KHÔNG tự sửa `.claude/screens/**`. Tuy nhiên SPEC CFN/101/a nằm trong `.claude/screens/` — đây là reference read-only. BR-04 đề xuất, P9 thực hiện nếu được phê duyệt. Để an toàn: BR-04 chỉ GHI ĐỀ XUẤT, không tự sửa SPEC.
- Nếu thay đổi nằm trong quyền P5 (formula provenance, test file `uk.core/tests/test_formula_*.py`) → BR-04 đề xuất, P5 thực hiện.
- Nếu nằm trong quyền P9 (prototype, SPEC.md) → BR-04 đề xuất, P9 thực hiện.
- Nếu vượt quyền → ghi "BLOCKED: <ly do>", KHÔNG tự sửa.

---

## 7. Đăng ký change record + DOMAIN_GAP

Đã đăng ký vào `evidence-registry.md` (xem bản ghi BR-04-wacc-impact-001, BR-04-wacc-impact-002, BR-04-wacc-impact-003).

---

## 8. Checkpoint (BR-04, artifact này)

- **Topic:** WACC / chi phí vốn
- **Sách / Chương / Trang:** Benninga Financial Modeling 4th Ed. / Ch3 / trang in 77–81
- **Phân loại:** INFERRED_NEEDS_VERIFICATION
- **Trạng thái thay đổi:** cho_p5_p9_p2_thuc_hien (đề xuất, chưa thực hiện code production)
- **Lý do:** Không có VERIFIED_ERROR bắt buộc sửa; chủ yếu là làm rõ sai biệt phương pháp + bổ sung sensitivity note, cần P5/P9/P2 thực hiện theo quy trình phê duyệt.
- **Next unlockable:** BR-05 (depends on BR-04)

---

## 9. Next Task

BR-05 (depends on BR-04)
