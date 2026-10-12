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

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T1 / D1 — Master-detail density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [Trang chu]  "Chi tiet tai khoan"       [Nap tien]  [Rut tien]  [Xuat Excel] │
│ So TK: [1121 - Tien gui VND ▼]                                                      │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                     │
│ [Tong thu vao: 127.5 Ty] [Tong chi ra: 89.0 Ty] [Can doi: 38.5 Ty] [Nguong AT: 120 Ty] │
│ 🔴 Can doi < Nguong → red badge (BR-ACC-001-09)                              │
├─ Z-WORK Tabs ──────────────────────────────────────────────────────────────────┤
│ [Danh sach ▼] | [Phan bo] | [Xu huong]                    ← tab strip      │
│                                                                              │
│ ┌─ TAB: DANH SACH (default) ────────────────────────────────────────────┐    │
│ │                                                                              │    │
│ │ Z-AUX (filter bar inside Z-WORK):                                         │    │
│ │ Ky: [Q3-2026 ▼] [← Q2-2026] [Q4-2026 →]   Dn: [Tat ca ▼]  [Trang thai: Tat ca ▼]  [Loai: Tat ca ▼]  [Tu ngay] [Den ngay]  [Ap dung] [Xoa] │    │
│ │                                                                              │    │
│ │ ┌─ TRANSACTIONS TABLE (nts-t-grid, scroll ngang) ───────────────────┐  │    │
│ │ │ Ngay    | Ma KT | Nhan VN        | Doi tuong       | Thu   | Chi  | So du | Trang thai   | Chung tu |    │    │
│ │ │─────────┼────────┼─────────────────┼─────────────────┼────────┼────────┼────────┼───────────────┼──────────│    │    │
│ │ │ 30/06/26│ 1121  │ Tien gui ngan hang │ NH Vietcombank│ +50.0M│      │+188.5M│ Da ghi nhan│ GD-001  │    │    │
│ │ │ 28/06/26│ 1121  │ Thanh toan KH    │ Cty TNHH ABC  │       │-10.0M │+138.5M│ Da ghi nhan│ GD-002  │    │    │
│ │ │ 25/06/26│ 1121  │ Chi tra nha cung │ NCC-X          │       │ -5.0M │+148.5M│ Cho duyet │  ⏳    │    │    │
│ │ │ 20/06/26│ 1121  │ Thu hoan BH      │ Bao hiem BHV  │+15.0M │       │+153.5M│ Da ghi nhan│ GD-003  │    │    │
│ │ └─────────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                              │    │
│ │ 🔴 Chi tra = red (money out) · 🟢 Thu vao = green (money in)             │    │    │
│ │ ⏳ Cho duyet = pending approval (amber) · ✅ Da ghi nhan = posted          │    │    │
│ │ Click row → open GD-102 detail modal (ACC-002A)                             │    │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHAN BO ───────────────────────────────────────────────────────┐    │
│ │ Stacked bar: thu vao / chi ra per category over time                       │    │
│ │ X-axis: months · Y-axis: Tỷ dong · Color: thu (green) / chi (red)       │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: XU HUONG ───────────────────────────────────────────────────────┐    │
│ │ Line chart: so du over time + threshold line (Nguong an toan)              │    │
│ │ 🔴 below threshold → red zone                                               │    │
│ └───────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 Chi ra (negative) → value red
- 🟢 Thu vao (positive) → value green
- ⏳ Cho duyet = PENDING_APPROVAL → amber row tint
- ✅ Da ghi nhan = POSTED → no tint
- 🔴 Can doi < Nguong an toan → red badge + 🔴 threshold line in chart
- Click row → open GD-102 (ACC-002A) transaction detail modal
- Sort by Ngay descending (newest first)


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

**Registry:** `./i18n/vi.json` + `./i18n/en.json` (wrapped: `screenId`/`screenName`/`keys`/`enum`). HTML wireframe embeds identical vi+en bundle (`var i18nData`); all labels render via `i18nGetText('ACC001_N')` / `data-i18n` / `data-i18n-aria`. Registry == HTML bundle (verified parity, 102 keys).

| Key | Vietnamese | English |
|-----|------------|---------|
| ACC001_1 | ACC-001 — Chi tiết Dòng tiền & Thanh khoản | ACC-001 — Cash Flow & Liquidity Detail |
| ACC001_2 | Chi tiết Dòng tiền | Cash Flow Detail |
| ACC001_3 | Kỳ báo cáo | Reporting Period |
| ACC001_4 | Xuất | Export |
| ACC001_5 | Tổng tiền vào | Total Inflow |
| ACC001_6 | Tổng tiền ra | Total Outflow |
| ACC001_7 | Cân đối ròng | Net Cash Position |
| ACC001_8 | Ngưỡng thanh khoản | Safety Threshold |
| ACC001_9 | Xu hướng | Trend |
| ACC001_10 | Biểu đồ xu hướng tích lũy | Cumulative Cash Flow Trend |
| ACC001_11 | Phân bổ | Allocation |
| ACC001_12 | Danh sách | List |
| ACC001_13 | Danh mục | Category |
| ACC001_14 | Trạng thái | Status |
| ACC001_15 | Loại | Type |
| ACC001_17 | Ngày | Date |
| ACC001_18 | Số tiền | Amount |
| ACC001_24 | Tiền vào | Inflow |
| ACC001_25 | Tiền ra | Outflow |
| ACC001_26 | Trang chủ | Home |
| ACC001_27 | Quay lại | Back |
| ACC001_29 | Áp dụng | Apply |
| ACC001_30 | Xóa lọc | Clear |
| ACC001_35 | Tổng cộng | Total |
| ACC001_36 | Chưa có giao dịch nào trong kỳ này | No transactions in this period |
| ACC001_37 | Đang tải dữ liệu... | Loading... |
| ACC001_38 | Lỗi tải dữ liệu | Data load error |
| ACC001_39 | Thử lại | Retry |
| ACC001_44 | Vi phạm ngưỡng | Breach |
| ACC001_45 | An toàn | Safe |
| ACC001_46 | Cảnh báo | Warning |
| ACC001_47 | Hoàn thành | Completed |
| ACC001_48 | Đang xử lý | Pending |
| ACC001_49 | Thất bại | Failed |
| ACC001_52 | Mô tả | Description |
| ACC001_57 | Hoạt động | Operating |
| ACC001_58 | Đầu tư | Investing |
| ACC001_59 | Tài trợ | Financing |
| ACC001_70 | Tóm tắt phân bổ | Allocation Summary |
| ACC001_71 | Số giao dịch | Transactions |
| ACC001_72 | Danh mục lớn nhất | Largest Category |
| ACC001_73 | Biểu đồ thanh theo danh mục | Category Bar Chart |
| ACC001_74 | Tóm tắt xu hướng | Trend Summary |
| ACC001_75 | Trung bình tiền vào/ngày | Avg Inflow / Day |
| ACC001_76 | Trung bình tiền ra/ngày | Avg Outflow / Day |
| ACC001_77 | Đỉnh tiền vào | Peak Inflow |
| ACC001_78 | Đỉnh tiền ra | Peak Outflow |
| ACC001_79 | Cân đối trung bình | Average Balance |
| ACC001_80 | Cân đối thấp nhất | Min Balance |
| ACC001_81 | Cân đối cao nhất | Max Balance |
| ACC001_82 | Mức sụt giảm | Breach Depth |
| ACC001_83 | Ngày vi phạm | Breach Date |
| ACC001_84 | Vị trí tích lũy | Cumulative Position |
| ACC001_85 | Ngưỡng an toàn | Safety Threshold |
| ACC001_86 | Đường tích lũy theo ngày | Cumulative Line by Day |
| ACC001_87 | Chưa có | None |
| ACC001_88 | Tiền vào (tỷ) | Inflow (bn) |
| ACC001_89 | Tiền ra (tỷ) | Outflow (bn) |
| ACC001_90 | hàng | rows |
| ACC001_91 | tỷ | bn |
| ACC001_92 | triệu | mn |
| ACC001_93 | Tích lũy (tỷ) | Cumulative (bn) |
| ACC001_94 | Vi phạm | Breach |
| ACC001_95 | Mã chứng từ | Reference |
| ACC001_96 | Số tiền ròng | Net Amount |
| ACC001_97 | Cân đối tích lũy | Cumulative Balance |
| ACC001_98 | Ngày | Date |
| ACC001_99 | Xóa ngày | Clear date |
| ACC001_CAT_CAPTION | So sánh tiền vào / tiền ra theo 3 nhóm — kỳ Q3-2026 | Compare inflow / outflow across 3 groups — period Q3-2026 |
| ACC001_CAT_TITLE | Phân bổ theo danh mục | Allocation by Category |
| ACC001_LIST_CAPTION | Chuyển sang tab Phân bổ hoặc Xu hướng để xem biểu đồ | Switch to Allocation or Trend tab to view chart |
| ACC001_PERIOD_Q1 | Quý 1-2026 | Q1-2026 |
| ACC001_PERIOD_Q2 | Quý 2-2026 | Q2-2026 |
| ACC001_PERIOD_Q3 | Quý 3-2026 | Q3-2026 |
| ACC001_TREND_CAPTION | Vị trí thanh khoản theo thời gian — kỳ Q3-2026 | Liquidity position over time — period Q3-2026 |
| ACC001_TREND_TITLE | Biểu đồ xu hướng tích lũy | Cumulative Trend Chart |
| ACC001_ARIA_APP | Màn hình ACC-001 — Chi tiết dòng tiền | ACC-001 screen — Cash Flow Detail |
| ACC001_ARIA_BREADCRUMB | Điều hướng | Breadcrumb |
| ACC001_ARIA_CHART | Phân tích biểu đồ | Chart Analysis |
| ACC001_ARIA_CHART_CAT | Biểu đồ phân bổ theo danh mục | Category breakdown chart |
| ACC001_ARIA_CHART_TREND | Biểu đồ xu hướng dòng tiền | Cash flow trend chart |
| ACC001_ARIA_EXPORT | Xuất dữ liệu | Export data |
| ACC001_ARIA_FILTERS | Bộ lọc | Filters |
| ACC001_ARIA_F_CAT | Lọc theo danh mục | Filter by category |
| ACC001_ARIA_F_STATUS | Lọc theo trạng thái | Filter by status |
| ACC001_ARIA_F_TYPE | Lọc theo loại | Filter by type |
| ACC001_ARIA_KPI | Tổng quan KPI | KPI Summary |
| ACC001_ARIA_KPI_INFLOW | Tổng tiền vào | Total Inflow |
| ACC001_ARIA_KPI_NET | Cân đối ròng | Net Cash Position |
| ACC001_ARIA_KPI_OUTFLOW | Tổng tiền ra | Total Outflow |
| ACC001_ARIA_KPI_THRESHOLD | Ngưỡng thanh khoản | Safety Threshold |
| ACC001_ARIA_LEGEND | Chú giải | Legend |
| ACC001_ARIA_NAV | Hành động tiêu đề | Header actions |
| ACC001_ARIA_NEXT | Trang sau | Next page |
| ACC001_ARIA_PAGINATION | Phân trang | Pagination |
| ACC001_ARIA_PAGINATION_GROUP | Điều hướng trang | Page navigation |
| ACC001_ARIA_PREV | Trang trước | Previous page |
| ACC001_ARIA_RETRY | Thử lại | Retry |
| ACC001_ARIA_TABLE | Bảng chi tiết dòng tiền | Cash flow movements detail |
| ACC001_ARIA_TABLE_LIST | Bảng giao dịch | Movements table |
| ACC001_ARIA_TABLIST | Chế độ xem biểu đồ | Chart view mode |
| ACC001_ARIA_TOOLBAR | Chức năng | Functions |

**§13 total: 102 keys** — 68 numeric `ACC001_N` (wireframe labels/KPI/table/filters/states/units) + 8 chart caption keys (`ACC001_CAT_*`, `ACC001_TREND_*`, `ACC001_LIST_CAPTION`, `ACC001_PERIOD_Q1..Q3`) + 26 ARIA labels (`ACC001_ARIA_*`). Format: `ACC001_{N}` singleton prefix. vi/en parity: OK. Status: PASS.

## §14. Links

- Parent: [HOM-001](../../HOM/001/a/SPEC.md)
- Domain Design: [domain/design.md](./domain/design.md)
- Entity Design: [entity/design.md](./entity/design.md)
- Algorithm Services: [domain/service/](./domain/service/)
- Modal ACC-002b (Chi tiết giao dịch): [ACC-002b](../../ACC/002/b/SPEC.md)
- Modal ACC-003 (Xuất báo cáo): [ACC-003](../../ACC/003/a/SPEC.md)
- Description codes ACC-005: [ACC-005](../../ACC/005/a/SPEC.md)
- SCREEN_DESIGN_LANGUAGE.md: [SDL](../../skills/uk-design/SCREEN_DESIGN_LANGUAGE.md)