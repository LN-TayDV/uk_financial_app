# FINORA — SCREEN MAPPING (Part 4 of Knowledge Work)

> Mục đích: Ánh xạ mỗi màn hình (72 screen groups / 87 SPEC) vào Bounded Context, Business Capability, Financial UI/UX Pattern (A-H), domain entity chính và trạng thái bằng chứng. Đây là cơ sở cho thiết kế lại màn hình (Part 5-7).
> Nguồn: `SCREEN_MASTER/MATRIX.md` (72 group / 87 SPEC), `SCREEN_MASTER/PROTOTYPE_INVENTORY.md`, `KB_DOMAIN_REDESIGN.md` (bounded context).
> Trạng thái bằng chứng: VERIFIED = có runtime entity/service; MOCK = màn chạy trên giả lập; UNVERIFIED = chưa có runtime; DOMAIN_GAP = năng lực cần có nhưng chưa có Domain.
> Encoding: UTF-8. File lưu tại `.claude\knowledge\kb\KB_SCREEN_MAPPING.md`.

---

## 0. TÓM TẮT TỔNG QUAN

| Chỉ số | Giá trị |
|---|---|
| Contexts | 18 (HOM, PFL, SEC, ORD, ACC, TAX, ANL, SET, APA, CAS, CFN, DAT, FRM, GOV, SYS, TSX, UID, AUTH) |
| Screen groups | 72 |
| SPEC.md files (variants) | 87 |
| Prototype views (index.vue) | 87 |
| Màn chạy trên MOCK (~60 màn) | Cần đánh dấu MOCK/UNVERIFIED |
| Tier-1 HTML (17) | Đủ `--uk-app-*`, i18n, state machine, 5-layer JS |
| Tier-2 HTML (9) | Có CSS vars, thiếu i18n/state/JS |
| Tier-3 HTML (53) | Legacy `--primary`, thiếu hầu hết chuẩn |

---

## 1. MAPPING CHI TIẾT THEO CONTEXT

### 1.1 HOM — Home (Generic/Insight)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| HOM/001 | a | Trang chủ / tổng pulse tài chính | `insight` | KPI Strip + Table–Detail | `PeriodFact` (homePulse) | VERIFIED (runtime) |

---

### 1.2 PFL — Portfolio Management (Core — DOMAIN_GAP entity)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| PFL/001 | a | Danh sách danh mục đầu tư | `portfolio` | Financial Data Table (Ledger) | `Portfolio` (chưa có → DOMAIN_GAP) | MOCK / DOMAIN_GAP |
| PFL/002 | a | Chi tiết danh mục (tổng quan) | `portfolio` | Table–Detail + Portfolio Composition | `Portfolio`, `Position` | DOMAIN_GAP |
| PFL/002 | b | Tạo/Chỉnh danh mục | `portfolio` | Workflow / Form (Create/Edit) | `Portfolio` | DOMAIN_GAP |
| PFL/002 | c | Danh sách vị thế (positions) | `portfolio` | Financial Data Table | `Position`, `Holding` | DOMAIN_GAP (M-10 synonymy) |
| PFL/002 | d | Giao dịch danh mục | `portfolio` | Financial Data Table (Ledger) | `Position`, `TradeOrder` (liên kết trading) | DOMAIN_GAP |
| PFL/002 | e | Phân bổ tài sản (asset allocation) | `portfolio` | Financial Period Matrix + Correlation Matrix | `Portfolio`, `Benchmark` | DOMAIN_GAP |
| PFL/002 | f | Tối ưu hóa danh mục | `portfolio` | Financial Modeling + Scenario/Sensitivity | `PortfolioOptimization` | López de Prado; DOMAIN_GAP |

**Ghi chú PFL**: Toàn bộ 7 nhóm đang TODO/FAIL. PFL là Core Domain nhưng entity Portfolio/Position chưa có (M-10). Màn PFL/001 hiện là dashboard chung chung → cần thiết kế lại thành Financial Data Table (danh sách danh mục) + Table–Detail (chi tiết).

---

### 1.3 SEC — Security / Instrument (Core — DOMAIN_GAP entity)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| SEC/001 | a | Danh sách công cụ tài chính | `instrument` | Financial Data Table | `Security` (chưa có → DOMAIN_GAP) | MOCK / DOMAIN_GAP |
| SEC/002 | a | Chi tiết công cụ (thông tin) | `instrument` | Table–Detail | `Security` | DOMAIN_GAP |
| SEC/002 | b | Biểu đồ giá (price chart) | `instrument`/`marketdata` | Time-Series Chart | `SecurityPrice` | DOMAIN_GAP |
| SEC/003 | a | Danh sách theo dõi (watchlist) | `instrument` | Financial Data Table | `Security` | DOMAIN_GAP |

**Ghi chú SEC**: 0 class Security/SecurityMaster/price (P2-02). Toàn bộ chạy MOCK. Cần thiết kế lại theo Financial Data Table + Time-Series Chart.

---

### 1.4 ORD — Order Management / Trading (Supporting — trade-order intent, resolved Option A)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| ORD/001 | a | Danh sách lệnh giao dịch | `trading` | Financial Data Table (Ledger) | `TradeOrder` (chưa có → DOMAIN_GAP) | MOCK / DOMAIN_GAP |
| ORD/002 | a | Tạo lệnh (buy/sell) | `trading` | Workflow / Form | `TradeOrder`, `OrderExecution` | DOMAIN_GAP |
| ORD/002 | b | Chi tiết lệnh / execution | `trading` | Table–Detail | `TradeOrder`, `Fill` | DOMAIN_GAP |

**Ghi chú ORD**: `ffr.dom.order.FinancialOrder` là org-order (DRAFT→SUBMITTED), KHÔNG là trade-order. ORD giữ trade-order intent (Draft→Submitted→Accepted→Executed/Cancelled, M-01 Option A). Không wired tới `ffr.ws.order`. Cần thiết kế lại theo Table–Detail + Workflow/Form.

---

### 1.5 ACC — Accounting / Financial Statements (Supporting — PARTIAL runtime)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| ACC/001 | a | Báo cáo tài chính (report) | `accounting` | Financial Statement / Bridge | `FinancialStatement`, `JournalEntry` | PARTIAL (Invoice/Customer runtime) |
| ACC/002 | a,b,c | Sổ chi tiết / giao dịch kế toán | `accounting` | Financial Data Table (Ledger) | `JournalEntry`, `Account` | PARTIAL |
| ACC/003 | a | Chi tiết giao dịch (transaction detail) | `accounting` | Table–Detail | `JournalEntry` | PARTIAL |
| ACC/005 | a | Cấu hình tài khoản (chart of accounts) | `accounting` | Settings / Configuration | `Account` | PARTIAL |
| ACC/101 | a | Cài đặt tài khoản (account settings) | `accounting` | Settings / Configuration | `Account` | PARTIAL |
| ACC/102 | a | Lịch sử giao dịch | `accounting` | Financial Data Table (Ledger) | `JournalEntry` | PARTIAL |

**Ghi chú ACC**: ACC/003 DONE/PASS. M-07 (ACC/001↔CAS/001 cash-metric dup) chưa xử lý. Cần phân biệt báo cáo tài chính (Financial Statement Pattern) vs sổ sách (Ledger Pattern).

---

### 1.6 CAS — Cash Flow & Liquidity (Supporting — RUNTIME-VERIFIED)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| CAS/001 | a | Dự báo tiền tệ (cash forecast) | `cashflow` | Financial Period Matrix | `CashFlowForecast` | VERIFIED (runtime) |
| CAS/002 | a | Luồng tiền thực tế (cash actual) | `cashflow` | Financial Data Table (Ledger) | `CashFlowActual` | VERIFIED (runtime) |
| CAS/003 | a | Phân tích lưu ket / ràng buộc | `cashflow` | Financial Statement / Bridge | `CashFlowSetting` | VERIFIED (runtime) |
| CAS/101 | a | Cấu hình tiền tệ | `cashflow` | Settings / Configuration | `CashFlowSetting` | VERIFIED (runtime) |
| CAS/102 | a | Lịch sử dự báo | `cashflow` | Financial Data Table (Ledger) | `CashFlowForecastSeries` | VERIFIED (runtime) |

**Ghi chú CAS**: 4 aggregate runtime (CashFlowActual/Forecast/Setting/ForecastSeries). InsightService liquidity/covenant/cfForecast/cfLock. Đã VERIFIED, chỉ cần duy trì pattern đúng.

---

### 1.7 CFN — Valuation / Corporate Finance (Core — PARTIAL, 0 ValuationModel class)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| CFN/001 | a | Mô hình định giá (valuation model) | `valuation` | Financial Modeling | `ValuationModel` (chưa có → DOMAIN_GAP) | MOCK / DOMAIN_GAP |
| CFN/002 | a | Chạy định giá / kết quả | `valuation` | Financial Modeling + Table–Detail | `ValuationRun`, `DCFModel` | DOMAIN_GAP |
| CFN/003 | a | WACC / vốn phân cấp | `valuation` | Financial Modeling (Assumptions/Inputs/Outputs) | `WACCModel` | DOMAIN_GAP |
| CFN/004 | a | Định giá trái phiếu | `valuation` | Financial Modeling | `DCFModel` (bond) | Elton Ch 21-22; UNVERIFIED |
| CFN/101 | a | Dự báo báo cáo tài chính (pro forma) | `valuation` | Financial Period Matrix | `ValuationRun` | DOMAIN_GAP |
| CFN/102 | a | Phân tích break-even / đòn bẩy | `valuation` | Financial Modeling + Scenario | `ValuationRun` | Mayes Ch 6; UNVERIFIED |

**Ghi chú CFN**: CFN/001-004, 101-102 đều TODO/FAIL. 0 ValuationModel/ValuationRun class. CFN hiện có cost_of_capital_formulas + capitalstructure scenario engine (calc surface). Cần thiết kế lại theo Financial Modeling Pattern (Assumptions/Inputs/Outputs/Scenarios/Sensitivity).

---

### 1.8 ANL — Analysis / Analytics (Supporting — PARTIAL, 0 Portfolio/Position class)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| ANL/001 | a | Phân tích hỗn hợp (tabs mixed) | `insight`/`risk` | Financial Data Table + Matrix | `Metric`, `RiskMeasure` | PARTIAL (calc surface) |
| ANL/002 | a | Phân tích chỉ số (metrics) | `insight` | Table–Detail + KPI | `Metric` | PARTIAL |

**Ghi chú ANL**: Có portfolio_management_formulas + scenario engine + econometrics (calc), nhưng 0 Portfolio/Position/Holding class. ANL/001 mixed tabs → cần tách thành các màn rõ nghiệp vụ.

---

### 1.9 FRM — Risk Management (Core — RUNTIME-VERIFIED calc, entity gap)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| FRM/001 | a | Đo lường rủi ro (VaR) | `risk` | Financial Data Table + KPI | `RiskMeasure`, `VaR` | PARTIAL (calc SoT; entity UNVERIFIED) |
| FRM/002 | a | Phân tích rủi ro danh mục | `risk` | Financial Period Matrix + Risk Decomposition | `RiskDecomposition` | PARTIAL (Theory&Practice p.15) |
| FRM/101 | a | Ràng buộc rủi ro (risk limits) | `risk` | Settings / Configuration | `RiskLimit` | UNVERIFIED (entity) |
| FRM/102 | a | Backtest rủi ro | `risk` | Financial Modeling + Scenario | `VaR` (backtest) | López de Prado Ch 8; UNVERIFIED |

**Ghi chú FRM**: FormulaCatalog #1-521 (calc SoT, VERIFIED), nhưng 0 RiskMeasure/VaR/RiskLimit entity. Cần thiết kế theo Risk Management Pattern.

---

### 1.10 TSX — Market Data / Time Series (Core — RUNTIME-VERIFIED insight)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| TSX/001 | a | Dữ liệu chuỗi thời gian (time series) | `marketdata` | Financial Data Table | `TimeSeries`, `PriceBar` | VERIFIED (InsightService/importBulk) |
| TSX/001 | b | Multi-currency | `marketdata` | Financial Period Matrix | `PriceBar` | VERIFIED (runtime) |
| TSX/001 | c | Export dữ liệu | `marketdata` | Table–Detail + Export | `PriceBar` | VERIFIED (runtime) |
| TSX/002 | a | Ma trận phương sai / correlation | `risk`/`marketdata` | Correlation Matrix | `RiskFactor`, `TimeSeries` | VERIFIED (runtime) |
| TSX/002 | b | Variance heatmap | `risk` | Correlation Matrix (heatmap) | `RiskFactor` | VERIFIED (runtime) |
| TSX/003 | a | Chuỗi thời gian chi tiết | `marketdata` | Table–Detail | `TimeSeries`, `PriceBar` | VERIFIED (runtime) |
| TSX/101 | a | So sánh kỳ (period compare) | `marketdata` | Financial Period Matrix | `PeriodFact` | VERIFIED (runtime) |
| TSX/102 | a | Phân tích chỉ số insight | `insight` | KPI + Table–Detail | `Metric`, `Insight` | VERIFIED (runtime) |

**Ghi chú TSX**: 5 matrix screens (dat/001, dat/006, sys/104, tsx/001, tsx/002) nhưng 0 ARIA grid/listbox/combobox. TSX/002b heatmap, TSX/001b/c tabs có kế hoạch nhưng chưa ARIA. Đã VERIFIED runtime.

---

### 1.11 DAT — Data Hub / Provenance (Supporting — RUNTIME-VERIFIED)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| DAT/001 | a | Nạp dữ liệu (import) | `datahub` | Workflow / Form | `DataImport` | VERIFIED (runtime) |
| DAT/002 | a | Chất lượng dữ liệu | `datahub` | Financial Data Table | `DataQuality` | VERIFIED (runtime) |
| DAT/003 | a | Nguồn dữ liệu (provenance) | `datahub` | Table–Detail | `DataProvenance` | VERIFIED (runtime) |
| DAT/004 | a | Lịch sử nạp | `datahub` | Financial Data Table (Ledger) | `DataImport` | VERIFIED (runtime) |
| DAT/005 | a | Cấu hình nạp | `datahub` | Settings / Configuration | `DataImport` | VERIFIED (runtime) |
| DAT/006 | a | Trạng thái làm mới | `datahub` | KPI + Status | `DataImport` | VERIFIED (runtime) |
| DAT/007 | a | Chi tiết import (DAT-001 sub) | `datahub` | Table–Detail | `DataImport` | SPEC only (P9) |
| DAT/101 | a | Dataset overview | `datahub` | Financial Data Table | `DataImport` | VERIFIED (runtime) |
| DAT/102 | a | Dataset detail | `datahub` | Table–Detail | `DataImport` | TODO/FAIL |
| DAT/103 | a | Validation detail | `datahub` | Table–Detail | `DataQuality` | TODO/FAIL |
| DAT/104 | a | Dataset config | `datahub` | Settings / Configuration | `DataImport` | VERIFIED (runtime) |
| DAT/200 | a | Dataset detail (sub-view) | `datahub` | Table–Detail (sub-view) | `DataImport` | SPEC only (P9) |
| DAT/201 | a | Validation detail (sub-view) | `datahub` | Table–Detail (sub-view) | `DataQuality` | SPEC only (P9) |
| DAT/202 | a | Refresh status (sub-view) | `datahub` | KPI + Status | `DataImport` | SPEC only (P9) |

**Ghi chú DAT**: DAT/200-202 là sub-view của DAT-001/002 (D-02), không nên tạo route mới. DAT/007, 102, 103 SPEC only (P9).

---

### 1.12 GOV — Period & Governance (Supporting — RUNTIME-VERIFIED)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| GOV/001 | a | Quản lý kỳ kế toán | `governance` | Workflow / Form + Table–Detail | `Period`, `PeriodFact` | VERIFIED (runtime) |
| GOV/002 | a | Chứng thực kỳ (certify) | `governance` | Workflow / Form | `PeriodFact` | SPEC + DOM (no ENT/I18N/HTML) → P9 |

**Ghi chú GOV**: PeriodFact DRAFT→CERTIFIED→REOPENED, certify() cần full Dupont pack (VERIFIED P2-02).

---

### 1.13 SYS — System Settings (Supporting — RUNTIME-VERIFIED system settings)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| SYS/101 | a | Cấu hình doanh nghiệp (enterprise) | `settings` | Settings / Configuration | `UserSetting` (system) | VERIFIED (runtime) |
| SYS/102 | a | Cấu hình thuế hệ thống | `settings`/`tax` | Settings / Configuration | `TaxRule` (system) | VERIFIED (runtime) |
| SYS/103 | a | COA defaults | `settings`/`accounting` | Settings / Configuration | `Account` (default) | VERIFIED (runtime) |
| SYS/104 | a | RBAC / quyền hạn | `settings` | Settings / Configuration | `UserSetting` (rbac) | VERIFIED (runtime) |
| SYS/105 | a | Kỳ kế toán hệ thống | `settings`/`governance` | Settings / Configuration | `Period` (system) | VERIFIED (runtime) |
| SYS/106 | a | Ngôn ngữ / locale | `settings` | Settings / Configuration | `UserSetting` (locale) | VERIFIED (runtime) |

**Ghi chú SYS**: syssettings 6 resources × GET/PUT = 12 routes (VERIFIED P2-VERIFICATION). "SYS-101…106 read/write through a single adapter" đúng ở service layer. P1 REWORK (Tier-3 tokens) là UI-level, không phải domain-level.

---

### 1.14 TAX — Tax (Supporting — PARTIAL, 0 TaxLot class)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| TAX/001 | a | Lô thuế (tax lots) | `tax` | Financial Data Table | `TaxLot` (chưa có → DOMAIN_GAP) | PARTIAL (/api/v1/sys/tax verified) |
| TAX/002 | a | Quy tắc thuế / mã số thuế | `tax` | Settings / Configuration | `TaxRule` | PARTIAL (corporate_tax_formulas.py) |

**Ghi chú TAX**: /api/v1/sys/tax citLadder 2024-2028 verified (P2-VERIFICATION Q4). 0 TaxLot class → DOMAIN_GAP.

---

### 1.15 SET — User Settings (Generic — DESIGN-INTENT)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| SET/001 | a | Cài đặt hồ sơ người dùng | `settings` | Settings / Configuration | `UserSetting` | DESIGN-INTENT (no runtime) |
| SET/001 | b | Cài đặt thông báo | `settings` | Settings / Configuration | `UserSetting` | DESIGN-INTENT |
| SET/001 | c | Cài đặt bảo mật | `settings` | Settings / Configuration | `UserSetting` | DESIGN-INTENT |
| SET/001 | d | Cài đặt giao diện | `settings` | Settings / Configuration | `UserSetting` | DESIGN-INTENT |
| SET/002 | a | Cài đặt Enterprise | `settings` | Settings / Configuration | `UserSetting` | DESIGN-INTENT (§36A/B ❌) |
| SET/003 | a | Cài đặt RBAC | `settings` | Settings / Configuration | `UserSetting` | DESIGN-INTENT (§36A/B ❌) |
| SET/004 | a | Cài đặt hệ thống | `settings` | Settings / Configuration | `UserSetting` | DESIGN-INTENT (§36A/B ❌) |

**Ghi chú SET**: SET/001a-d TODO/FAIL; SET/002-004 có §36A/B ❌ (missing). Toàn bộ DESIGN-INTENT, không có user-settings runtime. Cần thiết kế theo Settings Pattern (mục đích, phạm vi, giá trị, trạng thái, view/edit, save/cancel, validation, confirmation).

---

### 1.16 UID — Insight / KPI Explain (Generic — RUNTIME-VERIFIED)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| UID/001 | a | Giải thích KPI (KPI-explain panel) | `insight` | Table–Detail + Explanation | `Metric`, `Explanation` | VERIFIED (InsightService.explain) |
| UID/002 | a | Phân tích chỉ số | `insight` | KPI + Table–Detail | `Metric`, `Insight` | VERIFIED (runtime) |

**Ghi chú UID**: UID/001 explain() + metricDetail() (VERIFIED). UID/001a §36A/B ❌ (missing).

---

### 1.17 APA — AP/AR Aging (Supporting — RUNTIME-VERIFIED)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| APA/001 | a | Hạch toán응 thể / aging | `accounting` | Financial Data Table (Ledger) | `Invoice`, `Customer` | VERIFIED (aparAging + credit limits) |
| APA/002 | a | Cấu hình AP/AR | `accounting` | Settings / Configuration | `Customer` (creditLimit) | VERIFIED (runtime) |
| APA/003 | a | Giới hạn tín dụng | `accounting` | Settings / Configuration | `Customer` | VERIFIED (runtime) |
| APA/101 | a | AP/AR report | `accounting` | Financial Statement / Bridge | `Invoice` | VERIFIED (runtime) |
| APA/102 | a | AP/AR configuration | `accounting` | Settings / Configuration | `Customer` | VERIFIED (runtime) |

**Ghi chú APA**: aparAging/credit-limits + Customer fields (VERIFIED). APA/001 TODO/FAIL (credit-limit check consumes Customer).

---

### 1.18 AUTH — Authentication (Generic — RUNTIME-VERIFIED, registered M-03)

| Screen ID | Variant | Business Capability | Bounded Context | Pattern | Domain Entity | Bằng chứng |
|---|---|---|---|---|---|---|
| AUTH/001 | a | Đăng nhập / xác thực | `settings` (generic) | Workflow / Form (Login) | — | VERIFIED (/api/v1/auth) |

**Ghi chú AUTH**: view flat `views/auth/` (không theo `views/auth/001/a`), bypass ScreenTemplate → UX-AUTH001-01/02. Domain provisioning → P9.

---

## 2. TÓM TẮT PATTERN CẦN ÁP DỤNG (THEO NGHIỆP VỤ)

| Pattern | Màn hình áp dụng | Mục đích |
|---|---|---|
| A. Financial Data Table / Ledger | ACC/002, ACC/102, CAS/002, CAS/102, DAT/002/004/101/102, PFL/001, PFL/002c/d, SEC/001/003, TAX/001, TSX/001/003 | Dữ liệu có cấu trúc, giao dịch, danh mục, sổ theo dõi |
| B. Table–Detail | ACC/003, PFL/002a, SEC/002a, TSX/003, ORD/002b, UID/001, UID/002, DAT/003/102/103, DAT/007/200/201 | Quản lý Entity, chọn dòng xem chi tiết |
| C. Financial Period Matrix | CAS/001, CFN/101, TSX/001b/101, TSX/002a/b, PFL/002e | Doanh thu theo thời gian, Actual/Budget/Forecast, variance |
| D. Financial Statement / Bridge | ACC/001, CAS/003, APA/101 | Báo cáo tài chính, Income Statement, Balance Sheet, Cash Flow |
| E. Portfolio / Investment Analysis | PFL/002e/f, SEC/002b, FRM/002, TSX/002a/b | Asset allocation, performance, risk decomposition, correlation |
| F. Financial Modeling | CFN/001-004, CFN/101-102, PFL/002f | Assumptions/Inputs/Outputs/Scenarios/Sensitivity, formula traceability |
| G. Settings / Configuration | SET/001(a-d)/002/003/004, SYS/101-106, ACC/005/101, CAS/101, DAT/005, TAX/002, FRM/101 | Cấu hình theo Domain, mỗi cấu hình có mục đích/phạm vi/giá trị/trạng thái |
| H. Workflow / Form | ORD/002a, GOV/001/002, DAT/001, AUTH/001, PFL/002b | Nhập liệu có trạng thái (Initial/View/Create/Edit/Validation/Saving/Success/Error/Disabled/Confirmation) |

---

## 3. MÀN HÌNH CẦN THIẾT KẾ LẠI ƯU TIÊN CAO (DOMAIN_GAP + TODO/FAIL)

| Độ ưu tiên | Screen | Lý do |
|---|---|---|
| Cao | PFL/001, PFL/002(a-f) | Portfolio là Core, DOMAIN_GAP entity, toàn bộ TODO/FAIL |
| Cao | SEC/001, SEC/002(a,b), SEC/003 | Security là Core, DOMAIN_GAP entity, toàn bộ TODO/FAIL |
| Cao | CFN/001-004, CFN/101-102 | Valuation là Core, DOMAIN_GAP ValuationModel, TODO/FAIL |
| Cao | FRM/001-002, FRM/101-102 | Risk là Core, entity UNVERIFIED, TODO/FAIL (001-002 đã DONE nhưng cần re-check pattern) |
| Trung bình | ORD/001, ORD/002(a,b) | Trading, trade-order intent (resolved Option A), TODO/FAIL |
| Trung bình | ACC/001, ACC/002(a,b,c), ACC/003, ACC/005, ACC/101, ACC/102 | Accounting, PARTIAL, M-07 dup, cần phân biệt Statement vs Ledger |
| Trung bình | TAX/001-002 | Tax, PARTIAL, 0 TaxLot, TODO/FAIL |
| Trung bình | SET/001(a-d)/002/003/004 | Settings, DESIGN-INTENT, §36A/B ❌, cần Settings Pattern |
| Thấp | DAT/* | Datahub, RUNTIME-VERIFIED, chỉ cần duy trì pattern |
| Thấp | TSX/* | Marketdata, RUNTIME-VERIFIED, chỉ cần ARIA grid/combobox |
| Thấp | CAS/*, GOV/*, SYS/*, APA/*, UID/*, HOM/001 | RUNTIME-VERIFIED, duy trì pattern |

---

## 4. KHẢI NIỆM VỀ DỮ LIỆU (MOCK / UNVERIFIED)

| Màn | Trạng thái dữ liệu | Hành động |
|---|---|---|
| Toàn bộ PFL, SEC, CFN (entity gap) | MOCK / DOMAIN_GAP | Đánh dấu MOCK, không trình bày như thực |
| ORD (trade-order, không wired runtime) | MOCK / DOMAIN_GAP | Đánh dấu MOCK |
| TAX (0 TaxLot) | MOCK / PARTIAL | Đánh dấu MOCK |
| SET (0 user-settings runtime) | MOCK / UNVERIFIED | Đánh dấu MOCK |
| AUTH (view flat, bypass template) | MOCK / UNVERIFIED | Đánh dấu MOCK |
| CAS, TSX, DAT, GOV, SYS, APA, UID, HOM | VERIFIED (runtime) | Có thể hiển thị thực, vẫn cần period/unit/method/status |

---
*File lưu tại: `.claude\knowledge\kb\KB_SCREEN_MAPPING.md`*
