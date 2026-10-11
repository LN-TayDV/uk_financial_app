# PFL-002 — Chi tiết danh mục đầu tư

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | PFL                          |
| **Parent**   | [PFL-001a](../001/a/SPEC.md) |
| **Menu**     | Portfolio → Chi tiết         |
| **Priority** | P0                           |
| **Độ chín**  | B                            |
| **Screen Type** | S2 — Detail + Tabs         |
| **Pattern**   | SDL-A rút gọn / T2 (Detail + Tabs) |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết một danh mục đầu tư — KPI strip (NAV, P&L, performance), positions, transactions, allocation. Cho phép tạo/sửa position và xem lịch sử giao dịch.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem KPI hiệu suất, positions, transactions, và allocation của danh mục**, để **quản lý và đánh giá danh mục**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện          | Đến tiếp |
|-----------|--------------------|----------|
| PFL-001   | Click vào danh mục | PFL-002  |
| Deep-link | `/portfolios/:id`  | PFL-002  |

## 4. Bố cục (wireframe — SDL-A rút gọn: Tabbed Detail + KPI Strip)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2** — Detail-centric: Z-CMD [NAV] + context + [PRI Sửa]/[DES Xóa], Z-SUB KPI strip, Z-WORK tab bar + tab panels. Detail tách từ master PFL-001. Phù hợp vì task = xem chi tiết 1 danh mục với 4 facet (Tổng quan/Vị thế/Giao dịch/Phân bổ), không có master list bên trong.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-A rút gọn (Master-detail, detail half)
- **Type**: T2 (Detail + Tabs)
- **Primary Task**: Xem chi tiết danh mục: KPI NAV/P&L (BC-14) + performance (BC-15) + positions + transactions + allocation; [PRI Sửa] (PFL-002b), [DES Xóa] (UC-PFL-005)
- **Why this pattern**: Detail screen của cặp master-detail SDL-A (master = PFL-001). Tab bar 4 facet trong Z-WORK (R07). KPI strip ở Z-SUB (R08). [PRI]/[DES] actions ở Z-CMD (R19-R24).

### 4.2 Zone Allocation (full-screen)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | [NAV ←] "Tên danh mục" [PRI Sửa] [DES Xóa] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [%] | R08 |
| Z-WORK | Center | Tab bar (Tổng quan/Vị thế/Giao dịch/Phân bổ) + tab panels | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────┐
│ [NAV ←] "Danh mục chính"                    [PRI Sửa] [DES Xóa] │
├─ Z-SUB ─────────────────────────────────────────────────────┤
│ [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [%]                     │
├─ Z-WORK ─────────────────────────────────────────────────────┤
│ [Tổng quan] [Vị thế] [Giao dịch] [Phân bổ]        ← tab bar  │
│ ┌─ TAB: TỔNG QUAN (default) ────────────────────────────┐ │
│ │ [Total Return] [YTD] [1Y] [3Y CAGR] [Alpha] [Beta] [Sharpe] │ │
│ │ Line chart: Portfolio value over time vs Benchmark (VN-Index) │ │
│ │ Period: [1W] [1M] [3M] [6M] [1Y] [3Y] [All]               │ │
│ │ Recent Activity: Ngày │ Loại │ Mã │ SL │ Giá │ Trạng thái │ │
│ └──────────────────────────────────────────────────────────────┘ │
│ Tab Vị thế → PFL-002c (positions table + [PRI + Thêm Position])   │
│ Tab Giao dịch → PFL-002d (transactions table + type filter)       │
│ Tab Phân bổ: [Pie ▼] [Bar] + table (Category │ Current % │ Target % │ Drift │ Value │ Count) │
└────────────────────────────────────────────────────────────────────┘
```

**Tab structure (4 tabs, default = Tổng quan):**

| Tab | Content | Child Screen | DTO |
|-----|---------|--------------|-----|
| Tổng quan (default) | Performance KPIs (BC-15) + value chart vs VN-Index + recent activity | inline (PFL-002a) | `PerformanceMetricsDTO`, `TransactionDTO[]` (recent) |
| Vị thế | Positions table + [PRI + Thêm Position] + row actions [Sửa]/[Xóa] | PFL-002c | `PositionDTO[]` |
| Giao dịch | Transactions table + type filter (All/Mua/Bán/Cổ tức/Phí) | PFL-002d | `TransactionDTO[]` |
| Phân bổ | Pie/Bar chart + target vs actual allocation table (drift) | inline (PFL-002a) | `AllocationDTO` |

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| backBtn | Z-CMD | [NAV] | — | S | always |
| portfolioContext | Z-CMD | display | — | M | LOADED |
| editBtn | Z-CMD | [PRI] | — | M | LOADED, Edit right (UC-PFL-003) |
| deleteBtn | Z-CMD | [DES] | — | M | LOADED, Edit right (UC-PFL-005) |
| kpiTotalValue | Z-SUB | KPI card money | — | M | LOADED |
| kpiTotalGainLoss | Z-SUB | KPI card signed money | — | M | LOADED |
| kpiTotalReturn | Z-SUB | KPI card percentage | — | M | LOADED |
| kpiTotalReturnPercent | Z-SUB | KPI card percentage | — | M | LOADED |
| tabBar | Z-WORK | [Tabs] | — | M | always |
| tabTongQuan | Z-WORK | tab panel | — | XL | LOADED (default) |
| tabViThe | Z-WORK | tab panel | — | XL | LOADED (PFL-002c) |
| tabGiaoDich | Z-WORK | tab panel | — | XL | LOADED (PFL-002d) |
| tabPhanBo | Z-WORK | tab panel | — | XL | LOADED (inline) |
| perfKpiGroup | Z-WORK | KPI group | — | L | LOADED (Tổng quan) |
| valueChart | Z-WORK | line chart | — | XL | LOADED (Tổng quan) |
| periodSelector | Z-WORK | button group | — | M | LOADED (Tổng quan) |
| recentActivityTable | Z-WORK | table | — | L | LOADED (Tổng quan) |
| addPositionBtn | Z-WORK | [PRI +] | — | M | LOADED (Vị thế tab), Edit right (UC-PFL-006) |
| positionsTable | Z-WORK | table | — | XL | LOADED (Vị thế tab) |
| positionRowActions | Z-WORK | [Sửa]/[Xóa] row actions | — | M | LOADED (Vị thế tab), Edit right |
| transactionFilter | Z-WORK | [▾] select | — | S | LOADED (Giao dịch tab) |
| transactionsTable | Z-WORK | table | — | XL | LOADED (Giao dịch tab) |
| allocationChartToggle | Z-WORK | [Pie]/[Bar] toggle | — | S | LOADED (Phân bổ tab) |
| allocationChart | Z-WORK | pie/bar chart | — | L | LOADED (Phân bổ tab) |
| allocationTable | Z-WORK | table | — | L | LOADED (Phân bổ tab) |
| loadingSkeleton | Z-SUB/Z-WORK | skeleton | — | — | LOADING |
| emptyState | Z-WORK | empty | — | — | EMPTY_TAB |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| backBtn | click | navigate | — | PFL-001 | — |
| editBtn | click | open modal | UC-PFL-003 | MODAL (PFL-002b, mode=EDIT) | — |
| deleteBtn | click | confirm + delete | UC-PFL-005 | CONFIRMING → DELETING → PFL-001 | delete confirm / error toast |
| tabBar | click | switch tab | — | LOADING (tab) → LOADED | — |
| periodSelector | click | refetch performance | GET /api/portfolios/:id/performance?period= | LOADING → LOADED | — |
| addPositionBtn | click | open modal | UC-PFL-006 | MODAL (position modal, mode=CREATE) | — |
| positionRowActions [Sửa] | click | open modal | UC-PFL-007 | MODAL (position modal, mode=EDIT) | — |
| positionRowActions [Xóa] | click | confirm + delete | UC-PFL-008 | CONFIRMING → DELETING → LOADED | delete confirm / error toast |
| transactionFilter | change | filter list | GET /api/portfolios/:id/transactions?type= | LOADING → LOADED | — |
| allocationChartToggle | click | switch chart type | — | LOADED | — |
| retryBtn | click | refetch failed tab | per-tab GET | LOADING | — |

### 4.6 Exceptions

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Header: Back Button | ALGO-PFL-001 | Navigate to PFL-001 |
| Header: Edit Button | ALGO-PFL-002 | `UC-PFL-003` (open PFL-002b) |
| Header: Delete Button | ALGO-PFL-002 | `DELETE /api/portfolios/:id` |
| KPI: Tổng NAV | ALGO-PFL-003 | `PortfolioDetailDTO.totalValue` (BC-14) |
| KPI: Lãi/Lỗ | ALGO-PFL-003 | `PortfolioDetailDTO.totalGainLoss` (BC-14) |
| KPI: Tổng lợi nhuận | ALGO-PFL-004 | `PerformanceMetricsDTO.totalReturn` (BC-15) |
| KPI: % Lợi nhuận | ALGO-PFL-004 | `PerformanceMetricsDTO.totalReturnPercent` (BC-15) |
| Performance KPIs (Tab Tổng quan) | ALGO-PFL-004 | `PerformanceMetricsDTO` (all fields) |
| Portfolio Value Chart | ALGO-PFL-004 | `PerformanceMetricsDTO` (time-series) |
| Period Buttons | ALGO-PFL-004 | `PerformanceRequest.period` |
| Recent Activity Table | ALGO-PFL-005 | `TransactionDTO[]` (recent) |
| Tab: Vị thế - Add Position | ALGO-PFL-006 | `UC-PFL-006` (open Position Modal) |
| Tab: Vị thế - Positions Table | ALGO-PFL-007 | `PositionDTO[]` |
| Tab: Vị thế - Position Actions | ALGO-PFL-006 | `UC-PFL-007` (Edit), `UC-PFL-008` (Delete) |
| Tab: Giao dịch - Filter | ALGO-PFL-005 | `TransactionFilters.type` |
| Tab: Giao dịch - Transactions Table | ALGO-PFL-005 | `TransactionDTO[]` |
| Tab: Phân bổ - Pie/Bar Chart | ALGO-PFL-008 | `AllocationDTO.bySector[]` / `byAssetClass[]` |
| Tab: Phân bổ - Allocation Table | ALGO-PFL-008 | `AllocationDTO.bySector[]` (with drift) |
| Portfolio Detail Load | ALGO-PFL-003 | `GET /api/portfolios/:id` → `PortfolioDetailDTO` |
| Positions Load | ALGO-PFL-007 | `GET /api/portfolios/:id/positions` → `PositionDTO[]` |
| Transactions Load | ALGO-PFL-005 | `GET /api/portfolios/:id/transactions` → `TransactionDTO[]` |
| Performance Load | ALGO-PFL-004 | `GET /api/portfolios/:id/performance` → `PerformanceMetricsDTO` |

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Header: Back Button | ALGO-PFL-001 | Navigate to PFL-001 |
| Header: Edit Button | ALGO-PFL-002 | `UC-PFL-003` (open PFL-002b) |
| Header: Delete Button | ALGO-PFL-002 | `DELETE /api/portfolios/:id` |
| KPI: Tổng NAV | ALGO-PFL-003 | `PortfolioDetailDTO.totalValue` (BC-14) |
| KPI: Lãi/Lỗ | ALGO-PFL-003 | `PortfolioDetailDTO.totalGainLoss` (BC-14) |
| KPI: Tổng lợi nhuận | ALGO-PFL-004 | `PerformanceMetricsDTO.totalReturn` (BC-15) |
| KPI: % Lợi nhuận | ALGO-PFL-004 | `PerformanceMetricsDTO.totalReturnPercent` (BC-15) |
| Performance KPIs (Tab Tổng quan) | ALGO-PFL-004 | `PerformanceMetricsDTO` (all fields) |
| Portfolio Value Chart | ALGO-PFL-004 | `PerformanceMetricsDTO` (time-series) |
| Period Buttons | ALGO-PFL-004 | `PerformanceRequest.period` |
| Recent Activity Table | ALGO-PFL-005 | `TransactionDTO[]` (recent) |
| Tab: Vị thế - Add Position | ALGO-PFL-006 | `UC-PFL-006` (open Position Modal) |
| Tab: Vị thế - Positions Table | ALGO-PFL-007 | `PositionDTO[]` |
| Tab: Vị thế - Position Actions | ALGO-PFL-006 | `UC-PFL-007` (Edit), `UC-PFL-008` (Delete) |
| Tab: Giao dịch - Filter | ALGO-PFL-005 | `TransactionFilters.type` |
| Tab: Giao dịch - Transactions Table | ALGO-PFL-005 | `TransactionDTO[]` |
| Tab: Phân bổ - Pie/Bar Chart | ALGO-PFL-008 | `AllocationDTO.bySector[]` / `byAssetClass[]` |
| Tab: Phân bổ - Allocation Table | ALGO-PFL-008 | `AllocationDTO.bySector[]` (with drift) |
| Portfolio Detail Load | ALGO-PFL-003 | `GET /api/portfolios/:id` → `PortfolioDetailDTO` |
| Positions Load | ALGO-PFL-007 | `GET /api/portfolios/:id/positions` → `PositionDTO[]` |
| Transactions Load | ALGO-PFL-005 | `GET /api/portfolios/:id/transactions` → `TransactionDTO[]` |
| Performance Load | ALGO-PFL-004 | `GET /api/portfolios/:id/performance` → `PerformanceMetricsDTO` |


## 5. Trường & control

| Mã                   | Nhãn VN         | Kiểu       | BB | Nguồn / Damodaran Ref     |
|----------------------|------------------|------------|:--:|---------------------------|
| `portfolioId`        | Portfolio ID     | UUID       | ✓  | URL param                  |
| `name`              | Tên danh mục    | Text       |    | Portfolio.name             |
| `currency`          | Tiền tệ         | Enum       |    | VND / USD                 |
| `totalValue`        | Tổng NAV        | Money      |    | Portfolio NAV — BC-14     |
| `totalGainLoss`     | Lãi/Lỗ          | Money      |    | Unrealized — BC-14        |
| `totalGainLossPercent` | %              | Percentage |    | Unrealized % — BC-14      |
| `positions[]`      | Positions         | Table      |    | API                       |
| `transactions[]`    | Transactions      | Table      |    | API                       |
| `performance`       | Performance KPIs  | Object     |    | PerformanceMetrics — BC-15 |

## 6. Hành động

| Nút                 | Kết quả             | Quyền | Use Case   |
|---------------------|---------------------|-------|------------|
| **Sửa**             | Mở modal PFL-002b | Edit  | UC-PFL-003 |
| **Xóa**             | Confirm + DELETE    | Edit  | UC-PFL-005 |
| **Thêm Position**   | Mở modal            | Edit  | UC-PFL-006 |
| **Edit Position**   | Mở modal            | Edit  | UC-PFL-007 |
| **Delete Position**  | Confirm + DELETE    | Edit  | UC-PFL-008 |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource                                    | DTO                          |
|--------|--------------------------------------------|------------------------------|
| GET    | `/api/portfolios/:id`                    | `PortfolioDetailDTO`         |
| PUT    | `/api/portfolios/:id`                    | `UpdatePortfolioDTO` → DTO   |
| DELETE | `/api/portfolios/:id`                    | void                         |
| GET    | `/api/portfolios/:id/positions`          | `PositionDTO[]`             |
| POST   | `/api/portfolios/:id/positions`           | `CreatePositionDTO` → DTO   |
| PUT    | `/api/portfolios/:id/positions/:pid`     | `UpdatePositionDTO` → DTO   |
| DELETE | `/api/portfolios/:id/positions/:pid`     | void                        |
| GET    | `/api/portfolios/:id/transactions`       | `TransactionDTO[]`          |
| GET    | `/api/portfolios/:id/performance`        | `PerformanceMetricsDTO`      |

### 7.1 Result DTO — `PerformanceMetricsDTO`

```typescript
interface PerformanceMetricsDTO {
    totalReturn: number;           // %
    totalReturnPercent: number;   // decimal %
    ytdReturn: number;
    ytdReturnPercent: number;
    year1Return: number;
    year1ReturnPercent: number;
    year3Cagr: number;            // CAGR 3Y %
    alpha: number;                // excess return %
    beta: number;                // portfolio beta
    sharpeRatio: number;
    maxDrawdown: number;         // %
    volatility: number;           // annual %
    asOfDate: string;            // ISO date
    benchmarkReturn?: number;     // vs VN-Index
}
```

## 8. Empty / Error

| State                 | Copy                                          | Domain Meaning |
|-----------------------|----------------------------------------------|---------------|
| Không có positions    | "Chưa có position nào. [Thêm position]"     | Position aggregate rỗng |
| Không có transactions | "Chưa có giao dịch nào."                    | Transaction aggregate rỗng |
| Lỗi                  | "Đã xảy ra lỗi khi tải dữ liệu. [Thử lại]" | API call failed |
| Loading               | Skeleton: KPI cards + tab skeleton             | State: LOADING |

## 9. State Machine

```text
INITIAL ──(mount)──► LOADING ──(4 parallel GETs OK)──► LOADED
                                                              │
                            ├─(filter/period change)──► LOADING (per-tab)
                            ├─(switch tab)──► LOADING (tab data) ──► LOADED
                            ├─(click Sửa)──► MODAL (PFL-002b)
                            ├─(click Xóa)──► CONFIRMING ──(confirm)──► DELETING ──► PFL-001
                            ├─(click Thêm Position)──► MODAL (position modal)
                            └─(tab has no data)──► EMPTY_TAB
LOADING ──(any GET fail)──► ERROR (per failed tab) ──(retry)──► LOADING
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton KPI + tab skeleton |
| `LOADING` | 4 parallel API calls in-flight | Skeleton KPI + active tab skeleton |
| `LOADED` | All 4 APIs success | Full content, all tabs accessible |
| `EMPTY_TAB` | Tab has no data | Contextual empty state per tab |
| `ERROR` | Any API failure | Error banner + [Thử lại] per failed tab |
| `MODAL` | Click Sửa / Thêm Position | PFL-002b / position modal open |
| `CONFIRMING` | Click Xóa | Delete confirm dialog |
| `DELETING` | Confirm delete | DELETE /api/portfolios/:id in-flight → navigate PFL-001 |

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | Header Back Button | Button | Navigate Parent | — | — | UC-PFL-002 | LOADED |
| 2 | Header Edit Button | Button | Edit Portfolio | — | — | UC-PFL-003 | LOADED |
| 3 | Header Delete Button | Button | Delete Portfolio | — | — | UC-PFL-005 | LOADED |
| 4 | KPI: Tổng NAV | KPI | Portfolio NAV | PortfolioDetailDTO.totalValue | — | — | LOADED |
| 5 | KPI: Lãi/Lỗ | KPI | Unrealized Gain | PortfolioDetailDTO.totalGainLoss | — | — | LOADED |
| 6 | KPI: Tổng lợi nhuận | KPI | Total Return | PerformanceMetricsDTO.totalReturn | — | — | LOADED |
| 7 | KPI: % Lợi nhuận | KPI | Total Return % | PerformanceMetricsDTO.totalReturnPercent | — | — | LOADED |
| 8 | Tab: Tổng quan | Tab | Overview Facet | — | — | UC-PFL-002 | LOADED |
| 9 | Tab: Vị thế | Tab | Positions Facet | — | — | UC-PFL-002 | LOADED |
| 10 | Tab: Giao dịch | Tab | Transactions Facet | — | — | UC-PFL-002 | LOADED |
| 11 | Tab: Phân bổ | Tab | Allocation Facet | — | — | UC-PFL-002 | LOADED |
| 12 | Perf KPI: Total Return | KPI | BC-15 Performance | PerformanceMetricsDTO.totalReturn | — | — | LOADED |
| 13 | Perf KPI: YTD | KPI | BC-15 Performance | PerformanceMetricsDTO.ytdReturn | — | — | LOADED |
| 14 | Perf KPI: 1Y | KPI | BC-15 Performance | PerformanceMetricsDTO.year1Return | — | — | LOADED |
| 15 | Perf KPI: 3Y CAGR | KPI | BC-15 Performance | PerformanceMetricsDTO.year3Cagr | — | — | LOADED |
| 16 | Perf KPI: Alpha | KPI | BC-15 Performance | PerformanceMetricsDTO.alpha | — | — | LOADED |
| 17 | Perf KPI: Beta | KPI | BC-15 Performance | PerformanceMetricsDTO.beta | — | — | LOADED |
| 18 | Perf KPI: Sharpe | KPI | BC-15 Performance | PerformanceMetricsDTO.sharpeRatio | — | — | LOADED |
| 19 | Perf KPI: Max DD | KPI | BC-15 Performance | PerformanceMetricsDTO.maxDrawdown | — | — | LOADED |
| 20 | Perf KPI: Volatility | KPI | BC-15 Performance | PerformanceMetricsDTO.volatility | — | — | LOADED |
| 21 | Portfolio Value Chart | Chart | BC-15 Time-series | PerformanceMetricsDTO (series) | — | — | LOADED |
| 22 | Period Selector | Button Group | Period Filter | PerformanceRequest.period | — | UC-PFL-002 | LOADED |
| 23 | Recent Activity Table | Table | Recent Transactions | TransactionDTO[] (recent) | — | — | LOADED |
| 24 | Add Position Button | Button | Create Position | — | — | UC-PFL-006 | LOADED |
| 25 | Positions Table | Table | Position List | PositionDTO[] | — | UC-PFL-006 | LOADED |
| 26 | Position Row Actions | Button | Edit/Delete Position | — | — | UC-PFL-007/008 | LOADED |
| 27 | Transaction Filter | Select | Transaction Filter | TransactionFilters.type | — | UC-PFL-002 | LOADED |
| 28 | Transactions Table | Table | Transaction List | TransactionDTO[] | — | — | LOADED |
| 29 | Allocation Chart Toggle | Button | Chart Type | — | — | UC-PFL-002 | LOADED |
| 30 | Allocation Chart | Chart | Sector/Asset Class | AllocationDTO.bySector[] | — | — | LOADED |
| 31 | Allocation Table | Table | Target vs Actual | AllocationDTO.bySector[] (drift) | — | — | LOADED |
| 32 | Portfolio Detail API | API Call | Portfolio Entity | GET /api/portfolios/:id | — | UC-PFL-002 | LOADING |
| 33 | Positions API | API Call | Position Aggregate | GET /api/portfolios/:id/positions | — | UC-PFL-002 | LOADING |
| 34 | Transactions API | API Call | Transaction Aggregate | GET /api/portfolios/:id/transactions | — | UC-PFL-002 | LOADING |
| 35 | Performance API | API Call | Performance Metrics | GET /api/portfolios/:id/performance | — | UC-PFL-002 | LOADING |
| 36 | Loading Skeleton | Skeleton | Loading State | — | — | — | LOADING |
| 37 | Empty State (Tab) | Display | No Data | totalItems === 0 | — | — | EMPTY_TAB |
| 38 | Error State | Display | API Error | — | — | — | ERROR |
| 39 | Retry Button | Button | Retry Fetch | — | — | UC-PFL-002 | ERROR |
| 40 | Currency Display | Display | VND/USD | PortfolioDetailDTO.currency | — | — | LOADED |
| 41 | Formatters (Money/%) | Formatter | Display Format | DTO fields | — | LOADED |

**Total: 41 items. Status: PASS (≥10).**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 41 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to PortfolioDetailDTO/PerformanceMetricsDTO/PositionDTO/TransactionDTO/AllocationDTO or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL-002/003/005/006/007/008 on command items |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 PerformanceMetricsDTO |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 23 keys `PFL002A_N` |
| 13 | §14 Liên kết (back links) | PASS | §14: PFL-001a, PFL-002b/c/d |
| 14 | §36B checklist itself present | PASS | This section |

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| PFL | Portfolio NAV | NAV = Σ(qty × price) | Damodaran BC-14 (Portfolio Performance) | KPI totalValue |
| PFL | Unrealized Gain/Loss | GainLoss = NAV − CostBasis | Damodaran BC-14 | KPI totalGainLoss |
| PFL | Total Return | (End NAV − Begin NAV − Dividends) / Begin NAV | Damodaran BC-15 (Performance Analytics) | Perf KPI totalReturn |
| PFL | YTD Return | (Current NAV − Year-start NAV) / Year-start NAV | Damodaran BC-15 | Perf KPI ytdReturn |
| PFL | 1Y Return | (Current NAV − 1Y-ago NAV) / 1Y-ago NAV | Damodaran BC-15 | Perf KPI year1Return |
| PFL | 3Y CAGR | (Current NAV / NAV_3y_ago)^(1/3) − 1 | Damodaran BC-15 / fn-formula #CAGR | Perf KPI year3Cagr |
| PFL | Alpha | Portfolio Return − (Rf + β × Market Return) | Damodaran BC-15 / fn-formula #Alpha | Perf KPI alpha |
| PFL | Beta | Cov(Portfolio, Market) / Var(Market) | Damodaran BC-15 / fn-formula #Beta | Perf KPI beta |
| PFL | Sharpe Ratio | (Portfolio Return − Rf) / Portfolio Volatility | Damodaran BC-15 / fn-formula #Sharpe | Perf KPI sharpeRatio |
| PFL | Max Drawdown | Max(Peak − Trough) / Peak | Damodaran BC-15 / fn-formula #VaR | Perf KPI maxDrawdown |
| PFL | Volatility | StdDev(daily returns) × √252 | Damodaran BC-15 / fn-formula #Volatility | Perf KPI volatility |

**Total: 11 BC mappings. Target: >= 5. Status: PASS.**

## 13. I18N Keys

| Key | Label |
|---|---|
| PFL002A_1 | Chi tiết danh mục đầu tư |
| PFL002A_2 | Tổng giá trị tài sản ròng |
| PFL002A_3 | Lãi/Lỗ |
| PFL002A_4 | Tổng lợi nhuận |
| PFL002A_5 | % Lợi nhuận |
| PFL002A_6 | Sửa |
| PFL002A_7 | Xóa |
| PFL002A_8 | Thêm vị thế đầu tư |
| PFL002A_9 | Chưa có vị thế đầu tư nào |
| PFL002A_10 | Thêm vị thế đầu tư |
| PFL002A_11 | Chưa có giao dịch nào |
| PFL002A_12 | Đã xảy ra lỗi khi tải dữ liệu |
| PFL002A_13 | Thử lại |
| PFL002A_14 | Tổng quan |
| PFL002A_15 | Vị thế đầu tư |
| PFL002A_16 | Giao dịch |
| PFL002A_17 | Phân bổ tài sản |
| PFL002A_18 | Số lượng |
| PFL002A_19 | Giá mua trung bình |
| PFL002A_20 | Tổng giá trị |
| PFL002A_21 | Quay lại |
| PFL002A_22 | Đang tải... |
| PFL002A_23 | Tên danh mục |

**§13 total: 23 keys. Format: `{BC}_{N}`. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của PFL-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `PFL002_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
- Edit Modal: [PFL-002b](../b/SPEC.md)
- Positions Tab: [PFL-002c](../c/SPEC.md)
- Transactions Tab: [PFL-002d](../d/SPEC.md)
- Domain: [domain/design.md](../../../domain/design.md)
- Entity: [entity/design.md](../../../entity/design.md)
- Damodaran BC-14: Portfolio NAV — `fn-formula.md` #PORTFOLIO_NAV
- Damodaran BC-15: Performance Analytics — `fn-formula.md` #Alpha, #Beta, #Sharpe, #Volatility
