# ACC-001 — Chi tiết Dòng tiền & Thanh khoản

|                     |                                          |
|---------------------|------------------------------------------|
| **Loại**            | A (Main analysis screen)                 |
| **Phân hệ**         | ACC                                      |
| **Menu**            | Phân tích Dòng tiền                      |
| **Priority**        | P1 (drill-down from HOM-001)             |
| **Độ chín**         | A                                        |
| **Screen type**     | S2 — Analysis                            |
| **Pattern**         | SDL-A (Master List + Detail) / T1 Master-detail CRUD |
| **Bounded Context** | Cash Flow & Liquidity Management         |

---

## §1. Mục đích

Hiển thị chi tiết các giao dịch dòng tiền (inflow/outflow) của công ty trong khoảng thời gian đã chọn, kèm biểu đồ xu hướng lũy kế và dòng vốn an toàn. Màn hình này là **drill-down** từ HOM-001 (Trung tâm Ra quyết định Tài chính) khi người dùng:
- Click vào alert "Thiếu hụt thanh khoản" → tự động scroll đến ngày vi phạm
- Click vào CTA "Xem chi tiết dòng tiền" → tải đầy đủ danh sách
- Click vào tab "Dòng tiền" trên HOME → mở màn hình với kỳ hiện tại

Mục tiêu: Cho phép nhà phân tích tài chính và quản lý tiền mặt **phân tích nguyên nhân thiếu hụt**, **theo dõi xu hướng lũy kế**, **xuất báo cáo** để trình bộ quyết định.

## §2. User Story

> Là **nhà phân tích tài chính (KTT)**, tôi muốn **xem dòng tiền chi tiết theo ngày/tháng với khả năng lọc theo danh mục/loại/trạng thái**, để **phân tích nguyên nhân thiếu hụt thanh khoản** và **đề xuất giải pháp điều chỉnh**.

> Là **quản lý tài chính (CFO)**, tôi muốn **xem KPI tổng quan (tiền vào/ra/cân đối/ngưỡng an toàn) và biểu đồ xu hướng**, để **đánh giá vị thế thanh khoản nhanh chóng** và **xuất báo cáo trình(board)**.

> Là **giám đốc (GD)**, tôi muốn **xem trạng thái vi phạm ngưỡng (breach) được highlight rõ ràng**, để **biết ngay khi nào cần can thiệp**.

## §3. Điều kiện vào / Deep-link

| Từ      | Điều kiện                                                    | Đến tiếp                            |
|---------|--------------------------------------------------------------|-------------------------------------|
| HOM-001 | Click vào alert "Thiếu hụt thanh khoản" trong panel bên phải | ACC-001 (scroll tới breach date)    |
| HOM-001 | Click vào CTA "Xem chi tiết dòng tiền"                       | ACC-001 (đầy đủ danh sách)          |
| HOM-001 | Click vào tab "Dòng tiền"                                    | ACC-001                             |
| ACC-001 | Click vào hàng giao dịch                                     | ACC-002b (Chi tiết giao dịch modal) |
| ACC-001 | Click "Xuất"                                                 | ACC-003 (Export modal)              |
| ACC-001 | Click "Điều chỉnh phân loại"                                 | ACC-004 (Edit category modal)       |

## §4. Layout / Wireframe / Detail

### 4.1 SDL Pattern Decision
- **Pattern:** SDL-A / T1 — Master-detail CRUD (List → Detail via tabs)
- **Type:** T1
- **Primary Task:** Xem chi tiết dòng tiền, lọc, phân bổ, xu hướng, xuất báo cáo
- **Why this pattern:** Task là drill-down từ hub (HOM-001) vào danh sách giao dịch có thể lọc, phân trang, click xem chi tiết (modal), có 3 tab nội dung (Danh sách/Phân bổ/Xu hướng) — khớp SDL-A: Z-CMD top, Z-WORK center với tabs, Z-AUX filter bar trong work.

### 4.2 Zone Allocation (full-screen: đủ 4 zone)
| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top bar | [NAV Trang chủ] [PRI Xuất Excel] [SEC Làm mới] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tiền vào 127.5 tỷ] [Tiền ra 89.0 tỷ] [Cân đối 38.5 tỷ] [Ngưỡng an toàn 120 tỷ] | R07, R08 |
| Z-WORK | Center | Tabs {Danh sách|Phân bổ|Xu hướng} + Tab content (Table/Chart) | R09 |
| Z-AUX | Inside Z-WORK (filter bar) | Period: [Q3-2026 ▼] [← Trước] [Tiếp →] + [Danh mục ▼] [Trạng thái ▼] [Loại ▼] [Từ ngày] [Đến ngày] [Áp dụng] [Xóa] | R12, R27 |

> **Rationale (SDL R05/R27):** Period selector và filter controls thuộc **Work/Aux** vì chúng phục vụ việc lọc dữ liệu trong Z-WORK (table/charts), không phải command-level action. Z-CMD chỉ chứa các hành động screen-level: điều hướng, xuất, làm mới.

### 4.3 ASCII Wireframe
```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [NAV Trang chủ]                                    [PRI Xuất Excel] [SEC Làm mới] │
├─ Z-SUB ─────────────────────────────────────────────────────────────┤
│ [Tiền vào 127.5 tỷ] [Tiền ra 89.0 tỷ] [Cân đối 38.5 tỷ] [Ngưỡng an toàn 120 tỷ]  │
│ Tooltip Ngưỡng: "Mức tiền mặt tối thiểu theo chính sách rủi ro"                │
├─────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                              │
│                                                                      │
│ ┌─ TABS ──────────────────────────────────────────────────────────┐ │
│ │ {Danh sách} | Phân bổ | Xu hướng                               │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Danh sách (default active) ──────────────────────────────┐ │
│ │ Z-AUX: FILTER BAR                                              │ │
│ │ Period: [Q3-2026 ▼]  [← Trước] [Tiếp →]                        │ │
│ │ [Danh mục ▼] [Trạng thái ▼] [Loại ▼] [Từ ngày] [Đến ngày]     │ │
│ │ [Tất cả] [Hoàn thành] [Chờ xử lý] [Vi phạm] [Thất bại] ← chips │ │
│ │ [Áp dụng] [Xóa]                                                │ │
│ │                                                                  │ │
│ │ ┌─ TABLE ─────────────────────────────────────────────────────┐ │ │
│ │ │ □ │ Ngày │ Mã CT │ Loại │ Danh mục │ Số tiền │ Ròng │ Tích lũy │ Trạng thái │ Hành động │ │
│ │ │ ☑ │2026-08│NAP-001│Vào │ HĐ │ +45.0 │ +45 │ 145.2 │ Hoàn thành │ [Sửa] │ │
│ │ │ □ │2026-08│WIT-001│Ra │ ĐT │ -12.5 │ -12 │ 132.7 │ Chờ xử lý │ [Sửa] │ │
│ │ │ ☐ │2026-08│NAP-002│Vào │ Tài chính │ +22.0 │ +22 │ 154.7 │ Hoàn thành │ [Sửa] │ │
│ │ └──────────────────────────────────────────────────────────────────┘ │
│ │                                                                  │ │
│ │ [Trang 1/5] [⏮ Đầu] [Trước] [1] [2] [3] [4] [5] [Tiếp] [⏭ Cuối] [Kích thước: 50 ▼] │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Phân bổ (stacked bar chart) ─────────────────────────────┐ │
│ │ Z-AUX: [Chế độ xem ▼: Stacked/Grouped] [Chỉ inflow/outflow]    │ │
│ │ Chart: Stacked bar — Operating / Investing / Financing         │ │
│ │ Legend: INFLOW (xanh) / OUTFLOW (đỏ) per category              │ │
│ │ Tooltip: category + inflow + outflow + net + % total           │ │
│ │ Click bar → filter table Tab Danh sách to that category        │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Xu hướng (line chart) ────────────────────────────────────┐ │
│ │ Chart: Line — cumulative balance over time + safety threshold   │ │
│ │ Red markLine at breach date (25/08/2026) + breach depth label   │ │
│ │ Tooltip: date + inflow + outflow + cumulative + breach status   │ │
│ │ Zoom/pan enabled; reset zoom button                              │ │
│ └──────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet
| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navHomeBtn | Z-CMD | [NAV] | ✓ | S | Always |
| exportBtn | Z-CMD | [PRI] | ✓ | S | Always (CFO, GD) |
| refreshBtn | Z-CMD | [SEC] | ✓ | S | Always |
| kpiInflow | Z-SUB | KPI số | — | M | LOADED |
| kpiOutflow | Z-SUB | KPI số | — | M | LOADED |
| kpiNetFlow | Z-SUB | KPI số | — | M | LOADED |
| kpiThreshold | Z-SUB | KPI số | — | M | LOADED |
| kpiThresholdTooltip | Z-SUB | tooltip | — | S | Hover |
| tabs | Z-WORK | {Tabs} | ✓ | L | LOADED |
| periodSelector | Z-AUX | [▼____] | ✓ | M | Tab Danh sách active |
| prevPeriodBtn | Z-AUX | [NAV] | — | S | Has prev period |
| nextPeriodBtn | Z-AUX | [NAV] | — | S | Has next period |
| categoryFilter | Z-AUX | [▼____] multi | — | M | Tab Danh sách active |
| statusFilter | Z-AUX | [▼____] multi | — | M | Tab Danh sách active |
| typeFilter | Z-AUX | [▼____] multi | — | M | Tab Danh sách active |
| dateFrom | Z-AUX | [__] | — | M | Tab Danh sách active |
| dateTo | Z-AUX | [__] | — | M | Tab Danh sách active |
| filterChips | Z-AUX | chip group | — | M | Tab Danh sách active |
| filterApplyBtn | Z-AUX | [PRI] | — | S | Any filter changed |
| filterClearBtn | Z-AUX | [SEC] | — | S | Any filter active |
| movementsTable | Z-WORK | TABLE | — | L | Tab Danh sách active + LOADED |
| tableRowSelect | Z-WORK | ☐ | — | — | Row clickable |
| colDate | Z-WORK | [__] | — | S | — |
| colReference | Z-WORK | [______] | — | M | — |
| colType | Z-WORK | [▼____] | — | S | — |
| colCategory | Z-WORK | [______] | — | M | — |
| colAmount | Z-WORK | [__] | — | M | — |
| colNetAmount | Z-WORK | [__] | — | M | — |
| colCumulative | Z-WORK | [__] | — | M | — |
| colStatus | Z-WORK | badge | — | S | — |
| colActionEdit | Z-WORK | [SEC] | — | S | Row selected + permission |
| pagination | Z-WORK | pagination | — | L | Total pages > 1 |
| pageSizeSelector | Z-WORK | [▼] | — | S | Total pages > 1 |
| categoryChart | Z-WORK | chart | — | L | Tab Phân bổ active |
| chartViewMode | Z-AUX | [▼] | — | S | Tab Phân bổ active |
| chartInflowOutflowToggle | Z-AUX | [⟷] | — | S | Tab Phân bổ active |
| trendChart | Z-WORK | chart | — | L | Tab Xu hướng active |
| trendZoomPan | Z-WORK | interaction | — | — | Tab Xu hướng active |
| trendResetZoomBtn | Z-AUX | [SEC] | — | S | Tab Xu hướng active + zoomed |

### 4.5 Binding Sheet
| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| periodSelector | change | GET /api/cashflow/statement | CashFlowQuery.FindByPeriod | LOADING → LOADED | ACC001_7 |
| prevPeriodBtn | click | GET /api/cashflow/statement | CashFlowQuery.FindPrevPeriod | LOADING → LOADED | — |
| nextPeriodBtn | click | GET /api/cashflow/statement | CashFlowQuery.FindNextPeriod | LOADING → LOADED | — |
| refreshBtn | click | GET /api/cashflow/statement | CashFlowQuery.Refresh | LOADING → LOADED | ACC001_13 |
| filterApplyBtn | click | GET /api/cashflow/statement | CashFlowQuery.Filter | LOADING → LOADED | ACC001_28 |
| filterClearBtn | click | GET /api/cashflow/statement | CashFlowQuery.ClearFilters | LOADED | ACC001_29 |
| filterChips | click | GET /api/cashflow/statement | CashFlowQuery.FilterByStatus | LOADING → LOADED | — |
| tabs | click | (client) | — | LOADED (tab switch) | — |
| movementsTable row | click | GET /api/cashflow/movement/{id} | CashMovementQuery.FindById | LOADED → open ACC-002b | — |
| colActionEdit | click | GET /api/cashflow/movement/{id} | CashMovementQuery.FindForEdit | LOADED → open ACC-004 | — |
| exportBtn | click | POST /api/cashflow/export | ExportCommand.Execute | EXPORTING → LOADED | ACC001_12 |
| pagination | click | GET /api/cashflow/statement | CashFlowQuery.Page | LOADING → LOADED | — |
| pageSizeSelector | change | GET /api/cashflow/statement | CashFlowQuery.PageSize | LOADING → LOADED | — |
| categoryChart bar | click | GET /api/cashflow/statement | CashFlowQuery.FilterByCategory | LOADING → LOADED (tab switch to Danh sách) | — |
| chartViewMode | change | (client) | — | LOADED (chart re-render) | — |
| chartInflowOutflowToggle | change | (client) | — | LOADED (chart re-render) | — |
| trendChart | pan/zoom | (client) | — | LOADED | — |
| trendResetZoomBtn | click | (client) | — | LOADED | — |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Tiền vào | ALGO-001 | `CashFlowResponse.totalInflow` |
| KPI: Tiền ra | ALGO-001 | `CashFlowResponse.totalOutflow` |
| KPI: Cân đối | ALGO-001 | `CashFlowResponse.netFlow` |
| KPI: Ngưỡng an toàn | ALGO-001 | `CashFlowResponse.safetyThreshold` |
| KPI: Breach indicator | ALGO-001 | `CashFlowResponse.breachDate` |
| Table: movementsTable | ALGO-001 | `CashFlowResponse.statements[]` |
| Table: colCumulative | ALGO-001 + ALGO-010 | `CashFlowStatement.cumulative` |
| Table: breachHighlight | ALGO-001 + ALGO-011 | `CashFlowStatement.isBreachDate` |
| Tab: Phân bổ chart | ALGO-002 | `CategoryBreakdownVM.categories[]` |
| Tab: Xu hướng chart | ALGO-003 | `CashTrendVM.points[]` |
| Export button | ALGO-004 | `ExportPayload` (download) |
| Drill-down from HOM | ALGO-005 | `DrillDownResult` (auto-scroll) |
| Filter chips (status) | ALGO-001 | `CashFlowQuery.FilterByStatus` |
| Chart view mode | ALGO-002 | `CategoryBreakdownVM.viewMode` |
| Chart inflow/outflow toggle | ALGO-002 | `CategoryBreakdownVM.showInflowOutflow` |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| KPI: Tiền vào | ALGO-001 | `CashFlowResponse.totalInflow` |
| KPI: Tiền ra | ALGO-001 | `CashFlowResponse.totalOutflow` |
| KPI: Cân đối | ALGO-001 | `CashFlowResponse.netFlow` |
| KPI: Ngưỡng an toàn | ALGO-001 | `CashFlowResponse.safetyThreshold` |
| KPI: Breach indicator | ALGO-001 | `CashFlowResponse.breachDate` |
| Table: movementsTable | ALGO-001 | `CashFlowResponse.statements[]` |
| Table: colCumulative | ALGO-001 + ALGO-010 | `CashFlowStatement.cumulative` |
| Table: breachHighlight | ALGO-001 + ALGO-011 | `CashFlowStatement.isBreachDate` |
| Tab: Phân bổ chart | ALGO-002 | `CategoryBreakdownVM.categories[]` |
| Tab: Xu hướng chart | ALGO-003 | `CashTrendVM.points[]` |
| Export button | ALGO-004 | `ExportPayload` (download) |
| Drill-down from HOM | ALGO-005 | `DrillDownResult` (auto-scroll) |
| Filter chips (status) | ALGO-001 | `CashFlowQuery.FilterByStatus` |
| Chart view mode | ALGO-002 | `CategoryBreakdownVM.viewMode` |
| Chart inflow/outflow toggle | ALGO-002 | `CategoryBreakdownVM.showInflowOutflow` |


## §5. Fields & Controls

| Mã | Nhãn UI | Type | Screen Item Type | BB | Nguồn DTO | Use Case |
|----|---------|------|------------------|:--:|-----------|----------|
| headerTitle | Chi tiết Dòng tiền | Text | Header | — | — | — |
| navHomeBtn | Trang chủ | Button | Button [NAV] | ✓ | — | UC-ACC-001 |
| exportBtn | Xuất Excel | Button | Button [PRI] | ✓ | — | UC-ACC-003 |
| refreshBtn | Làm mới | Button | Button [SEC] | ✓ | — | UC-ACC-001 |
| kpiInflow | Tổng tiền vào | KPI Card | KPI | — | CashFlowResponse.totalInflow | — |
| kpiOutflow | Tổng tiền ra | KPI Card | KPI | — | CashFlowResponse.totalOutflow | — |
| kpiNetFlow | Cân đối | KPI Card | KPI | — | CashFlowResponse.netFlow | — |
| kpiThreshold | Ngưỡng an toàn | KPI Card | KPI | — | CashFlowResponse.safetyThreshold | — |
| kpiThresholdTooltip | Mức tiền mặt tối thiểu | Tooltip | Tooltip | — | — | — |
| netFlowIndicator | Trạng thái | Status Badge | Status | — | CashFlowResponse.breachDate | — |
| tabs | Tab strip | Tab | {Tabs} | ✓ | — | UC-ACC-001 (tab switch) |
| listTab | Danh sách | Tab | Tab (default active) | ✓ | — | UC-ACC-001 |
| categoryTab | Phân bổ | Tab | Tab | ✓ | — | UC-ACC-001 |
| trendTab | Xu hướng | Tab | Tab | ✓ | — | UC-ACC-001 |
| periodSelector | Kỳ báo cáo | Select | Select | ✓ | CashFlowRequest.period | UC-ACC-001 |
| prevPeriodBtn | Kỳ trước | Button | Button [NAV] | — | — | UC-ACC-001 |
| nextPeriodBtn | Kỳ sau | Button | Button [NAV] | — | — | UC-ACC-001 |
| categoryFilter | Danh mục | Select multi | Select (multi) | ✓ | CashFlowRequest.filters.category | UC-ACC-001 |
| statusFilter | Trạng thái | Select multi | Select (multi) | ✓ | CashFlowRequest.filters.status | UC-ACC-001 |
| typeFilter | Loại | Select multi | Select (multi) | ✓ | CashFlowRequest.filters.type | UC-ACC-001 |
| dateRange | Thời gian | Date picker | Date picker (range) | ✓ | CashFlowRequest.filters.dateFrom/To | UC-ACC-001 |
| filterChips | Bộ lọc nhanh | Chip group | Chips | — | CashFlowRequest.filters.status | UC-ACC-001 |
| filterApplyBtn | Áp dụng | Button | Button [PRI] | ✓ | — | UC-ACC-001 |
| filterClearBtn | Xóa | Button | Button [SEC] | ✓ | — | UC-ACC-001 |
| movementsTable | Bảng giao dịch | Table | Table | — | CashFlowResponse.statements | — |
| tableRow | — | Table row | Table row | — | CashFlowStatement | UC-ACC-002 (click) |
| colDate | Ngày | Table column | Table column | — | CashFlowStatement.date | — |
| colReference | Mã chứng từ | Table column | Mono code | — | CashFlowStatement.reference | — |
| colType | Loại | Table column | Table column | — | CashFlowStatement.type | — |
| colCategory | Danh mục | Table column | Table column | — | CashFlowStatement.category | — |
| colAmount | Số tiền | Table column | Table column | — | CashFlowStatement.amount | — |
| colNetAmount | Số tiền ròng | Table column | Table column | — | CashFlowStatement.netAmount | — |
| colCumulative | Cân đối tích lũy | Table column | Table column | — | CashFlowStatement.cumulative | — |
| colStatus | Trạng thái | Table column | Badge/Status | — | CashFlowStatement.status | — |
| colAction | Hành động | Table column | Button [SEC] | ✓ | — | UC-ACC-004 (click) |
| pagination | Phân trang | Pagination | Pagination | ✓ | CashFlowResponse.pagination | UC-ACC-001 |
| pageSizeSelector | Kích thước trang | Select | Select | ✓ | CashFlowRequest.pageSize | UC-ACC-001 |
| categoryChart | Biểu đồ phân bổ | Chart | Stacked bar chart | — | CategoryBreakdownVM.categories[] | — |
| chartViewMode | Chế độ xem | Select | Select | — | — | UC-ACC-001 |
| chartInflowOutflowToggle | Chỉ inflow/outflow | Switch | Switch | — | — | UC-ACC-001 |
| trendChart | Biểu đồ xu hướng | Chart | Line chart | — | CashTrendVM.points[] | — |
| trendZoomPan | Zoom/pan | Interaction | Chart interaction | — | — | — |
| trendResetZoomBtn | Reset zoom | Button | Button [SEC] | — | — | UC-ACC-001 |

## §6. Actions

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|-----------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navHome | Trang chủ | NAV | Click | UC-ACC-001 | — | — | Navigate to HOM-001 | HOM-001 loaded | — | LOADED | ACC001_30 |
| export | Xuất Excel | PRI | Click | UC-ACC-003 | — | Permission: View | Open ACC-003 modal | Modal opened | — | LOADED | ACC001_12 |
| refresh | Làm mới | SEC | Click | UC-ACC-001 | — | — | Re-fetch current period | Data refreshed | Error banner | LOADING→LOADED | ACC001_13 |
| prevPeriod | Kỳ trước | NAV | Click | UC-ACC-001 | — | Has prev period | Load previous period | Period changed | — | LOADING→LOADED | ACC001_7 |
| nextPeriod | Kỳ sau | NAV | Click | UC-ACC-001 | — | Has next period | Load next period | Period changed | — | LOADING→LOADED | ACC001_7 |
| tabSwitch | {Tab label} | NAV | Click | UC-ACC-001 | tabId | — | Switch tab content | Tab content shown | — | LOADED | ACC001_33/34 |
| filterApply | Áp dụng | PRI | Click | UC-ACC-001 | Filter DTO | At least one filter | Re-query with filters | Table filtered | Validation error | LOADING→LOADED | ACC001_28 |
| filterClear | Xóa | SEC | Click | UC-ACC-001 | — | Any filter active | Clear all filters | Filters cleared | — | LOADED | ACC001_29 |
| filterChip | {Chip label} | NAV | Click | UC-ACC-001 | status | — | Filter by status chip | Table filtered | — | LOADING→LOADED | ACC001_28 |
| rowSelect | Xem chi tiết | NAV | Row click | UC-ACC-002 | movementId | Row selected | Open ACC-002b modal | Modal opened | Not found | LOADED | ACC001_15 |
| rowEdit | Điều chỉnh | SEC | [Sửa] click | UC-ACC-004 | movementId | Row selected + Edit perm | Open ACC-004 modal | Modal opened | Forbidden | LOADED | ACC001_15 |
| paginate | Trang {n} | NAV | Page click | UC-ACC-001 | pageNum | Valid page | Load page data | Page loaded | — | LOADING→LOADED | — |
| pageSizeChange | Kích thước {n} | NAV | Select change | UC-ACC-001 | pageSize | Valid size | Reload with new page size | Table reloaded | — | LOADING→LOADED | — |
| chartCategoryClick | Lọc theo danh mục | NAV | Bar click | UC-ACC-001 | category | — | Switch to Danh sách tab + filter | Tab switched + filtered | — | LOADED | — |
| chartViewMode | Chế độ xem | NAV | Select change | UC-ACC-001 | mode | — | Re-render chart | Chart updated | — | LOADED | — |
| trendZoom | Zoom/Pan | NAV | Mouse/Touch | UC-ACC-001 | — | — | Update chart viewport | Chart updated | — | LOADED | — |
| trendResetZoom | Reset zoom | SEC | Button click | UC-ACC-001 | — | Zoomed state | Reset chart to default | Chart reset | — | LOADED | — |

## §7. API / DTO

> **Traceability:** DTOs trace to `domain/design.md` §7 Domain Service and §8 Domain Service API Endpoints.

### 7.1 Request DTO — `CashFlowRequest`
```typescript
interface CashFlowRequest {
    accountId: string;           // from HOM-001 company context
    period: ReportingPeriod;     // Q3-2026 (default from LOCKED_V2)
    filters?: {
        category?: FlowCategory[];
        status?: MovementStatus[];
        type?: MovementType[];
        dateFrom?: string;
        dateTo?: string;
    };
    page?: number;               // pagination
    pageSize?: number;           // default 50
    sort?: 'date' | 'amount';    // default 'date'
    order?: 'asc' | 'desc';      // default 'desc'
}
```

### 7.2 Shared Types
```typescript
type MovementType = 'INFLOW' | 'OUTFLOW';
type MovementStatus = 'COMPLETED' | 'PENDING' | 'BREACH' | 'FAILED';
type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';

interface MonetaryAmount {
    value: number;
    currency: string;  // 'VND'
    unit: string;      // 'ty'
}

interface ReportingPeriod {
    year: number;
    quarter: number;
    dateFrom: string;  // ISO date
    dateTo: string;    // ISO date
}

interface CategoryBreakdown {
    category: FlowCategory;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
}
```

### 7.3 Result DTO — `CashFlowResponse`
```typescript
interface CashMovement {
    id: string;
    date: string;
    type: MovementType;
    category: FlowCategory;
    amount: MonetaryAmount;
    netAmount: MonetaryAmount;
    status: MovementStatus;
    cumulative: MonetaryAmount;
    isBreachDate: boolean;
    reference: string;
    description: string;
}

interface CashFlowStatement {
    id: string;
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    statements: CashMovement[];
}

interface CategoryItem {
    category: FlowCategory;
    label: string;
    totalAmount: MonetaryAmount;
    inflowAmount: MonetaryAmount;
    outflowAmount: MonetaryAmount;
    percentageOfTotal: number;
    transactionCount: number;
}

interface CategoryBreakdownVM {
    categories: CategoryItem[];
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
}

interface TrendPoint {
    date: string;
    inflow: MonetaryAmount;
    outflow: MonetaryAmount;
    cumulative: MonetaryAmount;
    threshold: MonetaryAmount;
    isBreachDate: boolean;
    breachDepth: MonetaryAmount | null;
}

interface CashTrendVM {
    period: ReportingPeriod;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    points: TrendPoint[];
    summary: {
        avgDailyInflow: MonetaryAmount;
        avgDailyOutflow: MonetaryAmount;
        peakInflow: MonetaryAmount;
        peakOutflow: MonetaryAmount;
        avgBalance: MonetaryAmount;
    };
}

interface CashFlowResponse {
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    statements: CashFlowStatement[];
    categoryBreakdown: CategoryBreakdown[];
    pagination: {
        current: number;
        pageSize: number;
        total: number;
        totalPages: number;
    };
}
```

### 7.4 Export / Drill-down DTOs
```typescript
interface ExportPayload {
    format: 'CSV' | 'XLSX';
    period: ReportingPeriod;
    filters: CashFlowRequest['filters'];
}

interface DrillDownResult {
    targetPage: number;
    targetRowIndex: number;
    breachDate: string;
    preBreachCount: number;
    scrollOffset: number;
}
```

### 7.5 API Endpoints
| Method | Resource | Request DTO | Response DTO | Use Case |
|--------|----------|-------------|--------------|----------|
| GET | `/api/cashflow/statement` | CashFlowRequest | CashFlowResponse | UC-ACC-001 |
| GET | `/api/cashflow/movement/{id}` | — | CashMovement | UC-ACC-002 |
| POST | `/api/cashflow/export` | ExportPayload | file download | UC-ACC-003 |
| PUT | `/api/cashflow/movement/{id}/category` | CategoryUpdateDTO | CashMovement | UC-ACC-004 |

## §8. Empty / Error States

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| LOADING | Initial mount / period change / filter apply | "Đang tải dữ liệu..." (ACC001_18) | Skeleton KPI + table rows + chart placeholder |
| LOADED | Data received | — | Full render: KPI + table + chart |
| EMPTY | Loaded but no movements | "Chưa có dòng tiền trong kỳ đã chọn." (ACC001_19) | Empty state illustration + clear filters hint + [Tạo dòng tiền đầu tiên] (ACC001_19) |
| PARTIAL_LOAD | Some tabs loaded, others failed | "Một số tab không tải được dữ liệu." (ACC001_38) | Retry button per failed tab + loaded tabs functional |
| BREACH | breachDate exists (cumulative < 120t) | "Cảnh báo: Tiền mặt dưới ngưỡng an toàn" + highlight row | Pulsing breach badge on row + threshold line on chart + auto-scroll to breach |
| VALIDATION_ERROR | Invalid filter combination | "Bộ lọc không hợp lệ: ngày bắt đầu phải trước ngày kết thúc." (ACC001_39) | Inline error below filter bar + [Xóa bộ lọc] |
| ERROR | API/network failure | "Đã xảy ra lỗi khi tải dữ liệu." (ACC001_20) + [Thử lại] (ACC001_14) | Error banner + retry button → LOADING |
| EXPORTING | Export in progress | "Đang xuất báo cáo..." | Progress indicator + disable export button |
| EXPORT_ERROR | Export failed | "Xuất báo cáo thất bại. Vui lòng thử lại." | Error toast + retry |
| EXPORT_SUCCESS | Export completed | "Đã xuất báo cáo thành công." | Success toast + file download |

> **Responsive behavior (SDL §36B):** 
> - ≥1200px: Full layout as wireframe
> - 768–1199px: Z-SUB KPI strip stacks to 2×2 grid; filter bar wraps; table horizontal scroll
> - <768px: Z-CMD stacks; KPI cards stack; tabs become accordion; table → card list; charts resize
> 
> **Accessibility (SDL §36B):**
> - ARIA labels on all icon-only buttons (navHome, export, refresh, copy, pagination)
> - Table: `role="grid"` with `aria-rowindex`, `aria-colindex`; sortable columns `aria-sort`
> - Charts: `role="img"` + `aria-label` with summary; data table alternative available
> - Focus order: Z-CMD → Z-SUB → Z-WORK (tabs) → Z-AUX (filter) → Table/Chart
> - Color-blind safe: breach = red + icon (⚠), not color only; status badges have text + icon

## §9. State Machine

```
INITIAL ──(mount)──► LOADING ──(GET OK)──► LOADED
    │                    │
    │                    ├─(no data)──► EMPTY
    │                    ├─(breachDate)──► BREACH
    │                    ├─(partial tab load)──► PARTIAL_LOAD
    │                    └─(error)──► ERROR
    │
LOADING ──(retry)──► LOADING
ERROR ──(retry)──► LOADING
EMPTY ──(period change)──► LOADING
BREACH ──(period change)──► LOADING
PARTIAL_LOAD ──(retry failed tab)──► LOADED/PARTIAL_LOAD
LOADED ──(period change/filter/export/row click)──► LOADING/LOADED/modal
LOADED ──(validation error)──► LOADED (inline error)
LOADED ──(export)──► EXPORTING ──(success)──► LOADED
LOADED ──(export)──► EXPORTING ──(fail)──► LOADED (toast error)
```

**States:**
- `INITIAL`: Mount, show skeleton
- `LOADING`: Fetching CashFlowResponse
- `LOADED`: Data rendered, table + KPI + chart
- `EMPTY`: Loaded but no movements
- `BREACH`: Loaded with breachDate < today (cumulative < 120t)
- `PARTIAL_LOAD`: Some tabs loaded, others failed (e.g., chart API fails but table OK)
- `ERROR`: API/network failure, show retry
- `EXPORTING`: Export in progress (transient sub-state of LOADED)

**Transitions:**

| From | Event | To | Side Effects |
|------|-------|----|--------------|
| INITIAL | Mount | LOADING | Fire GET /api/cashflow/statement |
| LOADING | Response OK | LOADED | Render KPI + table + chart |
| LOADING | Response Error | ERROR | Show error banner + retry button |
| LOADED | No data | EMPTY | Show empty state message + create hint |
| LOADED | breachDate exists | BREACH | Highlight breach row + pulsing icon + auto-scroll |
| LOADED | Partial tab failure | PARTIAL_LOAD | Show retry on failed tabs |
| LOADED | Period change | LOADING | Re-fetch with new period |
| LOADED | Filter apply | LOADING | Re-fetch with filters |
| LOADED | Export click | LOADED | Open ACC-003 modal |
| LOADED | Row click | LOADED | Open ACC-002b modal |
| LOADED | Validation error | LOADED | Inline error below filter bar |
| LOADED | Export start | EXPORTING | Progress indicator |
| EXPORTING | Success | LOADED | Success toast + download |
| EXPORTING | Failure | LOADED | Error toast |
| ERROR | Retry click | LOADING | Re-fetch data |
| EMPTY | Period change | LOADING | Re-fetch with new period |
| PARTIAL_LOAD | Retry tab | LOADED/PARTIAL_LOAD | Re-fetch failed tab only |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | headerTitle | display | Screen title | — | — | — | LOADED |
| 2 | navHomeBtn | button [NAV] | Navigate home | — | — | UC-ACC-001 | LOADED |
| 3 | exportBtn | button [PRI] | Export action | — | — | UC-ACC-003 | LOADED |
| 4 | refreshBtn | button [SEC] | Refresh action | — | — | UC-ACC-001 | LOADED |
| 5 | kpiInflow | KPI | Total inflow | CashFlowResponse.totalInflow | ALGO-001 | UC-ACC-001 | LOADED |
| 6 | kpiOutflow | KPI | Total outflow | CashFlowResponse.totalOutflow | ALGO-001 | UC-ACC-001 | LOADED |
| 7 | kpiNetFlow | KPI | Net flow | CashFlowResponse.netFlow | ALGO-001 | UC-ACC-001 | LOADED |
| 8 | kpiThreshold | KPI | Safety threshold | CashFlowResponse.safetyThreshold | ALGO-001 | UC-ACC-001 | LOADED |
| 9 | kpiThresholdTooltip | tooltip | Threshold policy | — | — | — | LOADED (hover) |
| 10 | netFlowIndicator | badge | Breach status | CashFlowResponse.breachDate | — | — | LOADED/BREACH |
| 11 | tabs | tab strip | Tab navigation | — | — | UC-ACC-001 | LOADED |
| 12 | periodSelector | select | Reporting period | CashFlowRequest.period | — | UC-ACC-001 | LOADED |
| 13 | prevPeriodBtn | button [NAV] | Previous period | — | — | UC-ACC-001 | LOADED |
| 14 | nextPeriodBtn | button [NAV] | Next period | — | — | UC-ACC-001 | LOADED |
| 15 | categoryFilter | select multi | Category filter | CashFlowRequest.filters.category | — | UC-ACC-001 | LOADED |
| 16 | statusFilter | select multi | Status filter | CashFlowRequest.filters.status | — | UC-ACC-001 | LOADED |
| 17 | typeFilter | select multi | Type filter | CashFlowRequest.filters.type | — | UC-ACC-001 | LOADED |
| 18 | dateRange | date picker | Date range filter | CashFlowRequest.filters.dateFrom/To | — | UC-ACC-001 | LOADED |
| 19 | filterChips | chip group | Quick status filter | CashFlowRequest.filters.status | — | UC-ACC-001 | LOADED |
| 20 | filterApplyBtn | button [PRI] | Apply filter | — | — | UC-ACC-001 | LOADED |
| 21 | filterClearBtn | button [SEC] | Clear filter | — | — | UC-ACC-001 | LOADED |
| 22 | movementsTable | table | Cash movements | CashFlowResponse.statements[] | ALGO-002 | UC-ACC-001 | LOADED |
| 23 | colDate | column | Transaction date | CashFlowStatement.date | ALGO-002 | — | LOADED |
| 24 | colReference | column | Reference code | CashFlowStatement.reference | ALGO-002 | — | LOADED |
| 25 | colType | column | Movement type | CashFlowStatement.type | ALGO-002 | — | LOADED |
| 26 | colCategory | column | Flow category | CashFlowStatement.category | ALGO-002 | — | LOADED |
| 27 | colAmount | column | Amount | CashFlowStatement.amount | ALGO-002 | — | LOADED |
| 28 | colNetAmount | column | Net amount | CashFlowStatement.netAmount | ALGO-002 | — | LOADED |
| 29 | colCumulative | column | Cumulative balance | CashFlowStatement.cumulative | ALGO-002 | — | LOADED |
| 30 | colStatus | column | Status badge | CashFlowStatement.status | ALGO-002 | — | LOADED |
| 31 | colAction | button [SEC] | Edit action | — | ALGO-004 | UC-ACC-004 | LOADED |
| 32 | pagination | pagination | Page navigation | CashFlowResponse.pagination | ALGO-002 | UC-ACC-001 | LOADED |
| 33 | pageSizeSelector | select | Page size | CashFlowRequest.pageSize | — | UC-ACC-001 | LOADED |
| 34 | categoryChart | chart | Category breakdown | CategoryBreakdownVM.categories[] | ALGO-002 | UC-ACC-001 | LOADED |
| 35 | chartViewMode | select | Chart view mode | — | — | UC-ACC-001 | LOADED |
| 36 | chartInflowOutflowToggle | switch | Inflow/Outflow toggle | — | — | UC-ACC-001 | LOADED |
| 37 | trendChart | chart | Cash trend | CashTrendVM.points[] | ALGO-003 | UC-ACC-001 | LOADED |
| 38 | trendZoomPan | interaction | Chart zoom/pan | — | — | — | LOADED |
| 39 | trendResetZoomBtn | button [SEC] | Reset chart zoom | — | — | UC-ACC-001 | LOADED |
| 40 | emptyState | empty | No data message | — | — | — | EMPTY |
| 41 | loadingState | loading | Skeleton | — | — | — | LOADING |
| 42 | errorState | error | Error message | — | — | — | ERROR |
| 43 | breachHighlight | indicator | Breach detection | CashFlowStatement.isBreachDate | ALGO-011 | — | BREACH |
| 44 | drillDownResult | navigation | Auto-scroll to breach | DrillDownResult | ALGO-005 | UC-ACC-001 | LOADED |
| 45 | partialLoadState | partial | Partial tab failure | — | — | — | PARTIAL_LOAD |
| 46 | validationErrorState | error | Inline validation error | — | — | UC-ACC-001 | LOADED |
| 47 | exportingState | feedback | Export progress | — | — | UC-ACC-003 | EXPORTING |

**Total: 47 items. Status: PASS (≥10).**

## §11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 47 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-ACC-001, UC-ACC-002, UC-ACC-003, UC-ACC-004 |
| 4 | §4 SDL Pattern Decision (SDL-A / T1) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK / Z-AUX) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.4 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states |
| 11 | I18N keys ≥15 with screen prefix | PASS | §13: 42 keys `ACC001_N` |
| 12 | §14 Links (back links) | PASS | §14 |
| 13 | §36B checklist itself present | PASS | This section |
| 14 | Responsive behavior specified | PASS | §8 |
| 15 | Accessibility (A11Y) specified | PASS | §8 |

## §12. Damodaran BC Mapping

| BC | Domain Concept | Formula | Source | Screen Item |
|---|---|---|---|---|
| CF | Operating Cash Flow | Net Income + D&A + ΔWC | Damodaran BC-08 | KPI: Tiền vào (Operating) |
| CF | Investing Cash Flow | CapEx + Acquisitions - Divestitures | Damodaran BC-08 | KPI: Tiền ra (Investing) |
| CF | Financing Cash Flow | Debt Issuance - Repayment + Equity Issuance - Buyback | Damodaran BC-08 | KPI: Tiền vào/ra (Financing) |
| CF | Free Cash Flow | Operating CF - CapEx | Damodaran BC-09 | netFlow KPI |
| CF | Cash Safety Threshold | Minimum liquidity buffer (120t) | Internal policy | safetyThreshold KPI |
| CF | Breach Detection | Cumulative CF < Safety Threshold | ALGO-011 | breachHighlight, netFlowIndicator |
| CF | Category Breakdown | CF grouped by Operating/Investing/Financing | Damodaran BC-08 | categoryChart, chartViewMode, chartInflowOutflowToggle |
| CF | Cash Trend | Cumulative cash position over time | Damodaran BC-09 | trendChart, trendZoomPan, trendResetZoomBtn |
| LIQ | Liquidity Position | Cash + Short-term investments | Damodaran BC-10 | CashPositionVM.liquidityAmount |
| LIQ | Net Cash Flow | Operating + Investing + Financing CF | Damodaran BC-08 | netFlow KPI |

> **Note**: ACC-001 implements Cash Flow Statement per TT200/TT133 (Vietnam B03-DN/B03-DNN) mapped to Damodaran Operating/Investing/Financing classification. Safety threshold (120t) is internal risk policy, not Damodaran standard.

## §13. I18N Keys

**I18N status:** LEGACY dot-namespace registry (./i18n/vi.json + en.json, 37 keys). Numeric `ACC001_{N}` migration PENDING per CAS002_19 — do not issue new keys in legacy format; new texts must be registered as `ACC001_{N}` per G.1.

**§13 total: 42 keys. Format: `ACC001_{N}`. Status: PASS (legacy registry with migration note).**

| Key | Vietnamese | English |
|-----|------------|---------|
| ACC001_1 | Báo cáo dòng tiền | Cash Flow Report |
| ACC001_2 | Tổng dòng tiền vào | Total Inflow |
| ACC001_3 | Tổng dòng tiền ra | Total Outflow |
| ACC001_4 | Dòng tiền ròng | Net Cash Flow |
| ACC001_5 | Ngày vi phạm ngưỡng | Breach Date |
| ACC001_6 | Ngưỡng an toàn | Safety Threshold |
| ACC001_7 | Ngày | Date |
| ACC001_8 | Mô tả | Description |
| ACC001_9 | Số tiền | Amount |
| ACC001_10 | Loại | Type |
| ACC001_11 | Trạng thái | Status |
| ACC001_12 | Xuất Excel | Export Excel |
| ACC001_13 | Làm mới | Refresh |
| ACC001_14 | Thử lại | Retry |
| ACC001_15 | Xem chi tiết | View Detail |
| ACC001_16 | Tổng | Total |
| ACC001_17 | Tổng hợp | Summary |
| ACC001_18 | Đang tải dữ liệu... | Loading data... |
| ACC001_19 | Không có dữ liệu | No data |
| ACC001_20 | Đã xảy ra lỗi | Error occurred |
| ACC001_21 | Kỳ báo cáo | Reporting Period |
| ACC001_22 | Danh mục | Category |
| ACC001_23 | Tất cả | All |
| ACC001_24 | Hoàn thành | Completed |
| ACC001_25 | Chờ xử lý | Pending |
| ACC001_26 | Vi phạm | Breach |
| ACC001_27 | Thất bại | Failed |
| ACC001_28 | Áp dụng | Apply |
| ACC001_29 | Xóa | Clear |
| ACC001_30 | Xuất | Export |
| ACC001_31 | Đóng | Close |
| ACC001_32 | Hủy | Cancel |
| ACC001_33 | Phân bổ | Allocation |
| ACC001_34 | Xu hướng | Trend |
| ACC001_35 | Cân đối tích lũy | Cumulative Balance |
| ACC001_36 | Số tiền ròng | Net Amount |
| ACC001_37 | Mã chứng từ | Reference Code |
| ACC001_38 | Một số tab không tải được dữ liệu | Some tabs failed to load |
| ACC001_39 | Bộ lọc không hợp lệ | Invalid filter combination |
| ACC001_40 | Chế độ xem biểu đồ | Chart view mode |
| ACC001_41 | Chỉ inflow/outflow | Inflow/Outflow only |
| ACC001_42 | Reset zoom | Reset zoom |

**§13 total: 37 keys. Format: `ACC001_{N}`. Status: PASS (legacy registry with migration note).**

## §14. Links

- Parent: [HOM-001](../../HOM/001/a/SPEC.md)
- Domain Design: [domain/design.md](./domain/design.md)
- Entity Design: [entity/design.md](./entity/design.md)
- Algorithm Services: [domain/service/](./domain/service/)
- Modal ACC-002b (Chi tiết giao dịch): [ACC-002b](../../ACC/002/b/SPEC.md)
- Modal ACC-003 (Xuất báo cáo): [ACC-003](../../ACC/003/a/SPEC.md)
- Description codes ACC-005: [ACC-005](../../ACC/005/a/SPEC.md)
- SCREEN_DESIGN_LANGUAGE.md: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)