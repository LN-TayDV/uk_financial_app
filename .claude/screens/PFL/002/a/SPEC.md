# PFL-002 — Chi tiết danh mục đầu tư (Portfolio Master-Detail)

|                 |                              |
|-----------------|------------------------------|
| **Loại**        | Main                         |
| **Phân hệ**     | PFL                          |
| **Parent**      | [PFL-001a](../001/a/SPEC.md) |
| **Menu**        | Portfolio → Chi tiết         |
| **Priority**    | P0                           |
| **Độ chín**     | B                            |
| **Screen Type** | S2 — Detail + Tabs           |
| **Pattern**     | SDL-A / T2 · FB-02 Portfolio Master-Detail |
| **Bounded Context** | Portfolio Management (Supporting — Domain Service) |

---

## §1 Mục đích

Xem chi tiết một danh mục đầu tư — KPI strip (NAV, P&L, performance), positions, transactions, allocation. Cho phép tạo/sửa position và xem lịch sử giao dịch. Màn hình detail của subject được chọn từ PFL-001.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem KPI hiệu suất, positions, transactions, và allocation của danh mục**, để **quản lý và đánh giá danh mục**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Hệ thống đã tải danh sách portfolio

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-001a |
| **Điều hướng (Navigation)** | Entry points: PFL-001 click row, direct URL `/portfolios/:id` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, portfolio context<br>`requiredParams`: `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục tab, filters, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| PFL-001 | Click vào danh mục | PFL-002 |
| Deep-link | `/portfolios/:id` | PFL-002 |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-02 Portfolio Master-Detail — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail-centric: Z-CMD [NAV] + context + [PRI Sửa]/[DES Xóa], Z-SUB KPI strip, Z-WORK tab bar + tab panels. Detail tách từ master PFL-001.
**Business Pattern:** FB-02 Portfolio Master-Detail — Z-SUB KPI strip là subject-level aggregate, Z-WORK tabs mỗi tab là một facet của subject (Tổng quan/Vị thế/Giao dịch/Phân bổ/Hiệu suất).
**Phù hợp vì:** Task = xem chi tiết 1 danh mục với 5 facet (Tổng quan/Vị thế/Giao dịch/Phân bổ/Hiệu suất), không có master list bên trong. Tabs = multiple contexts of same subject (R08), not navigation between different tasks (R23).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | [NAV ←] Title + Context bar + [PRI Sửa] [DES Xóa] [SEC Xuất Excel] | FP-06, FP-07 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [Số vị thế] | FP-01 | R08 |
| Z-WORK | Center | Tab bar (Tổng quan/Vị thế/Giao dịch/Phân bổ/Hiệu suất) + tab panels | FP-08 | R07 |
| Tab: Tổng quan | Z-WORK panel | Metric cards + line chart + recent activity | FP-03, FP-04, FP-02 | — |
| Tab: Vị thế | Z-WORK panel | Position table + [+ Thêm Position] [Đóng position] | FP-02 | — |
| Tab: Giao dịch | Z-WORK panel | Transaction table + filter toolbar | FP-02, FP-05 | — |
| Tab: Phân bổ | Z-WORK panel | Allocation chart + target vs actual table | FP-04, FP-02 | — |
| Tab: Hiệu suất | Z-WORK panel | Period selector + line chart + metrics grid | FP-04, FP-03 | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 / D2 — Analytical density | FB-02 Portfolio Master-Detail)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [← Về danh sách]  "Tên danh mục"      [Context: VND · ACTIVE]  [Sửa]  [Xóa]  │
│                                                                      [Xuất]  │
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ KPI STRIP:                                                                    │
│ [Tổng NAV: 150.000 tỷ] [Lãi/Lỗ: +9.450 tỷ] [Tổng lợi nhuận: +18,5%] [Vị thế: 5]│
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ {Tabs} ──────────────────────────────────────────────────────────────────┐ │
│ │ [Tổng quan ●] [Vị thế ○] [Giao dịch ○] [Phân bổ ○] [Hiệu suất ○]           │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: TỔNG QUAN (active) ────────────────────────────────────────────────┐ │
│ │ Metric cards: [Total Return +18.5%] [YTD +8.2%] [1Y +15.3%] [3Y CAGR 12.4%]│ │
│ │                                                                              │ │
│ │ ┌─ LINE CHART (60% height) ────────────────────────────────────────────┐ │ │
│ │ │ Portfolio (solid blue) vs VN-Index (dashed gray), base=100              │ │ │
│ │ │ Tooltip: Date │ Portfolio │ Benchmark │ Alpha                        │ │ │
│ │ └──────────────────────────────────────────────────────────────────────────┘ │ │
│ │                                                                              │ │
│ │ ┌─ RECENT ACTIVITY ─────────────────────────────────────────────────────┐ │ │
│ │ │ [Xem tất cả →]                                                        │ │ │
│ │ │ Ngày       │ Loại   │ Mã    │ Giá trị   │ Trạng thái                │ │ │
│ │ │─────────────┼────────┼────────┼───────────┼─────────────────┐        │ │ │
│ │ │ 19/09/2026 │ Mua    │ VNM   │ 8.500.000 │ Đã khớp           │        │ │ │
│ │ │ 18/09/2026 │ Bán    │ FPT   │ 6.000.000 │ Đã khớp           │        │ │ │
│ │ └──────────────────────────────────────────────────────────────────────────┘ │ │
│ │                                                                              │ │
│ │ [Xem tất cả →]                                                        │ │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: VỊ THẾ ─────────────────────────────────────────────────────────────┐ │
│ │ [+ Thêm Position]  [Đóng Position ▾]                                      │ │
│ │ ┌─ POSITIONS TABLE ─────────────────────────────────────────────────────┐ │ │
│ │ │ ○ │ Mã CK │ Tên        │ SL    │ Giá TB │ Giá hiện │ Giá trị  │ Lãi/Lỗ │ │ │
│ │ │   │       │            │       │        │ tại      │          │ CTHT   │ │ │
│ │ │───┼───────┼────────────┼───────┼────────┼──────────┼──────────┼────────│ │ │
│ │ │ ● │ VNM   │ Vingroup   │ 1000  │ 75.000 │ 85.000   │ 85.000.000│ +10.000│ │ │
│ │ │ ○ │ FPT   │ FPT Corp   │  500  │ 90.000 │ 78.000   │ 39.000.000│ -6.000 │ │ │
│ │ │   │                                                              [▶▶]   │ │ │
│ │ └───────────────────────────────────────────────────────────────────────────┘ │ │
│ │ Hàng Tiền mặt (tỷ trọng = Cash/NAV) · Hàng Tổng cộng (Σ, %LN, Day %)          │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: GIAO DỊCH ──────────────────────────────────────────────────────────┐ │
│ │ [Loại ▼: Tất cả/Mua/Bán/Cổ tức/Phí] [Từ ngày] [Đến ngày] [RUN]            │ │
│ │ ┌─ TRANSACTIONS TABLE ──────────────────────────────────────────────────┐ │ │
│ │ │ Ngày       │ Loại │ Mã │ SL │ Giá │ Tổng │ Phí │ Trạng thái            │ │ │
│ │ │────────────┼──────┼────┼────┼─────┼──────┼─────┼───────────────────────┤ │ │
│ │ │ 19/09/2026 │ Mua  │ VNM│1000│85000│85.0M │ 0   │ Đã khớp               │ │ │
│ │ └───────────────────────────────────────────────────────────────────────────┘ │ │
│ │ Empty: "Chưa có giao dịch nào."                                                │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: PHÂN BỔ ────────────────────────────────────────────────────────────┐ │
│ │ Allocation chart: [Pie ▼] [Bar]  Sector / Asset Class / Security           │ │
│ │ ┌─ ALLOCATION TABLE ────────────────────────────────────────────────────┐ │ │
│ │ │ Nhóm ngành    │ Mục tiêu │ Thực tế  │ Chênh lệch │ Giá trị │ Số lượng │ │ │
│ │ │───────────────┼──────────┼──────────┼────────────┼─────────┼──────────┤ │ │
│ │ │ Ngân hàng     │ 30%      │ 38.2% 🔴   │ +8.2%      │ 57.3B   │ 5        │ │ │
│ │ │ Công nghệ     │ 25%      │ 22.1% 🟡   │ -2.9%      │ 33.1B   │ 3        │ │ │
│ │ │ Bất động sản  │ 20%      │ 18.5% ✅   │ -1.5%      │ 27.7B   │ 2        │ │ │
│ │ └───────────────────────────────────────────────────────────────────────────┘ │ │
│ │ 🟡 Drift > threshold (ANL-002 rebalance alert)                                 │ │
│ │ [↺ Đề xuất cân đối lại] → ANL-002  ← shown when Σ|drift| > 10%               │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: HIỆU SUẤT ──────────────────────────────────────────────────────────┐ │
│ │ Period: [1W] [1M] [3M] [6M] [1Y ●] [3Y] [All]  ← radio chips              │ │
│ │                                                                              │ │
│ │ ┌─ LINE CHART ──────────────────────────────────────────────────────────┐ │ │
│ │ │ Portfolio vs VN-Index normalized to 100                                │ │ │
│ │ └──────────────────────────────────────────────────────────────────────────┘ │ │
│ │                                                                              │ │
│ │ ┌─ METRICS GRID ────────────────────────────────────────────────────────┐ │ │
│ │ │ Total Return │ YTD │ 1Y │ 3Y CAGR │ Alpha │ Beta │ Sharpe │ Max DD │ │ │
│ │ │ 🔴<0 · 🟡0-2% · ✅>2%                                                  │ │ │
│ │ └─────────────────────────────────────────────────────────────────────────────┘ │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- 🔴 P&L < −5% → value red; 🟢 P&L > 0 → value green
- 🟡 Drift > threshold → row amber (ANL-002 rebalance alert per drift formula)
- ✅ Drift within ±threshold → green
- NAV = Σ(qty × currentPrice) + cashBalance · CostBasis = Σ(qty × avgCost)
- Position weight = position.marketValue / portfolio.totalValue × 100 (Σ weights + Cash = 100%)
- Period chips: active = blue background
- Chart: hover tooltip → date + Portfolio + Benchmark + Alpha per BC-15
- Loại (BUY/SELL/DIVIDEND/FEE) rendered via i18n keys — no raw enum text in UI
- Click position row → navigate to PFL-002c (positions detail)
- Click transaction row → navigate to PFL-002d (transactions detail)
- [↺ Đề xuất cân đối lại] → navigate to ANL-002 (rebalance workflow)
- Tab switch → restore scroll position + filters (context contract §3.2)

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| navBackBtn | Z-CMD | [NAV] | ✓ | S | always |
| editBtn | Z-CMD | [PRI] | ✓ | S | permission: Edit |
| deleteBtn | Z-CMD | [DES] | — | S | selected + authorized (R26, R37) |
| exportBtn | Z-CMD | [SEC] | — | S | LOADED |
| kpiTotalValue | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiGainLoss | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiTotalReturn | Z-SUB | KPI card | ✓ | M | LOADED |
| kpiTotalReturnPercent | Z-SUB | KPI card | ✓ | M | LOADED |
| tabBar | Z-WORK | tab strip | ✓ | L | always |
| tabOverview | Z-WORK | tab | ✓ | M | always |
| tabPositions | Z-WORK | tab | ✓ | M | always |
| tabTransactions | Z-WORK | tab | ✓ | M | always |
| tabAllocation | Z-WORK | tab | ✓ | M | always |
| tabPerformance | Z-WORK | tab | ✓ | M | always |
| performanceChart | Z-WORK | chart | ✓ | XL | LOADED |
| performancePeriodSelector | Z-WORK | radio group | — | M | tab: Hiệu suất |
| positionsTable | Z-WORK | table | ✓ | XL | tab: Vị thế |
| addPositionBtn | Z-WORK | [PRI +] | — | S | tab: Vị thế + permission: Edit |
| closePositionBtn | Z-WORK | [DES] | — | S | tab: Vị thế + selected |
| transactionsTable | Z-WORK | table | ✓ | XL | tab: Giao dịch |
| transactionFilter | Z-AUX | [▼__][__][__][RUN] | — | M | tab: Giao dịch |
| allocationChart | Z-WORK | chart | ✓ | XL | tab: Phân bổ |
| allocationTable | Z-WORK | table | ✓ | XL | tab: Phân bổ |
| rebalanceBtn | Z-WORK | [PRI] | — | S | tab: Phân bổ + drift > threshold |
| performanceChart | Z-WORK | chart | ✓ | XL | tab: Hiệu suất |
| performancePeriodSelector | Z-WORK | radio group | — | M | tab: Hiệu suất |
| metricsGrid | Z-WORK | KPI grid | ✓ | XL | tab: Hiệu suất |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| emptyStateMsg | Z-WORK | empty | — | L | EMPTY_TAB |
| errorState | Z-WORK | error banner | — | XL | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → PFL-001 | PFL002_21 |
| editBtn | click | open modal | UC-PFL-003 | MODAL (PFL-002b EDIT) | PFL002_6 |
| deleteBtn | click | confirm delete | UC-PFL-005 | DELETE_CONFIRMING → PFL-001 | PFL002_7 |
| exportBtn | click | export | UC-PFL-002 | File downloaded | PFL002_8 |
| tabBar | click | switch tab | — | LOADED (tab changed) | — |
| tabOverview | click | activate tab | — | LOADED | PFL002_14 |
| tabPositions | click | activate tab | — | LOADED | PFL002_15 |
| tabTransactions | click | activate tab | — | LOADED | PFL002_16 |
| tabAllocation | click | activate tab | — | LOADED | PFL002_17 |
| tabPerformance | click | activate tab | — | LOADED | PFL002_42 |
| periodSelector | change | reload performance | — | LOADING → LOADED | PFL002_43 |
| positionRow | click | navigate to detail | UC-PFL-007 | PAGE (PFL-002c) | PFL002_25 |
| transactionRow | click | navigate to detail | UC-PFL-002 | PAGE (PFL-002d) | PFL002_18 |
| addPositionBtn | click | open page | UC-PFL-006 | PAGE (PFL-002c) | PFL002_8 |
| closePositionBtn | click | open modal | UC-PFL-004 | MODAL (PFL-002d) | — |
| rebalanceBtn | click | navigate | ANL-002 | → ANL-002 | PFL002_69 |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Damodaran Ref |
|----|---------|------|:--:|---------------------------|
| `portfolioId` | Portfolio ID | UUID | ✓ | URL param |
| `name` | Tên danh mục | Text | | Portfolio.name |
| `currency` | Tiền tệ | Enum | | VND / USD |
| `totalValue` | Tổng NAV | Money | | Portfolio NAV — BC-14 |
| `totalGainLoss` | Lãi/Lỗ | Money | | Unrealized — BC-14 |
| `totalGainLossPercent` | % | Percentage | | Unrealized % — BC-14 |
| `positions[]` | Positions | Table | | API |
| `transactions[]` | Transactions | Table | | API |
| `performance` | Performance KPIs | Object | | PerformanceMetrics — BC-15 |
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

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| navBack | ← Back | NAV | Click [NAV ← Back] | — | — | — | Navigate to PFL-001 | PFL-001 loaded | — | LOADED | PFL002_21 |
| editBtn | Sửa | PRI | Click [Sửa] | UC-PFL-003 | — | permission: Edit | Open MODAL (PFL-002b) | MODAL | — | MODAL | PFL002_6 |
| deleteBtn | Xóa | DES | Click [Xóa] | UC-PFL-005 | portfolioId | Row selected | Confirm dialog → DELETE /api/portfolios/:id | PFL-001 | FORBIDDEN | CONFIRMING | PFL002_7 |
| exportBtn | Xuất Excel | SEC | Click [Xuất Excel] | UC-PFL-002 | — | — | Export positions/transactions to Excel | File downloaded | ERROR | LOADED | PFL002_8 |
| addPositionBtn | Thêm Position | PRI | Click [+ Thêm Position] | UC-PFL-006 | — | permission: Edit | Open PAGE (PFL-002c) | PAGE | — | PAGE | PFL002_8 |
| positionRow | click | navigate to detail | UC-PFL-007 | Row selected | Open PFL-002c page | PAGE | — | PAGE | PFL002_25 |
| transactionRow | click | navigate to detail | UC-PFL-002 | Row selected | Open PFL-002d page | PAGE | — | PAGE | PFL002_18 |
| tabSwitch | Tab switch | NAV | Click tab | UC-PFL-002 | tabId | — | Switch tab content | LOADED (tab changed) | — | LOADED | PFL002_14 |
| periodSelector | change | reload performance | — | period | Valid period | Reload performance tab | LOADING → LOADED | — | LOADING→LOADED | PFL002_43 |
| rebalanceBtn | click | navigate | ANL-002 | — | — | Navigate to ANL-002 | ANL-002 loaded | — | LOADED | PFL002_69 |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface PortfolioDetailQuery {
    portfolioId: string;
}

interface PerformanceRequest {
    portfolioId: string;
    period?: '1W' | '1M' | '3M' | '6M' | '1Y' | '3Y' | 'ALL';
}

interface PositionQuery {
    portfolioId: string;
    page?: number;
    size?: number;
    search?: string;
}
```

### 7.2 Result DTO

```typescript
interface PortfolioDetailDTO {
    id: string;
    name: string;
    currency: string;
    totalValue: Money;
    totalGainLoss: Money;
    totalGainLossPercent: number;
    currency: string;
    positions: PositionDTO[];
    transactions: TransactionDTO[];
    performance: PerformanceMetricsDTO;
    allocation: AllocationDTO[];
}

interface PerformanceMetricsDTO {
    totalReturn: number;
    totalReturnPercent: number;
    ytdReturn: number;
    ytdReturnPercent: number;
    year1Return: number;
    year1ReturnPercent: number;
    year3Cagr: number;
    alpha: number;
    beta: number;
    sharpeRatio: number;
    maxDrawdown: number;
    volatility: number;
    asOfDate: string;
    benchmarkReturn?: number;
}

interface PositionDTO {
    securityId: string;
    securitySymbol: string;
    securityName: string;
    quantity: number;
    avgCost: number;
    currentPrice: number;
    marketValue: Money;
    gainLoss: Money;
    gainLossPercent: number;
    weight: number;
    dayChangePercent: number;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `Currency` | `VND`, `USD` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | "Đang tải chi tiết danh mục..." (PFL002_22) |
| **LOADED** | Full content rendered, tabs active |
| **EMPTY_TAB** | Tab specific: "Chưa có position nào. [Thêm position]" / "Chưa có giao dịch nào." |
| **ERROR** | "Không thể tải chi tiết danh mục." (PFL002_12) + [Thử lại] (PFL002_13) |
| **NOT_FOUND** | "Không tìm thấy danh mục." (PFL002_12) + [Quay lại] |
| **NOT_PERMITTED** | "Không có quyền truy cập." |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: 4 parallel GETs OK
    LOADING --> ERROR: failure
    LOADED --> LOADED: filter/period change
    LOADED --> MODAL: click Sửa / Thêm Position
    LOADED --> MODAL: click Thêm Position
    LOADED --> CONFIRMING: click Xóa
    CONFIRMING --> LOADED: confirm OK
    LOADED --> DELETING: confirm OK
    DELETING --> PFL-001: DELETE OK
    LOADED --> EMPTY_TAB: tab has no data
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton KPI + tab skeleton
- `LOADING`: 4 parallel API calls in-flight, skeleton KPI + active tab skeleton
- `LOADED`: PortfolioDetailDTO + PositionDTO[] + TransactionDTO[] + PerformanceMetricsDTO received
- `EMPTY_TAB`: Tab has no data, contextual empty state
- `ERROR`: API failure, error banner + Retry
- `MODAL`: Click Sửa Position → PFL-002b modal open; Click Thêm Position → PFL-002c page open

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 39 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | navBackBtn | button [NAV] | Navigate Parent | — | — | UC-PFL-002 | LOADED |
| 2 | editBtn | button [PRI] | Edit Portfolio | — | — | UC-PFL-003 | LOADED |
| 3 | deleteBtn | button [DES] | Delete Portfolio | — | — | UC-PFL-005 | LOADED |
| 4 | exportBtn | button [SEC] | Export Excel | — | — | UC-PFL-002 | LOADED |
| 5 | kpiTotalValue | KPI card | Total NAV | PortfolioDetailDTO.totalValue | ALGO-PFL-001 | UC-PFL-002 | LOADED |
| 6 | kpiGainLoss | KPI card | Gain/Loss | PortfolioDetailDTO.totalGainLoss | ALGO-PFL-001 | UC-PFL-002 | LOADED |
| 7 | kpiTotalReturn | KPI card | Total Return | PerformanceMetricsDTO.totalReturn | ALGO-PFL-002 | UC-PFL-002 | LOADED |
| 8 | kpiTotalReturnPercent | KPI card | Total Return % | PerformanceMetricsDTO.totalReturnPercent | ALGO-PFL-002 | UC-PFL-002 | LOADED |
| 9 | tabOverview | tab | Tổng quan | — | — | UC-PFL-002 | LOADED |
| 10 | tabPositions | tab | Vị thế | — | — | UC-PFL-002 | LOADED |
| 11 | tabTransactions | tab | Giao dịch | — | — | UC-PFL-002 | LOADED |
| 12 | tabAllocation | tab | Phân bổ | — | — | UC-PFL-002 | LOADED |
| 13 | tabPerformance | tab | Hiệu suất | — | — | UC-PFL-002 | LOADED |
| 14 | periodSelector | select | Kỳ | PerformanceRequest.period | — | UC-PFL-002 | LOADED |
| 15 | performanceChart | chart line | Portfolio value | PerformanceMetricsDTO (series) | ALGO-PFL-002 | UC-PFL-002 | LOADED |
| 16 | positionsTable | table | Position list | PositionDTO[] | ALGO-PFL-006 | UC-PFL-006 | LOADED |
| 17 | positionRow | row | Position row | PositionDTO | ALGO-PFL-006 | UC-PFL-006 | LOADED |
| 18 | transactionRow | row | Transaction row | TransactionDTO | — | UC-PFL-002 | LOADED |
| 19 | allocationChart | chart | Allocation chart | AllocationDTO.bySector[] | ALGO-PFL-007 | UC-PFL-002 | LOADED |
| 20 | allocationTable | table | Allocation table | AllocationDTO.bySector[] | ALGO-PFL-007 | UC-PFL-002 | LOADED |
| 21 | metricsGrid | KPI grid | Performance KPIs | PerformanceMetricsDTO | ALGO-PFL-002 | UC-PFL-002 | LOADED |
| 22 | rebalanceBtn | button [PRI] | Rebalance | ANL-002 | UC-PFL-008 | LOADED |
| 23 | addPositionBtn | button [PRI] | Add Position | UC-PFL-006 | UC-PFL-006 | LOADED |
| 24 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 25 | emptyStateMsg | display | Empty tab | — | — | EMPTY_TAB |
| 26 | errorState | banner | API error | — | — | UC-PFL-002 | ERROR |

**Total: 26 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

- [x] §36A Domain Traceability present (≥10 rows) — §10: 26 rows
- [x] §36A DTO Field column filled — All rows map to DTO or —
- [x] §36A Use Case column filled — UC-PFL-002/003/005/006/007/008
- [x] §4 SDL Pattern Decision (SDL-A / T2 + FB-02) — §4.1
- [x] §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) — §4.2
- [x] §4 ASCII Wireframe (SDL glyphs) — §4.3
- [x] §4 Slot Sheet — §4.4
- [x] §4 Binding Sheet — §4.5
- [x] TypeScript DTO interfaces present — §7.1 / §7.2 / §7.3
- [x] State Machine present (≥3 states) — §9: 8 states
- [x] §36D Damodaran / Regulatory BC Mapping — §12
- [x] I18N keys ≥15 with screen prefix — §13: 93 keys `PFL002_N`
- [x] §14 Links (hierarchy + cross-link + context contract) — §14
- [x] §11 checklist itself present — This section

---

## §12 §36D — Damodaran BC Mapping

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
| PFL | Max Drawdown | Max(Peak − Trough) / Peak | Damodaran BC-15 / fn-formula #MaxDrawdown | Perf KPI maxDrawdown |
| PFL | Volatility | StdDev(daily returns) × √252 | Damodaran BC-15 / fn-formula #Volatility | Perf KPI volatility |
| PFL | Benchmark Return | VN-Index return | Damodaran BC-15 | Perf KPI benchmarkReturn |

**Total: 11 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "PFL002_1": "Chi tiết danh mục đầu tư",
  "PFL002_2": "Tổng giá trị tài sản ròng",
  "PFL002_3": "Lãi/Lỗ",
  "PFL002_4": "Tổng lợi nhuận",
  "PFL002_5": "% Lợi nhuận",
  "PFL002_6": "Sửa",
  "PFL002_7": "Xóa",
  "PFL002_8": "Thêm vị thế đầu tư",
  "PFL002_9": "Chưa có vị thế đầu tư nào",
  "PFL002_10": "Thêm vị thế đầu tư",
  "PFL002_11": "Chưa có giao dịch nào",
  "PFL002_12": "Đã xảy ra lỗi khi tải dữ liệu",
  "PFL002_13": "Tổng giá trị tài sản ròng",
  "PFL002_14": "Lãi/Lỗ",
  "PFL002_15": "Tổng lợi nhuận",
  "PFL002_16": "% Lợi nhuận",
  "PFL002_17": "Sửa",
  "PFL002_18": "Xóa",
  "PFL002_19": "Thêm vị thế đầu tư",
  "PFL002_20": "Chưa có vị thế đầu tư nào",
  "PFL002_21": "Quay lại",
  "PFL002_22": "Đang tải...",
  "PFL002_23": "Tên danh mục",
  "PFL002_24": "Lãi/Lỗ",
  "PFL002_25": "Vị thế đầu tư",
  "PFL002_26": "Giao dịch",
  "PFL002_27": "Phân bổ tài sản",
  "PFL002_28": "Số lượng",
  "PFL002_29": "Giá mua trung bình",
  "PFL002_30": "Tổng giá trị",
  "PFL002_31": "Hành động",
  "PFL002_32": "Tên chứng khoán",
  "PFL002_33": "Biến động",
  "PFL002_34": "Xem tất cả",
  "PFL002_35": "Ngày giao dịch",
  "PFL002_36": "Loại",
  "PFL002_37": "Mã chứng khoán",
  "PFL002_38": "Giá",
  "PFL002_39": "Trạng thái",
  "PFL002_40": "Đã khớp",
  "PFL002_41": "Chờ khớp",
  "PFL002_42": "Danh sách vị thế",
  "PFL002_43": "Giá hiện tại",
  "PFL002_44": "Tỷ trọng",
  "PFL002_45": "Lãi/Lỗ chưa thực hiện",
  "PFL002_46": "Day %",
  "PFL002_47": "Hành động",
  "PFL002_48": "Tên chứng khoán",
  "PFL002_49": "Giá trị",
  "PFL002_50": "Xuất Excel",
  "PFL002_51": "Tất cả",
  "PFL002_52": "Cổ tức",
  "PFL002_53": "Từ ngày",
  "PFL002_54": "Đến ngày",
  "PFL002_55": "Tổng",
  "PFL002_56": "Phí",
  "PFL002_57": "Chứng khoán",
  "PFL002_58": "Tiền mặt",
  "PFL002_59": "Mục tiêu vs Thực tế (Sector)",
  "PFL002_60": "Nhóm ngành",
  "PFL002_61": "Mục tiêu",
  "PFL002_62": "Thực tế",
  "PFL002_63": "Chênh lệch",
  "PFL002_64": "Overweight",
  "PFL002_65": "Gần mục tiêu",
  "PFL002_66": "Underweight",
  "PFL002_67": "Đề xuất cân đối lại",
  "PFL002_68": "Chạy Rebalance",
  "PFL002_69": "Số tiền",
  "PFL002_70": "Nguồn → Đích",
  "PFL002_71": "Tổng giao dịch",
  "PFL002_72": "Net",
  "PFL002_73": "Danh mục chính",
  "PFL002_74": "Đơn vị",
  "PFL002_75": "tỷ",
  "PFL002_76": "triệu",
  "PFL002_77": "Mua",
  "PFL002_78": "Bán",
  "PFL002_79": "Mua",
  "PFL002_80": "Bán",
  "PFL002_81": "1 tuần",
  "PFL002_82": "1 tháng",
  "PFL002_83": "3 tháng",
  "PFL002_84": "6 tháng",
  "PFL002_85": "1 năm",
  "PFL002_86": "3 năm",
  "PFL002_87": "CAGR 3 năm",
  "PFL002_88": "Alpha",
  "PFL002_89": "Beta",
  "PFL002_90": "Sharpe",
  "PFL002_91": "Sụt giảm tối đa",
  "PFL002_92": "Hiệu suất",
  "PFL002_93": "Biến động"
}
```

**§13 total: 93 keys. Format: `PFL002_N`. vi/en parity: OK. Status: PASS.**

---

## §14 Liên kết

- **Parent**: [PFL-001a](../001/a/SPEC.md)
- **Edit Modal**: [PFL-002b](../b/SPEC.md) — Create/Edit
- **Positions Tab**: [PFL-002c](../c/SPEC.md)
- **Transactions Tab**: [PFL-002d](../d/SPEC.md)
- **Domain**: [domain/design.md](../../../domain/design.md)
- **Entity**: [entity/design.md](../../../entity/design.md)
- **Damodaran BC-14**: Portfolio NAV — `fn-formula.md` #PORTFOLIO_NAV
- **Damodaran BC-15**: Performance Analytics — `fn-formula.md` #Alpha, #Beta, #Sharpe, #Volatility
- **Business Pattern**: [FB-02 Portfolio Master-Detail](../FINANCIAL_PATTERN_CATALOG.md#fb-02)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| PFL-001a | Parent (hierarchy) | inherits: companyId, periodId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002b | Cross-link (modal) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002c | Cross-link (page) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002d | Cross-link (page) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| ANL-002 | Cross-link (rebalance) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load portfolio detail

```
Given: User click portfolio row on PFL-001
When:  GET /api/portfolios/:id succeeds
Then:  KPI strip + 5 tabs display with data
And:   Tab "Tổng quan" active by default
```

#### AC-2: Tab switch

```
Given: User click tab "Vị thế"
When:  Tab switch
Then:  Positions table displays, tab "Vị thế" active
And:   Tab "Tổng quan" data cached
```

#### AC-3: Period change

```
Given: User on "Hiệu suất" tab, select "1Y"
When:  Period selector change
Then:  Performance chart reload with 1Y data
And:   Metric cards update to 1Y period
```

#### AC-4: Edit portfolio

```
Given: User click [Sửa] on PFL-002
When:  PFL-002b modal opens
Then:  Form pre-filled with current portfolio data
And:   Submit valid → LOADED + toast "Đã cập nhật"
```

#### AC-5: Delete portfolio

```
Given: User click [Xóa] on PFL-002
When:  Confirm dialog → confirm
Then:  DELETE /api/portfolios/:id succeeds
And:   Navigate to PFL-001
```

#### AC-6: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-7: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```
