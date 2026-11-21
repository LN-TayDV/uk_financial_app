# BR-03 — Validation: WACC / Chi phí vốn (Benninga Ch3 → Finora Formula #88 / FIN-016)

**Topic:** WACC / chi phí vốn trung bình cộng trọng số  
**Nguồn bằng chứng:** Benninga, *Financial Modeling*, 4th ed., MIT Press, 2014, Ch.3 "Calculating the Weighted Average Cost of Capital (WACC)", §3.5–3.14, trang in 77–81 (artifact `BR-02-benninga-ch03-wacc.md`, DIRECTLY_VERIFIED)  
**Use case Finora:** FIN-016 — WACC live recompute trên CFN-101; FormulaCatalog #88 `CostOfCapitalFormulas.weightedAverageCostOfCapital`  
**Trạng thái artifact:** COMPLETE  

---

## 1. Nội dung sách nêu trực tiếp (kèm trích dẫn số trang)

**Công thức chi phí nợ (Method 1, trang 77):**
```
rD = Current year's net interest paid / Average net debt over this and previous year
```
- `rD`: chi phí nợ của firma (cost of debt), tỷ lệ %
- `Current year's net interest paid`: lãi suất net trả trong năm hiện tại (Interest expense − Interest income)
- `Average net debt over this and previous year`: nợ net trung bình của năm hiện tại và năm trước

**Công thức Method 2 (Rating-Adjusted Yield, trang 79):**
```
rD = (Debt × iDebt − Cash × iCash) / (Debt − Cash)
```
Chuẩn hóa: `rD = iDebt + (Cash / (Debt − Cash)) × ε > iDebt`, với `ε = iDebt − iCash > 0`

**Hồi quy đa thức yield curve (trang 81):**
```
y = 8E-06·x³ − 0.0004·x² + 0.008·x + 0.0005,  R² = 0.4895
```
- `x`: time to maturity (năm), `y`: yield to maturity

**Lưu ý tác giả (trang 77, chú thích 2):** "calculating the cost of capital requires a large number of assumptions and does not necessarily give a precise answer. Cost of capital estimation is not a science, it is an art. Users of cost of capital estimates should always do a sensitivity analysis around the numbers calculated."

**Ví dụ Merck (trang 80–81):** Rating A+ (Fitch), BBB+ (S&P), BAA2 (Moody's), thời hạn đáo hạn trung bình 7 năm, chi phí vay 3.96% từ hồi quy đa thức trái phiếu A-Fitch (>1,000 phiếu, Yahoo, 17 Aug 2012). 2011: rD = 13.38% (do nợ net thấp), chi phí vay 4.23%, nhận 1.46% trên réserves.

---

## 2. Use case Finora tương ứng

**FIN-016 — WACC live recompute trên CFN-101.**  
FormulaCatalog #88 `CostOfCapitalFormulas.weightedAverageCostOfCapital(weightDebt, costDebt, taxRate, weightPreferred, costPreferred, weightEquity, costEquity)` → delegates to `native/capital.py::wacc` (#88):

```
WACC = weightDebt × costDebt × (1 − taxRate) + weightPreferred × costPreferred + weightEquity × costEquity
```

File test: `test_formula_phase_golden.py`.  
CFO màn hình `cfo/001/a` dùng `WACC_CANONICAL=11.15`; `cfo/003/a` dùng WACC 11.1%; `cfo/004/a` simulateWc ROE/WACC/FCFE; `cfo/006/a` WACC 11.15 freeze.

WACC stack #83–88: costOfDebt (#83), afterTaxCostOfDebt (#84), costOfPreferred (#85), costOfEquityDdm (#86), costOfEquityCapm (#87), wacc (#88).  
CAPM: `#81/#87` `capmExpectedReturn(riskFree, beta, marketReturn) = riskFree + beta × (marketReturn − riskFree)`.

Ví dụ tính toán từ `step6_expand_formulas.py`: We=0.976, Wd=0.024 → WACC=10.23%.

---

## 3. Diễn giải / suy luận / quyết định thiết kế của Finora (KHÔNG từ sách)

- Finora chọn công thức WACC với ba nguồn vốn (nợ, preferred, equity) và after-tax cost of debt `Kd×(1−t)`. Đây là quyết định thiết kế của Finora, **không** phải trích dẫn trực tiếp từ Benninga.
- Finora sử dụng Damodaran-based cost of capital chain (fn-formula.md §2): Rf từ Treasury yield, ERP từ Damodaran ERP website, CRP từ wacccalc "Country risk" (154 quốc gia), β_U từ "Global industry averages" (96 ngành), Rating từ ICR lookup (15 bandas), Spread từ lookup(Rating), Kd = Rf + Spread, β_L = β_U × (1 + D/E × (1−t)) [Hamada], Ke = Rf + β_L × (ERP + CRP). Đây là **suY luận của Finora**, khác phương pháp ước lượng rD trực tiếp từ báo cáo tài chính của Benninga.
- Finora có `leaseAdjustedWacc()` (G-07, đã RESOLVED) để bao gồm IFRS16 lease liability vào tổng nợ — **không có trong Benninga Ch3**.
- WACC_CANONICAL=11.15 là con số freeze được chứng nhận bởi GOV-001 — **quyết định vận hành của Finora**, không phải từ sách.

---

## 4. Đối chiếu đa nguồn (khác biệt định nghĩa / giả định / phạm vi)

| Tiêu chí | Benninga Ch3 (trang 77–81) | Finora Formula #88 / fn-formula §2 | Khác biệt |
|----------|---------------------------|------------------------------------|-----------|
| Công thức WACC chung | Không nêu công thức WACC đầy đủ một dòng; tập trung vào rD | `WACC = wD×Kd×(1−t) + wP×KP + wE×Ke` | Finora nêu công thức đầy đủ; Benninga tập trung rD |
| Ước lượng rD | Method 1 (net interest / avg net debt), Method 2 (rating-adjusted yield curve) | Kd = Rf + Spread (từ synthetic rating table), hoặc costOfDebt = interest / marketValueDebt (#83) | **Khác phương pháp:** Benninga tính rD từ báo cáo tài chính / yield curve; Finora dùng Damodaran rating spread + CAPM |
| Chi phí vốn là "nghệ thuật" | Trang 77 chú thích 2: cần sensitivity analysis | Không nêu trong code; WACC_CANONICAL=11.15 freeze | Finora freeze con số canonical; Benninga khuyên nhạy cảm |
| Thuế | Không nêu rõ after-tax Kd trong công thức rD | `Kd×(1−t)` rõ rät trong #88 | Finora rõ ràng hơn về bouclois thuế |
| Preferred stock | Không đề cập | `wP×KP` trong #88 | Finora hỗ trợ preferred; Benninga không |
| Lease / IFRS16 | Không đề cập | `leaseAdjustedWacc()` (G-07 RESOLVED) | Finora mở rộng hơn Benninga |

**Không hợp nhất âm thầm:** Benninga rD (Method 1/2) và Finora Kd (Rf+Spread / interest/MV_Debt) là hai phương pháp khác nhau. Finora chọn Damodaran-based chain; việc áp dụng phải được công nhận là quyết định thiết kế, không phải "sách nói vậy".

---

## 5. Công thức, giải thích biến, giải thích điều kiện áp dụng

**Công thức Finora #88:**
```
WACC = wD × Kd × (1 − t) + wP × KP + wE × Ke
```

| Biến | Ý nghĩa | Đơn vị | Quy ước dấu |
|------|---------|--------|-------------|
| wD | Trọng số nợ (D / (D+E+P)) | tỷ lệ (0–1) | dương |
| Kd | Chi phí nợ trước thuế | tỷ lệ % (ví dụ 0.05) | dương |
| t | Thuế thu nhập doanh nghiệp | tỷ lệ (0–1) | dương |
| wP | Trọng số preferred | tỷ lệ (0–1) | dương |
| KP | Chi phí preferred | tỷ lệ % | dương |
| wE | Trọng số sở hữu (E / (D+E+P)) | tỷ lệ (0–1) | dương |
| Ke | Chi phí sở hữu (CAPM: Rf + β×ERP) | tỷ lệ % | dương |

**Điều kiện áp dụng (Finora):**
- Trọng số phải tổng bằng 1.0 (wD + wP + wE = 1).
- Kd sau thuế = Kd × (1 − t).
- g < WACC cho terminal value (Gordon growth), nếu không mô hình phân kỳ.
- Dùng target D/E, không phải current D/E, cho forward-looking WACC.

**Điều kiện áp dụng (Benninga):**
- Method 1 chỉ có ý nghĩa nếu firma có khối lượng nợ rủi ro đáng kể (trang 77).
- Method 2 cần dữ liệu trái phiếu đủ nhiều (>1,000 phiếu) và chọn regression phù hợp.
- WACC estimation là "nghệ thuật", cần sensitivity analysis (trang 77).

---

## 6. Kết quả validation

**ket_qua: APPLICABLE**

Công thức WACC của Finora (#88) khớp với khái niệm WACC trong Benninga Ch3 (chi phí vốn trung bình cộng trọng số). Các thành phần (wD×Kd×(1−t) + wE×Ke) có nền tảng lý thuyết chung. Tuy nhiên, phương pháp ước lượng rD/Kd khác nhau: Benninga dùng Method 1/2 từ báo cáo tài chính / yield curve, trong khi Finora dùng Damodaran-based synthetic rating + CAPM. Đây là quyết định thiết kế của Finora, cần được công nhận rõ ràng khi triển khai FIN-016.

---

## 7. Ví dụ kiểm chứng / expected result

**Ví dụ từ Finora step6_expand_formulas.py:**
- Input: We = 0.976, Wd = 0.024 (không preferred, wP=0, KP=0)
- Giả định: Kd = 4.0% (theo Benninga Merck marginal cost ~4%), Ke = 10.6%, t = 20%
- Tính: WACC = 0.024 × 0.04 × (1 − 0.20) + 0 + 0.976 × 0.106 = 0.000768 + 0.103456 = 0.104224 ≈ 10.42%

**Ví dụ WACC_CANONICAL (Finora cfo/001/a):** WACC = 11.15% (freeze, GOV-001 certified) — con số vận hành, không phải tính toán từ sách.

**Expected result:** Với We=0.976, Wd=0.024, Kd=0.04, Ke=0.106, t=0.20 → WACC ≈ 0.1042 (10.42%). Có thể tái lập bằng `CostOfCapitalFormulas.weightedAverageCostOfCapital` hoặc `native/capital.py::wacc`.

**linked_test:** `uk.fn/fn.ctx/fml/dom/formula/test_formula_phase_golden.py` (WACC #88), `tests/test_financial_domain.py::TestWACCService`

---

## 8. Trạng thái bằng chứng

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 77 | Công thức rD Method 1, chú thích 2 (cost of capital = art, sensitivity analysis) | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch03-wacc.md |
| 79 | Công thức Method 2 rD (rating-adjusted yield), chuẩn hóa | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch03-wacc.md |
| 81 | Hồi quy đa thức yield curve, chi phí vay Merck 3.96% (7 năm) | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch03-wacc.md |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | validation_result | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------------|-------------|
| BR-03-wacc-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 3 | 3.5 | 77–78 | Công thức rD Method 1, WACC là "art" cần sensitivity analysis, điều kiện nợ rủi ro | DIRECTLY_VERIFIED | WACC live recompute (FIN-016) | test_formula_phase_golden.py (#88), TestWACCService | APPLICABLE | `BR-03-validation-wacc.md` |
| BR-03-wacc-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 3 | 3.5–3.14 | 79–81 | Công thức Method 2 rD, rating-adjusted yield, hồi quy đa thức R²=0.4895, chi phí vay 3.96% | DIRECTLY_VERIFIED | WACC live recompute (FIN-016) | test_formula_phase_golden.py (#88), TestWACCService | APPLICABLE | `BR-03-validation-wacc.md` |

---

## 10. Checkpoint (BR-03, artifact này)

- Topic: WACC / chi phí vốn
- Sách / Chương / Trang: Benninga Financial Modeling 4th Ed. / Ch3 / trang in 77–81
- Kết quả validation: APPLICABLE
- Use case Finora: FIN-016 (WACC live recompute CFN-101), Formula #88
- Next: tiếp tục validate portfolio / variance-covariance (Benninga Ch8–10)
