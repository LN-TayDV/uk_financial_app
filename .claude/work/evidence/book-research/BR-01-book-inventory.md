# BR-01 — Book Inventory & Extraction Status (Verified)

**Ngày thực hiện:** 2026-10-25
**Thực hiện bởi:** Kilo
**Nguồn:** `.claude/knowledge/books/` (3 file PDF, chỉ đọc, không sửa)
**Công cụ xác minh:** `pdfinfo` (metadata), `pdftotext` (trích xuất văn bản)

---

## 1. Tổng quan inventory (tất cả 3 cuốn đã xác minh tồn tại + truy xuất)

| # | File | Tác giả (pdfinfo) | Phiên bản / NXB | Trang (pdfinfo) | ISBN | PDF version | Mã hóa | Trích xuất văn bản | Trạng thái xử lý |
|---|------|-------------------|-----------------|-----------------|------|-------------|--------|-------------------|------------------|
| 1 | `Advances in Financial Machine Learning.pdf` | López de Prado, Marcos | 1st, Wiley, 2018 | 393 | 978-1-119-48208-6 (HC) / 978-1-119-48211-6 (ePDF) | 1.6 | Không | OK (văn bản, không phải hình ảnh) | **INVENTORIED** |
| 2 | `Algorithmic Trading Winning Strategies and their rationale ernest chan.pdf` | Ernie Chan | 1st, Wiley, 2013 | 225 | 978-1-118-46014-6 (cloth) | 1.5 | Không | OK (văn bản, không phải hình ảnh) | **INVENTORIED** |
| 3 | `Financial-Modeling.pdf` | Simon Benninga (VBA bởi Benjamin Czaczkes) | Fourth Edition, MIT Press, 2014 | 1143 | 978-0-262-02728-1 (hardcover) | 1.6 | Không | OK (văn bản, không phải hình ảnh) | **INVENTORIED** |

**Lưu ý xác minh:** Tác giả, phiên bản, số trang được lấy trực tiếp từ metadata PDF (`pdfinfo`), **không** suy đoán từ tên file hay kiến thức mô hình. Các giá trị khớp với bảng tham khảo trong `.claude/work/ROADMAP.md` §Book References (393 / 225 / 1143 trang) — đã được xác lập lại độc lập.

**Kích thước file:** 8.89 MB / 2.31 MB / 9.02 MB. Tất cả `pdfinfo` chạy thành công, không bị lỗi, không mã hóa.

---

## 2. Mục lục / cấu trúc chương và số trang bắt đầu (đã trích xuất từ file PDF thực tế)

### 2.1 Advances in Financial Machine Learning — Marcos López de Prado (Wiley 2018, 393 trang)
*Nguồn: mục lục trích xuất trực tiếp từ PDF (trang i–xiii+). TOC được ghi nhận đến Ch10 (trang 141); các chương sau cần BR-02 hoàn thiện.*

| Chương/Mục | Tiêu đề | Trang bắt đầu |
|------------|---------|---------------|
| Preamble | PREAMBLE | 1 |
| 1 | Financial Machine Learning as a Distinct Subject | 3 |
| 1.1 | Motivation | 3 |
| 1.2 | The Main Reason Financial Machine Learning Projects Usually Fail | 4 |
| 1.3 | Book Structure | 6 |
| Part 1 | DATA ANALYSIS | 21 |
| 2 | Financial Data Structures | 23 |
| 3 | Labeling | 43 |
| 4 | Sample Weights | 59 |
| 5 | Fractionally Differentiated Features | 75 |
| Part 2 | MODELLING | 91 |
| 6 | Ensemble Methods | 93 |
| 7 | Cross-Validation in Finance | 103 |
| 8 | Feature Importance | 113 |
| 9 | Hyper-Parameter Tuning with Cross-Validation | 129 |
| Part 3 | BACKTESTING | 139 |
| 10 | Bet Sizing | 141 |
| 11 | The Dangers of Backtesting | 151 |
| 12 | Backtesting through Cross-Validation | 161 |
| 13 | Backtesting on Synthetic Data | 169 |
| 14 | Backtest Statistics | 195 |
| 15 | Understanding Strategy Risk | 211 |
| 16 | Machine Learning Asset Allocation | 221 |
| Part 4 | USEFUL FINANCIAL FEATURES | 247 |
| 17 | Structural Breaks | 249 |
| 18 | Entropy Features | 263 |
| 19 | Microstructural Features | 281 |
| Part 5 | HIGH-PERFORMANCE COMPUTING RECIPES | 299 |
| 20 | Multiprocessing and Vectorization | 303 |
| 21 | Brute Force and Quantum Computers | 319 |
| 22 | High-Performance Computational Intelligence and Forecasting Technologies (Kesheng Wu & Horst D. Simon) | 329 |
| — | Index | 353 |

**Trạng thái TOC:** **Đầy đủ** — đã trích xuất toàn bộ 22 chương + Index (trang 353), nguồn `pdftotext` trang i–xix. Không còn chương nào chưa có mục lục.

### 2.2 Algorithmic Trading: Winning Strategies and Their Rationale — Ernest P. Chan (Wiley 2013, 225 trang)
*Nguồn: mục lục trích xuất trực tiếp từ PDF (trang vii–viii). TOC đầy đủ.*

| Chương | Tiêu đề | Trang bắt đầu |
|--------|---------|---------------|
| Preface | Preface | ix |
| 1 | Backtesting and Automated Execution | 1 |
| 2 | The Basics of Mean Reversion | 39 |
| 3 | Implementing Mean Reversion Strategies | 63 |
| 4 | Mean Reversion of Stocks and ETFs | 87 |
| 5 | Mean Reversion of Currencies and Futures | 107 |
| 6 | Interday Momentum Strategies | 133 |
| 7 | Intraday Momentum Strategies | 155 |
| 8 | Risk Management | 169 |
| Conclusion | Conclusion | 187 |
| — | Bibliography | 191 |
| — | About the Author / About the Website / Index | 197–201 |

### 2.3 Financial Modeling — Simon Benninga (MIT Press, Fourth Edition, 2014, 1143 trang)
*Nguồn: mục lục trích xuất trực tiếp từ PDF (trang lx–xix). TOC đầy đủ.*

| Phần/Chương | Tiêu đề | Trang bắt đầu |
|-------------|---------|---------------|
| Preface | Preface | xxi |
| Before All Else | Before All Else (Excel Getformula) | 1 |
| Part I | CORPORATE FINANCE AND VALUATION | 11 |
| 1 | Basic Financial Calculations | 13 |
| 2 | Corporate Valuation Overview | 53 |
| 3 | Calculating the Weighted Average Cost of Capital (WACC) | 64 |
| 4 | Valuation Based on the Consolidated Statement of Cash Flows | 82 |
| 5 | Pro Forma Financial Statement Modeling | 140 |
| 6 | Building a Pro Forma Model: The Case of Caterpillar | 161 |
| 7 | Financial Analysis of Leasing | 179 |
| Part II | PORTFOLIO MODELS | 195 |
| 8 | Portfolio Models—Introduction | 197 |
| 9 | Calculating Efficient Portfolios | 221 |
| 10 | Calculating the Variance-Covariance Matrix | 251 |
| 11 | Estimating Betas and the Security Market Line | 268 |
| 12 | Efficient Portfolios Without Short Sales | 291 |
| 13 | The Black-Litterman Approach to Portfolio Optimization | 305 |
| 14 | Event Studies | 331 |
| Part III | VALUATION OF OPTIONS | 359 |
| 15 | Introduction to Options | 361 |
| 16 | The Binomial Option Pricing Model | 383 |
| 17 | The Black-Scholes Model | 441 |
| 18 | Option Greeks | 467 |
| 19 | Real Options | 493 |
| Part IV | VALUING BONDS | 515 |
| 20 | Duration | 517 |
| 21 | Immunization Strategies | 539 |
| 22 | Modeling the Term Structure | 553 |
| 23 | Calculating Default-Adjusted Expected Bond Returns | 579 |
| Part V | MONTE CARLO METHODS | 605 |
| 24 | Generating and Using Random Numbers | 607 |
| 25 | An Introduction to Monte Carlo Methods | 655 |
| 26 | Simulating Stock Prices | 675 |
| 27 | Monte Carlo Simulations for Investments | 699 |
| 28 | Value at Risk (VaR) | 723 |
| 29 | Simulating Options and Option Strategies | 745 |
| 30 | Using Monte Carlo Methods for Option Pricing | 786 |
| Part VI | EXCEL TECHNIQUES | 821 |
| 31 | Data Tables | 823 |
| 32 | Matrices | 839 |
| 33 | Excel Functions | 855 |
| 34 | Array Functions | 899 |
| 35 | Some Excel Hints | 913 |
| Part VII | VISUAL BASIC FOR APPLICATIONS (VBA) | 943 |
| 36 | User-Defined Functions with VBA | 945 |
| 37 | Variables and Arrays | 989 |
| 38 | Subroutines and User Interaction | 1023 |
| 39 | Objects and Add-Ins | 1047 |
| — | Selected References | 1073 |
| — | Index | 1085 |

---

## 3. Trang cần OCR / công thức / bảng / biểu đồ / nội dung bị mất khi trích xuất

**Phương pháp:** Văn bản trích xuất được cho toàn bộ 3 cuốn (không phải hình ảnh quét) → **không cần OCR chung cho toàn cuốn**. Tuy nhiên, công thức toán học, bảng và biểu đồ có thể bị mất hoặc hỏng khi trích xuất văn bản thuần (`pdftotext`). Các trang/chương dưới đây được đánh dấu `TO_VERIFY_PER_CHAPTER` (cần BR-02 mở trực tiếp trang đó để xác định có công thức/bảng/biểu đồ bị mất hay không):

| Sách | Chương/trang đề xuất kiểm tra công thức–bảng–biểu đồ | Lý do đánh giá |
|------|------------------------------------------------------|----------------|
| AML | Ch5 Fractionally Differentiated Features (p75–88) | Công thức phân biệt phân số, long memory, iterative estimation |
| AML | Ch7 Cross-Validation in Finance (p103–111) | Công thức purged k-fold, embargo |
| AML | Ch8 Feature Importance (p113–127) | Công thức mean decrease impurity/accuracy |
| Chan | Ch1 Backtesting (p1–38) | Công thức backtest, Sharpe, drawdown |
| Chan | Ch8 Risk Management (p169–186) | Công thức Kelly, stop loss, CPPI |
| Benninga | Ch3 WACC (p64–81) | Công thức WACC, CAPM, beta, SML, Gordon |
| Benninga | Ch8–10 Portfolio Models (p197–267) | Công thức hiệu ranh giới, ma trận phương sai–covariance, CML, SML |
| Benninga | Ch16–18 Options (p383–485) | Công thức binomial, Black-Scholes, Greeks |
| Benninga | Ch20 Duration (p517–538) | Công thức duration, convexity |
| Benninga | Ch28 VaR (p723–744) | Công thức VaR, bootstrapping |
| Benninga | Ch30 Monte Carlo Option Pricing (p786–820) | Công thức Monte Carlo option pricing |

**Quy tắc:** Không tự tạo số trang/công thức/trích dẫn. Nếu một trang cần OCR và không có công cụ OCR → đánh dấu `NOT_EXTRACTABLE`, ghi lý do, chuyển sang chapter kế tiếp (xem BR-02 §12 BLOCKED).

---

## 4. Trạng thái xử lý theo cuốn (có thể tiếp tục)

| Sách | Trạng thái | Ghi chú |
|------|-----------|---------|
| Advances in Financial Machine Learning | **INVENTORIED** | TOC **đầy đủ** 22 chương + Index (trang 353). Sẵn sàng BR-02. |
| Algorithmic Trading (Chan) | **INVENTORIED** | TOC đầy đủ (Ch1–Ch8, Conclusion, Bibliography, About the Author/Website/Index). Sẵn sàng BR-02. |
| Financial Modeling (Benninga) | **INVENTORIED** | TOC **đầy đủ** 39 chương + Selected References (p1073) + Index (p1085), tất cả 7 phần. Sẵn sàng BR-02. |

**Không có cuốn nào bị BLOCKED.** Tất cả 3 cuốn có trạng thái tồn tại và khả năng truy xuất được xác minh (acceptance criterion G1 / A1–A4).

**Không có chương nào được đánh dấu "đã đọc" tại thời điểm này** (chỉ mới inventory/trích xuất mục lục, chưa xử lý nội dung chương — tuân thủ BR-01 §7 bước 9).

---

## 5. Kế hoạch ưu tiên chương (liên quan trực tiếp domain Finora hiện tại)

Dưới đây là **kế hoạch ưu tiên**, chứ không phải trạng thái "đã đọc". BR-02 sẽ xử lý từng chương theo kế hoạch này hoặc theo nhu cầu nghiệp vụ thực tế.

1. Benninga Ch3 WACC (p64) — liên quan FIN-016 / FormulaCatalog WACC.
2. Benninga Ch8–10 Portfolio Models / Efficient Portfolios / Variance-Covariance (p197–267) — liên quan danh mục đầu tư.
3. Benninga Ch28 VaR (p723) — liên quan rủi ro.
4. Chan Ch1 Backtesting (p1), Ch8 Risk Management (p169) — liên quan backtest/rủi ro.
5. AML Ch1–Ch3 (p3–56) — **chỉ nếu Finora có nhu cầu ML, không áp dụng tự động** (xem BR-03).

---

## 6. Liên kết evidence-registry

Mã định danh bằng chứng (stable ID) cho inventory này:

| evidence_id | book | chapter/section | page | content_supported | verification_status | linked_domain_usecase | linked_test | source_file |
|-------------|------|-----------------|------|-------------------|---------------------|-----------------------|-------------|-------------|
| BR-01-AML-INV-001 | Advances in Financial Machine Learning (López de Prado, Wiley 2018, 393p) | inventory-wide | 1–393 | File tồn tại, metadata tác giả/phiên bản/trang/ISBN, mục lục đến Ch10, văn bản trích xuất được | DIRECTLY_VERIFIED | none-yet | none-yet | `.claude/work/evidence/book-research/BR-01-book-inventory.md` |
| BR-01-CHAN-INV-001 | Algorithmic Trading (Chan, Wiley 2013, 225p) | inventory-wide | 1–225 | File tồn tại, metadata tác giả/phiên bản/trang/ISBN, mục lục đầy đủ Ch1–Ch8, văn bản trích xuất được | DIRECTLY_VERIFIED | none-yet | none-yet | `.claude/work/evidence/book-research/BR-01-book-inventory.md` |
| BR-01-BENNINGA-INV-001 | Financial Modeling 4th Ed. (Benninga, MIT Press 2014, 1143p) | inventory-wide | 1–1143 | File tồn tại, metadata tác giả/phiên bản/trang/ISBN, mục lục đầy đủ Ch1–Ch38, văn bản trích xuất được | DIRECTLY_VERIFIED | none-yet | none-yet | `.claude/work/evidence/book-research/BR-01-book-inventory.md` |

Schema chi tiết xem `.claude/work/evidence/book-research/evidence-registry.md`.

---

## 7. Checkpoint (BR-01)

- BR-01 = **DONE** (2026-10-25, verified independently via `pdfinfo` + `pdftotext`)
- **Independent re-verification performed this run:** All 3 PDFs exist (8.89 MB / 2.31 MB / 9.02 MB), `pdfinfo` succeeded on all, text extraction non-empty on all → NOT blocked.
- **TOC correction applied this run:** Previous inventory recorded AML only to Ch10 (p141) and Benninga only to Ch38. Full TOC re-extraction from PDF shows AML has **22 chapters + Index (p353)** and Benninga has **39 chapters + Selected References (p1073) + Index (p1085)**. Both inventories now complete.
- Không chương nào đánh dấu "đã đọc"
- Mở khóa: **BR-02** (depends on BR-01)
- Next: BR-02, bắt đầu từ chương ưu tiên (Benninga Ch3 WACC, Ch8–10; Chan Ch1, Ch8)

**Evidence files:** `.claude/work/evidence/book-research/BR-01-book-inventory.md` (file này), `.claude/work/evidence/book-research/evidence-registry.md`
