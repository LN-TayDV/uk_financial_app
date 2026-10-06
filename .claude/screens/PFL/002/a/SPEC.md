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

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: [← Back] "Danh mục chính" + [Sửa] [Xóa]          │
├─────────────────────────────────────────────────────────────────┤
│ KPI Summary (Damodaran BC-14 Portfolio NAV + BC-15 Performance)│
│ [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [%]           │
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tổng quan] [Positions] [Transactions] [Allocation]    │
├─────────────────────────────────────────────────────────────────┤
│ Tab Content Area                                                │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ [Tab content based on selected tab]                          ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**Nguồn KPI (Damodaran):**
- `Tổng NAV`: Portfolio NAV = Σ(position.quantity × currentPrice) + cash — BC-14
- `Lãi/Lỗ`: Unrealized Gain = NAV − CostBasis — BC-14
- `Tổng lợi nhuận`: Total Return = (NAV − CostBasis − cumulativeDividends) / CostBasis — BC-15
- `%`: Total Return % = (End/Begin)^(1/years) − 1 — CAGR, BC-15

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

## 11. §36A Domain Traceability

| Screen Item           | Domain Concept                | DTO Field                   | Damodaran Ref |
|---------------------|-----------------------------|-----------------------------|--------------|
| KPI: Tổng NAV         | Portfolio NAV                | `PortfolioDetailDTO.totalValue` | BC-14       |
| KPI: Lãi/Lỗ          | Unrealized Gain             | `PortfolioDetailDTO.totalGainLoss` | BC-14    |
| KPI: Tổng lợi nhuận  | Total Return                | `PerformanceMetricsDTO.totalReturn` | BC-15   |
| KPI: %               | Return %                    | `PerformanceMetricsDTO.totalReturnPercent` | BC-15 |
| KPI: YTD             | Year-to-Date Return         | `PerformanceMetricsDTO.ytdReturn` | BC-15     |
| KPI: 1Y              | 1-Year Return               | `PerformanceMetricsDTO.year1Return` | BC-15     |
| KPI: Alpha (α)        | Alpha (excess return)        | `PerformanceMetricsDTO.alpha` | BC-15 / #Alpha |
| KPI: Beta (β)          | Portfolio Beta               | `PerformanceMetricsDTO.beta`  | BC-15 / #Beta  |
| KPI: Sharpe           | Sharpe Ratio                 | `PerformanceMetricsDTO.sharpeRatio` | BC-15 / #Sharpe |
| Tab: Tổng quan       | Performance Analytics        | —                           | BC-15         |
| Tab: Positions        | Position aggregate           | —                           | —             |
| Tab: Transactions     | Transaction aggregate        | —                           | —             |
| Tab: Allocation      | Allocation vs Target         | —                           | BC-14 (NAV)   |
| Table: Position Mã   | Security.symbol             | `PositionDTO.securityId`     | SEC domain    |
| Table: Position SL   | Position.quantity           | `PositionDTO.quantity`        | —             |
| Table: Giá mua TB   | Average Cost                | `PositionDTO.averageCost`     | BC-14         |
| Table: Giá hiện tại  | Current Price               | `PositionDTO.currentPrice`    | BC-14         |
| Table: Lãi/Lỗ        | Unrealized Gain per position | `PositionDTO.unrealizedGainLoss` | BC-14    |
| Table: %             | Unrealized Gain %            | `PositionDTO.unrealizedGainLossPercent` | BC-14 |
| Action: Thêm Position | UC-PFL-006 AddPosition     | —                           | —             |
| Action: Sửa Position | UC-PFL-007 UpdatePosition | —                           | —             |
| Empty: Positions     | Position aggregate rỗng      | —                           | —             |

## 12. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| CSS tokens `--uk-app-*` | N/A | Mock HTML chưa build |
| State machine (INITIAL→LOADING→LOADED→ERROR) | ✅ | SPEC §8: 4 states defined |
| §36A traceable | ✅ | §11: 23 screen items traceable |
| Damodaran BC-14/15 refs | ✅ | §4, §9: NAV + Performance formulas |
| DTO with calculation field definitions | ✅ | §9.1: PerformanceMetricsDTO |

## 13. Cần bổ sung? (review)

| # | Thiếu                    | Mức | Đề xuất |
|---|---------------------------|:---:|----------|
| 1 | Damodaran BC-14/15 refs  | P0  | ✅ FIXED — NAV (BC-14) + Performance (BC-15) thêm |
| 2 | §36A traceability        | P0  | ✅ FIXED — 23 screen items traceable |
| 3 | Performance calculation formulas | P0 | ✅ FIXED — §9 với 9 metrics + fn-formula refs |
| 4 | Allocation tab (PFL-002e) | P1 | Roadmap — cần thiết kế separate |

**Đã đóng:** G1 Damodaran BC-14/15 refs + G2 §36A + G3 Performance formulas.

## §13 I18N Keys

| Key | Label |
|---|---|
| PFL002_1 | Chi tiết danh mục đầu tư |
| PFL002_2 | Tổng NAV |
| PFL002_3 | Lãi/Lỗ |
| PFL002_4 | Tổng lợi nhuận |
| PFL002_5 | % |
| PFL002_6 | Sửa |
| PFL002_7 | Xóa |
| PFL002_8 | Thêm Position |
| PFL002_9 | Chưa có position nào |
| PFL002_10 | Thêm position |
| PFL002_11 | Chưa có giao dịch nào |
| PFL002_12 | Đã xảy ra lỗi khi tải dữ liệu |
| PFL002_13 | Thử lại |
| PFL002_14 | Tổng quan |
| PFL002_15 | Positions |
| PFL002_16 | Transactions |
| PFL002_17 | Allocation |
| PFL002_18 | Mã |
| PFL002_19 | Tên |
| PFL002_20 | SL |
| PFL002_21 | Giá mua TB |
| PFL002_22 | Giá hiện tại |
| PFL002_23 | Đã xảy ra lỗi khi tải |
| PFL002_24 | Mã CK |
| PFL002_25 | Số lượng |
| PFL002_26 | Tổng |
| PFL002_27 | Trạng thái |

## 14. Liên kết

- Parent: [PFL-001a](../001/a/SPEC.md)
- Edit Modal: [PFL-002b](../002/b/SPEC.md)
- Positions Tab: [PFL-002c](./c/SPEC.md)
- Transactions Tab: [PFL-002d](./d/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Damodaran BC-14: Portfolio NAV — `fn-formula.md` #PORTFOLIO_NAV
- Damodaran BC-15: Performance Analytics — `fn-formula.md` #Alpha, #Beta, #Sharpe, #Volatility
