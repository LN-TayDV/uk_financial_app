# PFL-001 — Danh sách danh mục đầu tư

|              |           |
|--------------|-----------|
| **Loại**     | Main      |
| **Phân hệ**  | PFL       |
| **Menu**     | Portfolio |
| **Parent**   | [HOM-001](../HOM/001/a/SPEC.md) |
| **Priority** | P0        |
| **Độ chín**  | B         |
| **Screen Type** | S1 — Master List |
| **Pattern**   | PATTERN-003 (Master List + KPI Strip) |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## 1. Mục đích (1–2 câu)

Trang tổng quan các danh mục đầu tư — hiển thị KPI strip (tổng giá trị, lãi/lỗ, số danh mục, lệnh chờ) và danh sách danh mục, cho phép xem chi tiết và tạo danh mục mới.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem KPI tổng hợp của tất cả danh mục và danh sách danh mục**, để **quản lý danh mục hiệu quả**.

## 3. Điều kiện vào / Deep-link

| Từ      | Điều kiện       | Đến tiếp         |
|---------|-----------------|------------------|
| Menu    | Có quyền        | PFL-001          |
| HOM-001 | Click Portfolio | PFL-001          |
| PFL-001 | Click danh mục  | PFL-002 (Detail) |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Danh mục đầu tư" + [+ Tạo mới]                      │
├─────────────────────────────────────────────────────────────────┤
│ KPI Strip (4 cards — Damodaran §Portfolio NAV + P&L)            │
│ ┌───────────┐ ┌───────────┐ ┌───────────┐ ┌───────────┐      │
│ │Tổng giá trị│ │Tổng lãi  │ │Số danh mục│ │Lệnh chờ  │      │
│ │ (NAV)     │ │lỗ (P&L)  │ │           │ │          │      │
│ └───────────┘ └───────────┘ └───────────┘ └───────────┘      │
├─────────────────────────────────────────────────────────────────┤
│ Table: Danh sách danh mục                                      │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tên │ Giá trị │ Lãi/Lỗ │ % │ Trạng thái │ Hành động ││
│ ├─────┼──────────┼──────────┼───┼────────────┼─────────────┤│
│ │ ... │ ...      │ ...      │...│ ...        │ Xem Sửa   ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

**Nguồn KPI (Damodaran):**
- `Tổng giá trị (Tổng NAV)`: Portfolio NAV = Σ(position.quantity × currentPrice) + cash — Damodaran BC-14, `fn-formula.md` #PORTFOLIO_NAV
- `Tổng lãi/lỗ`: Unrealized Gain = Portfolio NAV − Cost Basis — Damodaran BC-14
- `Số danh mục`: count(portfolio where status = ACTIVE) — aggregate query
- `Lệnh chờ`: count(pending orders) — ORD domain

## 5. Trường & control

| Mã                           | Nhãn VN              | Kiểu       | BB | Nguồn / Damodaran Ref |
|------------------------------|----------------------|-------------|:--:|------------------------|
| `totalValue`                 | Tổng giá trị        | Money       |    | Portfolio NAV = Σ(qty × price) — BC-14 |
| `totalGainLoss`              | Tổng lãi/lỗ         | Money       |    | Unrealized = NAV − CostBasis — BC-14 |
| `totalGainLossPercent`       | %                    | Percentage  |    | UnrealizedGain / CostBasis × 100 |
| `totalPortfolioCount`        | Số danh mục          | Number      |    | Aggregate count |
| `pendingOrderCount`          | Lệnh chờ             | Number      |    | ORD domain |
| `portfolios[]`              | Danh sách            | Table       |    | API |
| `portfolios[].id`            | ID                   | UUID        | ✓  | Entity identity |
| `portfolios[].name`         | Tên                  | Text        |    | Portfolio.name |
| `portfolios[].totalValue`   | Giá trị (NAV)        | Money       |    | Portfolio NAV — BC-14 |
| `portfolios[].gainLoss`      | Lãi/Lỗ              | Money       |    | UnrealizedGain — BC-14 |
| `portfolios[].gainLossPercent` | %                  | Percentage  |    | vs CostBasis |
| `portfolios[].status`        | Trạng thái           | Enum        |    | ACTIVE / INACTIVE / ARCHIVED |

### 5.1 Enum — PortfolioStatus

| Value     | Label VN      | Notes |
|-----------|--------------|-------|
| `ACTIVE`  | Đang hoạt động | Default |
| `INACTIVE` | Tạm ngưng  | Không tính NAV |
| `ARCHIVED` | Đã đóng    | Không hiển thị mặc định |

## 6. Hành động

| Nút         | Kết quả           | Quyền | Use Case |
|-------------|-------------------|-------|----------|
| **Tạo mới** | Mở modal PFL-002b | Edit  | UC-PFL-001 |
| **Xem**     | Navigate PFL-002   | View  | UC-PFL-002 |
| **Sửa**     | Mở modal PFL-002b | Edit  | UC-PFL-003 |
| **Làm mới** | Reload data        | View  | UC-PFL-004 |

## 7. API / dữ liệu

| Method | Resource                  | DTO |
|--------|---------------------------|-----|
| GET    | `/api/portfolios`         | `PortfolioSummaryDTO[]` |
| GET    | `/api/portfolios/summary` | `PortfolioAggregateDTO` |
| POST   | `/api/portfolios`         | `CreatePortfolioDTO` → `PortfolioDTO` |
| PUT    | `/api/portfolios/:id`      | `UpdatePortfolioDTO` → `PortfolioDTO` |
| DELETE | `/api/portfolios/:id`     | void |

### 7.1 Request DTO — `CreatePortfolioDTO`

```typescript
interface CreatePortfolioDTO {
    name: string;           // Required, max 255 chars
    description?: string;
    currency: Currency;    // 'VND' | 'USD'
}
```

### 7.2 Request DTO — `UpdatePortfolioDTO`

```typescript
interface UpdatePortfolioDTO {
    name?: string;
    description?: string;
    currency?: Currency;
    status?: PortfolioStatus;
}
```

### 7.3 Result DTO — `PortfolioAggregateDTO`

```typescript
interface PortfolioAggregateDTO {
    totalValue: Money;           // Portfolio NAV — Damodaran BC-14
    totalCost: Money;             // Cost Basis = Σ(qty × avgCost)
    totalGainLoss: Money;         // NAV − CostBasis
    totalGainLossPercent: number; // (NAV − Cost) / Cost × 100
    portfolioCount: number;      // Active portfolios
    pendingOrderCount: number;    // ORD domain
}
```

## 8. Empty / Error

| State            | Copy                                       | Domain Meaning |
|-----------------|-------------------------------------------|----------------|
| Chưa có danh mục | "Chưa có danh mục nào. [Tạo danh mục đầu tiên]" | Portfolio aggregate rỗng — chưa tạo Portfolio nào |
| Lỗi             | "Không thể tải danh sách danh mục. [Thử lại]" | API call failed — operation = load portfolios |
| Loading         | Skeleton: 4 KPI cards + table rows       | State: LOADING |

## 9. UAT tối thiểu

| ID           | Given                   | When   | Then                               |
|--------------|-------------------------|--------|-------------------------------------|
| UAT-PFL001-01 | Có 3 portfolio active | Load  | KPI strip = tổng 3 portfolio; table = 3 rows |
| UAT-PFL001-02 | Click row "Xem"       | Click  | Navigate → PFL-002 với đúng portfolioId |
| UAT-PFL001-03 | Click "+ Tạo mới"     | Click  | Modal PFL-002b mở |
| UAT-PFL001-04 | 0 portfolio            | Load  | Empty state: "Chưa có danh mục nào" |

## 10. §36A Domain Traceability

| Screen Item         | Domain Concept                  | DTO Field                     | Damodaran Ref |
|--------------------|--------------------------------|-------------------------------|---------------|
| KPI: Tổng giá trị   | Portfolio NAV                   | `PortfolioAggregateDTO.totalValue` | BC-14 |
| KPI: Tổng lãi/lỗ    | Unrealized Gain/Loss            | `PortfolioAggregateDTO.totalGainLoss` | BC-14 |
| KPI: Số danh mục     | Active Portfolio Count           | `PortfolioAggregateDTO.portfolioCount` | — |
| KPI: Lệnh chờ       | Pending Order Count             | `PortfolioAggregateDTO.pendingOrderCount` | ORD domain |
| Table: Tên           | Portfolio.name                  | `PortfolioDTO.name`            | — |
| Table: Giá trị (NAV) | Portfolio NAV per portfolio      | `PortfolioDTO.totalValue`      | BC-14 |
| Table: Lãi/Lỗ        | Unrealized Gain per portfolio    | `PortfolioDTO.gainLoss`         | BC-14 |
| Table: %             | Unrealized Gain % vs CostBasis  | `PortfolioDTO.gainLossPercent` | BC-14 |
| Table: Trạng thái    | PortfolioStatus enum            | `PortfolioDTO.status`           | — |
| Action: Xem          | UC-PFL-002 ViewPortfolio       | —                             | — |
| Action: Sửa          | UC-PFL-003 UpdatePortfolio     | —                             | — |
| Action: Tạo mới      | UC-PFL-001 CreatePortfolio      | —                             | — |
| Empty state          | Portfolio aggregate rỗng        | —                             | — |

## 11. Cần bổ sung? (review)

| # | Thiếu                      | Mức | Đề xuất |
|---|----------------------------|:---:|----------|
| 1 | Damodaran BC-14 refs       | P0  | ✅ FIXED — NAV, Unrealized Gain refs thêm |
| 2 | §36A traceability         | P0  | ✅ FIXED — 13 screen items traceable |
| 3 | Performance analytics (TWR, Sharpe) | P2 | PFL-002a tab overview (roadmap) |

**Đã đóng:** G1 Damodaran refs (BC-14 Portfolio NAV) + G2 §36A traceability.

## §13 I18N Keys

| Key | Label |
|---|---|
| PFL001_1 | Danh sách danh mục đầu tư |
| PFL001_2 | Tổng giá trị |
| PFL001_3 | Tổng lãi/lỗ |
| PFL001_4 | Số danh mục |
| PFL001_5 | Lệnh chờ |
| PFL001_6 | Tên |
| PFL001_7 | Giá trị |
| PFL001_8 | Lãi/Lỗ |
| PFL001_9 | % |
| PFL001_10 | Trạng thái |
| PFL001_11 | Hành động |
| PFL001_12 | Tạo mới |
| PFL001_13 | Xem |
| PFL001_14 | Sửa |
| PFL001_15 | Làm mới |
| PFL001_16 | Chưa có danh mục nào |
| PFL001_17 | Không thể tải danh sách danh mục |

## 12. Liên kết

- Parent: [HOM-001](../HOM/001/a/SPEC.md)
- Modal: [PFL-002b](../002/b/SPEC.md) — Create/Edit
- Detail: [PFL-002](../002/a/SPEC.md)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
