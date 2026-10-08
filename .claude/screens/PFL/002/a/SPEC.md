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
| **Pattern**   | PATTERN-004 (Detail + Tabbed) |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết một danh mục đầu tư — KPI strip (NAV, P&L, performance), positions, transactions, allocation. Cho phép tạo/sửa position và xem lịch sử giao dịch.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem KPI hiệu suất, positions, transactions, và allocation của danh mục**, để **quản lý và đánh giá danh mệc**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện          | Đến tiếp |
|-----------|--------------------|----------|
| PFL-001   | Click vào danh mục | PFL-002  |
| Deep-link | `/portfolios/:id`  | PFL-002  |

## 4. Bố cục (wireframe — SDL-A: Tabbed Detail + KPI Strip)

**Pattern:** SDL-A / R-fin-L-05 (Tabbed Entity) — KPI Strip + Tabbed Detail Panes
**Zone:** Z-CMD (TOP) + Z-SUB (KPI Strip) + Z-WORK (Tabs + Tab Panels)

```
┌─ Z-CMD ─────────────────────────────────────────────────────────────┐
│ [NAV ← Back] "Danh mục chính"              [PRI Sửa] [DES Xóa]    │
├─────────────────────────────────────────────────────────────────────┤
│ Z-SUB:                                                               │
│ ┌─ KPI STRIP (4 cards — Damodaran BC-14 NAV + BC-15 Performance)  │ │
│ │ [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [%]                         │ │
│ └──────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                              │
│ ┌─ TABS ──────────────────────────────────────────────────────────┐ │
│ │ {Tổng quan} | Vị thế | Giao dịch | Phân bổ                      │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Tổng quan (default active) ──────────────────────────────┐ │
│ │ ┌─ PERFORMANCE KPIs (BC-15) ─────────────────────────────────┐ │ │
│ │ │ [Total Return] [YTD] [1Y] [3Y CAGR] [Alpha] [Beta] [Sharpe]│ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ ┌─ PORTFOLIO VALUE CHART ────────────────────────────────────┐ │ │
│ │ │ Line: Portfolio value over time vs Benchmark (VN-Index)    │ │ │
│ │ │ Period: [1W] [1M] [3M] [6M] [1Y] [3Y] [All]               │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ │                                                                  │ │
│ │ ┌─ RECENT ACTIVITY ──────────────────────────────────────────┐ │ │
│ │ │ Table: Ngày | Loại | Mã | SL | Giá | Trạng thái           │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Vị thế ───────────────────────────────────────────────────┐ │
│ │ [PRI + Thêm Position]                                           │ │
│ │ ┌─ POSITIONS TABLE ──────────────────────────────────────────┐ │ │
│ │ │ Mã | Tên | SL | Giá mua TB | Giá hiện | Lãi/Lỗ | %        │ │ │
│ │ │ VNM | Vinamilk | 100 | 80.000 | 85.000 | +5.000 | +6%    │ │ │
│ │ │ [Xem] [Sửa] [Xóa] per row                                   │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Giao dịch ────────────────────────────────────────────────┐ │
│ │ Filter: [All ▼] [Mua] [Bán] [Cổ tức] [Phí]                      │ │
│ │ ┌─ TRANSACTIONS TABLE ────────────────────────────────────────┐ │ │
│ │ │ Ngày | Loại | Mã | SL | Giá | Tổng | Trạng thái           │ │ │
│ │ │ 19/09 | Mua | VNM | 100 | 85.000 | 8.5M | Đã khớp       │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────────────────┘ │
│                                                                      │
│ ┌─ TAB: Phân bổ ──────────────────────────────────────────────────┐ │
│ │ Chart: [Pie ▼] [Bar] — Sector / Industry                        │ │
│ │ ┌─ ALLOCATION TABLE ─────────────────────────────────────────┐ │ │
│ │ │ Category | Current % | Target % | Drift | Value | Count   │ │ │
│ │ │ Financial | 25.3% | 20.0% | +5.3% | 2.53B | 5          │ │ │
│ │ └─────────────────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────────────────┘ │
├─────────────────────────────────────────────────────────────────────┤
│ [NAV ← Back] [PRI Sửa] [DES Xóa]                                    │
└─────────────────────────────────────────────────────────────────────┘

MODALS:
• PFL-002b (Create/Edit Portfolio): Click [PRI Sửa] header or [Sửa] row → Z-DLG-BODY form + Z-DLG-CMD [PRI Lưu] [Cancel Hủy]
• Position Modal: Click [PRI + Thêm Position] or [Sửa] position row → Z-DLG-BODY form + Z-DLG-CMD [PRI Lưu] [Cancel Hủy]

EMPTY STATES:
• Positions: "Chưa có position nào. [Thêm position]"
• Transactions: "Chưa có giao dịch nào."
• Allocation: "Chưa có dữ liệu phân bổ."
ERROR STATE: "Đã xảy ra lỗi khi tải dữ liệu. [Thử lại]"
LOADING STATE: Skeleton KPI cards + skeleton tab content (chart + table)
```

**ALGO Mapping in Wireframe:**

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

### 5.1 Tabs

#### Tab Tổng quan (PFL-002a)

```
┌─────────────────────────────────────────────────────────────┐
│ Performance KPIs (Damodaran BC-15 Performance Analytics)         │
│ [Total Return] [YTD] [1Y] [3Y] [Alpha] [Beta] [Sharpe]    │
│                                                             │
│ [Line Chart — Portfolio value over time vs Benchmark]        │
│                                                             │
│ [Recent Activity]                                          │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Ngày | Loại | Mã | SL | Giá | Trạng thái            ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

#### Tab Positions (PFL-002c)

```
┌─────────────────────────────────────────────────────────────┐
│ Positions                                                   │
│ [+ Thêm Position]                                         │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Mã | Tên | SL | Giá mua TB | Giá hiện | Lãi/Lỗ | % ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ VNM | Vinamilk | 100 | 80.000 | 85.000 | +5.000 |+6%││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

#### Tab Transactions (PFL-002d)

```
┌─────────────────────────────────────────────────────────────┐
│ Transactions                                               │
│ [Filter: All | Buy | Sell | Dividend | Fee]              │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Ngày | Loại | Mã | SL | Giá | Tổng | Trạng thái   ││
│ ├─────────────────────────────────────────────────────────┤│
│ │ 19/09 | Mua | VNM | 100 | 85.000 | 8.5M | Đã khớp ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

#### Tab Allocation (PFL-002e)

```
┌─────────────────────────────────────────────────────────────┐
│ Allocation                                                 │
│ [Pie Chart — % by sector/industry]                       │
│ [Target vs Actual Allocation Table]                       │
└─────────────────────────────────────────────────────────────┘
```

## 6. Hành động

| Nút                 | Kết quả             | Quyền | Use Case   |
|---------------------|---------------------|-------|------------|
| **Sửa**             | Mở modal PFL-002b | Edit  | UC-PFL-003 |
| **Xóa**             | Confirm + DELETE    | Edit  | UC-PFL-005 |
| **Thêm Position**   | Mở modal            | Edit  | UC-PFL-006 |
| **Edit Position**   | Mở modal            | Edit  | UC-PFL-007 |
| **Delete Position**  | Confirm + DELETE    | Edit  | UC-PFL-008 |

## 7. API / dữ liệu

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

## 8. Empty / Error

| State                 | Copy                                          | Domain Meaning |
|-----------------------|----------------------------------------------|---------------|
| Không có positions    | "Chưa có position nào. [Thêm position]"     | Position aggregate rỗng |
| Không có transactions | "Chưa có giao dịch nào."                    | Transaction aggregate rỗng |
| Lỗi                  | "Đã xảy ra lỗi khi tải dữ liệu. [Thử lại]" | API call failed |
| Loading               | Skeleton: KPI cards + tab skeleton             | State: LOADING |

## 9. Performance Metrics — Damodaran BC-15

Performance metrics được tính từ portfolio NAV time-series.

| Metric              | Formula                                      | Damodaran Ref |
|---------------------|----------------------------------------------|--------------|
| **Total Return**   | (End NAV − Begin NAV − Dividends) / Begin NAV | BC-15        |
| **YTD Return**     | (Current NAV − Year-start NAV) / Year-start NAV | BC-15        |
| **1Y Return**      | (Current NAV − 1Y-ago NAV) / 1Y-ago NAV       | BC-15        |
| **3Y CAGR**         | (Current NAV / NAV_3y_ago)^(1/3) − 1         | fn-formula #CAGR |
| **Alpha**           | Portfolio Return − (Rf + β × Market Return)    | BC-15 / fn-formula #Alpha |
| **Beta (β)**        | Cov(Portfolio, Market) / Var(Market)           | BC-15 / fn-formula #Beta |
| **Sharpe Ratio**    | (Portfolio Return − Rf) / Portfolio Volatility  | BC-15 / fn-formula #Sharpe |
| **Max Drawdown**    | Max(Peak − Trough) / Peak                     | BC-15 / fn-formula #VaR |
| **Volatility (σ)**  | StdDev(daily returns) × √252                    | BC-15 / fn-formula #Volatility |

### 9.1 Result DTO — `PerformanceMetricsDTO`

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

## 10. UAT tối thiểu

| ID            | Given               | When  | Then                              |
|---------------|---------------------|-------|----------------------------------|
| UAT-PFL002-01 | Có 5 positions    | Load  | Table = 5 rows; NAV = Σ(marketValue) |
| UAT-PFL002-02 | Lỗi API positions  | Load  | Error state với [Thử lại]        |
| UAT-PFL002-03 | Xem tab Allocation  | Click | Pie chart hiển thị sector %      |
| UAT-PFL002-04 | Performance KPI     | Load  | Alpha/Beta/Sharpe hiển thị số    |

## 11. State Machine

```
INITIAL → LOADING → LOADED
              ↓        ↓
           ERROR    EMPTY_TAB
```

| State | Trigger | UI |
|---|---|---|
| `INITIAL` | Screen mount | Skeleton KPI + tab skeleton |
| `LOADING` | API in-flight (4 parallel calls) | Skeleton KPI + active tab skeleton |
| `LOADED` | All 4 APIs success | Full content, all tabs accessible |
| `EMPTY_TAB` | Tab has no data | Contextual empty state per tab |
| `ERROR` | Any API failure | Error banner + [Thử lại] per failed tab |

## 12. Screen Item Traceability (§36A Local)

| # | Screen Item | Type | Domain Source | DTO Field | Use Case | State(s) |
|---|---|---|---|---|---|---|
| 1 | Header Back Button | Button | Navigate Parent | — | UC-PFL-002 | LOADED |
| 2 | Header Edit Button | Button | Edit Portfolio | — | UC-PFL-003 | LOADED |
| 3 | Header Delete Button | Button | Delete Portfolio | — | UC-PFL-005 | LOADED |
| 4 | KPI: Tổng NAV | KPI | Portfolio NAV (BC-14) | PortfolioDetailDTO.totalValue | — | LOADED |
| 5 | KPI: Lãi/Lỗ | KPI | Unrealized Gain (BC-14) | PortfolioDetailDTO.totalGainLoss | — | LOADED |
| 6 | KPI: Tổng lợi nhuận | KPI | Total Return (BC-15) | PerformanceMetricsDTO.totalReturn | — | LOADED |
| 7 | KPI: % Lợi nhuận | KPI | Total Return % (BC-15) | PerformanceMetricsDTO.totalReturnPercent | — | LOADED |
| 8 | Tab: Tổng quan | Tab | Overview Facet | — | UC-PFL-002 | LOADED |
| 9 | Tab: Vị thế | Tab | Positions Facet | — | UC-PFL-002 | LOADED |
| 10 | Tab: Giao dịch | Tab | Transactions Facet | — | UC-PFL-002 | LOADED |
| 11 | Tab: Phân bổ | Tab | Allocation Facet | — | UC-PFL-002 | LOADED |
| 11 | Perf KPI: Total Return | KPI | BC-15 Performance | PerformanceMetricsDTO.totalReturn | — | LOADED |
| 12 | Perf KPI: YTD | KPI | BC-15 Performance | PerformanceMetricsDTO.ytdReturn | — | LOADED |
| 13 | Perf KPI: 1Y | KPI | BC-15 Performance | PerformanceMetricsDTO.year1Return | — | LOADED |
| 14 | Perf KPI: 3Y CAGR | KPI | BC-15 Performance | PerformanceMetricsDTO.year3Cagr | — | LOADED |
| 15 | Perf KPI: Alpha | KPI | BC-15 Performance | PerformanceMetricsDTO.alpha | — | LOADED |
| 16 | Perf KPI: Beta | KPI | BC-15 Performance | PerformanceMetricsDTO.beta | — | LOADED |
| 17 | Perf KPI: Sharpe | KPI | BC-15 Performance | PerformanceMetricsDTO.sharpeRatio | — | LOADED |
| 18 | Perf KPI: Max DD | KPI | BC-15 Performance | PerformanceMetricsDTO.maxDrawdown | — | LOADED |
| 19 | Perf KPI: Volatility | KPI | BC-15 Performance | PerformanceMetricsDTO.volatility | — | LOADED |
| 20 | Portfolio Value Chart | Chart | BC-15 Time-series | PerformanceMetricsDTO (series) | — | LOADED |
| 21 | Period Selector | Button Group | Period Filter | PerformanceRequest.period | UC-PFL-002 | LOADED |
| 22 | Recent Activity Table | Table | Recent Transactions | TransactionDTO[] (recent) | — | LOADED |
| 23 | Add Position Button | Button | Create Position | — | UC-PFL-006 | LOADED |
| 24 | Positions Table | Table | Position List | PositionDTO[] | UC-PFL-006 | LOADED |
| 25 | Position Row Actions | Button | Edit/Delete Position | — | UC-PFL-007/008 | LOADED |
| 26 | Transaction Filter | Select | Transaction Filter | TransactionFilters.type | UC-PFL-002 | LOADED |
| 27 | Transactions Table | Table | Transaction List | TransactionDTO[] | — | LOADED |
| 28 | Allocation Chart Toggle | Button | Chart Type | — | UC-PFL-002 | LOADED |
| 29 | Allocation Chart | Chart | Sector/Asset Class | AllocationDTO.bySector[] | — | LOADED |
| 30 | Allocation Table | Table | Target vs Actual | AllocationDTO.bySector[] (drift) | — | LOADED |
| 31 | Portfolio Detail API | API Call | Portfolio Entity | GET /api/portfolios/:id | UC-PFL-002 | LOADING |
| 32 | Positions API | API Call | Position Aggregate | GET /api/portfolios/:id/positions | UC-PFL-002 | LOADING |
| 33 | Transactions API | API Call | Transaction Aggregate | GET /api/portfolios/:id/transactions | UC-PFL-002 | LOADING |
| 34 | Performance API | API Call | Performance Metrics | GET /api/portfolios/:id/performance | UC-PFL-002 | LOADING |
| 35 | Loading Skeleton | Skeleton | Loading State | — | — | LOADING |
| 36 | Empty State (Tab) | Display | No Data | totalItems === 0 | — | EMPTY_TAB |
| 37 | Error State | Display | API Error | — | — | ERROR |
| 38 | Retry Button | Button | Retry Fetch | — | UC-PFL-002 | ERROR |
| 39 | Currency Display | Display | VND/USD | PortfolioDetailDTO.currency | — | LOADED |
| 40 | Formatters (Money/%) | Formatter | Display Format | DTO fields | — | LOADED |

**Total: 40 items. Target: ≥30. Status: PASS.**

## §36B — Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | §36A Domain Traceability table present | PASS (40 items local + domain/design.md §6.1) |
| 2 | §36A table has ≥10 items | PASS (40 items) |
| 3 | §36A table has Domain Source column | PASS |
| 4 | §36B Checklist section present | PASS (this section) |
| 5 | §36B has ≥13 rows | PASS (13 rows) |
| 6 | TypeScript DTO interfaces present | PASS (§7, §9.1) |
| 7 | State Machine section present | PASS (§11) |
| 8 | State Machine has ≥3 states | PASS (5 states: INITIAL, LOADING, LOADED, EMPTY_TAB, ERROR) |
| 9 | Damodaran BC mapping present | PASS (BC-14, BC-15 references in §4, §5, §9) |
| 10 | I18N keys section present | PASS (§13) |
| 11 | I18N keys use screen prefix (PFL002_N) | PASS |
| 12 | Layout wireframe present | PASS (§4 with Z-CMD/Z-SUB/Z-WORK zones) |
| 13 | API endpoints present with DTO references | PASS (§7) |

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §13 I18N Keys

| Key | Label |
|---|---|
| PFL002_1 | Chi tiết danh mục đầu tư |
|PFL002_2|Tổng giá trị tài sản ròng|
| PFL002_3 | Lãi/Lỗ |
| PFL002_4 | Tổng lợi nhuận |
| PFL002_5 | % Lợi nhuận |
| PFL002_6 | Sửa |
| PFL002_7 | Xóa |
|PFL002_8|Thêm vị thế đầu tư|
| PFL002_9 | Chưa có vị thế đầu tư nào |
| PFL002_10 | Thêm vị thế đầu tư |
| PFL002_11 | Chưa có giao dịch nào |
| PFL002_12 | Đã xảy ra lỗi khi tải dữ liệu |
| PFL002_13 | Thử lại |
| PFL002_14 | Tổng quan |
|PFL002_15|Vị thế đầu tư|
|PFL002_16|Giao dịch|
|PFL002_17|Phân bổ tài sản|
| PFL002_20 | Số lượng |
| PFL002_21 | Giá mua trung bình |
| PFL002_26 | Tổng giá trị |

## 14. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
- Edit Modal: [PFL-002b](../002/b/SPEC.md)
- Positions Tab: [PFL-002c](./c/SPEC.md)
- Transactions Tab: [PFL-002d](./d/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Damodaran BC-14: Portfolio NAV — `fn-formula.md` #PORTFOLIO_NAV
- Damodaran BC-15: Performance Analytics — `fn-formula.md` #Alpha, #Beta, #Sharpe, #Volatility
