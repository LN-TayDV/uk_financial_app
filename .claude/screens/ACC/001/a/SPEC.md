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

## 4. Bố cục (wireframe — A screen)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Chi tiết Dòng tiền" + [Period selector] [Xuất]       │
├─────────────────────────────────────────────────────────────────┤
│ KPI Bar (4 cards, 1/4 width)                                    │
│ ┌──────────┐ ┌──────────┐ ┌──────────┐ ┌──────────┐           │
│ │ Tiền vào │ │ Tiền ra  │ │ Cân đối  │ │ Ngưỡng   │          │
│ │ 127.5 tỷ │ │ 89.0 tỷ  │ │ 38.5 tỷ  │ │ 120 tỷ   │          │
│ └──────────┘ └──────────┘ └──────────┘ └──────────┘           │
├─────────────────────────────────────────────────────────────────┤
│ Chart: Cash Flow Trend (ECharts)                               │
│ Cumulative cash position over selected period                  │
├─────────────────────────────────────────────────────────────────┤
│ Table: Cash Flow Movements                                     │
│ └─ Filters: [Category] [Status] [Time range]                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày    │ Loại      │ Danh mục  │ Số tiền  │ Trạng thái   ││
│ │ 2026-...│ Tiền vào  │ Hoạt động │ 45.0 tỷ  │ Hoàn thành   ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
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

```typescript
interface CashFlowResponse {
    accountId: string;
    period: ReportingPeriod;
    totalInflow: MonetaryAmount;      // sum of INFLOW
    totalOutflow: MonetaryAmount;     // sum of OUTFLOW
    netFlow: MonetaryAmount;          // inflow - outflow
    safetyThreshold: MonetaryAmount;  // 120 tỷ
    breachDate: string | null;        // 2026-08-25 from LOCKED_V2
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
| colType         | Loại               | Table column  | Table column        |                    | CashFlowStatement.type                 | —                       |
| colCategory     | Danh mục           | Table column  | Table column        |                    | CashFlowStatement.category             | —                       |
| colAmount       | Số tiền            | Table column  | Table column        |                    | CashFlowStatement.amount               | —                       |
| colStatus       | Trạng thái         | Table column  | Badge/Status        |                    | CashFlowStatement.status               | —                       |
| colAction       | Hành động          | Table column  | Button              |         ✓          | —                                      | UC-ACC-004 (click)      |
| pagination      | Phân trang         | Pagination    | Pagination          |         ✓          | CashFlowResponse.pagination            | UC-ACC-001              |
| emptyState      | Không có dữ liệu   | Empty state   | Empty state         |                    |                                        | —                       |
| loadingState    | Đang tải           | Loading state | Loading state       |                    |                                        | —                       |
| errorState      | Lỗi tải            | Error state   | Error state         |                    |                                        | —                       |

## 9. Hành động & Interaction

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

## 10. State Machine

```
INITIAL → LOADING (skeleton) → LOADED (full content)
                    ↓
                ERROR (message + retry button)
```

## 11. i18n Keys

All text rendered via `i18n.getText('ACC001_N')`. Keys defined in:

- `i18n/vi.json`
- `i18n/en.json`

## 12. API Contract

| Method | Resource                                | Purpose             | Response            |
|--------|-----------------------------------------|---------------------|---------------------|
| GET    | `/api/cashflow/statement`               | Main query ACC-001a | CashFlowResponse    |
| GET    | `/api/cashflow/category-breakdown`      | ACC-001b tab        | CategoryBreakdown[] |
| GET    | `/api/cashflow/trend`                   | ACC-001c tab        | CashTrendPoint[]    |
| POST   | `/api/cashflow/export`                  | ACC-003             | ExportPayload       |
| PATCH  | `/api/cashflow/movements/{id}/category` | ACC-004             | void                |

## 13. Domain consistency with HOM-001

| HOM-001 concept                     | ACC-001 mapping                    | LOCKED_V2 data                         |
|-------------------------------------|------------------------------------|----------------------------------------|
| `CashPosition.liquidity`            | `CashFlowResponse.netFlow`         | 154.2t (safe) / breach projection      |
| `CashShortfall.breachDate`          | `CashFlowResponse.breachDate`      | 2026-08-25                             |
| `CashShortfall.safetyThreshold`     | `CashFlowResponse.safetyThreshold` | 120 tỷ                                 |
| `CashTrendVO` (portfolio/benchmark) | `trendChart` (cumulative line)     | Q3 2026                                |
| `CashPositionVO.isSafe` (true)      | —                                  | Actual cash safe, breach is projection |
