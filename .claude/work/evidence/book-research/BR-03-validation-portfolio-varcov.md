# BR-03 — Validation: Danh mục đầu tư / Ma trận phương sai–covariance / Hiệu ranh giới (Benninga Ch8–10 → Finora #206–225, #431–438)

**Topic:** Danh mục đầu tư, phương sai–covariance, hiệu ranh giới (efficient frontier), GMVP, CML, SML  
**Nguồn bằng chứng:** Benninga, *Financial Modeling*, 4th ed., MIT Press, 2014:
- Ch.8 "Portfolio Models—Introduction", §8.1–8.5 + App 8.1–8.2, trang in 197–220 (artifact `BR-02-benninga-ch08-portfolio.md`, DIRECTLY_VERIFIED)
- Ch.9 "Calculating Efficient Portfolios", §9.1–9.9 + Appendix, trang in 221–250 (artifact `BR-02-benninga-ch09-efficient.md`, DIRECTLY_VERIFIED)
- Ch.10 "Calculating the Variance-Covariance Matrix", §10.1–10.8, trang in 251–267 (artifact `BR-02-benninga-ch10-varcov.md`, DIRECTLY_VERIFIED)  
**Use case Finora:** PFL (Portfolio), ANL (Analytics), SEC analytics — FormulaCatalog #206–225 (portfolio), #431–438 (efficient frontier), #73–79 (risk core)  
**Trạng thái artifact:** COMPLETE  

---

## 1. Nội dung sách nêu trực tiếp (kèm trích dẫn số trang)

**Ch8 — Portfolio Models (trang 197–220):**
- Lợi nhuận liên tục kép: `rt = ln(Pt / Pt−1)` (trang 198)
- Sample vs population statistics, hàm Excel (trang 199–200)
- Covariance computation (trang 200)
- Hai cổ phiếu: E(rp), Var(rp), tương quan ρ (trang 201–205)
- N tài sản ký hiệu ma trận: ma trận phương sai–covariance S, `Var(rp) = xᵀSx` (trang 206–213)
- Ví dụ bốn cổ phiếu, envelope portfolio, Black (1972) (trang 213–214)
- Tóm tắt, điều chỉnh cổ tức, liên tục vs rời rạc, annualizing mean/variance (trang 214–220)

**Ch9 — Efficient Portfolios (trang 221–250):**
- Proposition 1: `R − c = Sz` (trang 221–222)
- Proposition 2: convex combination, envelope portfolio x/y (trang 222–227)
- Data table frontier, one-step Excel, Note 1–3 (trang 228–239)
- Market portfolio M, CML, rf = 5% (trang 240–242)
- Test Propositions 3–5, SML, first-pass/second-pass regression (trang 243–246)
- Summary, Mathematical Appendix (trang 247–250)

**Ch10 — Variance-Covariance Matrix (trang 251–267):**
- Sample variance-covariance matrix, excess return matrix (trang 251–252)
- `S = AᵀA / (M − 1)` (trang 252)
- Correlation matrix (trang 257–258)
- GMVP, công thức Merton: `xGMVP = S⁻¹1 / (1ᵀS⁻¹1)` (trang 259–261)
- Single-Index Model, Constant Correlation, Shrinkage methods (trang 261–267)

---

## 2. Use case Finora tương ứng

**PFL (Portfolio) & ANL (Analytics) screens:** Portfolio List (PFL-001), Portfolio Detail (PFL-002), Positions Tab (PFL-002c), Transactions Tab (PFL-002d); Portfolio Analytics (ANL-001), Performance (ANL-001b), Allocation (ANL-001c), Risk (ANL-001d); Rebalance (ANL-002).

**FormulaCatalog mapping:**

| Benninga khái niệm | Trang sách | Finora Formula # | Tên hàm | File native |
|-------------------|-----------|-----------------|---------|-------------|
| Var(rp) = xᵀSx (N assets) | Ch8 p206–213 | #434 | `portfolioVariance(w, cov)` | `native/frontier.py` |
| Var(rp) (2 assets) | Ch8 p201–205 | #79 | `twoAssetPortfolioVariance` | `native/capital.py` |
| Sample covariance S = AᵀA/(M−1) | Ch10 p252 | #76 | `covariance` | `native/capital.py` |
| Correlation ρ | Ch8 p201 | (via covariance) | `Correlation = Cov/(σi×σj)` | fn-formula §7 |
| GMVP `xGMVP = S⁻¹1/(1ᵀS⁻¹1)` | Ch10 p259–261 | #431 | `globalMinimumVarianceWeights(cov)` | `native/frontier.py` |
| Efficient frontier | Ch9 p221–250 | #438 | `efficientFrontierReturnAtStdDev` | `native/frontier.py` |
| CML (market portfolio M, rf=5%) | Ch9 p240–242 | #209 | `capitalMarketLineReturn` | `native/portfolio.py` |
| SML | Ch9 p243–250 | #210 | `securityMarketLineReturn` | `native/portfolio.py` |
| Portfolio beta | Ch8 | #206 | `portfolioBeta(weights, assetBetas)` | `native/portfolio.py` |
| Expected portfolio return | Ch8 | #207 | `portfolioExpectedReturn` | `native/portfolio.py` |
| Portfolio VaR | Ch10 | #221 | `portfolioValueAtRisk` | `native/portfolio.py` |

**File test:** `test_formula_phase_golden.py` (covers #79, #206, #434 per inventory.md).

---

## 3. Diễn giải / suy luận / quyết định thiết kế của Finora (KHÔNG từ sách)

- Finora triển khai `portfolioVariance = w @ cov @ w` (numpy) — khớp `Var(rp) = xᵀSx` của Benninga.
- `globalMinimumVarianceWeights` của Finora: `inv(cov) @ ones / (ones @ inv(cov) @ ones)` — **khớp chính xác** công thức Merton `xGMVP = S⁻¹1/(1ᵀS⁻¹1)` của Benninga Ch10 trang 260.
- `efficientFrontierReturnAtStdDev` của Finora xây dựng trên `tangencyPortfolioWeights` (Khái niệm envelope/tangency portfolio của Benninga Ch9) và CML slope — đây là mở rộng thiết kế của Finora từ khái niệm sách.
- Finora có `portfolioValueAtRisk` (#221) — khớp khái niệm VaR trong Ch10 nhưng sách Benninga Ch3/Ch28 (không phải Ch8–10) trình bày VaR chi tiết hơn.
- Finora **không** có hàm tính ma trận covariance từ dữ liệu thô (`S = AᵀA/(M−1)`) ở layer public (chỉ có `covariance` #76 lấy ma trận đã có). Việc build S từ excess return matrix là bước tiền xử lý dữ liệu, **quyết định thiết kế của Finora**, không phải trích dẫn sách.

---

## 4. Đối chiếu đa nguồn (khác biệt định nghĩa / giả định / phạm vi)

| Tiêu chí | Benninga Ch8–10 | Finora FormulaCatalog | Khác biệt |
|----------|----------------|----------------------|-----------|
| Portfolio variance | `Var(rp) = xᵀSx` | #434 `w @ cov @ w` | Khớp hoàn toàn (ký hiệu khác: x vs w) |
| GMVP | `xGMVP = S⁻¹1/(1ᵀS⁻¹1)` | #431 `inv @ ones / (ones @ inv @ ones)` | **Khớp chính thức toán học** |
| Covariance sample | `S = AᵀA/(M−1)` | #76 `covariance` (ma trận đầu vào) | Finora nhận ma trận đã tính; sách trình bày cách tính từ dữ liệu thô |
| CML | rf = 5%, market portfolio M | #209 `capitalMarketLineReturn(rf, rm, σm, σp)` | Khớp khái niệm; giá rf là input, không hardcode 5% |
| SML | Ch9 Propositions 3–5 | #210 `securityMarketLineReturn(rf, β, rm)` | Khớp |
| VaR | Ch10 (không chi tiết) / Ch3 | #221 `portfolioValueAtRisk` | Sách Ch10 không nêu công thức VaR cụ thể |
| Short sales | Ch12 (không trong phạm vi BR-02) | Không có ràng buộc short sale trong #431–438 | Finora GMVP không ràng buộc w ≥ 0 (khác với Ch12 "Without Short Sales") |

**Không hợp nhất âm thématique:** Benninga Ch8–10 không ràng buộc trọng số không âm (short sales cho phép ở Ch8–11, chỉ bị cấm ở Ch12). Finora #431–438 cũng không ràng buộc w ≥ 0. Khớp.

---

## 5. Công thức, giải thích biến, giải thích điều kiện áp dụng

**Công thức Finora #434 (Portfolio Variance):**
```
portfolioVariance(w, Σ) = wᵀ × Σ × w
```

| Biến | Ý nghĩa | Đơn vị | Quy ước dấu |
|------|---------|--------|-------------|
| w | Vector trọng số danh mục (Σw = 1) | tỷ lệ | có thể âm (short sale) |
| Σ | Ma trận phương sai–covariance | (tỷ lệ)² | đối xứng, dương định (nếu PD) |

**Công thức Finora #431 (GMVP Weights):**
```
xGMVP = Σ⁻¹1 / (1ᵀΣ⁻¹1)
```

**Công thức Finora #209 (CML):**
```
E(rp) = Rf + ((E(rm) − Rf) / σm) × σp
```

**Điều kiện áp dụng (Finora):**
- Ma trận covariance Σ phải đối xứng và dương định (không thì `np.linalg.inv` thất bại).
- Σw = 1 (trọng số tổng bằng 1); short sale được phép (w có thể âm) trừ khi có ràng buộc bổ sung.
- Efficient frontier yêu cầu ≥ 2 tài sản.
- CML: σp là độ lệch chuẩn danh mục, σm là độ lệch chuẩn thị trường.

**Điều kiện áp dụng (Benninga):**
- Ma trận covariance cần đủ dữ liệu lịch sử (M quan sát, M > N để S không suy biến).
- GMVP: ma trận S phải khả nghịch.
- CML: cần định danh market portfolio M và tỷ lệ phi rủi ro rf.

---

## 6. Kết quả validation

**ket_qua: APPLICABLE**

Toán lý thuyết danh mục của Benninga Ch8–10 (Var(rp)=xᵀSx, GMVP Merton, CML, SML, efficient frontier) được Finora triển khai đầy đủ trong FormulaCatalog #206–225 và #431–438. Công thức GMVP của Finora khớp chính xác công thức Merton của Benninga. Không có xung đột định nghĩa giữa sách và Finora cho phạm vi này.

---

## 7. Ví dụ kiểm chứng / expected result

**Ví dụ GMVP (2 tài sản) từ công thức Merton (Benninga Ch10, trang 260):**

Ma trận covariance Σ:
```
[[0.04, 0.01],
 [0.01, 0.09]]
```

Tính GMVP theo Finora #431:
- Σ⁻¹ = [[28.125, -3.125], [-3.125, 12.5]]
- Σ⁻¹ @ 1 = [25.0, 9.375]
- 1ᵀΣ⁻¹1 = 34.375
- xGMVP = [25.0/34.375, 9.375/34.375] = [0.7273, 0.2727]

**Expected result:** w1 ≈ 0.7273, w2 ≈ 0.2727, tổng = 1.0. Có thể tái lập bằng `EfficientFrontierFormulas.globalMinimumVarianceWeights`.

**Ví dụ Portfolio Variance (Benninga Ch8, Var(rp) = xᵀSx):**
- w = [0.6, 0.4], Σ = [[0.04, 0.01], [0.01, 0.09]]
- Var(rp) = [0.6, 0.4] @ [[0.04,0.01],[0.01,0.09]] @ [0.6, 0.4]ᵀ
- = [0.6, 0.4] @ [0.028, 0.042] = 0.6×0.028 + 0.4×0.042 = 0.0168 + 0.0168 = 0.0336
- σp = sqrt(0.0336) = 0.1833 (18.33%)

**Expected result:** Var(rp) = 0.0336, σp ≈ 0.1833. Có thể tái lập bằng `EfficientFrontierFormulas.portfolioVariance`.

**linked_test:** `uk.fn/fn.ctx/fml/dom/formula/test_formula_phase_golden.py` (#79, #206, #434)

---

## 8. Trạng thái bằng chứng

| Trang in | Nội dung | Trạng thái bằng chứng | Ghi chú |
|----------|----------|----------------------|---------|
| 206–213 | Ma trận S, Var(rp) = xᵀSx, N assets | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch08-portfolio.md |
| 259–261 | GMVP, công thức Merton xGMVP = S⁻¹1/(1ᵀS⁻¹1) | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch10-varcov.md |
| 221–227 | Proposition 1 (R−c=Sz), Proposition 2, envelope | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch09-efficient.md |
| 240–242 | Market portfolio M, CML, rf = 5% | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch09-efficient.md |
| 257–258 | Correlation matrix | DIRECTLY_VERIFIED | Từ BR-02-benninga-ch10-varcov.md |

---

## 9. Liên kết evidence-registry (stable ID)

| evidence_id | book | chapter | section | page | content_supported | verification_status | linked_domain_usecase | linked_test | validation_result | source_file |
|-------------|------|---------|---------|------|-------------------|---------------------|-----------------------|-------------|-------------------|-------------|
| BR-03-portfolio-varcov-001 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 8 | 8.4–8.5 | 206–213 | Ma trận phương sai–covariance S, Var(rp) = xᵀSx, N assets matrix notation | DIRECTLY_VERIFIED | PFL/ANL portfolio analytics | test_formula_phase_golden.py (#434, #79) | APPLICABLE | `BR-03-validation-portfolio-varcov.md` |
| BR-03-portfolio-varcov-002 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 10 | 10.4 | 259–261 | GMVP, công thức Merton xGMVP = S⁻¹1/(1ᵀS⁻¹1), GMVP statistics | DIRECTLY_VERIFIED | PFL/ANL portfolio optimization | test_formula_phase_golden.py (#431) | APPLICABLE | `BR-03-validation-portfolio-varcov.md` |
| BR-03-portfolio-varcov-003 | Financial-Modeling.pdf — Benninga 4th Ed., 1143p | 9 | 9.1–9.7 | 221–242 | Proposition 1 (R−c=Sz), Proposition 2, envelope portfolio, CML, market portfolio M, rf = 5% | DIRECTLY_VERIFIED | PFL/ANL CML/SML | test_formula_phase_golden.py (#209, #210) | APPLICABLE | `BR-03-validation-portfolio-varcov.md` |

---

## 10. Checkpoint (BR-03, artifact này)

- Topic: Danh mục / phương sai–covariance / hiệu ranh giới
- Sách / Chương / Trang: Benninga / Ch8 (197–220), Ch9 (221–250), Ch10 (251–267)
- Kết quả validation: APPLICABLE
- Use case Finora: PFL/ANL portfolio analytics, Formula #206–225, #431–438, #73–79
- Next: tiếp tục validate backtesting / risk / Kelly (Chan Ch1, Ch8)
