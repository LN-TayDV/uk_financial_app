# FINORA — FINANCIAL KNOWLEDGE BASE
## Part 3j: IPM/CFM Domain Matrix (ma trận Knowledge → Business Capability → Domain → Entity → Data → Calculation → Screen)

> **Nguồn:** KB_IPM_REGISTRY.md, KB_CFM_REGISTRY.md, KB_CONCEPT_REGISTRY.md, KB_FORMULA_REGISTRY.md, KB_METHOD_REGISTRY.md, KB_FINORA_DOMAIN_MAPPING.md, KB_DOMAIN_REDESIGN.md.
> **Quy tắc:** Mọi ánh xạ phải dựa trên tài liệu domain, specification và kiến thức nghiệp vụ đã xác minh. Nếu chưa đủ bằng chứng, đánh dấu DOMAIN_GAP hoặc UNKNOWN. Không tự suy diễn để lấp chỗ trống. Giữ nguyên domain ownership (TSX sở hữu Multi-period Financial Analysis; DAT sở hữu nguồn và quản trị dữ liệu lịch sử).
> **Mã domain:** `portfolio` (PFL), `instrument` (SEC), `valuation` (CFN), `marketdata` (TSX), `risk` (FRM), `cashflow` (CAS), `accounting` (APA), `trading` (ORD), `governance` (GOV), `tax` (TAX), `datahub` (DAT), `settings` (SET), `insight` (TSX/UID).
> **Encoding:** UTF-8. File lưu tại `.claude/knowledge/kb/KB_IPM_CFM_DOMAIN_MATRIX.md`.

---

## 1. IPM Domain Matrix (Investment Portfolio Management)

| Knowledge ID | Knowledge Name | Business Capability | Domain | Entity | Data | Calculation | Screen | Applicability | Evidence ID |
|--------------|----------------|---------------------|--------|--------|------|-------------|--------|---------------|-------------|
| IPM-A1-001 | Risk and Return | Đo lường rủi ro/lợi nhuận danh mục | `portfolio` / `risk` | Portfolio, Position | Lịch sử lợi nhuaran | E(R), σ, Var | PFL/002, FRM/001 | Có thể ứng dụng trực tiếp | IPM-A1-001 src |
| IPM-A1-002 | Modern Portfolio Theory | Tối ưu hóa danh mục, efficient frontier | `portfolio` | Portfolio, PortfolioOptimization | μ, Σ, target return | Min Var s.t. return target | PFL/002-c | Có thể ứng dụng sau khi điều chỉnh | IPM-A1-002 src |
| IPM-A1-003 | CAPM | Ước lượng chi phí cổ phần (r_E) | `valuation` / `portfolio` | WACCModel | rf, β, MRP | r_E = rf + β·MRP | CFN/001, PFL/002 | Có thể ứng dụng trực tiếp | IPM-A1-003 src |
| IPM-A1-004 | APT | Đánh giá tài sản đa yếu tố | `valuation` / `risk` | ValuationModel, RiskFactor | Factor returns, betas | E(R_i) = rf + Σ β_ik·λ_k | CFN/001, FRM/001 | Chỉ tham khảo (TOC_ONLY) | IPM-A1-004 src |
| IPM-A2-001 | Asset Allocation | Phân bổ tài sản theo lớp | `portfolio` | Portfolio, Position, Benchmark | Lịch sử lợi nhuaran lớp tài sản | Σ w_i = 1, R_p = Σ w_i·R_i | PFL/002-b | Có thể ứng dụng trực tiếp | IPM-A2-001 src |
| IPM-A2-002 | Portfolio Optimization | Tối ưu trọng số danh mục | `portfolio` | PortfolioOptimization | μ, Σ, constraints | Max wᵀμ − (λ/2)·wᵀΣw | PFL/002-c | Có thể ứng dụng sau khi điều chỉnh | IPM-A2-002 src |
| IPM-A2-003 | Risk Parity | Phân bổ theo rủi ro | `portfolio` | Portfolio | Σ, target risk contribution | Risk contribution_i = target | PFL/002 | Chỉ tham khảo (DOMAIN_GAP) | IPM-A2-003 src |
| IPM-A3-001 | VaR / CVaR | Giới hạn rủi ro, monitoring | `risk` | RiskMeasure, VaR | Lịch sử lợi nhuaran, p | Lower-tail order statistic | FRM/001-002 | Có thể ứng dụng trực tiếp | IPM-A3-001 src |
| IPM-A3-002 | Max-DD | Ràng buộc rủi ro tuyệt đối | `risk` / `portfolio` | RiskLimit, Portfolio | Lịch sử NAV | D(t) = HWM − NAV | FRM/001, PFL/002 | Có thể ứng dụng trực tiếp | IPM-A3-002 src |
| IPM-A3-003 | Sharpe / Treynor | Đánh giá hiệu suất theo rủi ro | `portfolio` / `risk` | Portfolio | Lợi nhuaran, σ, β | SR = excess/σ; Treynor = excess/β | PFL/002, FRM/001 | Có thể ứng dụng trực tiếp | IPM-A3-003 src |
| IPM-A4-001 | Information Ratio | Hiệu quả chủ động vs benchmark | `portfolio` / `risk` | Portfolio, Benchmark | Lợi nhuaran danh mục & benchmark | IR = residual return / active risk | PFL/002 | Có thể ứng dụng trực tiếp | IPM-A4-001 src |
| IPM-A4-002 | Fundamental Law | Cơ hội quản lý chủ động | `portfolio` / `risk` | Portfolio | IC, Breadth | IR = IC × BR | PFL/002 | Chỉ tham khảo | IPM-A4-002 src |
| IPM-A5-001 | Kelly Formula | Đòn bẩy tối đa | `trading` / `risk` | TradeOrder | m, s² / C, M | f = m/s²; F = C⁻¹M | ORD/001 | DOMAIN_GAP (Finora drift-based) | IPM-A5-001 src |
| IPM-A5-002 | Backtesting | Xác thực chiến thuật | `trading` | TradeOrder, Fill | Lịch sử giá, tín hiệu | Return, Sharpe, Max-DD | ORD/001 | Chỉ tham khảo | IPM-A5-002 src |
| IPM-A6-001 | Performance Attribution | Phân rã hiệu quả | `portfolio` / `insight` | Portfolio, Benchmark | Trọng số & lợi nhuaran từng mã | Allocation, Selection, Interaction | PFL/002, TSX/001 | Có thể ứng dụng trực tiếp | IPM-A6-001 src |

---

## 2. CFM Domain Matrix (Corporate Financial Management)

| Knowledge ID | Knowledge Name | Business Capability | Domain | Entity | Data | Calculation | Screen | Applicability | Evidence ID |
|--------------|----------------|---------------------|--------|--------|------|-------------|--------|---------------|-------------|
| CFM-B1-001 | Financial Statements | Báo cáo tài chính | `accounting` | FinancialStatement, Account, JournalEntry | Dữ liệu sổ kế toán | Common-size ratios | ACC/001-005 | Có thể ứng dụng trực tiếp | CFM-B1-001 src |
| CFM-B1-002 | DuPont ROE | Phân tích ROE | `accounting` / `insight` | FinancialStatement | NI, Sales, Equity, Assets | ROE = PM × AT × EM | ACC/001, TSX/001 | Có thể ứng dụng trực tiếp | CFM-B1-002 src |
| CFM-B2-001 | TVM | Tính PV/FV | `valuation` | ValuationModel | Dòng tiền, r, n | PV = FV/(1+r)^n | CFN/001 | Có thể ứng dụng trực tiếp | CFM-B2-001 src |
| CFM-B2-002 | NPV / IRR | Đánh giá dự án | `valuation` | ValuationModel, ValuationRun | Dòng tiền, WACC | NPV = Σ CF/(1+r)^t; IRR: NPV=0 | CFN/001 | Có thể ứng dụng trực tiếp | CFM-B2-002 src |
| CFM-B2-003 | WACC | Tỷ lệ chiết khấu | `valuation` | WACCModel | E, D, T_C, r_D, r_E | WACC = (E/V)·r_E + (D/V)·r_D·(1−T_C) | CFN/001 | Có thể ứng dụng sau khi điều chỉnh (variant) | CFM-B2-003 src |
| CFM-B2-004 | Capital Structure | Quyết định nợ/cổ phần | `valuation` / `tax` | WACCModel, TaxCalculation | D, E, EBIT, Interest | D/E; Interest Coverage = EBIT/Interest | CFN/001, TAX/001 | Có thể ứng dụng trực tiếp (Pike & Neale Ch.18-19 VERIFIED) | CFM-B2-004 src |
| CFM-B3-001 | Financial Forecasting | Dự báo tài chính | `cashflow` / `valuation` | CashFlowForecast | Báo cáo lịch sử, giả định | Pro forma Item_t = Item_{t-1}×(1+g) | CAS/001-004 | Có thể ứng dụng trực tiếp | CFM-B3-001 src |
| CFM-B3-002 | CAGR | Tỷ lệ tăng trưởng | `insight` / `valuation` | Metric, Insight | Giá trị đầu & cuối | CAGR = (end/begin)^(1/n) − 1 | TSX/001 | Có thể ứng dụng trực tiếp | CFM-B3-002 src |
| CFM-B4-001 | DCF Valuation | Định giá doanh nghiệp | `valuation` | ValuationModel, ValuationRun, DCFModel | FCF, WACC, g | EV = Σ FCF/(1+WACC)^t + TV/(1+WACC)^n | CFN/001-004 | Có thể ứng dụng sau khi điều chỉnh | CFM-B4-001 src |
| CFM-B4-002 | FCF | Dòng tiền tự do | `valuation` / `cashflow` | DCFModel, CashFlowActual | CFS / pro forma | FCF = CFO − CapEx − ΔWC | CFN/001, CAS/001 | Có thể ứng dụng trực tiếp | CFM-B4-002 src |
| CFM-B4-003 | Gordon TV | Giá trị cuối | `valuation` | DCFModel | FCF, WACC, g | TV = FCF×(1+g)/(WACC−g) | CFN/001 | Có thể ứng dụng sau khi điều chỉnh (firm-level variant) | CFM-B4-003 src |
| CFM-B5-001 | Working Capital / CCC | Quản trị vốn lưu động | `cashflow` | CashFlowActual, CashFlowSetting | CA, CL, Inventory, AR, AP | CCC = DIO + DSO − DPO | CAS/001 | Có thể ứng dụng trực tiếp | CFM-B5-001 src |
| CFM-B6-001 | Systematic/Unsystematic | Phân tích rủi ro | `risk` | RiskMeasure, RiskDecomposition | Lợi nhuaran & benchmark | σ²_P = β²σ²_B + σ²_residual | FRM/001 | Có thể ứng dụng trực tiếp | CFM-B6-001 src |
| CFM-B7-001 | Investment Decision | Quyết định đầu tư | `valuation` | ValuationRun | Dòng tiền, WACC | NPV > 0; IRR > WACC | CFN/001 | Có thể ứng dụng trực tiếp | CFM-B7-001 src |

---

## 3. Knowledge Gaps và Domain Gaps (không tự suy diễn)

| Gap ID | Mô tả | Domain | Knowledge ID | Trạng thái | Hành động |
|--------|-------|--------|--------------|-----------|-----------|
| IPM-GAP-001 | Kelly vs Drift-based position sizing | `trading`/`risk` | IPM-A5-001 | DOMAIN_GAP | Không ép Kelly vào Finora |
| IPM-GAP-002 | Risk Parity allocation | `portfolio` | IPM-A2-003 | NOT_APPLICABLE (Finora value-based) | Reference only |
| IPM-GAP-003 | CVaR optimization | `risk` | IPM-A3-001 | Tham chiếu | Chưa triển khai |
| CFM-GAP-001 | Bodie (VN, 190MB scan, 1184 trang) — existing layer lỗi font; OCR pipeline thiết lập 2026-11-14 | `cfm`/`all` | (không) | IN_PROGRESS | Tesseract v5.4 + vie; re-OCR nền → `extract/BODIE_VN_ocr.txt` |
| CFM-GAP-002 | ~~Corporate Finance-13th.pdf (Ross et al.) chưa đọc chi tiết~~ RESOLVED 2026-11-14 | `cfm`/`valuation` | CFM-B2-001/002, CFM-B7-001 | VERIFIED | Đã đọc Ross 13th Ch.4 §4.1-4.4 (pp.87-101) + Ch.5 §5.1 NPV rule (p.135) + §5.4 IRR rule (p.141); PDF pp.118-172 |

---

## 4. Ownership & Boundary (bắt buộc giữ)

| Domain | Sở hữu | Kiến thức IPM/CFM được ánh xạ | Ghi chú ownership |
|--------|--------|------------------------------|-------------------|
| `portfolio` (PFL) | TSX (Core) | IPM-A1-002, IPM-A2-001/002/003, IPM-A3-002, IPM-A3-003, IPM-A4-001/002, IPM-A6-001 | TSX sở hữu multi-period analysis, không bị chồng chéo |
| `risk` (FRM) | TSX (Core) | IPM-A1-001, IPM-A3-001/002/003, IPM-A4-001/002, CFM-B6-001 | FRM calc SoT VERIFIED, entity chưa có → MOCK |
| `valuation` (CFN) | TSX (Core) | IPM-A1-003/004, CFM-B2-001/002/003/004, CFM-B3-001, CFM-B4-001/002/003, CFM-B7-001 | CFN calc SoT VERIFIED, 0 ValuationModel class → DG-03 |
| `marketdata` (TSX) | TSX (Core) | (dữ liệu đầu vào cho IPM/CFM) | DAT sở hữu nguồn dữ liệu lịch sử; TSX khai thác, KHÔNG chuyển ownership DAT |
| `cashflow` (CAS) | CAS (Supporting, VERIFIED) | CFM-B3-001, CFM-B4-002, CFM-B5-001 | Runtime đã có VERIFIED |
| `accounting` (APA) | APA (Supporting, PARTIAL) | CFM-B1-001/002 | Invoice/Customer VERIFIED, JournalEntry chưa có |
| `trading` (ORD) | ORD (Supporting, DESIGN-INTENT) | IPM-A5-001/002 | `FinancialOrder` là org-order, không phải trade-order |
| `governance` (GOV) | GOV (Supporting, VERIFIED) | (chứng thực dữ liệu) | PeriodFact VERIFIED |
| `tax` (TAX) | TAX (Supporting, PARTIAL) | CFM-B2-004 | /api/v1/sys/tax VERIFIED, 0 TaxLot class |
| `datahub` (DAT) | DAT (Supporting, VERIFIED) | (nguồn dữ liệu) | DAT sở hữu nguồn dữ liệu lịch sử, KHÔNG chuyển sang TSX |
| `insight` (TSX/UID) | TSX/UID (Generic, VERIFIED) | CFM-B1-002, CFM-B3-002, IPM-A6-001 | InsightService VERIFIED |

---

## 5. Knowledge Graph Links (IPM/CFM)

| From ID | From Type | Relation | To ID | To Type | Evidence ID | Note |
|---------|-----------|----------|-------|---------|-------------|------|
| IPM-A1-002 | Knowledge | uses | IPM-A1-003 | Knowledge | IPM-A1-002/003 src | CAPM r_E là input của WACC trong MPT optimization |
| IPM-A1-002 | Knowledge | uses | IPM-A2-002 | Knowledge | IPM-A1-002/002 src | MPT là nền tảng của Portfolio Optimization |
| IPM-A2-002 | Knowledge | produces | PFL/002-c | Domain | KB_DOMAIN_REDESIGN | PFL optimization screen |
| IPM-A3-001 | Knowledge | implements | FRM/001 | Domain | KB_FINORA_DOMAIN_MAPPING | VaR screen |
| CFM-B2-003 | Knowledge | input of | CFM-B4-001 | Knowledge | CFM-B2-003/004 src | WACC là tỷ lệ chiết khấu của DCF |
| CFM-B4-001 | Knowledge | uses | CFM-B4-002 | Knowledge | CFM-B4-001/002 src | DCF dùng FCF |
| CFM-B4-001 | Knowledge | terminal value | CFM-B4-003 | Knowledge | CFM-B4-001/003 src | Gordon TV là terminal value của DCF |
| CFM-B2-001 | Knowledge | foundation of | CFM-B2-002 | Knowledge | CFM-B2-001/002 src | TVM là nền tảng của NPV/IRR |
