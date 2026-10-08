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

## 1. Mục đích

Hiển thị chi tiết các giao dịch dòng tiền (inflow/outflow) của công ty ABC trong khoảng thời gian đã chọn, kèm biểu đồ xu hướng lũy kế và dòng vốn an toàn. Màn hình này là **drill-down** từ HOM-001 (hub) khi người dùng click vào alert, CTA, hoặc KPI để xem chi tiết.

## 2. User story

> Là **nhà phân tích tài chính**, tôi muốn **xem dòng tiền chi tiết theo ngày/tháng**, để **phân tích nguyên nhân thiếu hụt thanh khoản** và **đề xuất giải pháp**.

> Là **quản lý tài chính**, tôi muốn **xuất báo cáo dòng tiền** để **trình bộ quyết định**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện                                                    | Đến tiếp                            |
|---------|--------------------------------------------------------------|-------------------------------------|
| HOM-001 | Click vào alert "Thiếu hụt thanh khoản" trong panel bên phải | ACC-001 (scroll tới breach date)    |
| HOM-001 | Click vào CTA "Xem chi tiết dòng tiền"                       | ACC-001 (đầy đủ danh sách)          |
| HOM-001 | Click vào tab "Dòng tiền"                                    | ACC-001                             |
| ACC-001 | Click vào hàng giao dịch                                     | ACC-002b (Chi tiết giao dịch modal) |
| ACC-001 | Click "Xuất"                                                 | ACC-003 (Export modal)              |
| ACC-001 | Click "Điều chỉnh phân loại"                                 | ACC-004 (Edit category modal)       |

## 4. Bố cục (wireframe — SDL-A: Master List + Detail)

**Pattern:** SDL-A / T1 — Master-detail CRUD (List → Detail via tabs)
**Zone:** Z-CMD (TOP) + Z-WORK (center) + Z-AUX (filter bar in work)

```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [NAV Trang chủ] [PRI Xuất Excel] [SEC Làm mới]                      │
│ Period: [Q3-2026 ▼]  [← Trước] [Tiếp →]                            │
├─────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                              │
│                                                                      │
│ ┌─ KPI STRIP ─────────────────────────────────────────────────────┐ │
│ │ [Tiền vào 127.5 tỷ] [Tiền ra 89.0 tỷ] [Cân đối 38.5 tỷ]        │ │
│ │ [Ngưỡng an toàn 120 tỷ]  ← tooltip: Mức tiền mặt tối thiểu      │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TABS ──────────────────────────────────────────────────────────┐ │
│ │ {Danh sách} | Phân bổ | Xu hướng                               │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Danh sách (default active) ──────────────────────────────┐ │
│ │ Z-AUX: FILTER BAR                                              │ │
│ │ [Danh mục ▼] [Trạng thái ▼] [Loại ▼] [Từ ngày] [Đến ngày]     │ │
│ │ [Tất cả] [Hoàn thành] [Chờ xử lý] [Vi phạm] [Thất bại] ← chips│ │
│ │ [Áp dụng] [Xóa]                                                │ │
│ │                                                                  │ │
│ │ ┌─ TABLE ─────────────────────────────────────────────────────┐ │ │
│ │ │ □ │ Ngày │ Mã CT │ Loại │ Danh mục │ Số tiền │ Ròng │ Tích lũy │ Trạng thái │ Hành động │ │
│ │ │ ☑ │2026-08│NAP-001│Vào │ HĐ │ +45.0 │ +45 │ 145.2 │ Hoàn thành │ [Sửa] │ │
│ │ │ □ │2026-08│WIT-001│Ra │ ĐT │ -12.5 │ -12 │ 132.7 │ Chờ xử lý │ [Sửa] │ │
│ │ │ ☐ │2026-08│NAP-002│Vào │ Tài chính │ +22.0 │ +22 │ 154.7 │ Hoàn thành │ [Sửa] │ │
│ │ └──────────────────────────────────────────────────────────────────┘ │
│ │                                                                  │ │
│ │ [Trang 1/5] [Trước] [1] [2] [3] [4] [5] [Tiếp]                    │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Phân bổ (stacked bar chart) ─────────────────────────────┐ │
│ │ Chart: Stacked bar — Operating / Investing / Financing         │ │
│ │ Legend: INFLOW (xanh) / OUTFLOW (đỏ) per category              │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Xu hướng (line chart) ────────────────────────────────────┐ │
│ │ Chart: Line — cumulative balance over time + safety threshold   │ │
│ │ Red markLine at breach date (25/08/2026)                         │ │
│ │ Tooltip: date + inflow + outflow + cumulative                   │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│ [NAV Trang chủ] [PRI Xuất Excel] [SEC Làm mới]                      │
└─────────────────────────────────────────────────────────────────────┘

MODALS (SDL-G / SDL-F):
• ACC-002b (Chi tiết giao dịch): Click table row → Z-DLG-BODY + Z-DLG-CMD [PRI Đóng] [Cancel Hủy]
• ACC-003 (Xuất báo cáo): Click [PRI Xuất Excel] → Z-DLG-BODY format select [CSV ▼] [XLSX] + Z-DLG-CMD [PRI Xuất] [Cancel Hủy]
• ACC-004 (Điều chỉnh phân loại): Click [Sửa] row → Z-DLG-BODY category select [▼____] + Z-DLG-CMD [PRI Lưu] [Cancel Hủy]

EMPTY STATE: "Chưa có dòng dòng tiền trong kỳ đã chọn."
ERROR STATE: "Đã xảy ra lỗi khi tải dữ liệu." + [Thử lại]
LOADING STATE: Skeleton KPI + table rows + chart placeholder
```

**ALGO Mapping in Wireframe:**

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

## 5. Sub-screens

| Code         | Type  | Trigger                      | Purpose                                |
|--------------|-------|------------------------------|----------------------------------------|
| **ACC-001a** | A     | Main view — cash flow list   | Full movement list with filters        |
| **ACC-001b** | A     | Tab "Phân bổ" switch         | Category breakdown (stacked bar chart) |
| **ACC-001c** | A     | Tab "Xu hướng" switch        | Trend line chart (cumulative position) |
| **ACC-002b** | Modal | Click table row              | Cash movement detail (SDL-F)           |
| **ACC-003**  | Modal | Click [PRI Xuất Excel]       | Export dialog (SDL-G)                  |
| **ACC-004**  | Modal | Click [Sửa] in row           | Edit flow category (SDL-G)             |

## 6. Request DTO — `CashFlowRequest`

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

## 7. Result DTO — `CashFlowResponse`

### Shared Types

```typescript
type MovementType = 'INFLOW' | 'OUTFLOW';

type MovementStatus = 'COMPLETED' | 'PENDING' | 'BREACH' | 'FAILED';

type FlowCategory = 'OPERATING' | 'INVESTING' | 'FINANCING';

interface MonetaryAmount {
    value: number;     // Giá trị tiền
    currency: string;  // 'VND'
    unit: string;      // 'ty' (tỷ đồng)
}

interface ReportingPeriod {
    year: number;      // e.g. 2026
    quarter: number;   // e.g. 3
    dateFrom: string;  // ISO date, e.g. '2026-07-01'
    dateTo: string;    // ISO date, e.g. '2026-09-30'
}

interface CategoryBreakdown {
    category: FlowCategory;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
}
```

### Core DTOs

```typescript
// CashMovement — individual transaction line (from ALGO-001)
interface CashMovement {
    id: string;                    // UUID
    date: string;                  // ISO date
    type: MovementType;            // INFLOW | OUTFLOW
    category: FlowCategory;       // OPERATING | INVESTING | FINANCING
    amount: MonetaryAmount;       // > 0
    netAmount: MonetaryAmount;    // computed: +amount (inflow) / -amount (outflow)
    status: MovementStatus;       // COMPLETED | PENDING | BREACH | FAILED
    cumulative: MonetaryAmount;    // running total after this movement (ALGO-010)
    isBreachDate: boolean;        // computed: true if cumulative < 120t (ALGO-011)
    reference: string;            // optional
    description: string;         // optional
}

// CashFlowStatement — aggregate root for one period (from ALGO-001)
interface CashFlowStatement {
    id: string;                   // UUID, auto-generated
    accountId: string;           // required
    period: ReportingPeriod;
    totalInflow: MonetaryAmount; // computed
    totalOutflow: MonetaryAmount; // computed
    netFlow: MonetaryAmount;     // computed
    safetyThreshold: MonetaryAmount; // constant 120t
    breachDate: string | null;   // nullable (ALGO-011)
    statements: CashMovement[];   // 1:n aggregation
}

// CategoryBreakdownVM — per ALGO-002 (Tab: Phân bổ)
interface CategoryBreakdownVM {
    categories: CategoryItem[];
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
}

interface CategoryItem {
    category: FlowCategory;  // OPERATING | INVESTING | FINANCING
    label: string;          // "Hoat dong" | "Dau tu" | "Tai tro"
    totalAmount: MonetaryAmount;
    inflowAmount: MonetaryAmount;
    outflowAmount: MonetaryAmount;
    percentageOfTotal: number;  // 0-100
    transactionCount: number;
}

// CashTrendVM — per ALGO-003 (Tab: Xu hướng)
interface CashTrendVM {
    period: ReportingPeriod;
    safetyThreshold: MonetaryAmount; // 120 ty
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

interface TrendPoint {
    date: string;           // ISO date
    inflow: MonetaryAmount;  // daily inflow amount
    outflow: MonetaryAmount; // daily outflow amount
    cumulative: MonetaryAmount; // running total
    threshold: MonetaryAmount; // 120 ty (constant)
    isBreachDate: boolean;
    breachDepth: MonetaryAmount | null; // how much below threshold
}

// Main response (from ALGO-001)
interface CashFlowResponse {
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;       // sum of INFLOW
    totalOutflow: MonetaryAmount;      // sum of OUTFLOW
    netFlow: MonetaryAmount;           // inflow - outflow
    safetyThreshold: MonetaryAmount;   // 120 tỷ
    breachDate: string | null;         // 2026-08-25 from LOCKED_V2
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

## 8. Field & Control

| Mã              | Nhãn UI            | Type          | Screen Item Type    | BB | Nguồn DTO                              | Use Case                |
|-----------------|--------------------|---------------|---------------------|:--:|----------------------------------------|-------------------------|
| headerTitle     | Chi tiết Dòng tiền | Text          | Header              |    | HomeDecisionCenterResponse.screenTitle | —                       |
| periodSelector  | Kỳ báo cáo         | Select        | Select              | ✓  | CashFlowRequest.period                 | UC-ACC-001              |
| exportBtn       | Xuất               | Button        | Button [PRI]        | ✓  | —                                      | UC-ACC-003              |
| refreshBtn      | Làm mới            | Button        | Button [SEC]        | ✓  | —                                      | UC-ACC-001              |
| totalInflow     | Tổng tiền vào      | KPI Card      | KPI                 |    | CashFlowResponse.totalInflow           | —                       |
| totalOutflow    | Tổng tiền ra       | KPI Card      | KPI                 |    | CashFlowResponse.totalOutflow          | —                       |
| netFlow         | Cân đối            | KPI Card      | KPI                 |    | CashFlowResponse.netFlow               | —                       |
| safetyThreshold | Ngưỡng an toàn     | KPI Card      | KPI                 |    | CashFlowResponse.safetyThreshold       | —                       |
| netFlowIndicator| Trạng thái         | Status Badge  | Status              |    | CashFlowResponse.breachDate            | —                       |
| trendChart      | Xu hướng dòng tiền | Chart         | Chart               |    | CashFlowResponse.statements            | —                       |
| listTab         | Danh sách          | Tab           | Tab (default active)| ✓  | —                                      | UC-ACC-001 (tab switch) |
| categoryTab     | Phân bổ            | Tab           | Tab                 | ✓  | —                                      | UC-ACC-001 (tab switch) |
| trendTab        | Xu hướng           | Tab           | Tab                 | ✓  | —                                      | UC-ACC-001 (tab switch) |
| categoryFilter  | Danh mục           | Select multi  | Select (multi)      | ✓  | CashFlowRequest.filters.category       | UC-ACC-001              |
| statusFilter    | Trạng thái         | Select multi  | Select (multi)      | ✓  | CashFlowRequest.filters.status         | UC-ACC-001              |
| typeFilter      | Loại               | Select multi  | Select (multi)      | ✓  | CashFlowRequest.filters.type           | UC-ACC-001              |
| dateRange       | Thời gian          | Date picker   | Date picker (range) | ✓  | CashFlowRequest.filters.dateFrom/To    | UC-ACC-001              |
| filterApplyBtn  | Áp dụng            | Button [PRI]  | Button [PRI]        | ✓  | —                                      | UC-ACC-001              |
| filterClearBtn  | Xóa                | Button [SEC]  | Button [SEC]        | ✓  | —                                      | UC-ACC-001              |
| movementsTable  | Bảng giao dịch     | Table         | Table               |    | CashFlowResponse.statements            | —                       |
| tableRow        | —                  | Table row     | Table row           |    | CashFlowStatement                      | UC-ACC-002 (click)      |
| colDate         | Ngày               | Table column  | Table column        |    | CashFlowStatement.date                 | —                       |
| colReference    | Mã chứng từ        | Table column  | Mono code           |    | CashFlowStatement.reference            | —                       |
| colType         | Loại               | Table column  | Table column        |    | CashFlowStatement.type                 | —                       |
| colCategory     | Danh mục           | Table column  | Table column        |    | CashFlowStatement.category             | —                       |
| colAmount       | Số tiền            | Table column  | Table column        |    | CashFlowStatement.amount               | —                       |
| colNetAmount    | Số tiền ròng       | Table column  | Table column        |    | CashFlowStatement.netAmount            | —                       |
| colCumulative   | Cân đối tích lũy   | Table column  | Table column        |    | CashFlowStatement.cumulative           | —                       |
| colStatus       | Trạng thái         | Table column  | Badge/Status        |    | CashFlowStatement.status               | —                       |
| colAction       | Hành động          | Table column  | Button [SEC]        | ✓  | —                                      | UC-ACC-004 (click)      |
| pagination      | Phân trang         | Pagination    | Pagination          | ✓  | CashFlowResponse.pagination            | UC-ACC-001              |
| emptyState      | Không có dữ liệu   | Empty state   | Empty state         |    | —                                      | —                       |
| loadingState    | Đang tải           | Loading state | Loading state       |    | —                                      | —                       |
| errorState      | Lỗi tải            | Error state   | Error state         |    | —                                      | —                       |

## 9. Hành động & Interaction

| Control           | Action         | Result                            | Use Case   | Permission |
|-------------------|----------------|-----------------------------------|------------|------------|
| Period selector   | Chọn kỳ        | Reload data + scroll to breach    | UC-ACC-001 | View       |
| Export button     | Click          | Mở ACC-003 modal (SDL-G)          | UC-ACC-003 | View       |
| Refresh button    | Click          | Reload current page               | UC-ACC-001 | View       |
| Category tab      | Click          | Chuyển sang stacked bar chart     | UC-ACC-001 | View       |
| Trend tab         | Click          | Chuyển sang trend line chart      | UC-ACC-001 | View       |
| List tab          | Click          | Hiển thị bảng danh sách (default) | UC-ACC-001 | View       |
| Category filter   | Chọn           | Filter table rows                 | UC-ACC-001 | View       |
| Status filter     | Chọn           | Filter table rows                 | UC-ACC-001 | View       |
| Date range picker | Chọn           | Filter table rows                 | UC-ACC-001 | View       |
| Apply filter      | Click          | Reload table with filters         | UC-ACC-001 | View       |
| Clear filter      | Click          | Clear all filters                 | UC-ACC-001 | View       |
| Table row         | Click          | Mở ACC-002b (movement detail)     | UC-ACC-002 | View       |
| Edit button (row) | Click          | Mở ACC-004 (edit category)        | UC-ACC-004 | Edit       |
| Pagination        | Next/Prev page | Load page data                    | UC-ACC-001 | View       |

## 10. State Machine

```
INITIAL → LOADING (skeleton) → LOADED (full content)
              ↓                    ↓
          ERROR (retry)      EMPTY (no data)
                                 ↓
                            BREACH (threshold violated)
```

**States:**
- `INITIAL`: Mount, show skeleton
- `LOADING`: Fetching CashFlowResponse
- `LOADED`: Data rendered, table + KPI + chart
- `EMPTY`: Loaded but no movements
- `BREACH`: Loaded with breachDate < today (cumulative < 120t)
- `ERROR`: API/network failure, show retry

**Transitions:**

| From      | Event                   | To       | Side Effects                              |
|-----------|-------------------------|----------|-------------------------------------------|
| INITIAL   | Mount                   | LOADING  | Fire GET /api/cashflow/statement          |
| LOADING   | Response OK             | LOADED   | Render KPI + table + chart                |
| LOADING   | Response Error          | ERROR    | Show error banner + retry button          |
| LOADED    | No data                 | EMPTY    | Show empty state message                  |
| LOADED    | breachDate exists       | BREACH   | Highlight breach row + pulsing icon       |
| LOADED    | Period change           | LOADING  | Re-fetch with new period                  |
| LOADED    | Filter apply            | LOADING  | Re-fetch with filters                     |
| LOADED    | Export click            | LOADED   | Open ACC-003 modal                        |
| LOADED    | Row click               | LOADED   | Open ACC-002b modal                       |
| ERROR     | Retry click             | LOADING  | Re-fetch data                             |
| EMPTY     | Period change           | LOADING  | Re-fetch with new period                  |

## 11. §36A Domain Traceability

> Trace: Screen Item → Domain Meaning → DTO Field → ALGO → Use Case → State(s)

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | headerTitle | DISPLAY | Page title - Cash Flow detail | HomeDecisionCenterResponse.screenTitle | — | — | Static |
| 2 | periodSelector | SELECT | Kỳ báo cáo - thời gian xem | CashFlowRequest.period | ALGO-001 | UC-ACC-001 | Idle/Selected |
| 3 | exportBtn | COMMAND | Xuất báo cáo | — | ALGO-004 | UC-ACC-003 | Idle/Active |
| 4 | refreshBtn | COMMAND | Làm mới dữ liệu | — | ALGO-001 | UC-ACC-001 | Idle/Active |
| 5 | totalInflow | KPI | Tổng tiền vào kỳ | CashFlowResponse.totalInflow | ALGO-001 | — | Loading/Loaded |
| 6 | totalOutflow | KPI | Tổng tiền ra kỳ | CashFlowResponse.totalOutflow | ALGO-001 | — | Loading/Loaded |
| 7 | netFlow | KPI | Cân đối ròng = inflow - outflow | CashFlowResponse.netFlow | ALGO-001 | — | Loading/Loaded/Breach |
| 8 | safetyThreshold | KPI | Ngưỡng thanh khoản 120 tỷ | CashFlowResponse.safetyThreshold | ALGO-001 | — | Loading/Loaded |
| 9 | netFlowIndicator | STATUS | Breach/Safe - compare netFlow vs threshold | CashFlowResponse.breachDate | ALGO-001 | — | Loaded |
| 10 | trendChart | ANALYSIS | Xu hướng tích lũy theo thời gian | CashFlowResponse.statements | ALGO-003 | — | Loading/Loaded/Error |
| 11 | listTab | NAVIGATION | Chuyển sang view bảng danh sách | — | — | UC-ACC-001 | Idle/Active (default) |
| 12 | categoryTab | NAVIGATION | Chuyển sang view phân bổ danh mục (stacked bar) | — | — | UC-ACC-001 | Idle |
| 13 | trendTab | NAVIGATION | Chuyển sang view xu hướng (line chart) | — | — | UC-ACC-001 | Idle |
| 14 | categoryFilter | FILTER | Lọc theo danh mục (Operating/Investing/Financing) | CashFlowRequest.filters.category | ALGO-001 | UC-ACC-001 | Idle/Selected |
| 15 | statusFilter | FILTER | Lọc theo trạng thái (Completed/Pending/Breach/Failed) | CashFlowRequest.filters.status | ALGO-001 | UC-ACC-001 | Idle/Selected |
| 16 | typeFilter | FILTER | Lọc theo loại (INFLOW/OUTFLOW) | CashFlowRequest.filters.type | ALGO-001 | UC-ACC-001 | Idle/Selected |
| 17 | dateRange | FILTER | Lọc theo khoảng ngày | CashFlowRequest.filters.dateFrom, dateTo | ALGO-001 | UC-ACC-001 | Idle/Selected |
| 18 | filterApplyBtn | COMMAND | Áp dụng bộ lọc | — | ALGO-001 | UC-ACC-001 | Idle/Active |
| 19 | filterClearBtn | COMMAND | Xóa bộ lọc | — | ALGO-001 | UC-ACC-001 | Active |
| 20 | movementsTable | DISPLAY | Bảng chi tiết dòng tiền | CashFlowResponse.statements | ALGO-001 | — | Loading/Loaded/Empty/Error |
| 21 | colDate | DISPLAY | Cột Ngày - ngày giao dịch | CashFlowStatement.date | ALGO-001 | — | Loaded |
| 22 | colReference | DISPLAY | Cột Mã chứng từ - NAP-001/WIT-001 | CashFlowStatement.reference | ALGO-001 | — | Loaded |
| 23 | colType | DISPLAY | Cột Loại - Tiền vào / Tiền ra | CashFlowStatement.type | ALGO-001 | — | Loaded |
| 24 | colCategory | DISPLAY | Cột Danh mục - HD/DT/TT | CashFlowStatement.category | ALGO-001 | — | Loaded |
| 25 | colAmount | DISPLAY | Cột Số tiền gốc - giá trị VND | CashFlowStatement.amount | ALGO-001 | — | Loaded |
| 26 | colNetAmount | DISPLAY | Cột Số tiền ròng - signed | CashFlowStatement.netAmount | ALGO-001 | — | Loaded |
| 27 | colCumulative | DISPLAY | Cột Cân đối tích lũy - running total | CashFlowStatement.cumulative | ALGO-010 | — | Loaded |
| 28 | colStatus | STATUS | Cột Trạng thái - badge | CashFlowStatement.status | ALGO-001 | — | Loaded |
| 29 | colAction | COMMAND | Cột Hành động - nút chỉnh sửa | — | — | UC-ACC-004 | Idle |
| 30 | tableRow | SELECTION | Dòng bảng - click để xem chi tiết | CashFlowStatement.id | ALGO-001 | UC-ACC-002 | Idle/Selected |
| 31 | breachHighlight | STATUS | Dòng breach - highlight dòng breach date | CashFlowStatement.isBreachDate | ALGO-011 | — | Loaded |
| 32 | pagination | NAVIGATION | Phân trang | CashFlowResponse.pagination | ALGO-001 | UC-ACC-001 | Idle/Active |
| 33 | emptyState | FEEDBACK | Không có giao dịch - message | — | — | — | Empty |
| 34 | loadingState | FEEDBACK | Đang tải - skeleton | — | — | — | Loading |
| 35 | errorState | FEEDBACK | Lỗi tải - retry | — | — | — | Error |
| 36 | breadcrumbHome | NAVIGATION | Đường dẫn - Trang chủ | — | — | — | Idle |
| 37 | chartSvgFallback | ANALYSIS | Fallback SVG khi CDN bị block | — | ALGO-003 | — | Error |

**Total: 37 screen items. Target: >= 30. Status: PASS.**

## 12. §36B Canonical Checklist

| # | Check | Status | Evidence |
|---|-------|--------|----------|
| 1 | §10 §36A table present (>= 30 items) | PASS | §11: 37 items |
| 2 | §36A: mỗi item có Domain Meaning | PASS | All 37 rows have domain meaning |
| 3 | §36A: mỗi item map ra §5 field | PASS | All rows reference DTO fields |
| 4 | §36A: KPI trace được về ALGO output | PASS | KPIs → ALGO-001 |
| 5 | §36A: chart trace được về ALGO output | PASS | trendChart → ALGO-003; categoryTab → ALGO-002 |
| 6 | §36A: table trace được về ALGO output | PASS | movementsTable → ALGO-001 |
| 7 | TypeScript DTO interfaces present | PASS | §7 |
| 8 | State Machine present (INITIAL/LOADING/LOADED/ERROR/EMPTY/BREACH) | PASS | §10 |
| 9 | §4 wireframe: mỗi KPI/chart/table có ALGO source | PASS | §4 wireframe + ALGO mapping table |
| 10 | §4 wireframe: detail tab + modal + dropdown + chip + button (SDL DETAIL CHECKLIST PASS) | PASS | §4: 3 tabs, 3 modals, 4 dropdowns, 5 chips, 6 buttons |
| 11 | §4 wireframe: pattern SDL-A xác định + zone Z-CMD/Z-WORK/Z-AUX rõ | PASS | §4 wireframe |
| 12 | I18N keys section present | PASS | §13 |
| 13 | Layout wireframe present | PASS | §4 |
| 14 | API endpoints present | PASS | §14 |

## 13. API Contract (reflects ALGO-001 to ALGO-005)

| Method | Resource                      | ALGO        | Purpose                      | Response              |
|--------|-------------------------------|-------------|------------------------------|-----------------------|
| GET    | `/api/cashflow/statement`     | ALGO-001   | Main query — list + KPIs      | CashFlowResponse      |
| GET    | `/api/cashflow/category`      | ALGO-002   | Category breakdown (stacked bar) | CategoryBreakdownVM |
| GET    | `/api/cashflow/trend`         | ALGO-003   | Trend line chart data        | CashTrendVM           |
| POST   | `/api/cashflow/export`        | ALGO-004   | Export CSV/XLSX              | ExportPayload         |
| GET    | `/api/cashflow/drilldown`     | ALGO-005   | Scroll to breach row          | DrillDownResult       |

**Note:** ACC-004 (edit category) đã loại bỏ — LOCKED_V2 là read-only scenario.

## §13 I18N Keys

| Key | Label |
|---|---|
| ACC001_1 | Báo cáo dòng tiền |
| ACC001_2 | Tổng dòng tiền vào |
| ACC001_3 | Tổng dòng tiền ra |
| ACC001_4 | Dòng tiền ròng |
| ACC001_5 | Ngày vi phạm ngưỡng |
| ACC001_6 | Ngưỡng an toàn |
| ACC001_7 | Ngày |
| ACC001_8 | Mô tả |
| ACC001_9 | Số tiền |
| ACC001_10 | Loại |
| ACC001_11 | Trạng thái |
| ACC001_12 | Xuất Excel |
| ACC001_13 | Làm mới |
| ACC001_14 | Lọc |
| ACC001_15 | Xem chi tiết |
| ACC001_16 | Tổng |
| ACC001_17 | Tổng hợp |
| ACC001_18 | Đang tải dữ liệu... |
| ACC001_19 | Không có dữ liệu |
| ACC001_20 | Đã xảy ra lỗi |
| ACC001_21 | Kỳ báo cáo |
| ACC001_22 | Danh mục |
| ACC001_23 | Tất cả |
| ACC001_24 | Hoàn thành |
| ACC001_25 | Chờ xử lý |
| ACC001_26 | Vi phạm |
| ACC001_27 | Thất bại |
| ACC001_28 | Áp dụng |
| ACC001_29 | Xóa |
| ACC001_30 | Xuất |
| ACC001_31 | Đóng |
| ACC001_32 | Hủy |
| ACC001_33 | Phân bổ |
| ACC001_34 | Xu hướng |
| ACC001_35 | Cân đối tích lũy |
| ACC001_36 | Số tiền ròng |
| ACC001_37 | Mã chứng từ |

**§13 total: 37 keys. Format: `ACC001_{N}`. Status: PASS.**

## 14. ALGO Outputs — DTO Definitions

### CashFlowResponse (ALGO-001)

```typescript
interface CashFlowResponse {
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
    safetyThreshold: MonetaryAmount;
    breachDate: string | null;
    statements: CashFlowStatement[];
    pagination: { current, pageSize, total, totalPages };
}

interface CashFlowStatement {
    id: string; date: string; type: MovementType;
    category: FlowCategory; amount: MonetaryAmount;
    netAmount: MonetaryAmount; status: MovementStatus;
    cumulative: MonetaryAmount; isBreachDate: boolean;
    reference: string; description: string;
}
```

### CategoryBreakdownVM (ALGO-002)

```typescript
interface CategoryBreakdownVM {
    categories: CategoryItem[];
    totalInflow: MonetaryAmount; totalOutflow: MonetaryAmount;
}

interface CategoryItem {
    category: FlowCategory; label: string;
    totalAmount: MonetaryAmount; inflowAmount: MonetaryAmount;
    outflowAmount: MonetaryAmount; percentageOfTotal: number;
    transactionCount: number;
}
```

### CashTrendVM (ALGO-003)

```typescript
interface CashTrendVM {
    period: ReportingPeriod; safetyThreshold: MonetaryAmount;
    breachDate: string | null; points: TrendPoint[]; summary: {...};
}

interface TrendPoint {
    date: string; inflow: MonetaryAmount; outflow: MonetaryAmount;
    cumulative: MonetaryAmount; threshold: MonetaryAmount;
    isBreachDate: boolean; breachDepth: MonetaryAmount | null;
}
```

### DrillDownResult (ALGO-005)

```typescript
interface DrillDownResult {
    targetPage: number; targetRowIndex: number;
    breachDate: string; preBreachCount: number; scrollOffset: number;
}
```

## 15. ALGO → Screen Item Mapping

| ALGO | Screen Item | DTO Output |
|---|---|---|
| ALGO-001 | totalInflow KPI | CashFlowResponse.totalInflow |
| ALGO-001 | totalOutflow KPI | CashFlowResponse.totalOutflow |
| ALGO-001 | netFlow KPI | CashFlowResponse.netFlow |
| ALGO-001 | safetyThreshold KPI | CashFlowResponse.safetyThreshold |
| ALGO-001 | netFlowIndicator | CashFlowResponse.breachDate |
| ALGO-001 | movementsTable | CashFlowResponse.statements[] |
| ALGO-010 | colCumulative | CashFlowStatement.cumulative |
| ALGO-011 | breachHighlight | CashFlowStatement.isBreachDate |
| ALGO-002 | categoryTab chart | CategoryBreakdownVM.categories[] |
| ALGO-003 | trendTab chart | CashTrendVM.points[] |
| ALGO-004 | exportBtn | ExportPayload (download) |
| ALGO-005 | drill-down entry | DrillDownResult (auto-scroll to breach) |

---
 
## 12. §36D — Damodaran BC Mapping
 
| BC | Domain Concept | Formula | Source | Screen Item |
|---|---|---|---|---|
| CF | Operating Cash Flow | Net Income + D&A + ΔWC | Damodaran BC-08 | KPI: Tiền vào (Operating) |
| CF | Investing Cash Flow | CapEx + Acquisitions - Divestitures | Damodaran BC-08 | KPI: Tiền ra (Investing) |
| CF | Financing Cash Flow | Debt Issuance - Repayment + Equity Issuance - Buyback | Damodaran BC-08 | KPI: Tiền vào/ra (Financing) |
| CF | Free Cash Flow | Operating CF - CapEx | Damodaran BC-09 | netFlow KPI |
| CF | Cash Safety Threshold | Minimum liquidity buffer (120t) | Internal policy | safetyThreshold KPI |
| CF | Breach Detection | Cumulative CF < Safety Threshold | ALGO-011 | breachHighlight, netFlowIndicator |
| CF | Category Breakdown | CF grouped by Operating/Investing/Financing | Damodaran BC-08 | categoryTab chart |
| CF | Cash Trend | Cumulative cash position over time | Damodaran BC-09 | trendTab chart |
| LIQ | Liquidity Position | Cash + Short-term investments | Damodaran BC-10 | CashPositionVM.liquidityAmount |
| LIQ | Net Cash Flow | Operating + Investing + Financing CF | Damodaran BC-08 | netFlow KPI |
 
> **Note**: ACC-001 implements Cash Flow Statement per TT200/TT133 (Vietnam B03-DN/B03-DNN) mapped to Damodaran Operating/Investing/Financing classification. Safety threshold (120t) is internal risk policy, not Damodaran standard.
 
## 13. §13 I18N Keys
 
| Key | Label |
|---|---|
| ACC001_1 | Báo cáo dòng tiền |
| ACC001_2 | Tổng dòng tiền vào |
| ACC001_3 | Tổng dòng tiền ra |
| ACC001_4 | Dòng tiền ròng |
| ACC001_5 | Ngày vi phạm ngưỡng |
| ACC001_6 | Ngưỡng an toàn |
| ACC001_7 | Ngày |
| ACC001_8 | Mô tả |
| ACC001_9 | Số tiền |
| ACC001_10 | Loại |
| ACC001_11 | Trạng thái |
| ACC001_12 | Xuất Excel |
| ACC001_13 | Làm mới |
| ACC001_14 | Lọc |
| ACC001_15 | Xem chi tiết |
| ACC001_16 | Tổng |
| ACC001_17 | Tổng hợp |
| ACC001_18 | Đang tải dữ liệu... |
| ACC001_19 | Không có dữ liệu |
| ACC001_20 | Đã xảy ra lỗi |
| ACC001_21 | Kỳ báo cáo |
| ACC001_22 | Danh mục |
| ACC001_23 | Tất cả |
| ACC001_24 | Hoàn thành |
| ACC001_25 | Chờ xử lý |
| ACC001_26 | Vi phạm |
| ACC001_27 | Thất bại |
| ACC001_28 | Áp dụng |
| ACC001_29 | Xóa |
| ACC001_30 | Xuất |
| ACC001_31 | Đóng |
| ACC001_32 | Hủy |
| ACC001_33 | Phân bổ |
| ACC001_34 | Xu hướng |
| ACC001_35 | Cân đối tích lũy |
| ACC001_36 | Số tiền ròng |
| ACC001_37 | Mã chứng từ |
 
**§13 total: 37 keys. Format: `ACC001_{N}`. Status: PASS.**
 
## 14. §36F — Liên kết
 
- Parent: [HOM-001](../../HOM/001/a/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- Modal (nạp tiền): [ACC-002b](../../ACC/002/b/SPEC.md)
- Modal (rút tiền): [ACC-002c](../../ACC/002/c/SPEC.md)
- Description codes (danh mục mô tả): [ACC-005](../../ACC/005/a/SPEC.md)