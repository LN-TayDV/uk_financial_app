# BR-04 — Impact Trace & Change Proposal: Danh mục / Phương sai–covariance / Hiệu ranh giới / GMVP (Benninga Ch8–10 → Finora #206–225, #431–438)

**Topic:** Danh mục đầu tư, phương sai–covariance, hiệu ranh giới (efficient frontier), GMVP, CML, SML  
**Sách / Chương / Trang:** Benninga, *Financial Modeling*, 4th ed., MIT Press, 2014:
- Ch.8 "Portfolio Models—Introduction", §8.1–8.5 + App 8.1–8.2, trang in 197–220 (artifact `BR-02-benninga-ch08-portfolio.md`, DIRECTLY_VERIFIED)
- Ch.9 "Calculating Efficient Portfolios", §9.1–9.9 + Appendix, trang in 221–250 (artifact `BR-02-benninga-ch09-efficient.md`, DIRECTLY_VERIFIED)
- Ch.10 "Calculating the Variance-Covariance Matrix", §10.1–10.8, trang in 251–267 (artifact `BR-02-benninga-ch10-varcov.md`, DIRECTLY_VERIFIED)  
**Validation BR-03:** APPLICABLE (BR-03-portfolio-varcov-001, -002, -003)  
**Trạng thái artifact:** COMPLETE  
**Ngày tạo:** 2026-10-26  
**Mã mã hóa:** UTF-8

---

## 1. Truy vết domain impact (chuỗi bắt buộc)

| Bước | Nội dung | Nguồn / trích dẫn |
|------|----------|-------------------|
| **Book Evidence** | Lợi nhuận liên tục kép `rt = ln(Pt/Pt−1)` (trang 198); ma trận phương sai–covariance S, `Var(rp) = xᵀSx` (trang 206–213); hai cổ phiếu E(rp), Var(rp), ρ (trang 201–205); mẫu covariance `S = AᵀA/(M−1)` (trang 252); correlation matrix (trang 257–258); Proposition 1 `R − c = Sz` (trang 221–222); Proposition 2 convex combination, envelope portfolio (trang 222–227); Market portfolio M, CML, rf = 5% (trang 240–242); GMVP công thức Merton `xGMVP = S⁻¹1/(1ᵀS⁻¹1)` (trang 259–261); Single-Index Model, Constant Correlation, Shrinkage (trang 261–267) | Benninga Ch8 (197–220), Ch9 (221–250), Ch10 (251–267), BR-02-*-portfolio/varcov/efficient.md, DIRECTLY_VERIFIED |
| **Financial Concept** | Portfolio variance, variance–covariance matrix, global minimum variance portfolio, efficient frontier, capital market line, security market line, portfolio beta | Benninga Ch8–Ch10 |
| **Business Use Case** | PFL (Portfolio) & ANL (Analytics): Portfolio List (PFL-001), Portfolio Detail (PFL-002), Positions (PFL-002c), Transactions (PFL-002d); Portfolio Analytics (ANL-001), Performance (ANL-001b), Allocation (ANL-001c), Risk (ANL-001d); Rebalance (ANL-002) | BR-03-validation-portfolio-varcov.md §2 |
| **Domain** | Portfolio optimization / analytics domain (FormulaCatalog #206–225, #431–438, #73–79) | fn-formula.md §7; BR-03-validation-portfolio-varcov.md §2 |
| **Entity** | Portfolio weights w (Σw = 1, có thể âm = short sale), covariance matrix Σ (đối xứng, dương định), expected returns μ | frontier.py, portfolio.py |
| **Relationship** | `Var(rp) = wᵀ × Σ × w`; `xGMVP = Σ⁻¹1 / (1ᵀΣ⁻¹1)` (Merton); `E(rp) = Rf + ((E(rm) − Rf) / σm) × σp` (CML); `E(r) = Rf + β × (Rm − Rf)` (SML); `Beta = Cov(Ri, Rm) / Var(Rm)` | frontier.py::portfolioVariance, globalMinimumVarianceWeights, efficientFrontierReturnAtStdDev; portfolio.py::capitalMarketLineReturn, securityMarketLineReturn, portfolioBeta |
| **Data Contract** | Formula #434 input: (weights w, covariance Σ) → variance float; #431 input: (covariance Σ) → GMVP weights list; #76 input: covariance matrix đã tính → covariance output; #209 input: (rf, rm, σm, σp) → CML return; #210 input: (rf, β, rm) → SML return | native/frontier.py, native/portfolio.py signatures |
| **Calculation** | `native/frontier.py` (#431 GMVP, #434 portfolioVariance, #438 efficientFrontier, #431–438); `native/portfolio.py` (#206 portfolioBeta, #207 portfolioExpectedReturn, #209 CML, #210 SML, #221 VaR); `native/capital.py` (#76 covariance, #79 twoAssetPortfolioVariance) | uk.fn/fn.ctx/fml/dom/formula/native/ |
| **Analytics** | ANL-001 Portfolio Analytics, ANL-001b Performance, ANL-001c Allocation, ANL-001d Risk; PFL-002 Portfolio Detail | REGISTRY.md §ANL, §PFL |
| **Screen** | PFL/002/a (Portfolio Detail, TODO/FAIL), ANL/001/a (Portfolio Analytics, DONE/PASS), ANL/001d/a (Risk tab) | `.claude/screens/MATRIX.md` hàng 44, 27 |
| **Test** | `test_formula_phase_golden.py` (#79, #206, #434 per inventory.md) | BR-03-validation-portfolio-varcov.md §7 linked_test |

---

## 2. Xác định vấn đề (domain/usecase hiện tại có phản ánh đúng nghiệp vụ không?)

- **Portfolio variance:** Finora #434 `portfolioVariance = w @ cov @ w` khớp chính xác `Var(rp) = xᵀSx` của Benninga Ch8 trang 206–213 (ký hiệu x vs w khác nhau nhưng cùng ý nghĩa). → **Khớp hoàn toàn.**
- **GMVP:** Finora #431 `inv(cov) @ ones / (ones @ inv(cov) @ ones)` khớp chính xác công thức Merton `xGMVP = S⁻¹1/(1ᵀS⁻¹1)` của Benninga Ch10 trang 259–261. → **Khớp chính thức toán học.**
- **CML / SML:** Finora #209 `capitalMarketLineReturn`, #210 `securityMarketLineReturn` khớp khái niệm Benninga Ch9 (market portfolio M, rf = 5%, CML, SML). Giá rf là input, không hardcode 5% — quyết định thiết kế hợp lý. → **Khớp.**
- **Covariance từ dữ liệu thô:** Benninga trình bày `S = AᵀA/(M−1)` từ excess return matrix (Ch10 trang 252). Finora #76 `covariance` nhận ma trận đã tính; việc build S từ dữ liệu thô là tiền xử lý dữ liệu, **quyết định thiết kế của Finora**, không phải trích dẫn sách. → Không sai sót, cần làm rõ data contract.
- **Short sales:** Benninga Ch8–11 cho phép short sales (trọng số âm), chỉ cấm ở Ch12 ("Without Short Sales"). Finora #431–438 không ràng buộc w ≥ 0. → **Khớp** (không cần thay đổi).
- **Entity/quan hệ:** Đủ entity (weights, covariance, expected returns), quan hệ công thức đã đầy đủ. Không thiếu entity quan trọng cho phạm vi danh mục/hiệu ranh giới.

**Kết luận:** Không có VERIFIED_ERROR. Chủ yếu là INFERRED_NEEDS_VERIFICATION (làm rõ GMVP short sales assumption + covariance data contract #76: input ma trận đã tính vs tính từ dữ liệu thô).

---

## 3. Vấn đề chưa kết luận (KHÔNG bịt bởi trạng thái hoàn thành)

1. GMVP #431 không ràng buộc w ≥ 0 (short sale được phép) — khớp Benninga Ch8–11 nhưng cần xác nhận business decision: Finora cho phép short sale trong portfolio optimization hay không? (Ảnh hướng PFL/ANL)
2. Covariance data contract #76: Finora nhận covariance matrix đã tính; sách Benninga trình bày cách tính S từ excess return matrix. Dữ liệu input nào là input, dữ liệu nào là kết quả dẫn xuất? Chưa rõ ràng trong SPEC PFL/ANL.
3. CML rf = 5% (Benninga trang 240–242) vs Finora rf là input (không hardcode) — cần xác nhận giá rf mặc định cho màn PFL/ANL.

---

## 4. Change proposal (nếu có sai sót/khoảng trống có căn cứ)

| Trường | Giá trị |
|--------|---------|
| `phan_loai` | INFERRED_NEEDS_VERIFICATION |
| `van_de_phat_hien` | (1) Công thức GMVP #431 khớp chính xác Merton (Benninga Ch10 trang 260) — không sai sót. (2) Thiếu xác nhận ràng buộc short sale (w ≥ 0) cho GMVP/efficient frontier — Benninga Ch8–11 cho phép, Ch12 cấm; Finora chưa ràng buộc, cần quyết định nghiệp vụ. (3) Thiếu làm rõ data contract covariance #76: input ma trận đã tính vs tính từ dữ liệu thô (S = AᵀA/(M−1), Benninga Ch10 trang 252). (4) Thiếu traceability row trong SPEC PFL/002/a và ANL/001/a §36A liên kết đến Benninga Ch8–10. |
| `tac_dong_entity_data_calc_analytics_screen_api_test` | Entity: không thay đổi (w, Σ, μ đã đủ). Data contract: cần làm rõ #76 covariance input là ma trận đã tính (không tự build từ dữ liệu thô). Calculation: không thay đổi code (#431, #434, #438 đã đúng). Analytics: PFL/ANL cần note short sale assumption + covariance source. Screen: PFL/002/a, ANL/001/a SPEC §36A cần thêm trace đến Benninga Ch8–10. API: không thay đổi. Test: không thay đổi test (#434, #79, #206 đã cover). |
| `de_xuat_thay_doi_toi_thieu` | (a) Trong `.claude/governance/fn-formula.md` §7 Risk Metrics: bổ sung ghi chú data contract #76 covariance (ma trận đầu vào đã tính, không build từ raw data theo Benninga S = AᵀA/(M−1) trang 252). (b) Trong SPEC PFL/002/a và ANL/001/a §36A: thêm row traceability portfolio variance/GMVP → Benninga Financial Modeling 4th Ed., Ch8 trang 206–213, Ch10 trang 259–261, Ch9 trang 221–227. (c) Trong SPEC PFL/002/a: thêm note về short sale assumption (w có thể âm, khớp Benninga Ch8–11; Ch12 cấm short sale chưa áp dụng). |
| `file_can_sua` | `.claude/governance/fn-formula.md` (§7 Risk Metrics — ghi chú data contract covariance); `.claude/screens/PFL/002/a/SPEC.md` (§36A); `.claude/screens/ANL/001/a/SPEC.md` (§36A). Không sửa `native/frontier.py` (code đã đúng). Không sửa production `uk.fn/uk.vue/uk.core`. |
| `dependency` | P5 (formula provenance — data contract #76), P9 (SPEC PFL/002/a, ANL/001/a §36A + short sale note), P2 (domain audit — xác nhận không có VERIFIED_ERROR) |
| `quyen_han` | da_duoc_phe_duyet (chỉ sửa `.claude/` evidence/doc và SPEC.md reference; KHÔNG sửa production) |
| `acceptance_criteria` | (1) fn-formula §7 có ghi chú data contract #76 covariance kèm trang sách 252. (2) SPEC PFL/002/a §36A có row trace portfolio variance → Benninga Ch8 trang 206–213. (3) SPEC ANL/001/a §36A có row trace GMVP → Benninga Ch10 trang 259–261. (4) SPEC PFL/002/a có note short sale assumption. (5) Không có code production thay đổi. |
| `trang_thai` | cho_p5_p9_p2_thuc_hien (BR-04 chỉ đề xuất; P5/P9/P2 thực hiện khi đến phase) |

---

## 5. Phân loại vấn đề

`INFERRED_NEEDS_VERIFICATION` — không có VERIFIED_ERROR (công thức variance/GMVP/CML/SML khớp chính xác Benninga); thiếu xác nhận short sale assumption và data contract covariance là suy luận cần xác minh.

---

## 6. Quyền thực hiện

- Change proposal **KHÔNG tự sửa** production `uk.fn/uk.vue/uk.core` (READ-ONLY đến P4/P9), KHÔNG tự sửa `.claude/screens/**` SPEC (READ-ONLY reference, đề xuất cho P9).
- Nếu nằm trong quyền P5 (formula provenance, test file) → P5 thực hiện.
- Nếu nằm trong quyền P9 (prototype, SPEC.md) → P9 thực hiện.
- Nếu domain entity/relationship/business rule (s4-investment-architecture) → P2/P9 thực hiện.
- Nếu vượt quyền → ghi "BLOCKED: <ly do>", KHÔNG tự sửa.

---

## 7. Đăng ký change record + DOMAIN_GAP

Đã đăng ký vào `evidence-registry.md` (xem bản ghi BR-04-portfolio-varcov-impact-001, -002, -003).

---

## 8. Checkpoint (BR-04, artifact này)

- **Topic:** Danh mục / phương sai–covariance / hiệu ranh giới / GMVP
- **Sách / Chương / Trang:** Benninga / Ch8 (197–220), Ch9 (221–250), Ch10 (251–267)
- **Phân loại:** INFERRED_NEEDS_VERIFICATION
- **Trạng thái thay đổi:** cho_p5_p9_p2_thuc_hien (đề xuất, chưa thực hiện code production)
- **Lý do:** Không có VERIFIED_ERROR bắt buộc sửa; cần làm rõ short sale assumption + covariance data contract, cần P5/P9/P2 thực hiện theo quy trình phê duyệt.
- **Next unlockable:** BR-05 (depends on BR-04)

---

## 9. Next Task

BR-05 (depends on BR-04)
