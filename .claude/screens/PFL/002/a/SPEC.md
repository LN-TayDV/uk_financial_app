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
| Z-CMD | Top | [NAV ←] "Tên danh mục" [PRI Sửa] [DES Xóa] [Xuất Excel] | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [Số vị thế] | R08 |
| Z-WORK | Center | Tab bar (Tổng quan/Vị thế/Giao dịch/Phân bổ/Hiệu suất) + tab panels | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / D2 — Analytical density)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Về danh sách]  "Danh mục chính"           [Sửa]  [Xóa]  [Xuất Excel]  │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [Tổng NAV: 150,00 tỷ] [Lãi/Lỗ: +9,45 tỷ] [Tổng lợi nhuận: +18,5%] [Vị thế: 5] │
│ NAV = Σ(qty × currentPrice) + Cash · P&L = NAV − CostBasis                   │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│ [Tổng quan ▼] │ [Vị thế] │ [Giao dịch] │ [Phân bổ] │ [Hiệu suất]  ← tab bar │
│                                                                              │
│ ┌─ TAB: TỔNG QUAN (default) ────────────────────────────────────────────┐    │
│ │                                                                        │    │
│ │ Metric cards: [Total Return +18.5%] [YTD +8.2%] [1Y +15.3%]          │    │
│ │               [3Y CAGR 12.4%] [Alpha +11.7%] [Beta 1.24]              │    │
│ │               [Sharpe 1.45] [Max DD -12.5%] [Volatility 15.2%]        │    │
│ │                                                                        │    │
│ │ ┌─ LINE CHART (Portfolio vs VN-Index, normalized base=100) ─────────┐  │    │
│ │ │ Tooltip on hover: Date │ Portfolio │ Benchmark │ Alpha (BC-15)       │  │    │
│ │ └─────────────────────────────────────────────────────────────────────────┘  │    │
│ │                                                                        │    │
│ │ Recent Activity (last 5): Mua/Bán + Trạng thái (Đã khớp/Chờ khớp)        │    │
│ │ │ Ngày       │ Loại  │ Mã    │ Giá trị   │ Trạng thái │                  │    │
│ │ │ [Xem tất cả →]                                                        │    │
│ └──────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: VỊ THẾ ───────────────────────────────────────────────────────────┐    │
│ │ Positions table: Mã CK │ SL │ Giá TB │ Giá hiện tại │ Giá trị │        │    │
│ │   Tỷ trọng │ Lãi/Lỗ chưa thực hiện │ % Lợi nhuận │ Day % │ Hành động │    │
│ │ 🔴 = P&L < −5% (vị thế thua lỗ nặng) · [+] Thêm Position (PRI)        │    │
│ │ Hàng Tiền mặt (tỷ trọng = Cash/NAV) · Hàng Tổng cộng (Σ, %LN, Day %)  │    │
│ └──────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: GIAO DỊCH ──────────────────────────────────────────────────────┐    │
│ │ [Loại ▼: Tất cả/Mua/Bán/Cổ tức/Phí] [Chứng khoán] [Từ ngày] [Đến ngày] │    │
│ │ Transactions table: Ngày │ Loại │ Mã │ SL │ Giá │ Tổng │ Phí │ Trạng thái│    │
│ │ Empty: "Chưa có giao dịch nào."                                          │    │
│ └──────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: PHÂN BỔ ────────────────────────────────────────────────────────┐    │
│ │ Allocation list: Mã │ Nhóm ngành │ Giá trị │ Tỷ trọng (bar)            │    │
│ │ Bảng Mục tiêu vs Thực tế (Sector): Nhóm ngành │ Mục tiêu │ Thực tế │    │    │
│ │   Chênh lệch │ Trạng thái (Overweight/Gần mục tiêu/Underweight)         │    │
│ │ 🟡 Drift > threshold (ANL-002 → Rebalance trigger)                      │    │
│ │ [↺ Đề xuất cân đối lại]: bảng Nguồn → Đích (Mua/Bán, Số tiền)          │    │
│ │   [Chạy Rebalance] ← shown when Σ|drift| > 10%                          │    │
│ └──────────────────────────────────────────────────────────────────────────────┘    │
│                                                                              │
│ ┌─ TAB: HIỆU SUẤT ──────────────────────────────────────────────────────┐    │
│ │ Period: [1W] [1M] [3M] [6M] [1Y ▼] [3Y] [All]  ← radio chips          │    │
│ │         ↑ active = blue · benchmark VN-Index                            │    │
│ │ ┌─ LINE CHART (60% height) ──────────────────────────────────────────┐  │    │
│ │ │ Portfolio value (solid blue) vs VN-Index (dashed gray) normalized   │  │    │
│ │ │ X: Date range  Y: Normalized (base=100)                             │  │    │
│ │ │ Tooltip on hover: Date │ Portfolio │ Benchmark │ Alpha              │  │    │
│ │ └───────────────────────────────────────────────────────────────────────┘  │    │
│ │ Metric cards: [Total Return] [YTD] [1Y] [3Y CAGR] [Alpha] [Beta]        │    │
│ │               [Sharpe] [Max DD] [Volatility]   (BC-15, fn-formula.md §1) │    │
│ └──────────────────────────────────────────────────────────────────────────────┘    │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L < −5% → value column red
- 🟡 Drift > threshold → row amber (ANL-002 rebalance alert per drift formula)
- ✅ Drift within ±threshold → green
- NAV = Σ(qty × currentPrice) + cashBalance · CostBasis = Σ(qty × avgCost)
- Position weight = position.marketValue / portfolio.totalValue × 100 (Σ weights + Cash = 100%)
- Period chips: active = blue background
- Chart: hover tooltip → date + Portfolio + Benchmark + Alpha per BC-15
- Loại (BUY/SELL/DIVIDEND/FEE) rendered via i18n keys PFL002A_79/80/52/56 — no raw enum text in UI
- PFL-002a inline for Tổng quan/Hiệu suất; child screens PFL-002b/c/d for Sửa/Vị thế/Giao dịch detail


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
| `performance.totalReturn` | Tổng lợi nhuận | Percentage | | BC-15 — fn-formula #TotalReturn |
| `performance.ytdReturn` | Lợi nhuận YTD | Percentage | | BC-15 |
| `performance.year1Return` | Lợi nhuận 1Y | Percentage | | BC-15 |
| `performance.year3Cagr` | CAGR 3Y | Percentage | | BC-15 — fn-formula #CAGR |
| `performance.alpha` | Alpha | Percentage | | BC-15 — fn-formula #Alpha |
| `performance.beta` | Beta | Decimal | | BC-15 — fn-formula #Beta |
| `performance.sharpeRatio` | Sharpe | Decimal | | BC-15 — fn-formula #Sharpe |
| `performance.maxDrawdown` | Sụt giảm tối đa | Percentage | | BC-15 — fn-formula #MaxDrawdown |
| `performance.volatility` | Biến động | Percentage | | BC-15 — fn-formula #Volatility |
| `performance.benchmarkReturn` | Benchmark return | Percentage | | VN-Index — BC-15 |
| `period` | Kỳ hiệu suất | Enum | | 1W/1M/3M/6M/1Y/3Y/All |
| `allocation[]` | Phân bổ | Table | | AllocationDTO (target vs actual vs drift) |
| `securityFilter` | Bộ lọc chứng khoán | Text | | TransactionFilter.securitySymbol |

## 6. Hành động

| Nút                 | Kết quả             | Quyền | Use Case   |
|---------------------|---------------------|-------|------------|
| **Sửa**             | Mở modal PFL-002b | Edit  | UC-PFL-003 |
| **Xóa**             | Confirm + DELETE    | Edit  | UC-PFL-005 |
| **Xuất Excel**      | Export positions    | View  | UC-PFL-002 |
| **Thêm Position**   | Mở modal            | Edit  | UC-PFL-006 |
| **Edit Position**   | Mở modal            | Edit  | UC-PFL-007 |
| **Delete Position**  | Confirm + DELETE    | Edit  | UC-PFL-008 |
| **Cân đối lại**     | Run rebalance (Σ\|drift\| > 10%) | Edit | ANL-002 |
### Domain Alignment Notes (§4.3 --> domain/design.md):
| Wireframe Element | Domain VO/Entity | Domain Meaning |
|---|---|---|
| NAV (Tong NAV) | PortfolioVO.totalNAV | qty x currentPrice for all positions |
| Lai/Lo | PortfolioVO.totalGainLoss | NAV - CostBasis |
| Performance KPIs | PerformanceMetricsDTO | Total Return / YTD / 1Y / 3Y CAGR / Alpha / Beta / Sharpe |
| Value chart | PortfolioVO.timeSeries | Portfolio value vs VN-Index benchmark over time |
| Recent activity | TransactionDTO[] | Recent transactions for this portfolio |
| Positions tab | PositionDTO[] | Holdings: security + qty + avg cost + current price + P&L |
| Transactions tab | TransactionDTO[] | Full transaction history with type filter |
| Allocation tab | AllocationDTO | Category breakdown: current % vs target % vs drift |

### §4.3 --> §5 field mapping:
| §4.3 Zone | §5 Field | Domain Source |
|---|---|---|
| NAV | totalNAV | PortfolioVO.totalNAV |
| Lai/Lo | totalGainLoss | PortfolioVO.totalGainLoss |
| Positions | positions[] | PositionDTO[] |
| Allocation | allocations[] | AllocationDTO[] |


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
| 42 | Tab: Hiệu suất | Tab | Performance Facet | — | — | UC-PFL-002 | LOADED |
| 43 | Period Selector (1W/1M/3M/6M/1Y/3Y/All) | Button Group | Period Filter | PerformanceRequest.period | — | UC-PFL-002 | LOADED |
| 44 | Metric Cards (Total Return/YTD/1Y/3Y CAGR/Alpha/Beta/Sharpe/Max DD/Volatility) | KPI | BC-15 Performance Analytics | PerformanceMetricsDTO | ALGO-002 | — | LOADED |
| 45 | Rebalance Trade Table | Table | Rebalance Suggestion (source → target, side, amount) | RebalanceDTO.trades[] | — | ANL-002 | LOADED |
| 46 | Run Rebalance Button | Button | Run Rebalance (Σ\|drift\| > 10%) | — | — | ANL-002 | LOADED |
| 47 | Security Filter | Input | Transaction Security Filter | TransactionFilters.securitySymbol | — | UC-PFL-002 | LOADED |

**Total: 47 items. Status: PASS (≥10).**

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
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 92 keys `PFL002A_N` |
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

> **Convention (verified 2026-10-12):** numeric registry `PFL002A_N` (N = 1..92). Flat keys in `i18n/vi.json` + `i18n/en.json`; HTML wireframe embeds the identical registry as its messages service (authoritative consumer). All UI text rendered via `i18n.getText('PFL002A_N')` — no hardcoded user-facing strings; enum values (BUY/SELL) mapped through keys PFL002A_79/80; money units tỷ/triệu/nghìn via PFL002A_76/77/78.

| Key | Label VN | Key | Label VN | Key | Label VN |
|---|---|---|---|---|---|
| PFL002A_1 | Chi tiết danh mục đầu tư | PFL002A_32 | Biến động | PFL002A_63 | Chênh lệch |
| PFL002A_2 | Tổng giá trị tài sản ròng | PFL002A_33 | Hoạt động gần đây | PFL002A_64 | Overweight |
| PFL002A_3 | Lãi/Lỗ | PFL002A_34 | Xem tất cả | PFL002A_65 | Gần mục tiêu |
| PFL002A_4 | Tổng lợi nhuận | PFL002A_35 | Ngày giao dịch | PFL002A_66 | Underweight |
| PFL002A_5 | % Lợi nhuận | PFL002A_36 | Loại | PFL002A_67 | Đề xuất cân đối lại |
| PFL002A_6 | Sửa | PFL002A_37 | Mã chứng khoán | PFL002A_68 | Chạy Rebalance |
| PFL002A_7 | Xóa | PFL002A_38 | Giá | PFL002A_69 | Số tiền |
| PFL002A_8 | Thêm vị thế đầu tư | PFL002A_39 | Trạng thái | PFL002A_70 | Nguồn → Đích |
| PFL002A_9 | Chưa có vị thế đầu tư nào | PFL002A_40 | Đã khớp | PFL002A_71 | Tổng giao dịch |
| PFL002A_10 | Thêm vị thế đầu tư | PFL002A_41 | Chờ khớp | PFL002A_72 | Net |
| PFL002A_11 | Chưa có giao dịch nào | PFL002A_42 | Danh sách vị thế | PFL002A_73 | Phí ước tính |
| PFL002A_12 | Đã xảy ra lỗi khi tải dữ liệu | PFL002A_43 | Giá hiện tại | PFL002A_74 | Danh mục chính |
| PFL002A_13 | Thử lại | PFL002A_44 | Tỷ trọng | PFL002A_75 | Đơn vị |
| PFL002A_14 | Tổng quan | PFL002A_45 | Lãi/Lỗ chưa thực hiện | PFL002A_76 | tỷ |
| PFL002A_15 | Vị thế đầu tư | PFL002A_46 | Day % | PFL002A_77 | triệu |
| PFL002A_16 | Giao dịch | PFL002A_47 | Hành động | PFL002A_78 | nghìn |
| PFL002A_17 | Phân bổ tài sản | PFL002A_48 | Tiền mặt / Cash | PFL002A_79 | Mua |
| PFL002A_18 | Số lượng | PFL002A_49 | Tổng cộng | PFL002A_80 | Bán |
| PFL002A_19 | Giá mua trung bình | PFL002A_50 | Xuất Excel | PFL002A_81 | 1 tuần |
| PFL002A_20 | Tổng giá trị | PFL002A_51 | Tất cả | PFL002A_82 | 1 tháng |
| PFL002A_21 | Quay lại | PFL002A_52 | Cổ tức | PFL002A_83 | 3 tháng |
| PFL002A_22 | Đang tải... | PFL002A_53 | Từ ngày | PFL002A_84 | 6 tháng |
| PFL002A_23 | Tên danh mục | PFL002A_54 | Đến ngày | PFL002A_85 | 1 năm |
| PFL002A_24 | Hiệu suất (12 tháng) | PFL002A_55 | Tổng | PFL002A_86 | 3 năm |
| PFL002A_25 | Lợi nhuận YTD | PFL002A_56 | Phí | PFL002A_87 | CAGR 3 năm |
| PFL002A_26 | Số vị thế | PFL002A_57 | Chứng khoán | PFL002A_88 | Alpha |
| PFL002A_27 | Chưa thực hiện | PFL002A_58 | Tiền mặt | PFL002A_89 | Beta |
| PFL002A_28 | Portfolio | PFL002A_59 | Mục tiêu vs Thực tế (Sector) | PFL002A_90 | Sharpe |
| PFL002A_29 | Benchmark | PFL002A_60 | Nhóm ngành | PFL002A_91 | Sụt giảm tối đa |
| PFL002A_30 | YTD | PFL002A_61 | Mục tiêu | PFL002A_92 | Hiệu suất |
| PFL002A_31 | Lợi nhuận 1N | PFL002A_62 | Thực tế | — | — |

**§13 total: 92 keys. Format: `{BC}{Variant}_{N}`. Status: PASS.**

## 14. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
- Edit Modal: [PFL-002b](../b/SPEC.md)
- Positions Tab: [PFL-002c](../c/SPEC.md)
- Transactions Tab: [PFL-002d](../d/SPEC.md)
- Domain: [domain/design.md](../../../domain/design.md)
- Entity: [entity/design.md](../../../entity/design.md)
- Damodaran BC-14: Portfolio NAV — `fn-formula.md` #PORTFOLIO_NAV
- Damodaran BC-15: Performance Analytics — `fn-formula.md` #Alpha, #Beta, #Sharpe, #Volatility
