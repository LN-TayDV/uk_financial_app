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

Xem chi tiết một danh mục đầu tư — KPI strip (NAV, P&L, performance), phân bổ tài sản, hiệu suất và hoạt động gần đây. Cho phép sửa danh mục (qua modal PFL-002b), xuất báo cáo và chuyển sang các màn con vị thế (PFL-002c) / giao dịch (PFL-002d) / rebalance (ANL-002a). Màn hình detail của subject được chọn từ PFL-001a.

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
| **Phân cấp (Hierarchy)** | `Parent`: PFL-001a (`parentScreen: PFL001A` trong registry) |
| **Điều hướng (Navigation)** | Entry point: PFL-001a click row → `/view/pfl/002/a?portfolioId=<id>`; deep-link `/view/pfl/002/a?portfolioId=<id>` |
| **Ngữ cảnh (Context Contract)** | `inherits`: portfolioId<br>`requiredParams`: `portfolioId`<br>`restoreOnBack`: true — khôi phục tab, filters, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| PFL-001a | Click vào danh mục (row) | PFL-002a | `navigateToChild('PFL002A', {portfolioId})` |
| PFL-002a | Click tab "Vị thế đầu tư" | PFL-002c | `navigateToChild('PFL002C', {portfolioId})` |
| PFL-002a | Click tab "Giao dịch" | PFL-002d | `navigateToChild('PFL002D', {portfolioId})` |
| PFL-002a | Click [Chạy Rebalance] | ANL-002a | `navigateToChild('ANL002A', {portfolioId})` |
| PFL-002a | Click [← Quay lại] | PFL-001a | `goBack()` (khôi phục params cha) |
| PFL-002a | Click [Sửa] | PFL-002b (MODAL) | `openModal(PFL-002b, {mode:'EDIT', portfolioId})` |
| Deep-link | `/view/pfl/002/a?portfolioId=<id>` | PFL-002a | `portfolioId` bắt buộc; ID không tồn tại → trạng thái NOT_FOUND |

> **Ghi chú (ANL-002a):** `portfolioId` được truyền sang ANL-002a theo context contract, nhưng
> ANL-002a hiện dùng mock riêng và chưa đọc `portfolioId` → `DOMAIN_GAP` sẽ được xử lý ở lát ANL.

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-02 Portfolio Master-Detail — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — Detail-centric: Z-CMD [NAV] + context + [PRI Sửa]/[DES Xóa], Z-SUB KPI strip, Z-WORK tab bar + tab panels. Detail tách từ master PFL-001a.
**Business Pattern:** FB-02 Portfolio Master-Detail — Z-SUB KPI strip là subject-level aggregate, Z-WORK tabs mỗi tab là một facet của subject (Tổng quan/Vị thế/Giao dịch/Phân bổ/Hiệu suất); 2 facet (Vị thế, Giao dịch) là child page.
**Phù hợp vì:** Task = xem chi tiết 1 danh mục với 5 facet, không có master list bên trong. 3 facet hiển thị inline; 2 facet có màn con riêng theo context contract nên tab đóng vai trò điều hướng (R08 + R23).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | [NAV ←] Title + Context bar + [PRI Sửa] [DES Xóa] [SEC Xuất Excel] | FP-06, FP-07 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | KPI strip: [Tổng NAV] [Lãi/Lỗ] [Tổng lợi nhuận] [Số vị thế] | FP-01 | R08 |
| Z-WORK | Center | Tab bar (Tổng quan/Vị thế/Giao dịch/Phân bổ/Hiệu suất) + tab panels | FP-08 | R07 |
| Tab: Tổng quan | Z-WORK panel | Metric cards + line chart + recent activity | FP-03, FP-04, FP-02 | — |
| Tab: Vị thế | Z-WORK → child page | Điều hướng sang PFL-002c (bảng vị thế) — không render inline | FP-02 | R07, R23 |
| Tab: Giao dịch | Z-WORK → child page | Điều hướng sang PFL-002d (bảng giao dịch) — không render inline | FP-02 | R07, R23 |
| Tab: Phân bổ | Z-WORK panel | Allocation list + target vs actual table + rebalance panel | FP-04, FP-02 | — |
| Tab: Hiệu suất | Z-WORK panel | Period selector + line chart + metrics grid | FP-04, FP-03 | — |

> **Quyết định phân bổ tab (2026-10-19):** "Vị thế" và "Giao dịch" là **child page** (PFL-002c / PFL-002d)
> theo registry + context contract (`parentScreen: PFL002A`, `requiredParams: portfolioId`). PFL-002a
> giữ 3 tab inline (Tổng quan / Phân bổ / Hiệu suất); 2 tab còn lại chỉ là trigger điều hướng —
> không render panel rỗng để tránh orphan UI.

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
│ │ [Tổng quan ●] [Vị thế →] [Giao dịch →] [Phân bổ ○] [Hiệu suất ○]         │ │
│ │   (→ = điều hướng sang PFL-002c / PFL-002d, mang theo portfolioId)        │ │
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
│ ┌─ TAB: VỊ THẾ (→ ĐIỀU HƯỚNG PFL-002c) ──────────────────────────────────┐ │
│ │ Click tab → navigateToChild('PFL002C', {portfolioId})                       │ │
│ │ Bảng vị thế, [+ Thêm Position], [Đóng Position] thuộc PFL-002c.             │ │
│ └──────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: GIAO DỊCH (→ ĐIỀU HƯỚNG PFL-002d) ─────────────────────────────────┐ │
│ │ Click tab → navigateToChild('PFL002D', {portfolioId})                       │ │
│ │ Bảng giao dịch + filter toolbar thuộc PFL-002d.                             │ │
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
| tabPositions | Z-WORK | tab (→ PFL-002c) | ✓ | M | always + portfolioId hợp lệ |
| tabTransactions | Z-WORK | tab (→ PFL-002d) | ✓ | M | always + portfolioId hợp lệ |
| tabAllocation | Z-WORK | tab | ✓ | M | always |
| tabPerformance | Z-WORK | tab | ✓ | M | always |
| performanceChart | Z-WORK | chart | ✓ | XL | tab: Hiệu suất |
| performancePeriodSelector | Z-WORK | radio group | — | M | tab: Hiệu suất |
| metricsGrid | Z-WORK | KPI grid | ✓ | XL | tab: Hiệu suất |
| allocationChart | Z-WORK | chart | ✓ | XL | tab: Phân bổ |
| allocationTable | Z-WORK | table | ✓ | XL | tab: Phân bổ |
| rebalanceBtn | Z-WORK | [PRI] | — | S | tab: Phân bổ + drift > threshold |
| recentActivityList | Z-WORK | list | ✓ | M | tab: Tổng quan |
| deleteConfirmModal | Z-DLG | dialog | — | M | deleteBtn → DELETE_CONFIRMING |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| notFoundState | Z-WORK | empty | — | L | NOT_FOUND (portfolioId không tồn tại) |
| errorState | Z-WORK | error banner | — | XL | ERROR |
| emptyStateMsg | Z-WORK | empty | — | L | EMPTY_TAB |

> **Slot thuộc màn con (không render trong PFL-002a):** `positionsTable`, `addPositionBtn`,
> `closePositionBtn` → PFL-002c; `transactionsTable`, `transactionFilter` → PFL-002d.
> Xem SPEC PFL-002c / PFL-002d.

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| navBackBtn | click | navigate | — | → PFL-001a | PFL002_21 |
| editBtn | click | open modal | UC-PFL-003 | MODAL (PFL-002b EDIT) | PFL002_6 |
| deleteBtn | click | confirm delete | UC-PFL-005 | DELETE_CONFIRMING | PFL002_7 |
| deleteConfirmModal → Xác nhận | click | soft delete (MOCK: status → INACTIVE) | UC-PFL-005 | DELETING → PFL-001a | PFL002_98 |
| exportBtn | click | export positions/transactions | UC-PFL-002 | File downloaded (.xls) | PFL002_99 |
| tabBar | click | switch tab | — | LOADED (tab changed) | — |
| tabOverview | click | activate tab | — | LOADED | PFL002_14 |
| tabPositions | click | navigate to child page | UC-PFL-006 | PAGE (PFL-002c) | PFL002_15 |
| tabTransactions | click | navigate to child page | UC-PFL-002 | PAGE (PFL-002d) | PFL002_16 |
| tabAllocation | click | activate tab | — | LOADED | PFL002_17 |
| tabPerformance | click | activate tab | — | LOADED | PFL002_92 |
| periodSelector | change | reload performance | — | LOADING → LOADED | PFL002_85 |
| rebalanceBtn | click | navigate | ANL-002 | → ANL-002a | PFL002_68 |
| notFoundState → Quay lại | click | navigate | — | → PFL-001a | PFL002_21 |
| errorState → Thử lại | click | reload | UC-PFL-002 | LOADING → LOADED | PFL002_13 |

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
| navBack | ← Quay lại | NAV | Click [NAV ← Quay lại] | — | — | — | Navigate to PFL-001a (giữ params cha) | PFL-001a loaded | — | LOADED | PFL002_21 |
| editBtn | Sửa | PRI | Click [Sửa] | UC-PFL-003 | portfolioId | permission: Edit | Open MODAL (PFL-002b EDIT) | MODAL | — | MODAL | PFL002_6 |
| editBtn → saved | Đã cập nhật | — | Modal emit `saved` | UC-PFL-003 | PortfolioEditVO | name bắt buộc (modal) | Cập nhật tên/trạng thái danh mục đang xem | Toast "Đã cập nhật danh mục" | — | LOADED | PFL002_97 |
| deleteBtn | Xóa | DES | Click [Xóa] | UC-PFL-005 | portfolioId | Row selected | Mở confirm dialog | DELETE_CONFIRMING | FORBIDDEN | DELETE_CONFIRMING | PFL002_7 |
| confirmDelete | Xóa | DES | Click [Xóa] trong confirm | UC-PFL-005 | portfolioId | đã confirm | MOCK: status → INACTIVE rồi `goBack()` | PFL-001a loaded | — | DELETING → PFL-001a | PFL002_98 |
| exportBtn | Xuất Excel | SEC | Click [Xuất Excel] | UC-PFL-002 | — | — | Xuất tổng quan + vị thế + giao dịch ra file .xls | File downloaded | ERROR | LOADED | PFL002_99 |
| tabPositions | Vị thế đầu tư | NAV | Click tab | UC-PFL-006 | portfolioId | portfolioId hợp lệ | `navigateToChild('PFL002C', {portfolioId})` | PFL-002c loaded | — | PAGE | PFL002_15 |
| tabTransactions | Giao dịch | NAV | Click tab | UC-PFL-002 | portfolioId | portfolioId hợp lệ | `navigateToChild('PFL002D', {portfolioId})` | PFL-002d loaded | — | PAGE | PFL002_16 |
| tabSwitch | Tab switch | NAV | Click tab (inline) | UC-PFL-002 | tabId | — | Switch tab content (Tổng quan / Phân bổ / Hiệu suất) | LOADED (tab changed) | — | LOADED | PFL002_14 |
| periodSelector | change | reload performance | — | period | Valid period | Reload performance tab | LOADING → LOADED | — | LOADING→LOADED | PFL002_85 |
| rebalanceBtn | Chạy Rebalance | PRI | Click [Chạy Rebalance] | — | portfolioId | portfolioId hợp lệ | `navigateToChild('ANL002A', {portfolioId})` | ANL-002a loaded | — | LOADED | PFL002_68 |
| retryLoad | Thử lại | — | Click [Thử lại] | UC-PFL-002 | portfolioId | — | Nạp lại danh mục (ERROR/NOT_FOUND → LOADING → LOADED) | LOADED | ERROR | LOADING | PFL002_13 |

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
    status: PortfolioStatus;
    totalValue: Money;
    totalCost: Money;
    totalGainLoss: Money;
    totalGainLossPercent: number;
    cashBalance: Money;
    positionCount: number;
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
| **LOADING** | "Đang tải..." (PFL002_22) — skeleton KPI + skeleton tabs |
| **LOADED** | Full content rendered, tab "Tổng quan" active |
| **EMPTY_TAB** | Tab specific (PFL-002c/d): "Chưa có vị thế đầu tư nào." (PFL002_9) / "Chưa có giao dịch nào." (PFL002_11) |
| **ERROR** | "Đã xảy ra lỗi khi tải dữ liệu" (PFL002_12) + [Thử lại] (PFL002_13) |
| **NOT_FOUND** | "Không tìm thấy danh mục" (PFL002_96) + [Quay lại] (PFL002_21) — hiển thị khi `portfolioId` không tồn tại trong registry mock |
| **MODAL** | PFL-002b (EDIT) — form sửa danh mục |
| **DELETE_CONFIRMING** | "Xác nhận xóa danh mục" (PFL002_93) + cảnh báo (PFL002_100) |
| **NOT_PERMITTED** | "Không có quyền truy cập." |

> **Không trùng trạng thái:** `NOT_FOUND` và `ERROR` là hai trạng thái riêng biệt — màn chỉ set
> `notFound` khi ID không tồn tại, `error` khi tải dữ liệu thất bại. [Thử lại] nạp lại danh mục hiện tại.

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount
    LOADING --> LOADED: 4 parallel GETs OK
    LOADING --> ERROR: failure
    LOADING --> NOT_FOUND: portfolioId không tồn tại
    LOADED --> LOADED: filter/period change
    LOADED --> MODAL: click Sửa
    LOADED --> CONFIRMING: click Xóa
    CONFIRMING --> DELETING: confirm OK
    DELETING --> PFL-001a: quay lại danh sách
    LOADED --> PAGE: click tab Vị thế / Giao dịch / Chạy Rebalance
    PAGE --> PFL-002c: navigateToChild('PFL002C')
    PAGE --> PFL-002d: navigateToChild('PFL002D')
    PAGE --> ANL-002a: navigateToChild('ANL002A')
    LOADED --> EMPTY_TAB: tab has no data
    ERROR --> LOADING: retry
    NOT_FOUND --> LOADING: retry / Quay lại
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, skeleton KPI + tab skeleton
- `LOADING`: 4 parallel API calls in-flight, skeleton KPI + active tab skeleton
- `LOADED`: PortfolioDetailDTO + PositionDTO[] + TransactionDTO[] + PerformanceMetricsDTO received
- `EMPTY_TAB`: Tab has no data, contextual empty state
- `ERROR`: API failure, error banner + Retry
- `NOT_FOUND`: `portfolioId` không tồn tại trong registry mock → thông báo + [Quay lại]
- `MODAL`: Click Sửa → PFL-002b modal open (EDIT)
- `CONFIRMING` / `DELETING`: Click Xóa → confirm dialog → soft delete (MOCK) → quay lại PFL-001a
- `PAGE`: Click tab điều hướng (Vị thế / Giao dịch) hoặc [Chạy Rebalance] → chuyển sang màn con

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
| 10 | tabPositions | tab (→ PFL-002c) | Vị thế → child page | PortfolioDetailDTO.positions | ALGO-PFL-006 | UC-PFL-006 | PAGE |
| 11 | tabTransactions | tab (→ PFL-002d) | Giao dịch → child page | PortfolioDetailDTO.transactions | — | UC-PFL-002 | PAGE |
| 12 | tabAllocation | tab | Phân bổ | — | — | UC-PFL-002 | LOADED |
| 13 | tabPerformance | tab | Hiệu suất | — | — | UC-PFL-002 | LOADED |
| 14 | periodSelector | select | Kỳ | PerformanceRequest.period | — | UC-PFL-002 | LOADED |
| 15 | performanceChart | chart line | Portfolio value | PerformanceMetricsDTO (series) | ALGO-PFL-002 | UC-PFL-002 | LOADED |
| 16 | allocationChart | chart | Allocation chart | AllocationDTO.bySector[] | ALGO-PFL-007 | UC-PFL-002 | LOADED |
| 17 | allocationTable | table | Allocation table | AllocationDTO.bySector[] | ALGO-PFL-007 | UC-PFL-002 | LOADED |
| 18 | metricsGrid | KPI grid | Performance KPIs | PerformanceMetricsDTO | ALGO-PFL-002 | UC-PFL-002 | LOADED |
| 19 | rebalanceBtn | button [PRI] | Rebalance → ANL-002a | ANL-002 | UC-PFL-008 | PAGE |
| 20 | recentActivityList | list | Hoạt động gần đây | TransactionDTO[] | — | UC-PFL-002 | LOADED |
| 21 | deleteConfirmModal | dialog | Xác nhận xóa | PortfolioDetailDTO.status | — | UC-PFL-005 | CONFIRMING |
| 22 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 23 | emptyStateMsg | display | Empty tab | — | — | EMPTY_TAB |
| 24 | errorState | banner | API error | — | — | UC-PFL-002 | ERROR |
| 25 | notFoundState | empty | Danh mục không tồn tại | — | — | UC-PFL-002 | NOT_FOUND |

**Total: 25 items. Status: PASS (≥10).**

> **Slot thuộc màn con:** `positionsTable`, `positionRow`, `addPositionBtn`, `closePositionBtn`
> (PFL-002c) và `transactionsTable`, `transactionRow`, `transactionFilter` (PFL-002d) được trace
> trong SPEC của màn con tương ứng — PFL-002a chỉ giữ trigger điều hướng.

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 25 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL-002/003/005/006/007/008 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2 + FB-02) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states) | PASS | §9: 9 states (INITIAL/LOADING/LOADED/ERROR/NOT_FOUND/MODAL/CONFIRMING/DELETING/PAGE) |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 101 keys `PFL002_N` (runtime `PFL002A_N`), vi/en parity 101/101 |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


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

> **Namespace:** SPEC và runtime dùng prefix `PFL002A_N` theo hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}` 
> (screen ID = `PFL002` + variant `A` = `PFL002A`). Validator `.claude/skills/uk-design/scripts/validate_spec_structure.py` 
> extract variant từ path `PFL/002/a/SPEC.md`.
>
> **Parity:** vi/en = 101/101, không key trùng. Giá trị dưới đây lấy trực tiếp từ runtime
> `src/views/pfl/002/a/pfl002.vm.ts`.

```json
{
  "PFL002A_1": "Chi tiết danh mục đầu tư",
  "PFL002A_CTX": "Mã danh mục",
  "PFL002A_2": "Tổng giá trị tài sản ròng",
  "PFL002A_3": "Lãi/Lỗ",
  "PFL002A_4": "Tổng lợi nhuận",
  "PFL002A_5": "% Lợi nhuận",
  "PFL002A_6": "Sửa",
  "PFL002A_7": "Xóa",
  "PFL002A_8": "Thêm vị thế đầu tư",
  "PFL002A_9": "Chưa có vị thế đầu tư nào",
  "PFL002A_10": "Thêm vị thế đầu tư",
  "PFL002A_11": "Chưa có giao dịch nào",
  "PFL002A_12": "Đã xảy ra lỗi khi tải dữ liệu",
  "PFL002A_13": "Thử lại",
  "PFL002A_14": "Tổng quan",
  "PFL002A_15": "Vị thế đầu tư",
  "PFL002A_16": "Giao dịch",
  "PFL002A_17": "Phân bổ tài sản",
  "PFL002A_18": "Số lượng",
  "PFL002A_19": "Giá mua trung bình",
  "PFL002A_20": "Tổng giá trị",
  "PFL002A_21": "Quay lại",
  "PFL002A_22": "Đang tải...",
  "PFL002A_23": "Tên danh mục",
  "PFL002A_24": "Hiệu suất (12 tháng)",
  "PFL002A_25": "Lợi nhuận YTD",
  "PFL002A_26": "Số vị thế",
  "PFL002A_27": "Chưa thực hiện",
  "PFL002A_28": "Portfolio",
  "PFL002A_29": "Benchmark",
  "PFL002A_30": "YTD",
  "PFL002A_31": "Lợi nhuận 1N",
  "PFL002A_32": "Biến động",
  "PFL002A_33": "Hoạt động gần đây",
  "PFL002A_34": "Xem tất cả",
  "PFL002A_35": "Ngày giao dịch",
  "PFL002A_36": "Loại",
  "PFL002A_37": "Mã chứng khoán",
  "PFL002A_38": "Giá",
  "PFL002A_39": "Trạng thái",
  "PFL002A_40": "Đã khớp",
  "PFL002A_41": "Chờ khớp",
  "PFL002A_42": "Danh sách vị thế",
  "PFL002A_43": "Giá hiện tại",
  "PFL002A_44": "Tỷ trọng",
  "PFL002A_45": "Lãi/Lỗ chưa thực hiện",
  "PFL002A_46": "Day %",
  "PFL002A_47": "Hành động",
  "PFL002A_48": "Tiền mặt / Cash",
  "PFL002A_49": "Tổng cộng",
  "PFL002A_50": "Xuất Excel",
  "PFL002A_51": "Tất cả",
  "PFL002A_52": "Cổ tức",
  "PFL002A_53": "Từ ngày",
  "PFL002A_54": "Đến ngày",
  "PFL002A_55": "Tổng",
  "PFL002A_56": "Phí",
  "PFL002A_57": "Chứng khoán",
  "PFL002A_58": "Tiền mặt",
  "PFL002A_59": "Mục tiêu vs Thực tế (Sector)",
  "PFL002A_60": "Nhóm ngành",
  "PFL002A_61": "Mục tiêu",
  "PFL002A_62": "Thực tế",
  "PFL002A_63": "Chênh lệch",
  "PFL002A_64": "Overweight",
  "PFL002A_65": "Gần mục tiêu",
  "PFL002A_66": "Underweight",
  "PFL002A_67": "Đề xuất cân đối lại",
  "PFL002A_68": "Chạy Rebalance",
  "PFL002A_69": "Số tiền",
  "PFL002A_70": "Nguồn → Đích",
  "PFL002A_71": "Tổng giao dịch",
  "PFL002A_72": "Net",
  "PFL002A_73": "Phí ước tính",
  "PFL002A_74": "Danh mục chính",
  "PFL002A_75": "Đơn vị",
  "PFL002A_76": "Tỷ",
  "PFL002A_77": "triệu",
  "PFL002A_78": "nghìn",
  "PFL002A_79": "Mua",
  "PFL002A_80": "Bán",
  "PFL002A_81": "1 tuần",
  "PFL002A_82": "1 tháng",
  "PFL002A_83": "3 tháng",
  "PFL002A_84": "6 tháng",
  "PFL002A_85": "1 năm",
  "PFL002A_86": "3 năm",
  "PFL002A_87": "CAGR 3 năm",
  "PFL002A_88": "Alpha",
  "PFL002A_89": "Beta",
  "PFL002A_90": "Sharpe",
  "PFL002A_91": "Sụt giảm tối đa",
  "PFL002A_92": "Hiệu suất",
  "PFL002A_93": "Xác nhận xóa danh mục",
  "PFL002A_94": "không?",
  "PFL002A_95": "Bạn có chắc muốn xóa danh mục",
  "PFL002A_96": "Không tìm thấy danh mục",
  "PFL002A_97": "Đã cập nhật danh mục",
  "PFL002A_98": "Đã ngừng hoạt động danh mục",
  "PFL002A_99": "Đã xuất Excel",
  "PFL002A_100": "Danh mục sẽ chuyển sang trạng thái ngừng hoạt động",
}
```

**§13 total: 101 keys. Format: `PFL002A_N`. vi/en parity: OK (101/101). Status: PASS.**

> **Ghi chú phạm vi:** các key dùng cho bảng vị thế / bảng giao dịch (`PFL002A_8`, `_9`, `_10`, `_11`,
> `_18`, `_19`, `_20`, `_35`–`_41`, `_42`, `_43`, `_45`, `_46`, `_47`, `_48`, `_52`, `_53`,
> `_54`, `_55`, `_56`, `_57`) là từ vựng dùng chung cho màn con PFL-002c / PFL-002d và cho báo cáo
> xuất Excel của PFL-002a; PFL-002a không render bảng vị thế/giao dịch inline.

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
| PFL-001a | Parent (hierarchy) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002b | Cross-link (modal) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002c | Child page (tab "Vị thế") | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002d | Child page (tab "Giao dịch") | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| ANL-002a | Cross-link (rebalance) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load portfolio detail

```
Given: User click portfolio row on PFL-001a
When:  GET /api/portfolios/:id succeeds
Then:  KPI strip + tab bar (5 tabs) display with data
And:   Tab "Tổng quan" active by default
And:   portfolioId lấy từ query string
```

#### AC-2: Tab switch

```
Given: User click tab "Phân bổ" (inline tab)
When:  Tab switch
Then:  Allocation panel displays, tab "Phân bổ" active
And:   Tab "Tổng quan" data cached

Given: User click tab "Vị thế đầu tư" hoặc "Giao dịch"
When:  Tab click
Then:  Điều hướng sang PFL-002c / PFL-002d kèm portfolioId (không render panel rỗng)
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
Given: User click [Sửa] on PFL-002a
When:  PFL-002b modal opens
Then:  Form pre-filled with current portfolio data
And:   Submit valid → LOADED + tên/trạng thái mới hiển thị trên header + toast "Đã cập nhật danh mục"
```

#### AC-5: Delete portfolio

```
Given: User click [Xóa] on PFL-002a
When:  Confirm dialog → confirm
Then:  MOCK: danh mục chuyển status = INACTIVE (API DELETE chưa có)
And:   Navigate to PFL-001a + toast "Đã ngừng hoạt động danh mục"
```

#### AC-6: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR

Given: portfolioId không tồn tại trong registry mock
When:  State = NOT_FOUND
Then:  "Không tìm thấy danh mục" + [Quay lại] (không rơi vào ERROR)
```

#### AC-7: Export

```
Given: User click [Xuất Excel]
When:  Export runs
Then:  File .xls tải về gồm tổng quan + danh sách vị thế + danh sách giao dịch
And:   Toast "Đã xuất Excel"
```

#### AC-8: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
And:   Không có control không hành vi (nút giả, panel rỗng)
```
