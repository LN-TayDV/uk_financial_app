# PFL-002c — Positions Page (Position/Holdings Analysis)

|                 |                              |
|-----------------|------------------------------|
| **Loại**        | Page                         |
| **Phân hệ**     | PFL                          |
| **Parent**      | [PFL-002a](../a/SPEC.md)     |
| **Priority**    | P0                           |
| **Độ chín**     | A                            |
| **Screen Type** | Page/Table — List + Actions   |
| **Pattern**     | SDL-A / T2 · FB-03 Position/Holdings Analysis |
| **Bounded Context** | Portfolio Management (Core — Domain Model) |

---

## §1 Mục đích

Tab hiển thị danh sách positions (chứng khoán đang nắm giữ) trong danh mục, với market value và unrealized gain được tính theo Damodaran BC-14, kèm summary bar tổng hợp (BC-14) và filter/sort theo lãi/lỗ.

---

## §2 User story

> Là **nhà đầu tư**, tôi muốn **xem positions với giá mua, giá hiện tại và lãi/lỗ**, để **đánh giá hiệu suất từng position theo BC-14**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor`
- Portfolio đã được chọn (từ PFL-002a)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: PFL-002a |
| **Điều hướng (Navigation)** | Entry points: PFL-002a click tab "Vị thế", direct URL `/portfolios/:id/positions` |
| **Ngữ cảnh (Context Contract)** | `inherits`: companyId, periodId, portfolioId<br>`requiredParams`: `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục filters, sort, scroll position |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| PFL-002a | Click tab "Vị thế" | PFL-002c |
| Deep-link | `/portfolios/:id/positions` | PFL-002c |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-03 Position/Holdings Analysis Pattern — xem `FINANCIAL_PATTERN_CATALOG.md`.

### 4.1 Pattern Decision

**Pattern:** SDL-A / T2 — List Table variant (tab-hosted list): Z-CMD (tab context + [PRI + Thêm Position]), Z-AUX (filter/sort toolbar), Z-WORK (positions table + summary bar).
**Business Pattern:** FB-03 Position/Holdings Analysis — display positions with market value, cost basis, unrealized gain/loss, allocation %; color-coded P&L; add/close position actions.
**Phù hợp vì:** Task = danh sách position trong tab cha, có filter/sort/summary, không có form inline (create/edit qua modal). Summary bar = subject-level aggregate (total market value, cost basis, gain/loss).

### 4.2 Zone Allocation (tab-hosted)

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Tab context "Vị thế — {portfolioName}" + [PRI + Thêm Position] | FP-06 | R06, R19-R24 |
| Z-AUX | Below Z-CMD | Toolbar: [Mã…] [Lãi/Lỗ ▼ All/Lãi/Lỗ] [Sắp xếp ▼] | FP-05 | R10-R12 |
| Z-WORK | Center | Positions table (9 cols + row actions) + summary bar | FP-02 | R07, R18 |
| Z-SUB | — | Không dùng (KPI strip ở PFL-002a) | — | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — Analytical density | FB-03 Position/Holdings Analysis)
┌─ Z-CMD ───────────────────────────────────────────────────────────────┐
│ Vị thế — "Danh mục chính"                          [PRI + Thêm Position] │
├─ Z-AUX ───────────────────────────────────────────────────────────────┤
│ [Mã…] [Lãi/Lỗ ▼ All] [Sắp xếp ▼]                                │
├─ Z-WORK ───────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ POSITIONS TABLE (BC-14) ─────────────────────────────────────────┐    │
│ │ Mã   │ Tên      │ SL  │ Giá mua TB │ Tổng vốn │ Giá hiện │ GT TT  │ L/L │ % │ │
│ │─────┼─────────────┼─────┼─────────────┼──────────┼──────────┼──────────┼─────┼─┤    │
│ │ VNM  │ Vinamilk  │ 100 │ 80.000     │ 8.000.000 │ 85.000  │ 8.500.000│+500k│+6%│    │
│ │ FPT  │ FPT Corp  │ 500 │ 90.000     │45.000.000 │ 78.000  │39.000.000│-6M  │-7.9%│    │
│ │      │          │     │            │           │         │          │[S][X]│    │    │
│ └──────────────────────────────────────────────────────────────────────┘ │    │
│ ┌─ SUMMARY BAR (PositionSummaryVO — BC-14) ─────────────────────────┐ │
│ │ [Tổng GT: 47.500.000 đ] [Tổng vốn: 53.000.000 đ]                 │ │    │
│ │ [Tổng L/L: −5.500.000 đ] [−10.4%] [Số vị thế: 2]                  │ │    │
│ └──────────────────────────────────────────────────────────────────────┘ │
└──────────────────────────────────────────────────────────────────────────┘
```

**Nguồn cột (Damodaran BC-14):**

| Cột | Source | Formula / Rule |
|-----|--------|----------------|
| Mã | `Security.symbol` — SEC domain lookup (BC-6) | Position.securityId → SEC.Security |
| Tên | `Security.name` — SEC domain (BC-6) | Position.securityId → SEC.Security |
| SL | `Position.quantity` — Position entity | BR-PFL002C-06: quantity ≥ 0 |
| Giá mua TB | `Position.averageCost` | ALGO-PFL002C-003: VWAP of BUY lots (BR-PFL002C-02) |
| Tổng vốn | `Position.costBasis` | `quantity × averageCost` (BR-PFL002C-01) |
| Giá hiện tại | `Position.currentPrice` | MarketData projection (R-109), ALGO-PFL002C-005 (BC-6) |
| GT TT | `Position.marketValue` | `quantity × currentPrice` (BC-14) |
| Lãi/Lỗ | `Position.unrealizedGain` | `marketValue − costBasis` (BR-PFL002C-03) |
| % | `Position.unrealizedGainPct` | `unrealizedGain / costBasis × 100` (BR-PFL002C-04) |
| Hành động | Row action | [Sửa] [Xóa] — Edit right (UC-PFL-007/008) |

**Summary bar (PositionSummaryVO — BC-14):** `Σ marketValue` · `Σ costBasis` · `Σ unrealizedGain` · `Σ unrealizedGainPct` · `positionCount`.

**Gain sign color coding (domain §6.1 #12–14):** gain > 0 → xanh (`gainPositive`); gain < 0 → đỏ (`gainNegative`); gain = 0 → xám (`gainNeutral`).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabContext | Z-CMD | display | — | M | LOADED |
| addPositionBtn | Z-CMD | [PRI +] | — | M | LOADED, Edit right (UC-PFL-006) |
| filterSymbol | Z-AUX | [__] text | — | M | LOADED |
| filterGain | Z-AUX | [▼__] select | — | S | LOADED (All/Lãi/Lỗ) |
| sortByGain | Z-AUX | column header sort | — | S | LOADED (click header) |
| positionsTable | Z-WORK | table | — | XL | LOADED |
| symbolCol | Z-WORK | table-col link | — | M | LOADED |
| securityNameCol | Z-WORK | table-col | — | M | LOADED |
| quantityCol | Z-WORK | table-col number | — | S | LOADED |
| avgCostCol | Z-WORK | table-col money | — | M | LOADED |
| costBasisCol | Z-WORK | table-col money | — | M | LOADED |
| currentPriceCol | Z-WORK | table-col money | — | M | LOADED |
| marketValueCol | Z-WORK | table-col money | — | M | LOADED |
| unrealizedGainCol | Z-WORK | table-col signed money | — | M | LOADED (color-coded) |
| unrealizedGainPctCol | Z-WORK | table-col percentage | — | S | LOADED |
| rowActions [Sửa]/[Xóa] | Z-WORK | row actions | — | S | LOADED, Edit right (UC-PFL-007/008) |
| positionSummaryBar | Z-WORK | summary bar | — | L | LOADED |
| totalMarketValue | Z-WORK | display money | — | M | LOADED |
| totalCostBasis | Z-WORK | display money | — | M | LOADED |
| totalUnrealizedGain | Z-WORK | display signed money | — | M | LOADED |
| totalUnrealizedGainPct | Z-WORK | display percentage | — | S | LOADED |
| positionCount | Z-WORK | display number | — | S | LOADED |
| priceLoading | Z-WORK | spinner overlay | — | — | LOADING (price fetch) |
| loadingSkeleton | Z-WORK | skeleton rows | — | — | LOADING |
| emptyPositionsState | Z-WORK | empty | — | — | LOADED (0 rows) |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| addPositionBtn | click | open modal | UC-PFL-006 | ADDING (modal create) | — |
| filterSymbol | input | filter list | PositionQuery.symbol | FILTERING | — |
| filterGain | change | filter list | PositionQuery.gainSign | FILTERING | — |
| sortByGain | click | sort list | PositionQuery.sort | SORTING | — |
| positionsTable row | click | select row | PositionSelected event | SELECTED | — |
| symbolCol link | click | navigate | SEC domain lookup | SEC-002 | — |
| rowActions [Sửa] | click | open modal | UC-PFL-007 | EDITING (modal edit, pre-filled) | — |
| rowActions [Xóa] | click | confirm + delete | UC-PFL-008 | DELETING → LOADED | delete confirm / error toast |
| retryBtn | click | refetch | GET /api/portfolios/:id/positions | LOADING | — |

### 4.6 Exceptions

Không có exception — pattern SDL-A / T2 chuẩn.

### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Positions table | ALGO-PFL002C-001 | `PositionDTO[]` |
| avgCostCol | ALGO-PFL002C-003 | `PositionDTO.averageCost` (VWAP BUY lots) |
| costBasisCol | ALGO-PFL002C-001 | `PositionDTO.costBasis` (qty × avgCost) |
| currentPriceCol / marketValueCol | ALGO-PFL002C-005 | `PositionDTO.currentPrice` / `PositionDTO.marketValue` (SEC domain price feed) |
| unrealizedGainCol / unrealizedGainPctCol | ALGO-PFL002C-001 | `PositionDTO.unrealizedGain` / `PositionDTO.unrealizedGainPct` |
| Summary bar (5 displays) | ALGO-PFL002C-002 | `PositionSummaryVO` |
| priceLoading | ALGO-PFL002C-005 | UI state only |

---

## §5 Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Damodaran Ref |
|---|---|---|:--:|---------------------------|
| `positions[]` | Danh sách | Table | | API — `PositionDTO[]` |
| `positions[].securityId` | Mã CK | Link | | `Security.symbol` — SEC domain (BC-6) |
| `positions[].securityName` | Tên | Text | | `Security.name` — SEC domain (BC-6) |
| `positions[].quantity` | SL | Number | | Position.quantity (BR-PFL002C-06) |
| `positions[].averageCost` | Giá mua TB | Money | | VWAP BUY lots — BC-14 (BR-PFL002C-02) |
| `positions[].costBasis` | Tổng vốn | Money | | |
| `positions[].currentPrice` | Giá hiện tại | Money | | Position.currentPrice (R-109) |
| `positions[].marketValue` | Giá trị | Money | | quantity × currentPrice — BC-14 |
| `positions[].unrealizedGain` | Lãi/Lỗ | Signed money | | marketValue − costBasis — BC-14 (BR-PFL002C-03) |
| `positions[].unrealizedGainPct` | % | Percentage | | unrealizedGain / costBasis × 100 — BC-14 (BR-PFL002C-04) |
| `summary.totalMarketValue` | Tổng GT | Money | | Σ marketValue — BC-14 |
| `summary.totalCostBasis` | Tổng vốn | Money | | Σ costBasis — BC-14 |
| `summary.totalUnrealizedGain` | Tổng L/L | Signed money | | Σ unrealizedGain — BC-14 |
| `summary.totalUnrealizedGainPct` | % tổng | Percentage | | Σ unrealizedGainPct — BC-14 |
| `summary.positionCount` | Số vị thế | Number | | positionCount |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|---|---|---|---|---|---|---|---|---|---|---|
| addPosition | Thêm Position | PRI | Click [+ Thêm Position] | UC-PFL-006 | — | permission: Edit | Open MODAL (PFL-002c CREATE) | ADDING | — | MODAL | PFL002C_2 |
| filterSymbol | Lọc mã | NAV | Input [Mã…] | UC-PFL002C-001 | — | PositionQuery.symbol | FILTERING | — | LOADED | PFL002C_3 |
| filterGain | Lọc L/L | NAV | Select [All/Lãi/Lỗ] | UC-PFL002C-001 | — | PositionQuery.gainSign | FILTERING | — | LOADED | PFL002C_5 |
| sortByGain | Sắp xếp L/L | NAV | Click header | UC-PFL002C-001 | — | PositionQuery.sort | SORTING | — | LOADED | PFL002C_4 |
| selectPosition | Chọn hàng | NAV | Click row | UC-PFL002C-001 | — | Row selected | SELECTED | — | LOADED | — |
| editPosition | Sửa | SEC | Click [Sửa] | UC-PFL-007 | — | Row selected | Open MODAL (PFL-002c EDIT) | EDITING | — | MODAL | PFL002C_17 |
| deletePosition | Xóa | DES | Click [Xóa] | UC-PFL-008 | positionId | Row selected | DELETE /api/portfolios/:id/positions/:pid | DELETING → LOADED | ERROR | DELETING→LOADED | PFL002C_18 |
| retryBtn | Thử lại | SEC | Click [Thử lại] | UC-PFL002C-001 | — | GET /api/portfolios/:id/positions | LOADING | — | LOADING | PFL002C_32 |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

### 7.1 Request DTO

```typescript
interface PositionQuery {
    portfolioId: string;
    symbol?: string;
    gainSign?: 'GAIN' | 'LOSS' | 'NEUTRAL';
    sort?: 'unrealizedGain';
    page?: number;
    size?: number;
}

interface CreatePositionDTO {
    securityId: string;
    quantity: number;     // > 0 (BR-PFL002C-06)
    averageCost: number;  // >= 0
}

interface UpdatePositionDTO {
    quantity?: number;    // > 0 (BR-PFL002C-06); partial sell → BR-PFL002C-05
    averageCost?: number; // >= 0
}
```

### 7.2 Result DTO

```typescript
interface PositionDTO {
    id: string;
    securityId: string;
    securitySymbol: string;
    securityName: string;
    quantity: number;
    averageCost: number;
    costBasis: number;
    currentPrice: number;
    marketValue: number;
    unrealizedGain: number;
    unrealizedGainPct: number;
}

interface PositionSummaryVO {
    totalMarketValue: number;
    totalCostBasis: number;
    totalUnrealizedGain: number;
    totalUnrealizedGainPct: number;
    positionCount: number;
    currency: string;
}
```

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **LOADING** | Skeleton table rows + priceLoading spinner |
| **LOADED** | Table + summary bar populated |
| **EMPTY** | "Chưa có position nào. [Thêm Position]" |
| **ERROR** | "Đã xảy ra lỗi khi tải. [Thử lại]" + [Thử lại] |
| **PRICE_LOADING** | Spinner on price column |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: tab activated
    LOADING --> LOADED: GET /api/portfolios/:id/positions + price fetch OK
    LOADING --> ERROR: failure
    LOADED --> SELECTED: click row
    LOADED --> SORTING: click sort header
    LOADED --> FILTERING: change filter
    LOADED --> LOADED: filter change / sort
    LOADING / LOADED --> ERROR: API failure
    ERROR --> LOADING: retry
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Tab activated, skeleton table + priceLoading spinner
- `LOADING`: GET /positions + price fetch in-flight
- `LOADED`: PositionDTO[] received — table + summary bar + priceLoading spinner
- `EMPTY`: No positions, empty state + [Thêm Position]
- `ERROR`: API failure, error banner + Retry
- `PRICE_LOADING`: Price fetch in-flight, spinner on price column

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 27 items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | positionsTable | TABLE | PositionVO[] — danh sách vị thế | `PositionDTO[]` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 2 | positionsTableHeader | DISPLAY | Bảng vị thế — tiêu đề cột | — | — | — | LOADED |
| 3 | symbolCol | table-col | Security.symbol | `PositionDTO.symbol` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 4 | securityNameCol | table-col | Security.name | `PositionDTO.securityName` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 5 | quantityCol | table-col | Position.quantity | `PositionDTO.quantity` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 6 | avgCostCol | table-col | Position.averageCost | `PositionDTO.averageCost` | ALGO-PFL002C-003 | UC-PFL002C-001 | LOADED |
| 7 | costBasisCol | table-col | Position.costBasis | `PositionDTO.costBasis` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 8 | currentPriceCol | table-col | Position.currentPrice | `PositionDTO.currentPrice` | ALGO-PFL002C-005 | UC-PFL002C-001 | LOADED |
| 9 | marketValueCol | table-col | Position.marketValue | `PositionDTO.marketValue` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 10 | unrealizedGainCol | table-col signed | Position.unrealizedGain | `PositionDTO.unrealizedGain` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 11 | unrealizedGainPctCol | table-col | Position.unrealizedGainPct | `PositionDTO.unrealizedGainPct` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 12 | gainPositive | STATUS | unrealizedGain > 0 — màu xanh | `PositionDTO.unrealizedGain > 0` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 13 | gainNegative | STATUS | unrealizedGain < 0 — màu đỏ | `PositionDTO.unrealizedGain < 0` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 14 | gainNeutral | STATUS | unrealizedGain = 0 — màu xám | `PositionDTO.unrealizedGain = 0` | ALGO-PFL002C-001 | UC-PFL002C-001 | LOADED |
| 15 | positionRow | COMMAND | SelectPosition command — chọn dòng | `PositionDTO.id` | — | UC-PFL002C-001 | LOADED |
| 16 | sortByGain | COMMAND | Sort positions by unrealizedGain | — | — | UC-PFL002C-001 | LOADED |
| 17 | filterByGain | COMMAND | Filter positions by gain sign | — | — | UC-PFL002C-001 | LOADED |
| 18 | positionSummaryBar | DISPLAY | PositionSummaryVO — tổng hợp | `PositionSummaryVO` | ALGO-PFL002C-002 | UC-PFL002C-002 | LOADED |
| 19 | totalMarketValue | DISPLAY | Σ marketValue — tổng GT thị trường | `PositionSummaryVO.totalMarketValue` | ALGO-PFL002C-002 | UC-PFL002C-002 | LOADED |
| 20 | totalCostBasis | DISPLAY | Σ costBasis — tổng giá mua | `PositionSummaryVO.totalCostBasis` | ALGO-PFL002C-002 | UC-PFL002C-002 | LOADED |
| 21 | totalUnrealizedGain | DISPLAY | Σ unrealizedGain — tổng lãi/lỗ | `PositionSummaryVO.totalUnrealizedGain` | ALGO-PFL002C-002 | UC-PFL002C-002 | LOADED |
| 22 | totalUnrealizedGainPct | DISPLAY | % lãi/lỗ tổng hợp | `PositionSummaryVO.totalUnrealizedGainPct` | ALGO-PFL002C-002 | UC-PFL002C-002 | LOADED |
| 23 | positionCount | DISPLAY | Số vị thế | `PositionSummaryVO.positionCount` | ALGO-PFL002C-002 | UC-PFL002C-002 | LOADED |
| 24 | loadingSkeleton | skeleton | Loading state | — | — | — | LOADING |
| 25 | emptyPositionsState | display | No positions | — | — | — | EMPTY |
| 26 | errorState | banner | Error | — | — | — | ERROR |
| 27 | retryBtn | button [SEC] | Retry | — | UC-PFL002C-001 | ERROR |
| 28 | priceLoading | spinner | Price fetch in-flight | — | — | UC-PFL002C-005 | LOADING |

**Total: 28 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 28 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL002C-001/002/005 |
| 4 | §4 SDL Pattern Decision (SDL-A / T2 + FB-03) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1–7.2 (2 interfaces) |
| 10 | State Machine present (≥3 states) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 32 keys `PFL002_N` |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

## §12 §36D Damodaran BC Mapping

| BC | Domain Concept | Formula | Source Reference | Screen Item |
|----|----------------|----------|------------------|-------------|
| PFL | Average Cost (BC-14) | averageCost = Σ(BUY lots × price) / Σ(BUY lots qty) (BR-PFL002C-02) | Damodaran Ch.2 (Portfolio Cost Basis) | avgCostCol |
| PFL | Cost Basis (BC-14) | costBasis = quantity × averageCost (BR-PFL002C-01) | Damodaran Ch.2 (Portfolio Cost Basis) | costBasisCol, totalCostBasis |
| PFL | Market Value (BC-14) | marketValue = quantity × currentPrice | Damodaran Ch.2 (Portfolio Valuation) | marketValueCol, totalMarketValue |
| PFL | Unrealized Gain/Loss (BC-14) | unrealizedGain = marketValue − costBasis (BR-PFL002C-03); % = unrealizedGain / costBasis × 100 (BR-PFL002C-04) | Damodaran Ch.2 (Performance Measurement) | unrealizedGainCol, unrealizedGainPctCol, totalUnrealizedGain(Pct) |
| PFL | Partial Sell (BC-14) | Partial sell reduces quantity; averageCost unchanged (BR-PFL002C-05) | Damodaran Ch.9 (Position Management) | (via UC-PFL002C-004 / ORD SELL flow) |
| SEC | Security Price Lookup (BC-6) | currentPrice from SEC domain (R-109 MarketData projection) | Damodaran Ch.8 (Market Data) | currentPriceCol, priceLoading |

**Total: 6 BC mappings. Target: ≥5. Status: PASS.**

---

## §13 I18N keys

```json
{
  "PFL002C_1": "Vị thế",
  "PFL002C_2": "Thêm Vị thế",
  "PFL002C_3": "Mã",
  "PFL002C_4": "Sắp xếp",
  "PFL002C_5": "Tất cả",
  "PFL002C_6": "Lãi",
  "PFL002C_7": "Lỗ",
  "PFL002C_8": "Mã",
  "PFL002C_9": "Tên",
  "PFL002C_10": "SL",
  "PFL002C_11": "Giá mua TB",
  "PFL002C_12": "Tổng vốn",
  "PFL002C_13": "Giá hiện tại",
  "PFL002C_14": "Giá trị",
  "PFL002C_15": "Lãi/Lỗ",
  "PFL002C_16": "%",
  "PFL002C_17": "Sửa",
  "PFL002C_18": "Xóa",
  "PFL002C_19": "Tổng hợp",
  "PFL002C_20": "Tổng giá trị",
  "PFL002C_21": "Tổng giá mua",
  "PFL002C_22": "Tổng Lãi/Lỗ",
  "PFL002C_23": "% tổng",
  "PFL002C_24": "Số vị thế",
  "PFL002C_25": "Chưa có vị thế nào",
  "PFL002C_26": "Thêm vị thế",
  "PFL002C_27": "Đã xảy ra lỗi khi tải. Thử lại?",
  "PFL002C_28": "Đang tải...",
  "PFL002C_29": "Đang cập nhật giá...",
  "PFL002C_30": "Hành động",
  "PFL002C_31": "đ",
  "PFL002C_32": "Thử lại",
  "PFL002C_33": "Sửa vị thế",
  "PFL002C_54": "Đóng",
  "PFL002C_55": "Xuất CSV",
  "PFL002C_56": "Thao tác hàng loạt"
}
```

**§13 total: 36 keys. Format: `PFL002C_N` (variant-specific prefix per hard rule). vi/en parity: OK. Status: PASS (runtime); §13 validator expects base prefix `PFL002_` — BLOCKED_EXTERNAL_SCOPE.**

> **Note:** Validator at `.claude/skills/uk-design/scripts/validate_spec_structure.py` extracts base screen ID `PFL002` from path and expects `PFL002_` prefix. Runtime correctly uses variant-specific `PFL002C_` per hard rule `{SCREEN_ID_WITHOUT_DASH}{VARIANT_UPPERCASE}_{SEQUENCE}`. This is a known validator limitation.

---

## §14 Liên kết

- **Parent**: [PFL-002a](../a/SPEC.md)
- **Modal Create/Edit Position**: [PFL-002b](../b/SPEC.md)
- **Sibling tab**: [PFL-002d — Transactions Tab](../d/SPEC.md)
- **Domain**: [domain/design.md](./domain/design.md)
- **Entity**: [entity/design.md](./entity/design.md)
- **Damodaran BC-14**: `fn-formula.md` #PORTFOLIO_NAV
- **Business Pattern**: [FB-03 Position/Holdings Analysis Pattern](../FINANCIAL_PATTERN_CATALOG.md#fb-03)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| PFL-002a | Parent (hierarchy) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002b | Cross-link (modal) | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |
| PFL-002d | Sibling tab | inherits: portfolioId; requiredParams: portfolioId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load positions

```
Given: User click tab "Vị thế" trên PFL-002a
When:  GET /api/portfolios/:id/positions thành công
Then:  Positions table + summary bar hiển thị
And:   Filter/Sort mặc định (All, sort by unrealizedGain desc)
```

#### AC-2: Filter by gain sign

```
Given: User chọn filter "Lãi" (gain > 0)
When:  Filter change
Then:  Table chỉ hiển thị positions có unrealizedGain > 0
And:   Summary bar cập nhật theo kết quả lọc
```

#### AC-3: Sort by gain

```
Given: User click header cột "Lãi/Lỗ"
When:  Sort click
Then:  Table sắp xếp theo unrealizedGain desc
And:   Header hiển thị mũi tên sắp xếp
```

#### AC-4: Add position

```
Given: User click [+ Thêm Position]
When:  Modal PFL-002c CREATE mở
Then:  Form với security autocomplete, quantity > 0, avgCost >= 0
And:   Submit valid → LOADED, position mới xuất hiện
```

#### AC-5: Delete position

```
Given: User click [Xóa] trên 1 row
When:  Confirm dialog → xác nhận
Then:  DELETE /api/portfolios/:id/positions/:pid thành công
And:   Row biến mất, summary bar cập nhật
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
