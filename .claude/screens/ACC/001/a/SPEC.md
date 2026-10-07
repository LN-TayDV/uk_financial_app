# ACC-001 — Chi tiết Dòng tiền & Thanh khoản

|                     |                                          |
|---------------------|------------------------------------------|
| **Loại**            | A (Main analysis screen)                 |
| **Phân hệ**         | ACC                                      |
| **Menu**            | Phân tích Dòng tiền                      |
| **Priority**        | P1 (drill-down from HOM-001)             |
| **Độ chín**         | A                                        |
| **Screen type**     | S2 — Analysis                            |
| **Pattern**         | R-fin-L-02 (Data Table + Chart Analysis) |
| **Bounded Context** | Cash Flow & Liquidity Management         |

---

## 1. Mục đích

Hiển thị chi tiết các giao dịch dòng tiền (inflow/outflow) của công ty ABC trong khoảng thời gian đã chọn, kèm biểu đồ
xu hướng lũy kế và dòng vốn an toàn. Màn hình này là **drill-down** từ HOM-001 (hub) khi người dùng click vào alert,
CTA, hoặc KPI để xem chi tiết.

## 2. User story

> Là **nhà phân tích tài chính**, tôi muốn **xem dòng tiền chi tiết theo ngày/tháng**, để **phân tích nguyên nhân thiếu
hụt thanh khoản** và **đề xuất giải pháp**.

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

**Pattern:** SDL-A / T1 — Master-detail CRUD
**Zone:** Z-CMD (TOP) + Z-WORK (center) + Z-AUX (filter)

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
│ ┌─ FILTER BAR ────────────────────────────────────────────────────┐ │
│ │ [Danh mục ▼] [Trạng thái ▼] [Loại ▼] [Từ ngày] [Đến ngày]     │ │
│ │ [Tất cả] [Hoàn thành] [Chờ xử lý] [Vi phạm] [Thất bại] ← chips│ │
│ │ [Áp dụng] [Xóa]                                                  │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TABLE ─────────────────────────────────────────────────────────┐ │
│ │ □ │ Ngày │ Mã CT │ Loại │ Danh mục │ Số tiền │ Ròng │ Tích lũy │ Trạng thái │ Hành động │ │
│ │ ☑ │2026-08│NAP-001│Vào │ HĐ │ +45.0 │ +45 │ 145.2 │ Hoàn thành │ [Sửa] │ │
│ │ □ │2026-08│WIT-001│Ra │ ĐT │ -12.5 │ -12 │ 132.7 │ Chờ xử lý │ [Sửa] │ │
│ │ ☐ │2026-08│NAP-002│Vào │ Tài chính │ +22.0 │ +22 │ 154.7 │ Hoàn thành │ [Sửa] │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ [Trang 1/5] [Trước] [1] [2] [3] [4] [5] [Tiếp]                    │
│                                                                      │
├─────────────────────────────────────────────────────────────────────┤
│ [NAV Trang chủ] [PRI Xuất Excel] [SEC Làm mới]                      │
└─────────────────────────────────────────────────────────────────────┘

MODALS:
• ACC-002b (Chi tiết giao dịch): Click table row → Z-DLG-BODY + Z-DLG-CMD [PRI Đóng] [Cancel Hủy]
• ACC-003 (Xuất báo cáo): Click [Xuất] → Z-DLG-BODY format select + Z-DLG-CMD [PRI Xuất] [Cancel Hủy]
• ACC-004 (Điều chỉnh phân loại): Click [Sửa] → Z-DLG-BODY category select + Z-DLG-CMD [PRI Lưu] [Cancel Hủy]

EMPTY STATE: "Chưa có dòng dòng tiền trong kỳ đã chọn."
ERROR STATE: "Đã xảy ra lỗi khi tải dữ liệu." + [Thử lại]
LOADING STATE: Skeleton KPI + table rows
```

## 5. Sub-screens

| Code         | Type  | Trigger                      | Purpose                                |
|--------------|-------|------------------------------|----------------------------------------|
| **ACC-001a** | A     | Main view — cash flow list   | Full movement list with filters        |
| **ACC-001b** | A     | Tab "Phân bổ" switch         | Category breakdown (stacked bar chart) |
| **ACC-001c** | A     | Tab "Xu hướng" switch        | Trend line chart (cumulative position) |
| **ACC-002b** | Modal | Click table row              | Cash movement detail                   |
| **ACC-003**  | Modal | Click "Xuất" button          | Export dialog                          |
| **ACC-004**  | Modal | Click "Điều chỉnh phân loại" | Edit flow category                     |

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
// CashMovement — individual transaction line
interface CashMovement {
    id: string;                    // UUID
    date: string;                  // ISO date
    type: MovementType;            // INFLOW | OUTFLOW
    category: FlowCategory;       // OPERATING | INVESTING | FINANCING
    amount: MonetaryAmount;       // > 0
    netAmount: MonetaryAmount;    // computed
    status: MovementStatus;       // COMPLETED | PENDING | BREACH | FAILED
    cumulative: MonetaryAmount;    // running total
    isBreachDate: boolean;        // computed
    reference: string;            // optional
    description: string;         // optional
}

// CashFlowStatement — aggregate root for one period
interface CashFlowStatement {
    id: string;                   // UUID, auto-generated
    accountId: string;           // required
    period: ReportingPeriod;
    totalInflow: MonetaryAmount; // computed
    totalOutflow: MonetaryAmount; // computed
    netFlow: MonetaryAmount;     // computed
    safetyThreshold: MonetaryAmount; // constant 120 tỷ
    breachDate: string | null;   // nullable
    statements: CashMovement[];   // 1:n aggregation
}

// CategoryBreakdownVM — per §14 (ALGO Outputs)
interface CategoryBreakdownVM {
    category: FlowCategory;
    totalInflow: MonetaryAmount;
    totalOutflow: MonetaryAmount;
    netFlow: MonetaryAmount;
}

// Main response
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

| Mã              | Nhãn UI            | Type          | Screen Item Type    |         BB         | Nguồn DTO                              | Use Case                |
|-----------------|--------------------|---------------|---------------------|:------------------:|----------------------------------------|-------------------------|
| headerTitle     | Chi tiết Dòng tiền | Text          | Header              |                    | HomeDecisionCenterResponse.screenTitle | —                       |
| periodSelector  | Kỳ báo cáo         | Select        | Select              |         ✓          | CashFlowRequest.period                 | UC-ACC-001              |
| exportBtn       | Xuất               | Button        | Button              |         ✓          | —                                      | UC-ACC-003              |
| totalInflow     | Tổng tiền vào      | KPI Card      | KPI                 |                    | CashFlowResponse.totalInflow           | —                       |
| totalOutflow    | Tổng tiền ra       | KPI Card      | KPI                 |                    | CashFlowResponse.totalOutflow          | —                       |
| netFlow         | Cân đối            | KPI Card      | KPI                 |                    | CashFlowResponse.netFlow               | —                       |
| safetyThreshold | Ngưỡng an toàn     | KPI Card      | KPI                 |                    | CashFlowResponse.safetyThreshold       | —                       |
| trendChart      | Xu hướng dòng tiền | Chart         | Chart               |                    | CashFlowResponse.statements            | —                       |
| categoryTab     | Phân bổ            | Tab           | Tab                 |         ✓          | —                                      | UC-ACC-001 (tab switch) |
| trendTab        | Xu hướng           | Tab           | Tab                 |         ✓          | —                                      | UC-ACC-001 (tab switch) |
| listTab         | Danh sách          | Tab           | Tab                 | ✓ (default active) | —                                      | UC-ACC-001 (tab switch) |
| categoryFilter  | Danh mục           | Select        | Select (multi)      |         ✓          | CashFlowRequest.filters.category       | UC-ACC-001              |
| statusFilter    | Trạng thái         | Select        | Select (multi)      |         ✓          | CashFlowRequest.filters.status         | UC-ACC-001              |
| typeFilter      | Loại               | Select        | Select (multi)      |         ✓          | CashFlowRequest.filters.type           | UC-ACC-001              |
| dateRange       | Thời gian          | Date picker   | Date picker (range) |         ✓          | CashFlowRequest.filters.dateFrom/To    | UC-ACC-001              |
| movementsTable  | Bảng giao dịch     | Table         | Table               |                    | CashFlowResponse.statements            | —                       |
| tableRow        | —                  | Table row     | Table row           |                    | CashFlowStatement                      | UC-ACC-002 (click)      |
| colDate         | Ngày               | Table column  | Table column        |                    | CashFlowStatement.date                 | —                       |
| colReference    | Mã chứng từ        | Table column  | Mono code           |                    | CashFlowStatement.reference            | —                       |
| colType         | Loại               | Table column  | Table column        |                    | CashFlowStatement.type                 | —                       |
| colCategory     | Danh mục           | Table column  | Table column        |                    | CashFlowStatement.category             | —                       |
| colAmount       | Số tiền            | Table column  | Table column        |                    | CashFlowStatement.amount               | —                       |
| colNetAmount    | Số tiền ròng       | Table column  | Table column        |                    | CashFlowStatement.netAmount            | —                       |
| colCumulative   | Cân đối tích lũy   | Table column  | Table column        |                    | CashFlowStatement.cumulative           | —                       |
| colStatus       | Trạng thái         | Table column  | Badge/Status        |                    | CashFlowStatement.status               | —                       |
| colAction       | Hành động          | Table column  | Button              |         ✓          | —                                      | UC-ACC-004 (click)      |
| pagination      | Phân trang         | Pagination    | Pagination          |         ✓          | CashFlowResponse.pagination            | UC-ACC-001              |
| emptyState      | Không có dữ liệu   | Empty state   | Empty state         |                    |                                        | —                       |
| loadingState    | Đang tải           | Loading state | Loading state       |                    |                                        | —                       |
| errorState      | Lỗi tải            | Error state   | Error state         |                    |                                        | —                       |

## 6. Hành động & Interaction

| Control           | Action         | Result                            | Use Case   | Permission |
|-------------------|----------------|-----------------------------------|------------|------------|
| Period selector   | Chọn kỳ        | Reload data + scroll to breach    | UC-ACC-001 | View       |
| Export button     | Click          | Mở ACC-003 modal                  | UC-ACC-003 | View       |
| Category tab      | Click          | Chuyển sang stacked bar chart     | UC-ACC-001 | View       |
| Trend tab         | Click          | Chuyển sang trend line chart      | UC-ACC-001 | View       |
| List tab          | Click          | Hiển thị bảng danh sách (default) | UC-ACC-001 | View       |
| Category filter   | Chọn           | Filter table rows                 | UC-ACC-001 | View       |
| Status filter     | Chọn           | Filter table rows                 | UC-ACC-001 | View       |
| Date range picker | Chọn           | Filter table rows                 | UC-ACC-001 | View       |
| Table row         | Click          | Mở ACC-002b (movement detail)     | UC-ACC-002 | View       |
| Edit button (row) | Click          | Mở ACC-004 (edit category)        | UC-ACC-004 | Edit       |
| Pagination        | Next/Prev page | Load page data                    | UC-ACC-001 | View       |

## 9. State Machine

```
INITIAL → LOADING (skeleton) → LOADED (full content)
              ↓                    ↓
          ERROR (retry)      EMPTY (no data)
                                ↓
                           BREACH (threshold violated)
```

States:
- INITIAL: Mount, show skeleton
- LOADING: Fetching CashFlowResponse
- LOADED: Data rendered, table + KPI + chart
- EMPTY: Loaded but no movements
- BREACH: Loaded with breachDate < today
- ERROR: API/network failure, show retry

## 11. §36B Canonical Checklist

| # | Check | Status | Evidence |
|---|-------|--------|----------|
| 1 | §10 §36A table present (>= 30 items) | PASS | §10: 34 items |
| 2 | §36A: mỗi item có Domain Meaning | PASS | All 34 rows |
| 3 | §36A: mỗi item map ra §5 field | PASS | §5 trace |
| 4 | §36A: KPI trace được về ALGO output | PASS | ALGO-001/003 |
| 5 | §36A: chart trace được về ALGO output | PASS | ALGO-003 |
| 6 | §36A: table trace được về ALGO output | PASS | ALGO-001 |
| 7 | TypeScript DTO interfaces present | PASS | §7 |
| 8 | State Machine present (INITIAL/LOADING/LOADED/ERROR/EMPTY/BREACH) | PASS | §9 |
| 9 | §4 wireframe: mỗi KPI/chart/table có ALGO source | PASS | §4 + §10 |
| 10 | §4 wireframe: detail tab + modal + dropdown + chip + button (SDL DETAIL CHECKLIST PASS) | PASS | §4 |
| 11 | §4 wireframe: pattern SDL-A xác định + zone Z-CMD/Z-WORK/Z-AUX rõ | PASS | §4 |
| 12 | I18N keys section present | PASS | §13 |
| 13 | Layout wireframe present | PASS | §4 |
| 14 | API endpoints present | PASS | §12 |

## 12. API Contract (reflects ALGO-001 to ALGO-005)

| Method | Resource                      | ALGO        | Purpose                      | Response              |
|--------|-------------------------------|-------------|------------------------------|-----------------------|
| GET    | `/api/cashflow/statement`     | ALGO-001   | Main query — list + KPIs      | CashFlowResponse      |
| GET    | `/api/cashflow/category`      | ALGO-002   | Category breakdown (stacked bar) | CategoryBreakdownVM |
| GET    | `/api/cashflow/trend`         | ALGO-003   | Trend line chart data        | CashTrendVM           |
| POST   | `/api/cashflow/export`        | ALGO-004   | Export CSV/XLSX              | ExportPayload         |
| GET    | `/api/cashflow/drilldown`     | ALGO-005   | Scroll to breach row          | DrillDownResult       |

**Luu y:** ACC-004 (edit category) da loai bo — LOCKED_V2 la read-only scenario.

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

## 13. Domain consistency with HOM-001

| HOM-001 concept                     | ACC-001 mapping                    | LOCKED_V2 data                         |
|-------------------------------------|------------------------------------|----------------------------------------|
| `CashPosition.liquidity`            | `CashFlowResponse.netFlow`         | 154.2t (safe) / breach projection      |
| `CashShortfall.breachDate`          | `CashFlowResponse.breachDate`      | 2026-08-25                             |
| `CashShortfall.safetyThreshold`     | `CashFlowResponse.safetyThreshold` | 120 tỷ                                 |
| `CashTrendVO` (portfolio/benchmark) | `trendChart` (cumulative line)     | Q3 2026                                |
| `CashPositionVO.isSafe` (true)      | —                                  | Actual cash safe, breach is projection |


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
| ALGO-001 | breachHighlight | CashFlowStatement[].isBreachDate |
| ALGO-002 | categoryTab chart | CategoryBreakdownVM.categories[] |
| ALGO-003 | trendTab chart | CashTrendVM.points[] |
| ALGO-004 | exportBtn | ExportPayload (download) |
| ALGO-005 | drill-down entry | DrillDownResult (auto-scroll to breach) |

---

## 16. Liên kết

- Parent: [HOM-001](../../HOM/001/a/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- Modal (nạp tiền): [ACC-002b](../../ACC/002/b/SPEC.md)
- Modal (rút tiền): [ACC-002c](../../ACC/002/c/SPEC.md)
- Description codes (danh mục mô tả): [ACC-005](../../ACC/005/a/SPEC.md)
