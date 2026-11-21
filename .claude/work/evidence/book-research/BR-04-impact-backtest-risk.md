# BR-04 — Impact Trace & Change Proposal: Backtesting / Quản lý rủi ro / Kelly / CPPI / Stop loss (Chan Ch1, Ch8 → Finora #41, #73, #76, #221–223)

**Topic:** Backtesting, quản lý rủi ro, công thức Kelly, stop loss, CPPI, chỉ số rủi ro  
**Sách / Chương / Trang:** Chan, *Algorithmic Trading: Winning Strategies and Their Rationale*, 1st ed., Wiley, 2013:
- Ch.1 "Backtesting and Automated Execution", §1.1–1.8, trang in 1–38 (artifact `BR-02-chan-ch01-backtest.md`, DIRECTLY_VERIFIED)
- Ch.8 "Risk Management", §8.1–8.5, trang in 169–186 (artifact `BR-02-chan-ch08-risk.md`, DIRECTLY_VERIFIED)  
**Validation BR-03:** APPLICABLE (risk metrics: BR-03-backtest-risk-003) + NEEDS_BUSINESS_DECISION (Kelly/CPPI/stop loss: BR-03-backtest-risk-001, -002)  
**Trạng thái artifact:** COMPLETE  
**Ngày tạo:** 2026-10-26  
**Mã mã hóa:** UTF-8

---

## 1. Truy vết domain impact (chuỗi bắt buộc)

| Bước | Nội dung | Nguồn / trích dẫn |
|------|----------|-------------------|
| **Book Evidence** | Backtesting định nghĩa, quy trình khoa học, out-of-sample (trang 1–3); look-ahead bias (trang 3–4); data-snooping bias, cross-validation (trang 4–6); survivorship bias (trang 9); short-sale constraints (trang 11–12); statistical significance, hypothesis testing (trang 16–18); Kelly formula single strategy `f = m / s²` (trang 172, công thức 8.1); Kelly multi-portfolio `F = C⁻¹·M` (trang 173, công thức 8.2); maximum leverage constraint `Fmax / Σ|Fᵢ|` (trang 173); Monte Carlo g(f), maximum drawdown constraint (trang 176–179); CPPI separated account, high water mark reset (trang 180–181); stop loss thoát vị thế khi unrealized P&L xuống ngưỡng (trang 182); leading risk indicators VIX, TED spread (trang 184–185) | Chan Ch1 (1–38), Ch8 (169–186), BR-02-chan-ch01-backtest.md, BR-02-chan-ch08-risk.md, DIRECTLY_VERIFIED |
| **Financial Concept** | Kelly optimal leverage, CPPI, stop loss, VaR, maximum drawdown, downside deviation, Sharpe ratio, look-ahead/data-snooping/survivorship bias | Chan Ch1, Ch8 |
| **Business Use Case** | ANL-001d Risk tab, PFL/ANL analytics: monitoring rủi ro danh mục (VaR, drawdown, downside deviation, Sharpe) | BR-03-validation-backtest-risk.md §2 |
| **Domain** | Risk management domain (FormulaCatalog #41 Sharpe, #73 variance, #76 covariance, #221 portfolioValueAtRisk, #222 maximumDrawdown, #223 downsideDeviation) | fn-formula.md §7; BR-03-validation-backtest-risk.md §2 |
| **Entity** | Risk metrics: portfolioValue, portfolioReturn, portfolioStdDev, zScore (VaR); peakValue, troughValue (drawdown); returns, mar (downside deviation); Kelly f (leverage), CPPI parameters, stop loss threshold | portfolio.py, capital.py |
| **Relationship** | `VaR = max(0, −(return − z×σ) × value)`; `maximumDrawdown = (peak − trough) / peak`; `downsideDeviation = sqrt(Σ(min(r−mar,0))² / n)`; `Sharpe = (Rp − Rf) / σp`; Kelly `f = m / s²`, `F = C⁻¹·M` | portfolio.py::portfolioValueAtRisk, maximumDrawdown, downsideDeviation; fn-formula §7 Sharpe; Chan Ch8 công thức 8.1, 8.2 (KHÔNG trong Finora) |
| **Data Contract** | Formula #221 input: (portfolioValue, portfolioReturn, portfolioStdDev, zScore) → VaR float; #222 input: (peakValue, troughValue) → drawdown float; #223 input: (returns, mar) → downside deviation float; #41 input: (Rp, Rf, σp) → Sharpe float | native/portfolio.py signatures |
| **Calculation** | `native/portfolio.py` (#221 VaR, #222 maxDrawdown, #223 downsideDeviation); `native/capital.py` (#73 variance, #76 covariance); fn-formula §7 Sharpe (#41). Kelly `f = m/s²`, `F = C⁻¹M`, CPPI, stop loss **KHÔNG có** trong FormulaCatalog. | uk.fn/fn.ctx/fml/dom/formula/native/portfolio.py |
| **Analytics** | ANL-001d Risk tab (VaR, drawdown, downside deviation, Sharpe) | REGISTRY.md §ANL |
| **Screen** | ANL/001d/a (Risk tab, phần của ANL-001, DONE/PASS) | `.claude/screens/MATRIX.md` hàng 27 |
| **Test** | `test_formula_phase_golden.py` (risk metrics); `tests/test_financial_domain.py::TestWACCService` (domain service pattern tham khảo) | BR-03-validation-backtest-risk.md §7 linked_test |

---

## 2. Xác định vấn đề (domain/usecase hiện tại có phản ánh đúng nghiệp vụ không?)

- **VaR / Drawdown / Downside Deviation / Sharpe:** Finora đã triển khai đầy đủ (#221, #222, #223, #41) khớp khái niệm quản lý rủi ro của Chan Ch8. → **APPLICABLE**, không sai sót.
- **Kelly formula (`f = m/s²`, `F = C⁻¹M`):** Chan Ch8 trang 172–173. Finora **không có** trong FormulaCatalog (không có hàm `kellyLeverage`, `optimalLeverage`). → **Khoảng trống chức năng**, không phải lỗi domain.
- **CPPI:** Chan Ch8 trang 180–181. Finora **không có**. → **Khoảng trống chức năng**.
- **Stop loss:** Chan Ch8 trang 182. Finora **không có**. → **Khoảng trống chức năng**.
- **Backtesting engine:** Chan Ch1 toàn chương (look-ahead, data-snooping, survivorship, statistical significance). Finora **không có backtesting engine**; đây là quy trình vận hành/best practice, không phải công thức toán học. → **Quyết định thiết kế**, không phải thiếu bằng chứng sách.
- **Entity/quan hệ:** Các entity risk metrics (VaR, drawdown, downside deviation) đã đủ. Kelly/CPPI/stop loss entity chưa có (chưa triển khai). Không tự tạo entity chỉ để khớp sách — chỉ khi có nhu cầu nghiệp vụ xác thực.

**Kết luận:** Có DOMAIN_GAP (Kelly, CPPI, stop loss, backtesting engine) → NEEDS_BUSINESS_DECISION. Không có VERIFIED_ERROR cho các chỉ số rủi ro chuẩn đã triển khai.

---

## 3. Vấn đề chưa kết luận (KHÔNG bịt bởi trạng thái hoàn thành)

1. Finora cần công thức Kelly (optimal leverage / position sizing) hay không? Đây là quyết định nghiệp vụ, không phải việc sao chép từ sách. Nếu có → cần triển khai `kellyLeverage` (f = m/s²) và `multiPortfolioKelly` (F = C⁻¹M) vào FormulaCatalog.
2. Finora cần CPPI, stop loss, backtesting engine hay không? Cần quyết định nghiệp vụ trước khi triển khai.
3. Look-ahead bias, data-snooping bias, survivorship bias là quy trình vận hành — Finora có quy trình kiểm soát chất lượng backtest hay không? Chưa rõ.
4. Test cho Kelly/CPPI/stop loss: `none-yet` (chưa có hàm, chưa có test).

---

## 4. Change proposal (nếu có sai sót/khoảng trống có căn cứ)

| Trường | Giá trị |
|--------|---------|
| `phan_loai` | DOMAIN_GAP |
| `van_de_phat_hien` | (1) Công thức Kelly `f = m/s²` (Chan Ch8 trang 172) và `F = C⁻¹M` (trang 173) **không có** trong Finora FormulaCatalog (#1–521). (2) CPPI (Chan Ch8 trang 180–181) **không có**. (3) Stop loss (Chan Ch8 trang 182) **không có**. (4) Backtesting engine (Chan Ch1 trang 1–38, look-ahead/data-snooping/survivorship/statistical significance) **không có** — đây là quy trình, không phải công thức. (5) Các chỉ số rủi ro chuẩn (VaR #221, drawdown #222, downside deviation #223, Sharpe #41) đã triển khai đầy đủ, không sai sót. |
| `tac_dong_entity_data_calc_analytics_screen_api_test` | Entity: nếu Finora quyết định triển Kelly → cần entity KellyLeverage (f, m, s², half-Kelly, max leverage constraint) + CPPI entity (equity, subaccount, cash, high water mark) + stop loss entity (threshold, unrealized P&L). Data contract: mới (không có hiện tại). Calculation: mới (native/portfolio.py thêm hàm kellyLeverage, multiPortfolioKelly, cppi, stopLoss). Analytics: ANL-001d Risk có thể mở rộng thêm Kelly/CPPI/stop loss tab. Screen: ANL/001d/a SPEC có thể thêm các tab mới. API: mới (nếu P6 backend expose). Test: mới (test_formula_phase_golden.py thêm test Kelly/CPPI/stop loss). |
| `de_xuat_thay_doi_toi_thieur` | KHÔNG tự triển khai. Chỉ ghi nhận DOMAIN_GAP và đề xuất: (a) Nếu business decision YES → triển khai Kelly `f = m/s²` và `F = C⁻¹M` vào `native/portfolio.py` (hoặc file mới `native/kelly.py`), đăng ký vào FormulaCatalog, thêm test vào `test_formula_phase_golden.py`. (b) Nếu business decision YES → triển khai CPPI + stop loss tương tự. (c) Nếu business decision NO → đánh dấu là DOMAIN_GAP bị chặn, không triển khai, ghi lý do. |
| `file_can_sua` | Nếu được phê duyệt: `uk.fn/fn.ctx/fml/dom/formula/native/portfolio.py` (thêm hàm Kelly/CPPI/stop loss), `uk.fn/fn.ctx/fml/dom/formula/formula_catalog.py` (đăng ký hàm mới), `test_formula_phase_golden.py` (thêm test). Hiện tại: KHÔNG tự sửa (chỉ đề xuất). |
| `dependency` | P2 (domain audit — xác nhận DOMAIN_GAP), P5 (formula provenance — nếu triển khai hàm mới), P6 (backend API — nếu expose), P9 (screen ANL/001d/a nếu thêm tab) |
| `quyen_han` | vuot_quyen (BR-04 KHÔNG tự triển khai domain entity/relationship/business rule mới; chỉ đề xuất, P2/P5/P6/P9 thực hiện sau khi business decision) |
| `acceptance_criteria` | (1) Có business decision rõ ràng (YES/NO) cho Kelly/CPPI/stop loss/backtesting. (2) Nếu YES: hàm mới có trong FormulaCatalog, có test pass, có traceability đến Chan Ch8 trang 172–186. (3) Nếu NO: đánh dấu DOMAIN_GAP + BLOCKED_REASON + lý do business decision. (4) Không tự tạo entity chỉ để khớp sách không có nhu cầu nghiệp vụ. |
| `trang_thai` | bi_chuan_ly_do (DOMAIN_GAP, cần quyết định nghiệp vụ trước khi thực hiện; BR-04 KHÔNG tự triển khai) |

---

## 5. Phân loại vấn đề

`DOMAIN_GAP` — Kelly, CPPI, stop loss, backtesting engine là khoảng trống chức năng cần quyết định nghiệp vụ (NEEDS_BUSINESS_DECISION từ BR-03). Không phải VERIFIED_ERROR vì các chỉ số rủi ro chuẩn đã triển khai đúng.

---

## 6. Quyền thực hiện

- Change proposal **KHÔNG tự sửa** production `uk.fn/uk.vue/uk.core` (READ-ONLY đến P4/P9), KHÔNG tự tạo domain entity/relationship/business rule chỉ để khớp sách.
- Nếu business decision YES và nằm trong quyền P5 (formula provenance, test file `uk.core/tests/test_formula_*.py`) → P5 thực hiện.
- Nếu nằm trong quyền P6 (backend API) → P6 thực hiện.
- Nếu nằm trong quyền P9 (prototype, SPEC.md) → P9 thực hiện.
- Nếu vượt quyền → ghi "BLOCKED: cần business decision Kelly/CPPI/stop loss", KHÔNG tự sửa. Escalate sang P2/P5/P9 hoặc user phê duyệt.

---

## 7. Đăng ký change record + DOMAIN_GAP

Đã đăng ký vào `evidence-registry.md` (xem bản ghi BR-04-backtest-risk-impact-001, -002, -003; DOMAIN_GAP log BR-04-backtest-risk-gap-001).

---

## 8. Checkpoint (BR-04, artifact này)

- **Topic:** Backtesting / quản lý rủi ro / Kelly / CPPI / Stop loss
- **Sách / Chương / Trang:** Chan Algorithmic Trading / Ch1 (1–38), Ch8 (169–186)
- **Phân loại:** DOMAIN_GAP
- **Trạng thái thay đổi:** bi_chuan_ly_do (DOMAIN_GAP, NEEDS_BUSINESS_DECISION, cần quyết định nghiệp vụ Kelly/CPPI/stop loss/backtesting engine trước khi triển khai)
- **Lý do:** BR-03 đánh giá Kelly/CPPI/stop loss/backtesting engine = NEEDS_BUSINESS_DECISION. BR-04 KHÔNG tự triển khai domain entity/rule mới. Chờ business decision.
- **Next unlockable:** BR-05 (depends on BR-04)

---

## 9. Next Task

BR-05 (depends on BR-04)
