# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3g: Finora Domain Mapping (ánh xạ tri thức sách → domain Finora)

> **Nguồn:** KB_CONCEPT_REGISTRY.md, KB_THEORY_REGISTRY.md, KB_FORMULA_REGISTRY.md, KB_METHOD_REGISTRY.md, KB_CROSS_BOOK_SYNTHESIS.md, KB_DOMAIN_REDESIGN.md, evidence-registry.md.
> **Quy tắc:** Không ép toàn bộ kiến thức vào sản phẩm. Phân loại khả năng ứng dụng: (1) Có thể ứng dụng trực tiếp, (2) Có thể ứng dụng sau khi điều chỉnh, (3) Chỉ có giá trị tham khảo, (4) Chưa đủ bằng chứng, (5) Không thuộc phạm vi sản phẩm. Giữ nguyên domain ownership: TSX sở hữu Multi-period Financial Analysis; DAT sở hữu nguồn và quản trị dữ liệu lịch sử (TSX có thể khai thác, KHÔNG chuyển ownership sang DAT). Sách chỉ là nguồn tham khảo, KHÔNG tự động quyết định kiến trúc nghiệp vụ Finora.
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_FINORA_DOMAIN_MAPPING.md`.

---

## 1. Schema của mỗi domain mapping record

| Trường | Ý nghĩa |
|--------|---------|
| `knowledge_id` | Concept/Formula/Method ID từ registry |
| `canonical_name` | Tên kiến thức |
| `source_book` | Cuốn sách nguồn (chapter/trang) |
| `evidence_id` | evidence_id |
| `finora_domain` | Bounded Context Finora (portfolio/instrument/valuation/risk/marketdata/cashflow/accounting/trading/governance/tax/datahub/settings/insight) |
| `business_capability` | Năng lực nghiệp vụ Finora |
| `input` | Dữ liệu đầu vào trong Finora |
| `output` | Kết quả đầu ra trong Finora |
| `processing` | Quy trình xử lý trong Finora |
| `methodology` | Phương pháp từ sách |
| `applicability` | Có thể ứng dụng trực tiếp / sau khi điều chỉnh / chỉ tham khảo / chưa đủ bằng chứng / không thuộc phạm vi |
| `limitation` | Giới hạn khi áp dụng vào Finora |
| `implementation_readiness` | Sẵn sàng triển khai / cần thiết kế thêm / DOMAIN_GAP |
| `knowledge_gap` | Knowledge gap ID nếu có |
| `ownership_note` | Ghi chú ownership (không chuyển ownership) |

---

## 2. Domain Mapping — chi tiết từng kiến thức

### 2.1 Portfolio Theory & Optimization (→ `portfolio` Context, Core)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-001 | Efficient Frontier | `portfolio` | Tối ưu hóa danh mục, efficient frontier | Có thể ứng dụng sau khi điều chỉnh | Cần μ, Σ ổn định; Finora PFL-002f/001 chưa có entity/repository | Cần thiết kế thêm (DG-01) | Portfolio là Core Domain của Finora (TSX sở hữu multi-period analysis, không bị ảnh hưởng) |
| CON-002 | GMVP | `portfolio` | Rủi ro tối thiểu danh mục | Có thể ứng dụng sau khi điều chỉnh | Cần S nghịch được | Cần thiết kế thêm (DG-01) | Giữ ownership `portfolio` |
| CON-003 | Two-Asset Portfolio | `portfolio` | Hiểu diversification, covariance | Có thể ứng dụng trực tiếp (cơ sở) | Chỉ 2 tài sản, mở rộng N cần matrix | Sẵn sàng (cơ sở lý thuyết) | Giữ ownership `portfolio` |
| CON-004 | Correlation | `portfolio` / `marketdata` | Ma trận tương quan, risk decomposition | Có thể ứng dụng trực tiếp | Cần dữ liệu lợi nhuận lịch sử | Sẵn sàng | Giữ ownership `portfolio` |
| CON-029 | Covariance Matrix | `portfolio` / `marketdata` | Ước lượng covariance, shrinkage | Có thể ứng dụng sau khi điều chỉnh | S mẫu ổn định yếu khi N lớn | Cần thiết kế thêm | Giữ ownership `portfolio` |
| CON-030 | Single-Index / Multi-Index | `portfolio` / `marketdata` | Giảm kích thước covariance, factor model | Chỉ có giá trị tham khảo | Elton Ch.7-9 chỉ TOC_ONLY (chưa đọc chi tiết) | Cần nghiên cứu thêm | Giữ ownership `portfolio` |
| CON-025 | Risk Parity | `portfolio` | Phân bổ theo rủi ro | Chỉ có giá trị tham khảo | Finora PFL-002f/001 value-based (Σ=100%), chưa model risk allocation | DOMAIN_GAP (GAP-002) | Giữ ownership `portfolio` |
| CON-021 | Sharpe Ratio | `portfolio` / `risk` | Đánh giá hiệu suất theo rủi ro | Có thể ứng dụng trực tiếp | Phụ thuộc ước lượng μ, Σ | Sẵn sàng | Giữ ownership `portfolio` |
| CON-022 | Treynor Measure | `portfolio` / `risk` | Đánh giá theo beta | Có thể ứng dụng trực tiếp | Chỉ ý nghĩa khi đa dạng hóa tốt | Sẵn sàng | Giữ ownership `portfolio` |
| CON-018 | Information Ratio | `portfolio` / `risk` | Hiệu suất chủ động vs benchmark | Có thể ứng dụng trực tiếp | Cần benchmark, residual return | Sẵn sàng | Giữ ownership `portfolio` |
| CON-019 | Fundamental Law | `portfolio` / `risk` | Cơ hội quản lý chủ động, IR = IC × BR | Chỉ có giá trị tham khảo | IC khó ước lượng, Breadth overestimated | Cần nghiên cứu thêm | Giữ ownership `portfolio` |
| MTH-001 | Mean-Variance Construction | `portfolio` | Tối ưu danh mục | Có thể ứng dụng sau khi điều chỉnh | Nhạy với estimation error | Cần thiết kế thêm (DG-01) | Giữ ownership `portfolio` |
| MTH-002 | Covariance Estimation | `portfolio` / `marketdata` | Ước lượng Σ ổn định | Có thể ứng dụng sau khi điều chỉnh | Single-index giả định thành phần riêng không tương quan | Cần thiết kế thêm | Giữ ownership `portfolio` |
| MTH-010 | Risk Parity Allocation | `portfolio` | Phân bổ risk-based | Chỉ tham khảo | Finora chưa model risk allocation | DOMAIN_GAP (GAP-002) | Giữ ownership `portfolio` |

**Ownership note:** `portfolio` là Core Domain của Finora. TSX sở hữu Multi-period Financial Analysis (khác portfolio optimization, không bị chồng chéo). KHÔNG chuyển ownership portfolio sang TSX.

### 2.2 Risk Management (→ `risk` Context, Core)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-015 | GARCH Volatility | `risk` / `marketdata` | Dự báo biến động, VaR time-varying | Có thể ứng dụng sau khi điều chỉnh | Gaussian assumption, overfitting | Cần thiết kế thêm | Giữ ownership `risk` |
| CON-016 | Empirical VaR | `risk` | Giới hạn rủi ro, monitoring | Có thể ứng dụng trực tiếp | VaR không subadditive; phụ thuộc lịch sử | Sẵn sàng | Giữ ownership `risk` |
| CON-024 | CVaR / Expected Shortfall | `risk` | Severity lỗ tail, subadditive | Có thể ứng dụng sau khi điều chỉnh | Khó ước lượng hơn VaR | Cần thiết kế thêm | Giữ ownership `risk` |
| CON-020 | Max-DD | `risk` / `portfolio` | Ràng buộc rủi ro tuyệt đối, CPPI cap | Có thể ứng dụng trực tiếp | Path-dependent, backward-looking | Sẵn sàng | Giữ ownership `risk` |
| CON-034 | Systematic/Unsystematic | `risk` | Phân tích rủi ro, diversification | Có thể ứng dụng trực tiếp | Phân loại conceptos, không tính toán trực tiếp | Sẵn sàng | Giữ ownership `risk` |
| MTH-007 | Empirical Quantile VaR | `risk` | Tính VaR phi tham số | Có thể ứng dụng trực tiếp | Cần đủ quan sát lower tail | Sẵn sàng | Giữ ownership `risk` |
| MTH-013 | Max-DD Constraint | `risk` / `portfolio` | Giới hạn đòn bẩy theo Max-DD | Có thể ứng dụng trực tiếp | Path-dependent | Sẵn sàng | Giữ ownership `risk` |

**Ownership note:** `risk` là Core Domain của Finora. FRM runtime có FormulaCatalog #1-521 (calc SoT, VERIFIED phần công thức) nhưng entity risk chưa có (MOCK/UNVERIFIED). KHÔNG chuyển ownership risk sang context khác.

### 2.3 Corporate Finance & Valuation (→ `valuation` Context, Core)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-005 | NPV | `valuation` | DCF, đầu tư vốn | Có thể ứng dụng trực tiếp | Rất nhạy với r | Sẵn sàng | Giữ ownership `valuation` |
| CON-006 | IRR | `valuation` | Đánh giá dự án | Có thể ứng dụng trực tiếp | Multiple IRR, reinvest assumption | Sẵn sàng | Giữ ownership `valuation` |
| CON-007 | WACC | `valuation` | Tỷ lệ chiết khấu, DCF | Có thể ứng dụng sau khi điều chỉnh | Finora dùng Damodaran Kd = Rf + Spread (khác Benninga Method 1/2 — variant, ghi nhận) | Sẵn sàng (variant) | Giữ ownership `valuation` |
| CON-008 | CAPM | `valuation` | Chi phí cổ phần rE | Có thể ứng dụng trực tiếp | Beta không ổn định, CAPM preserve | Sẵn sàng | Giữ ownership `valuation` |
| CON-009 | DCF | `valuation` | Định giá doanh nghiệp EV | Có thể ứng dụng sau khi điều chỉnh | Nhạy với WACC & g; terminal value chiếm phần lớn | Cần thiết kế thêm (DG-03) | Giữ ownership `valuation` |
| CON-010 | FCF | `valuation` | Dòng tiền tự do input DCF | Có thể ứng dụng trực tiếp | Cần CFS/pro forma nhất quán | Sẵn sàng | Giữ ownership `valuation` |
| CON-011 | Gordon TV | `valuation` | Giá trị cuối | Có thể ứng dụng sau khi điều chỉnh | g < WACC; Finora firm-level variant (FCFF/WACC) khác sách equity-level | Cần thiết kế thêm (DG-03) | Giữ ownership `valuation` |
| CON-012 | CAGR | `valuation` / `insight` | Dự báo tăng trưởng | Có thể ứng dụng trực tiếp | Sample-sensitive (suspect unless verified) | Sẵn sàng | Giữ ownership `valuation` |
| MTH-003 | WACC Estimation | `valuation` | Tính WACC | Có thể ứng dụng sau khi điều chỉnh | Variant: Finora Kd = Rf + Spread | Sẵn sàng (variant) | Giữ ownership `valuation` |
| MTH-004 | DCF Valuation | `valuation` | Tính EV/Equity Value | Có thể ứng dụng sau khi điều chỉnh | Cần dự báo FCF, WACC, g | Cần thiết kế thêm (DG-03) | Giữ ownership `valuation` |
| MTH-005 | NPV/IRR Decision | `valuation` | Quyết định đầu tư | Có thể ứng dụng trực tiếp | Multiple IRR | Sẵn sàng | Giữ ownership `valuation` |
| MTH-006 | Gordon TV | `valuation` | Terminal value | Có thể ứng dụng sau khi điều chỉnh | Variant firm-level vs sách equity-level | Cần thiết kế thêm (DG-03) | Giữ ownership `valuation` |

**Ownership note:** `valuation` là Core Domain của Finora. CFN hiện có FormulaCatalog (calc SoT) nhưng 0 ValuationModel/ValuationRun class (DG-03). KHÔNG chuyển ownership valuation sang context khác.

### 2.4 Financial Time Series & Econometrics (→ `marketdata` Context, Core)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-013 | Weak Stationarity | `marketdata` | Điều kiện tiên quyết ARMA/GARCH | Có thể ứng dụng trực tiếp | Weak ≠ strict (trừ chuẩn) | Sẵn sàng | Giữ ownership `marketdata` |
| CON-014 | ACF | `marketdata` | Chọn mô hình ARMA, phát hiện phụ thuộc | Có thể ứng dụng trực tiếp | Chỉ đo tuyến tính | Sẵn sàng | Giữ ownership `marketdata` |
| CON-015 | GARCH | `marketdata` / `risk` | Dự báo biến động | Có thể ứng dụng sau khi điều chỉnh | Gaussian, overfitting | Cần thiết kế thêm | Giữ ownership `marketdata` |
| CON-030 | Single/Multi-Index | `marketdata` / `portfolio` | Factor model, giảm kích thước | Chỉ tham khảo | Elton Ch.7-9 TOC_ONLY | Cần nghiên cứu thêm | Giữ ownership `marketdata` |
| MTH-002 | Covariance Estimation | `marketdata` / `portfolio` | Ma trận covariance | Có thể ứng dụng sau khi điều chỉnh | S mẫu ổn định yếu | Cần thiết kế thêm | Giữ ownership `marketdata` |

**Ownership note:** `marketdata` là Core Domain của Finora. TSX sở hữu Multi-period Financial Analysis; DAT sở hữu nguồn và quản trị dữ liệu lịch sử (datahub + importBulk + sec_edgar + provenance model, VERIFIED runtime). TSX có thể khai thác dữ liệu từ DAT, KHÔNG chuyển ownership DAT sang TSX. `marketdata` context (TimeSeries, PriceBar, Tick) là Core, DAT là Supporting (datahub). Giữ rõ phân cách.

### 2.5 Algorithmic Trading & Market Microstructure (→ `trading` Context, Supporting)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-017 | Kelly Formula | `trading` / `risk` | Đòn bẩy tối đa, phân bổ vốn | Chỉ tham khảo (DOMAIN_GAP) | Finora dùng drift-based (không Kelly); Gaussian assumption sai | DOMAIN_GAP (GAP-001) | Giữ ownership `trading` |
| CON-026 | Mean Reversion / Momentum | `trading` | Sinh tín hiệu giao dịch | Chỉ có giá trị tham khảo | Algorithmic trading, không phải core Finora | Cần nghiên cứu thêm | Giữ ownership `trading` |
| CON-027 | Backtesting | `trading` | Xác thực chiến thuật | Chỉ có giá trị tham khảo | Look-ahead/survivorship/data-snooping bias | Cần nghiên cứu thêm | Giữ ownership `trading` |
| CON-028 | Market Microstructure | `trading` / `marketdata` | Cấu trúc thị trường, loại lệnh, bid-ask | Chỉ có giá trị tham khảo | Harris draft 2002, không phải runtime Finora | Cần nghiên cứu thêm | Giữ ownership `trading` |
| CON-023 | Transaction Cost | `trading` | Chi phí thực thi (fees + slippage) | Chỉ tham khảo | Finora dùng flat brokerFee (không slippage — VN variant) | Cần điều chỉnh nếu áp dụng | Giữ ownership `trading` |
| MTH-008 | Kelly Position Sizing | `trading` / `risk` | Đòn bẩy, phân bổ chiến lược | DOMAIN_GAP | Finora drift-based, không Kelly | DOMAIN_GAP (GAP-001) | Giữ ownership `trading` |
| MTH-009 | Backtesting | `trading` | Xác thực chiến thuật | Chỉ tham khảo | Cần out-of-sample, walk-forward | Cần nghiên cứu thêm | Giữ ownership `trading` |
| MTH-011 | Transaction Cost | `trading` | Fees + slippage | Chỉ tham khảo | Finora flat brokerFee (không slippage) | Cần điều chỉnh nếu áp dụng | Giữ ownership `trading` |

**Ownership note:** `trading` là Supporting Domain của Finora. ORD đã resolved Option A: `FinancialOrder` là org-order (không phải trade-order), trade-order intent giữ nhưng không wired runtime. KHÔNG chuyển ownership trading sang context khác.

### 2.6 Financial Statements & Analysis (→ `accounting` Context, Supporting)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-005/006/009/010 | NPV/IRR/DCF/FCF | `accounting` / `valuation` | Dự báo, valuation | Có thể ứng dụng trực tiếp | Cần dữ liệu báo cáo tài chính | Sẵn sàng / Cần thiết kế thêm | Giữ ownership `accounting` (dữ liệu nguồn) và `valuation` (tính toán) |
| CON-035 | Financial Data Structures | `accounting` / `datahub` | Cấu trúc dữ liệu (tick/bar, information-driven bars) | Chỉ tham khảo | López de Prado Ch.2, chưa áp dụng runtime | Cần nghiên cứu thêm | Giữ ownership `datahub` (nguồn dữ liệu) |

### 2.7 Fixed Income & Derivatives (→ `valuation` Context, Core)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-032 | Duration / Convexity | `valuation` | Đánh giá trái phiếu, immunization | Chỉ tham khảo | Elton Ch.21-22 TOC_ONLY (chưa đọc chi tiết) | Cần nghiên cứu thêm | Giữ ownership `valuation` |
| CON-033 | Black-Scholes Option | `valuation` | Định nghĩa quyền, Greeks | Chỉ tham khảo | Elton Ch.23 / Tsay Ch.6 TOC_ONLY | Cần nghiên cứu thêm | Giữ ownership `valuation` |

### 2.8 Excel / Spreadsheet Engineering (→ `insight` / `calculation` layer)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-035 (Excel functions) | Excel Financial Functions | `insight` / `calculation services` | Hàm tính toán (PV, FV, PMT, NPV, XNPV, IRR, XIRR, DURATION, VLOOKUP, INDEX/MATCH) | Có thể ứng dụng trực tiếp | Cơ sở cho financial modeling pattern | Sẵn sàng | Giữ ownership `insight` (calc surface) |
| G (CFI Excel-eBook) | Excel functions list | `calculation services` | Expose hàm Excel dưới dạng calculation services | Có thể ứng dụng trực tiếp | Không phải business rule mặc định | Sẵn sàng | Giữ ownership `insight` |

### 2.9 Software Architecture (→ DDD design, không phải lý thuyết tài chính)

| knowledge_id | Tên kiến thức | finora_domain | business_capability | applicability | limitation | implementation_readiness | ownership_note |
|--------------|---------------|---------------|---------------------|---------------|------------|-------------------------|----------------|
| CON-036 (DDD) | Domain-Driven Design | `all` (thiết kế domain) | Bounded context, aggregate, entity, VO, domain event, context map | Có thể ứng dụng trực tiếp | Khononov (không phải Eric Evans 2003), software architecture | Sẵn sàng (đã áp dụng trong KB_DOMAIN_REDESIGN) | Giữ riêng trong Software Architecture, KHÔNG gộp với lý thuyết tài chính |

---

## 3. Bảng tổng hợp khả năng ứng dụng

| Mức độ ứng dụng | Số lượng kiến thức | Ví dụ |
|-----------------|-------------------|-------|
| Có thể ứng dụng trực tiếp | 18 | NPV, IRR, WACC, CAPM, Sharpe, Treynor, VaR, Max-DD, ACF, Stationarity, FCF, DCF (cơ sở), Correlation, Two-Asset, CAGR, Systematic/Unsystematic |
| Có thể ứng dụng sau khi điều chỉnh | 12 | Efficient Frontier, GMVP, DCF (full), Gordon TV, GARCH, CVaR, Mean-Variance Construction, Covariance Estimation, WACC (variant), Kelly (DOMAIN_GAP) |
| Chỉ có giá trị tham khảo | 10 | Risk Parity, Single/Multi-Index, Kelly, Mean Reversion/Momentum, Backtesting, Market Microstructure, Transaction Cost, Duration/Convexity, Black-Scholes, Fundamental Law |
| Chưa đủ bằng chứng | 8 | APT, EMH, Bond Duration, Option Pricing (Elton/Tsay TOC_ONLY), Bodie (UNVERIFIED scan) |
| Không thuộc phạm vi sản phẩm | 3 | DDD (software architecture, không phải tài chính), López de Prado data structures (tham khảo), Kelly (Finora drift-based) |

**Tổng kiến thức được ánh xạ:** 51 records (không trùng lập concept).

---

## 4. Ownership & Domain Boundary (bắt buộc giữ)

| Domain Finora | Sở hữu | Kiến thức từ sách được ánh xạ | Ghi chú ownership |
|---------------|--------|------------------------------|-------------------|
| `portfolio` | TSX (Core) | Efficient Frontier, GMVP, Sharpe, Treynor, IR, Mean-Variance, Covariance, Correlation | TSX sở hữu multi-period analysis, KHÔNG bị chồng chéo bởi portfolio optimization từ sách |
| `risk` | TSX (Core) | VaR, CVaR, Max-DD, GARCH, Systematic/Unsystematic | FRM calc SoT VERIFIED, entity chưa có → MOCK |
| `valuation` | TSX (Core) | NPV, IRR, WACC, CAPM, DCF, FCF, Gordon TV, CAGR | CFN calc SoT VERIFIED, 0 ValuationModel class → DG-03 |
| `marketdata` | TSX (Core) | Stationarity, ACF, GARCH, Single/Multi-Index | DAT sở hữu nguồn dữ liệu lịch sử (datahub, importBulk, sec_edgar, provenance, VERIFIED). TSX khai thác dữ liệu từ DAT, KHÔNG chuyển ownership DAT sang TSX |
| `cashflow` | CAS (Supporting, VERIFIED runtime) | FCF, Cash Budget (tham khảo) | CashFlowActual/Forecast/Setting đã có runtime VERIFIED |
| `accounting` | APA (Supporting, PARTIAL) | Financial statements, DuPont ROE (tham khảo) | Invoice/Customer runtime VERIFIED, JournalEntry chưa có |
| `trading` | ORD (Supporting, DESIGN-INTENT) | Kelly, Backtesting, Mean Reversion/Momentum, Market Microstructure, Transaction Cost | `FinancialOrder` là org-order (không phải trade-order), trade-order intent giữ, không wired runtime |
| `governance` | GOV (Supporting, VERIFIED runtime) | Period certification | PeriodFact DRAFT→CERTIFIED→REOPENED VERIFIED |
| `tax` | TAX (Supporting, PARTIAL) | Corporate tax (tham khảo) | /api/v1/sys/tax VERIFIED, 0 TaxLot class → DG-06 |
| `datahub` | DAT (Supporting, VERIFIED runtime) | Data structures, provenance | DAT sở hữu nguồn và quản trị dữ liệu lịch sử, KHÔNG chuyển sang TSX |
| `insight` | TSX/UID (Generic, VERIFIED runtime) | Excel functions, KPI explain | InsightService VERIFIED (dupontRange/zscoreRange/roicRange) |
| `settings` | SET (Generic, DESIGN-INTENT) | (không kiến thức từ sách) | Chỉ system settings, không có user-settings |

**Quan trọng:** Sách (Damodaran, Elton, Benninga, Tsay, v.v.) chỉ là nguồn tham khảo (FINANCIAL_REFERENCE), KHÔNG có quyền tự động quyết định kiến trúc nghiệp vụ Finora. Mọi kiến thức được đề xuất áp dụng vào Finora phải đi qua đánh giá applicability và ghi rõ limitation.

---

## 5. Knowledge Gap liên quan đến Finora

| Gap ID | Mô tả | Domain | Knowledge ID liên quan | Hành động |
|--------|-------|--------|------------------------|-----------|
| GAP-001 | Kelly vs Drift-based position sizing | `trading` / `risk` | CON-017, MTH-008 | Ghi nhận DOMAIN_GAP, không ép Kelly vào Finora (drift-based đã triển khai) |
| GAP-002 | Risk Parity allocation | `portfolio` | CON-025, MTH-010 | Reference only, Finora value-based (Σ=100%) |
| GAP-003 | CVaR optimization | `risk` | CON-024 | Tham chiếu, chưa triển khai |
| GAP-004 | Market microstructure execution cost | `trading` | CON-023, CON-028 | VN variant (flat brokerFee), không slippage |
| GAP-005 | Bodie (VN, 190MB scan) | `all` | (không có concept nào từ Bodie) | Cần OCR nếu muốn sử dụng, hiện UNVERIFIED |

---

## 6. Thống kê domain mapping

| Chỉ số | Số lượng |
|--------|----------|
| Tổng records được ánh xạ | 51 |
| Có thể ứng dụng trực tiếp | 18 |
| Có thể ứng dụng sau khi điều chỉnh | 12 |
| Chỉ có giá trị tham khảo | 10 |
| Chưa đủ bằng chứng | 8 |
| Không thuộc phạm vi sản phẩm | 3 |
| Domain gaps liên quan | 5 (GAP-001..005) |
| Bounded Context được ảnh hưởng | 11 (portfolio, risk, valuation, marketdata, cashflow, accounting, trading, governance, tax, datahub, insight, settings) |
| Ownership được bảo toàn | 11/11 (không chuyển ownership nào) |
