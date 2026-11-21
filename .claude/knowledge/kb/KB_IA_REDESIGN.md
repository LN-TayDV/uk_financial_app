# FINORA — INFORMATION ARCHITECTURE REDESIGN (Part 5 of Knowledge Work)

> Mục đích: Thiết kế lại IA cho toàn bộ 72 screen groups / 87 SPEC theo luồng: **Financial Domain → Business Workflow → User Decision → Information Architecture → UI/UX Pattern**. Không lấy prototype hiện tại làm chuẩn.
> Giao hạn rõ: Route dùng cho điều hướng giữa trang/ngữ cảnh nghiệp vụ; Tab dùng cho chuyển đổi thành phần nội dung trong cùng ngữ cảnh; Chọn dòng mở detail; Modal/Drawer dùng cho tác vụ phụ hoặc chỉnh sửa; KHÔNG dùng router cho trạng thái UI cục bộ; KHÔNG tạo route mới chỉ để đổi tab. Settings tổ chức theo Domain và trách nhiệm nghiệp vụ.
> Không sửa `uk.vue`/`uk.fn`/`uk.core` (routing graph sinh từ uk.fn, không sửa tay). IA được ghi trong SPEC/tài liệu screen design (`.claude/screens/`).
> Bằng chứng: VERIFIED = có runtime entity/service; MOCK/UNVERIFIED/DOMAIN_GAP = chưa có runtime SoT → phải đánh dấu trên UI.
> Encoding: UTF-8. File lưu tại `.claude\knowledge\kb\KB_IA_REDESIGN.md`.

---

## 0. NGUYÊN TẮC THIẾT KẾ IA (THEO YÊU CẦU III.2–III.4)

Mỗi màn hình phải trả lời 9 câu (III.2):
1. Người dùng vào đây để giải quyết vấn đề gì?
2. Thông tin nào cần nhìn trước?
3. Thông tin nào có quan hệ với nhau?
4. Phân tích hoặc so sánh điều gì?
5. Thực hiện hành động nào?
6. Hành động nào cần drill-down?
7. Thông tin nào cần cấu hình?
8. Dữ liệu nào là đầu vào, dữ liệu nào là kết quả?
9. Hiện gì khi không có dữ liệu / có lỗi?

Quy tắc navigation & interaction (III.4):
- Route: giữa trang/ngữ cảnh nghiệp vụ.
- Tab: thành phần nội dung trong cùng ngữ vấn (KHÔNG tạo route mới chỉ để đổi tab).
- Chọn dòng: mở phần chi tiết đầy đủ.
- Modal/Drawer: tác vụ phụ hoặc chỉnh sửa phù hợp.
- Không dùng router xử lý trạng thái UI cục bộ.
- Kiểm tra và sửa lỗi điều hướng hiện có.
- Không tạo route mới chỉ để thay đổi một tab.
- Settings tổ chức theo Domain và trách nhiệm nghiệp vụ.

Trạng thái màn hình (Workflow/Form Pattern, III.H): Initial → View → Create → Edit → Validation → Saving → Success → Error → Disabled → Confirmation.

---

## 1. NGƯỠNG MENU / NGỮ CẢNH NGHIỆP VỤ (TOP-LEVEL ROUTES)

Theo bounded context đã thiết kế (KB_DOMAIN_REDESIGN), menu chính được tổ chức theo Domain, không theo tên thư mục cũ. Mỗi ngữ cảnh là một route chính (isMainEntry = true), màn con là child screen (parentScreen = ngữ cảnh cha).

| Route chính (ngữ cảnh) | Bounded Context | Loại | Màn con (child screens) | Mục đích nghiệp vụ |
|---|---|---|---|---|
| `/home` | `insight` | Core landing | home/pulse | Tổng pulse tài chính, KPI nhanh |
| `/portfolio` | `portfolio` | Core | portfolio/list, portfolio/detail, portfolio/allocation, portfolio/optimization | Quản lý danh mục, phân bổ, tối ưu |
| `/instruments` | `instrument` | Core | instrument/list, instrument/detail, instrument/watchlist | Quản lý công cụ tài chính, giá |
| `/valuation` | `valuation` | Core | valuation/model, valuation/run, valuation/wacc, valuation/bond, valuation/proforma, valuation/breakeven | Định giá doanh nghiệp, DCF, WACC, trái phiếu |
| `/marketdata` | `marketdata` | Core | marketdata/series, marketdata/matrix, marketdata/correlation, marketdata/compare | Chuỗi thời gian, ma trận tương quan |
| `/risk` | `risk` | Core | risk/var, risk/decomposition, risk/limits, risk/backtest | Đo lường rủi ro, VaR, phân tích rủi ro |
| `/cashflow` | `cashflow` | Supporting | cashflow/forecast, cashflow/actual, cashflow/analysis, cashflow/settings | Dự báo & quản lý tiền tệ |
| `/accounting` | `accounting` | Supporting | accounting/statement, accounting/ledger, accounting/detail, accounting/coa, accounting/settings | Báo cáo & sổ sách kế toán |
| `/trading` | `trading` | Supporting | trading/orders, trading/order-detail | Lệnh giao dịch, execution |
| `/governance` | `governance` | Supporting | governance/period, governance/certify | Quản lý kỳ, chứng thực |
| `/tax` | `tax` | Supporting | tax/lots, tax/rules | Thuế, lô thuế |
| `/datahub` | `datahub` | Supporting | datahub/import, datahub/quality, datahub/provenance, datahub/history, datahub/config, datahub/refresh | Nạp dữ liệu, chất lượng, nguồn |
| `/settings` | `settings` | Generic | settings/profile, settings/notification, settings/security, settings/display, settings/enterprise, settings/rbac, settings/system | Cài đặt theo Domain |
| `/insight` | `insight` | Generic | insight/kpi-explain, insight/metrics | Chỉ số & giải thích KPI |
| `/auth` | `auth` | Generic | auth/login | Đăng nhập |

**Quy tắc**: Màn con không được `isMainEntry: true`. Màn con không được hiển thị trực tiếp trên menu chính. Tab chỉ dùng bên trong một màn con.

---

## 2. CHI TIẾT IA THEO NGỮ CẢNH

### 2.1 HOME — `/home` (Insight)

| Màn | Route (con) | Tab (trong màn) | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| home/pulse | `/home/pulse` | — | Tình hình tài chính tổng thể đang thế nào? | KPI strip (tổng tài sản, lãi nhuận, rủi ro, dòng tiền) | Xem tóm tắt, vào chi tiết | Click KPI → màn liên quan (portfolio/risk/cashflow) | KPI Strip + Table–Detail | PeriodFact | VERIFIED (homePulse) |

**Empty/Loading/Error**: KPI hiển thị skeleton; lỗi → banner lỗi kèm nút thử lại.

---

### 2.2 PORTFOLIO — `/portfolio` (Portfolio, DOMAIN_GAP entity)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| portfolio/list | `/portfolio/list` | — | Danh mục nào có hiệu quả tốt nhất? | Bảng danh mục: mã, tên, tổng trị giá, lãi nhuận, rủi ro, trạng thái | Thêm/Chỉnh/Xem danh mục | Chọn dòng → portfolio/detail | Financial Data Table + Table–Detail | Portfolio | DOMAIN_GAP |
| portfolio/detail | `/portfolio/detail/{id}` | Tổng quan / Vị thế / Giao dịch / Phân bổ / Tối ưu | Danh mục này cấu hình thế nào, hiệu quả như thế nào? | Tổng trị giá, tiền gửi, đã đầu tư, lãi nhuận, weight top holdings | Chỉnh vị thế, tối ưu, so sánh benchmark | Click holding → chi tiết công cụ (instrument/detail) | Table–Detail + Portfolio Composition | Portfolio, Position, Holding | DOMAIN_GAP |
| portfolio/allocation | `/portfolio/detail/{id}/allocation` (tab) | — | Phân bổ tài sản hợp lý chưa? | Ma trận phân bổ theo asset class/sector, so sánh benchmark | Điều chỉnh trọng số | Click asset class → danh sách holding | Financial Period Matrix + Correlation Matrix | Portfolio, Benchmark | DOMAIN_GAP |
| portfolio/optimization | `/portfolio/detail/{id}/optimization` (tab) | — | Trọng số tối ưu theo rủi ro/lợi nhuận thế nào? | Assumptions (rủi ro chấp nhận, kỳ hạn), Inputs (lợi nhuận lịch sử), Outputs (trọng số tối ưu), Efficient frontier | Chạy tối ưu, lưu mô hình | Click điểm trên efficient frontier → cấu hình danh mục | Financial Modeling (Assumptions/Inputs/Outputs/Scenarios) | PortfolioOptimization | DOMAIN_GAP |

**Lưu ý**: portfolio/optimization và portfolio/allocation là **tab** trong portfolio/detail, KHÔNG tạo route riêng. Trạng thái form: Initial/View/Create/Edit/Validation/Saving/Success/Error.

---

### 2.3 INSTRUMENTS — `/instruments` (Instrument, DOMAIN_GAP entity)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| instrument/list | `/instruments/list` | — | Công cụ nào có sẵn, giá hiện tại? | Bảng công cụ: mã, ISIN, tên, loại, sàn, tiền tệ, giá cuối, thay đổi | Thêm/Chỉnh/Xem công cụ | Chọn dòng → instrument/detail | Financial Data Table | Security | DOMAIN_GAP |
| instrument/detail | `/instruments/detail/{id}` | Thông tin / Biểu giá / Lịch sử giá | Công cụ này được định giá thế nào, biến động thế nào? | Thông tin công cụ, giá hiện tại, bid/ask, spread, biểu đồ giá | Cập nhật thông tin, xem giá | Click giá → marketdata/series | Table–Detail + Time-Series Chart | Security, SecurityPrice, Quote | DOMAIN_GAP |
| instrument/watchlist | `/instruments/watchlist` | — | Theo dõi công cụ nào? | Danh sách watchlist, giá, cảnh báo | Thêm/bỏ watchlist | Chọn dòng → instrument/detail | Financial Data Table | Security | DOMAIN_GAP |

---

### 2.4 VALUATION — `/valuation` (Valuation, DOMAIN_GAP entity)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| valuation/model | `/valuation/model` | — | Mô hình định giá nào đang dùng? | Danh sách mô hình: tên, phương pháp (DCF/Comparables/DDM/NAV), tiền tệ, trạng thái | Thêm/Chỉnh/Xem mô hình | Chọn dòng → valuation/run | Financial Data Table | ValuationModel | DOMAIN_GAP |
| valuation/run | `/valuation/run/{id}` | Đầu vào / Kết quả / Szenario | Giá trị doanh nghiệp theo mô hình này là bao nhiêu? | Assumptions, Inputs, Outputs (enterprise value, equity value, WACC), Sensitivity | Chạy định giá, lưu kết quả | Click kết quả → chi tiết WACC/DCf | Financial Modeling | ValuationRun, DCFModel, WACCModel | DOMAIN_GAP |
| valuation/wacc | `/valuation/wacc/{id}` (tab trong run) | — | WACC và thành phần vốn như thế nào? | Cost of equity, cost of debt, tax rate, weights, beta | Chỉnh giả định WACC | — | Financial Modeling | WACCModel | DOMAIN_GAP |
| valuation/bond | `/valuation/bond/{id}` (tab) | — | Trái phiếu này giá bao nhiêu, duration/convexity? | Giá trái phiếu, yield, spot rate, duration, convexity | Tính giá trái phiếu | — | Financial Modeling | DCFModel (bond) | UNVERIFIED (Elton Ch 21-22) |
| valuation/proforma | `/valuation/proforma/{id}` (tab) | — | Báo cáo tài chính dự báo thế nào? | Pro forma statements (Income, Balance, Cash Flow) | Chỉnh assumptions | — | Financial Period Matrix | ValuationRun | UNVERIFIED |
| valuation/breakeven | `/valuation/breakeven/{id}` (tab) | — | Điểm break-even, đòn bẩy tài chính? | Break-even analysis, leverage measures | Chỉnh biến số | — | Financial Modeling + Scenario | ValuationRun | UNVERIFIED (Mayes Ch 6) |

**Quy tắc**: Tất cả tab trong valuation/run, KHÔNG tạo route riêng. MOCK cho đến khi ValuationModel/ValuationRun có runtime.

---

### 2.5 MARKETDATA — `/marketdata` (MarketData, VERIFIED runtime)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| marketdata/series | `/marketdata/series` | — | Chuỗi thời gian giá của công cụ nào? | Bảng time series: mã, tần suất, nguồn, trạng thái, cập nhật lần cuối | Xem chi tiết, làm mới | Chọn dòng → marketdata/matrix | Financial Data Table | TimeSeries, PriceBar | VERIFIED |
| marketdata/matrix | `/marketdata/matrix` | — | Giá đa công cụ theo thời gian so sánh thế nào? | Ma trận giá: cột công cụ, hàng kỳ, actual/forecast | Chọn kỳ, chuyển hiển thị | Click ô → chi tiết giá | Financial Period Matrix | PriceBar | VERIFIED |
| marketdata/correlation | `/marketdata/correlation` | — | Tương quan giữa các công cụ thế nào? | Ma trận tương quan, heatmap | Chọn khoảng thời gian | Click ô → hai công cụ | Correlation Matrix | RiskFactor, TimeSeries | VERIFIED |
| marketdata/compare | `/marketdata/compare` | — | So sánh kỳ trước / cùng kỳ như thế nào? | Bảng so sánh: chỉ số, kỳ này, kỳ trước, variance, variance % | Chọn kỳ | Click chỉ số → chi tiết | Financial Period Matrix | PeriodFact | VERIFIED |

**Quy tắc**: 5 matrix screens (tsx/001, tsx/002, v.v.) cần ARIA grid/listbox/combobox, KHÔNG để plain table.

---

### 2.6 RISK — `/risk` (Risk, calc SoT VERIFIED, entity gap)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| risk/var | `/risk/var` | — | VaR của danh mục ở mức tin cậy bao nhiêu? | KPI VaR, CVaR, confidence level, time horizon, phương pháp | Tính VaR, backtest | Click VaR → chi tiết decomposition | Financial Data Table + KPI | RiskMeasure, VaR | PARTIAL (calc SoT) |
| risk/decomposition | `/risk/decomposition` | — | Rủi ro danh mục phân bổ như thế nào (systematic/unsystematic)? | Bảng phân rã rủi ro: tổng rủi ro, hệ thống, phi hệ thống, theta factor | Xem factor contribution | Click factor → chi tiết exposure | Risk Decomposition | RiskDecomposition, RiskFactor | PARTIAL (Theory&Practice p.15) |
| risk/limits | `/risk/limits` | — | Ràng buộc rủi ro nào đang vi phạm? | Danh sách limit: loại, ngưỡng, giá trị hiện tại, trạng thái breach | Chỉnh limit, xác nhận vi phạm | Click limit → lịch sử breach | Settings / Configuration | RiskLimit | UNVERIFIED (entity) |
| risk/backtest | `/risk/backtest` | — | Mô hình VaR hoạt động tốt không? | Kết quả backtest: exceedance, violations, passes/fails | Chạy backtest | Click violation → chi tiết ngày | Financial Modeling + Scenario | VaR (backtest) | UNVERIFIED (López de Prado Ch 8) |

---

### 2.7 CASHFLOW — `/cashflow` (CashFlow, RUNTIME-VERIFIED)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| cashflow/forecast | `/cashflow/forecast` | — | Dự báo tiền tệ kỳ tới thế nào? | Ma trận tiền tệ: tháng/quý/năm, actual/budget/forecast, variance | Chọn kỳ, xem dự báo | Click ô → chi tiết dòng tiền | Financial Period Matrix | CashFlowForecast | VERIFIED |
| cashflow/actual | `/cashflow/actual` | — | Luồng tiền thực tế theo CFO/CFI/CFF như thế nào? | Bảng dòng tiền thực tế: ngày, mã, số tiền, loại, đối chiếu | Xem chi tiết, xuất | Click dòng → chi tiết giao dịch | Financial Data Table (Ledger) | CashFlowActual | VERIFIED |
| cashflow/analysis | `/cashflow/analysis` | — | Khả năng thanh toán, ràng buộc tín dụng thế nào? | Báo cáo lưu ket, covenant, cfForecast, cfLock | Xem báo cáo | Click chỉ số → chi tiết | Financial Statement / Bridge | CashFlowSetting | VERIFIED |
| cashflow/settings | `/cashflow/settings` | — | Cấu hình tiền tệ như thế nào? | Cài đặt: đơn vị tiền tệ, kỳ, ngưỡng cảnh báo | Lưu/Hủy, xác nhận | — | Settings / Configuration | CashFlowSetting | VERIFIED |

---

### 2.8 ACCOUNTING — `/accounting` (Accounting, PARTIAL)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| accounting/statement | `/accounting/statement` | — | Báo cáo tài chính (Income/Balance/Cash Flow) thế nào? | Báo cáo tài chính có cấu trúc, các khoản mục liên quan | Xem, xuất, đối chiếu | Click khoản mục → chi tiết | Financial Statement / Bridge | FinancialStatement | PARTIAL |
| accounting/ledger | `/accounting/ledger` | — | Sổ sách chi tiết giao dịch kế toán? | Bảng sổ: ngày, mã tk, D/C, số tiền, đối tượng, chứng từ | Thêm/Chỉnh/Xem | Click dòng → chi tiết | Financial Data Table (Ledger) | JournalEntry, Account | PARTIAL |
| accounting/detail | `/accounting/detail/{id}` | — | Chi tiết một chứng từ/giao dịch? | Thông tin chứng từ, các dòng escritura, trạng thái, lịch sử | Xem, in | — | Table–Detail | JournalEntry | PARTIAL |
| accounting/coa | `/accounting/coa` | — | Chart of Accounts có cấu trúc thế nào? | Bảng tài khoản: mã, tên, loại, số dư | Thêm/Chỉnh tài khoản | Click tài khoản → giao dịch | Financial Data Table | Account | PARTIAL |
| accounting/settings | `/accounting/settings` | — | Cấu hình kế toán như thế nào? | Cài đặt sổ sách, kỳ, đơn vị | Lưu/Hủy | — | Settings / Configuration | Account | PARTIAL |

**Quy tắc**: Phân biệt báo cáo tài chính (Statement Pattern) vs sổ sách (Ledger Pattern). M-07 (cash-metric dup ACC/CAS) cần thống nhất SoT.

---

### 2.9 TRADING — `/trading` (Trading, trade-order intent, resolved Option A)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| trading/orders | `/trading/orders` | — | Lệnh giao dịch nào đang chờ, đã thực thi? | Bảng lệnh: mã lệnh, công cụ, loại, phía, số lượng, giá, trạng thái | Tạo lệnh, hủy, xem chi tiết | Chọn dòng → trading/order-detail | Financial Data Table (Ledger) | TradeOrder | DOMAIN_GAP |
| trading/order-detail | `/trading/order-detail/{id}` | Thông tin / Thực thi / Lệch giá | Lệnh này đã được thực thi như thế nào? | Thông tin lệnh, danh sách execution, fill, giá thực thi, lệch giá | Xem chi tiết, hủy lệnh (nếu DRAFT) | Click công cụ → instrument/detail | Table–Detail | TradeOrder, Execution, Fill | DOMAIN_GAP |

**Quy tắc**: `ffr.dom.order.FinancialOrder` (org-order, DRAFT→SUBMITTED) KHÔNG được dùng làm TradeOrder. TradeOrder lifecycle: DRAFT→SUBMITTED→ACCEPTED→EXECUTED/CANCELLED.

---

### 2.10 GOVERNANCE — `/governance` (Governance, RUNTIME-VERIFIED)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| governance/period | `/governance/period` | — | Kỳ kế toán nào đang mở/đã chứng thực? | Bảng kỳ: mã kỳ, thời gian, trạng thái (DRAFT/CERTIFIED/REOPENED/CLOSED) | Chứng thực kỳ, mở lại | Click kỳ → chi tiết | Workflow / Form + Table–Detail | Period, PeriodFact | VERIFIED |
| governance/certify | `/governance/certify/{id}` | — | Chứng thực kỳ này với đầy đủ Dupont pack? | Thông tin kỳ, các chỉ số Dupont, trạng thái provenance | Xác nhận chứng thực | — | Workflow / Form | PeriodFact | VERIFIED |

**Quy tắc**: `certify()` yêu cầu full Dupont pack (INVARIANT, P2-02).

---

### 2.11 TAX — `/tax` (Tax, PARTIAL)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| tax/lots | `/tax/lots` | — | Lô thuế nào, chi phí cơ sở thế nào? | Bảng lô: mã lô, công cụ, ngày mua, số lượng, giá gốc, lãi/lỗ | Thêm/Chỉnh lô | Click lô → chi tiết | Financial Data Table | TaxLot | DOMAIN_GAP (0 class) |
| tax/rules | `/tax/rules` | — | Quy tắc thuế, mã số thuế áp dụng thế nào? | Bảng quy tắc: loại thuế, ngưỡng, tỷ lệ, kỳ áp dụng | Thêm/Chỉnh quy tắc | — | Settings / Configuration | TaxRule | PARTIAL (/api/v1/sys/tax verified) |

---

### 2.12 DATAHUB — `/datahub` (DataHub, RUNTIME-VERIFIED)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| datahub/import | `/datahub/import` | — | Nạp dữ liệu từ nguồn nào? | Form nạp: nguồn, loại dữ liệu, file, kỳ | Nạp, xem tiến độ | Click nạp → chi tiết | Workflow / Form | DataImport | VERIFIED |
| datahub/quality | `/datahub/quality` | — | Chất lượng dữ liệu thế nào? | Bảng chất lượng: nguồn, điểm số, lỗi, cảnh báo | Xem chi tiết, khắc phục | Click lỗi → chi tiết | Financial Data Table | DataQuality | VERIFIED |
| datahub/provenance | `/datahub/provenance` | — | Nguồn dữ liệu và chứng thực thế nào? | Bảng nguồn: tên, loại, trạng thái, lần cập nhật | Xem, cấu hình | Click nguồn → chi tiết | Table–Detail | DataProvenance | VERIFIED |
| datahub/history | `/datahub/history` | — | Lịch sử nạp dữ liệu? | Bảng lịch sử: ngày, nguồn, số bản ghi, trạng thái | Xem, xuất | — | Financial Data Table (Ledger) | DataImport | VERIFIED |
| datahub/config | `/datahub/config` | — | Cấu hình nạp dữ liệu? | Cài đặt nguồn, tần suất, định dạng | Lưu/Hủy | — | Settings / Configuration | DataImport | VERIFIED |
| datahub/refresh | `/datahub/refresh` | — | Trạng thái làm mới dữ liệu? | KPI refresh: nguồn, lần cuối, trạng thái | Làm mới, xem báo lỗi | — | KPI + Status | DataImport | VERIFIED |

**Quy tắc**: DAT/200-202 là sub-view của DAT-001/002 (D-02), KHÔNG tạo route mới.

---

### 2.13 SETTINGS — `/settings` (Settings, DESIGN-INTENT)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| settings/profile | `/settings/profile` | — | Hồ sơ người dùng như thế nào? | Thông tin cá nhân, avatar, liên hệ | Chỉnh, lưu | — | Settings / Configuration | UserSetting | DESIGN-INTENT |
| settings/notification | `/settings/notification` | — | Thông báo như thế nào? | Cài đặt thông báo: kênh, mức độ, bật/tắt | Chỉnh, lưu | — | Settings / Configuration | UserSetting | DESIGN-INTENT |
| settings/security | `/settings/security` | — | Bảo mật tài khoản thế nào? | Mật khẩu, 2FA, phiên làm việc | Chỉnh, xác nhận | — | Settings / Configuration | UserSetting | DESIGN-INTENT |
| settings/display | `/settings/display` | — | Giao diện hiển thị như thế nào? | Ngôn ngữ, múi giờ, chủ đề, precision số | Chỉnh, lưu | — | Settings / Configuration | UserSetting | DESIGN-INTENT |
| settings/enterprise | `/settings/enterprise` | — | Cấu hình doanh nghiệp? | Tên doanh nghiệp, mã số thuế, địa chỉ | Chỉnh, xác nhận (ảnh hưởng enterprise) | — | Settings / Configuration | UserSetting | DESIGN-INTENT |
| settings/rbac | `/settings/rbac` | — | Quyền hạn vai trò? | Bảng vai trò, quyền, người dùng | Thêm/Chỉnh/Xem | — | Settings / Configuration | UserSetting | DESIGN-INTENT |
| settings/system | `/settings/system` | — | Cấu hình hệ thống? | Cài đặt hệ thống, kỳ, locale | Lưu/Hủy | — | Settings / Configuration | UserSetting | DESIGN-INTENT |

**Quy tắc**: Mỗi cấu hình phải có: mục đích, phạm vi ảnh hưởng, giá trị hiện tại, trạng thái, view/edit, save/cancel, validation, confirmation khi cần. Không gom tất cả vào một màn nhiều tab không rõ trách nhiệm.

---

### 2.14 INSIGHT — `/insight` (Insight, RUNTIME-VERIFIED)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| insight/kpi-explain | `/insight/kpi-explain` | — | Tại sao chỉ số KPI này có giá trị như vậy? | KPI, giải thích, công thức, nguồn dữ liệu | Xem giải thích | Click chỉ số → chi tiết | Table–Detail + Explanation | Metric, Explanation | VERIFIED (explain) |
| insight/metrics | `/insight/metrics` | — | Các chỉ số phân tích chính là gì? | Bảng chỉ số: tên, giá trị, kỳ, đơn vị, trạng thái | Xem, so sánh | Click chỉ số → giải thích | KPI + Table–Detail | Metric, Insight | VERIFIED |

---

### 2.15 AUTH — `/auth` (Auth, RUNTIME-VERIFIED)

| Màn | Route | Tab | User Decision | Thông tin trước | Hành động | Drill-down | Pattern | Entity | Bằng chứng |
|---|---|---|---|---|---|---|---|---|---|
| auth/login | `/auth/login` | — | Đăng nhập vào hệ thống? | Form: tên đăng nhập, mật khẩu, nút đăng nhập | Đăng nhập, quên mật khẩu | — | Workflow / Form (Login) | — | VERIFIED (/api/v1/auth) |

**Quy tắc AUTH**: view flat `views/auth/` cần chuyển thành `views/auth/001/a/index.vue` (UX-AUTH001-02), không bypass ScreenTemplate (UX-AUTH001-01).

---

## 3. TÓM TẮT ROUTE / TAB / MODAL (KHÔNG TẠO ROUTE MỚI CHỈ ĐỔI TAB)

| Ngữ cảnh | Route chính | Tab (không route) | Modal/Drawer (tác vụ phụ) |
|---|---|---|---|
| portfolio | `/portfolio/list`, `/portfolio/detail/{id}` | Tổng quan, Vị thế, Giao dịch, Phân bổ, Tối ưu | Add/Edit Position, Add/Edit Benchmark |
| instruments | `/instruments/list`, `/instruments/detail/{id}` | Thông tin, Biểu giá, Lịch sử | Add/Edit Security |
| valuation | `/valuation/model`, `/valuation/run/{id}` | Đầu vào, Kết quả, Szenario, WACC, Trái phiếu, Pro forma, Break-even | Edit Assumption, Run Valuation |
| marketdata | `/marketdata/series`, `/marketdata/matrix`, `/marketdata/correlation`, `/marketdata/compare` | — | Chi tiết giá, Export |
| risk | `/risk/var`, `/risk/decomposition`, `/risk/limits`, `/risk/backtest` | — | Edit Limit, Backtest |
| cashflow | `/cashflow/forecast`, `/cashflow/actual`, `/cashflow/analysis`, `/cashflow/settings` | — | Edit Forecast, Edit Setting |
| accounting | `/accounting/statement`, `/accounting/ledger`, `/accounting/detail/{id}`, `/accounting/coa`, `/accounting/settings` | — | Add/Edit JournalEntry, Add/Edit Account |
| trading | `/trading/orders`, `/trading/order-detail/{id}` | Thông tin, Thực thi, Lệch giá | Create Order, Cancel Order |
| governance | `/governance/period`, `/governance/certify/{id}` | — | Certify Period, Reopen Period |
| tax | `/tax/lots`, `/tax/rules` | — | Add/Edit TaxLot, Add/Edit TaxRule |
| datahub | `/datahub/import`, `/datahub/quality`, `/datahub/provenance`, `/datahub/history`, `/datahub/config`, `/datahub/refresh` | — | Import Data, Validate |
| settings | `/settings/{profile|notification|security|display|enterprise|rbac|system}` | — | Edit Setting, Confirm Change |
| insight | `/insight/kpi-explain`, `/insight/metrics` | — | Chi tiết giải thích |
| auth | `/auth/login` | — | Quên mật khẩu |
| home | `/home/pulse` | — | — |

---

## 4. TRẠNG THÀN MÀN HÌNH (WORKFLOW STATE MACHINE)

Áp dụng cho mọi màn nhập liệu (Create/Edit/Settings/Workflow):

```
INITIAL → VIEW → (Create|Edit) → VALIDATION → SAVING → SUCCESS
              ↘__________→ ERROR ↙__________→ DISABLED (nếu không có quyền)
                        ↘ CONFIRMATION (nếu tác vụ ảnh hưởng lớn)
```

- **VIEW**: chỉ đọc, không cho chỉnh sửa trực tiếp.
- **CREATE/EDIT**: form có trạng thái DIRTY, validation trước khi lưu.
- **VALIDATION**: hiển thị lỗi trường, không cho lưu nếu chưa hợp lệ.
- **SAVING**: nút lưu bị disabled, hiển thị loading spinner.
- **SUCCESS**: thông báo thành công, tự về VIEW sau 3s hoặc người dùng nhấn OK.
- **ERROR**: banner lỗi, nút thử lại, giữ dữ liệu đã nhập.
- **DISABLED**: màn hình/phiên bản không có quyền truy cập.
- **CONFIRMATION**: modal xác nhận trước khi thực thi tác vụ quay lui (ví dụ: certify kỳ, xóa danh mục).

---

## 5. TRẠNG THÁI DỮ LIỆU VÀ TRUY XUẤT (INV-01, INV-02)

Mọi con số trên UI phải hiển thị kèm (khi phù hợp):
- `period`: kỳ (ví dụ: 2024-Q3, 2024-10)
- `unit`: đơn vị (ví dụ: USD, tỷ đồng, %)
- `currency`: tiền tệ (ví dụ: VND, USD)
- `method`: phương pháp tính (ví dụ: DCF, WACC, VaR-historical)
- `status`: verified / partial / none / MOCK

Nếu là dữ liệu MOCK/Không xác minh → phải có nhãn "MOCK" hoặc "UNVERIFIED" rõ ràng, KHÔNG được trình bày như dữ liệu thực.

**Empty state**: Hiển thị "Không có dữ liệu" + hướng dẫn hành động (ví dụ: "Thêm danh mục đầu tư đầu tiên").
**Loading state**: Skeleton hoặc spinner, không để trắng màn hình.
**Error state**: Banner lỗi với mã lỗi, nguyên nhân, nút thử lại/là rõ.

---

## 6. LỖI ĐIỀU HƯỚNG HIỆN CẦN SỬA (THEO BẰNG CHỮNG THỰC)

| Mã lỗi | Màn | Vấn đề | Hành động sửa |
|---|---|---|---|
| UX-AUTH001-01 | AUTH/001 | View flat `views/auth/`, bypass ScreenTemplate | Chuyển thành `views/auth/001/a/index.vue`, dùng ScreenTemplate |
| UX-AUTH001-02 | AUTH/001 | Đặt tên không theo quy ước cây | Đổi thành `auth/001/a` |
| M-07 | ACC/001 ↔ CAS/001 | Trùng lưỡng cash metric | Thống nhất SoT: CAS sở hữu cash metric, ACC chỉ đọc |
| M-10 | PFL/002 | Holding/Position synonymy, 0 class | Thiết kế rõ Position (entity) và Holding (VO) |
| — | PFL/001 | Dashboard chung chung thay vì bảng danh mục | Thiết kế lại thành Financial Data Table |
| — | TSX/001b/c, TSX/002b | Matrix/plain table không có ARIA | Thêm ARIA grid/listbox/combobox |
| — | SET/002/003/004 | §36A/B ❌ (missing) | Bổ sung domain traceability |
| — | DAT/200/201/202 | Có thể tạo route mới (sub-view) | Giữ làm sub-view của DAT-001/002, KHÔNG route mới |

---

## 7. CHECKPOINT IA (2026-11-08)

- ✅ Đã thiết kế lại IA cho tất cả 15 ngữ cảnh chính + auth.
- ✅ Đã phân biệt Route (ngữ cảnh) vs Tab (thành phần nội dung) vs Modal/Drawer (tác vụ phụ).
- ✅ Đã định rõ workflow state machine (INITIAL→VIEW→CREATE/EDIT→VALIDATION→SAVING→SUCCESS→ERROR→DISABLED→CONFIRMATION).
- ✅ Đã định rõ trạng thái dữ liệu (period/unit/currency/method/status, MOCK/UNVERIFIED).
- ✅ Đã ghi lỗi điều hướng hiện có cần sửa (AUTH, M-07, M-10, TSX ARIA, SET §36A/B).
- ⬜ Tiếp theo: Thiết kế lại toàn bộ màn hình theo Financial UI/UX Design Patterns (A-H) — KB_UI_UX_REDESIGN.md.
- ⬜ Sau đó: Chỉnh sửa SPEC.md và HTML mock cho màn hình cần thiết kế lại.
- ⬜ Kiểm tra tương tác, điều hướng, trạng thái, truy xuất dữ liệu; lưu checkpoint cuối.

---
*File lưu tại: `.claude\knowledge\kb\KB_IA_REDESIGN.md`*
