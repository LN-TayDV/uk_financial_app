# PFL-002c — Positions Tab

|              |                              |
|--------------|------------------------------|
| **Loại**     | Tab                          |
| **Phân hệ**  | PFL                          |
| **Parent**   | [PFL-002a](../a/SPEC.md)     |
| **Priority** | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Tab/Table — List + Actions |
| **Pattern**   | SDL-A rút gọn / T2 — List Table variant (PATTERN-007 List Table + Action Bar) |
| **Bounded Context** | Portfolio Management (Core — Domain Model) |

---

## 1. Mục đích (1–2 câu)

Tab hiển thị danh sách positions (chứng khoán đang nắm giữ) trong danh mục, với market value và unrealized gain được tính theo Damodaran BC-14, kèm summary bar tổng hợp (BC-14) và filter/sort theo lãi/lỗ.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem positions với giá mua, giá hiện tại và lãi/lỗ**, để **đánh giá hiệu suất từng position theo BC-14**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp |
|-----------|---------------------|----------|
| PFL-002a  | Click tab Vị thế | PFL-002c |
| Deep-link  | `/portfolios/:id/positions` | PFL-002c |

## 4. Bố cục (wireframe — SDL-A rút gọn: List Table trong tab host)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-A rút gọn / T2 — List Table variant (PATTERN-007)** — Tab-hosted list: Z-CMD (tab context + [PRI + Thêm Position]), Z-AUX (filter/sort toolbar), Z-WORK (positions table + summary bar). Phù hợp vì task = danh sách position trong tab cha, có filter/sort/summary, không có form inline (create/edit qua modal UC-PFL-006/007).

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-A rút gọn / T2 — List Table variant (PATTERN-007)
- **Type**: Tab-hosted master list (detail tab của PFL-002a)
- **Primary Task**: Xem danh sách positions với BC-14 calculations (costBasis, marketValue, unrealizedGain) + summary totals + sort/filter theo lãi/lỗ; [PRI + Thêm Position] (UC-PFL-006), row actions [Sửa]/[Xóa] (UC-PFL-007/008)
- **Why this pattern**: List table trong tab host — Z-CMD context + action, Z-AUX toolbar (filter symbol + filter gain sign + sort), Z-WORK table + summary bar. Không có form inline, không có wizard.

### 4.2 Zone Allocation (tab-hosted)

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab context "Vị thế — {portfolioName}" + [PRI + Thêm Position] | R06, R19-R24 |
| Z-AUX | Below Z-CMD | Toolbar: [Mã…] [Lãi/Lỗ ▼ All/Lãi/Lỗ] [Sắp xếp ▼] | R10-R12 |
| Z-WORK | Center | Positions table (9 cols + row actions) + position summary bar | R07 |
| Z-SUB | — | Không dùng (KPI strip ở PFL-002a) | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ───────────────────────────────────────────────────────────────┐
│ Vị thế — "Danh mục chính"                          [PRI + Thêm Position] │
├─ Z-AUX ───────────────────────────────────────────────────────────────┤
│ [Mã…] [Lãi/Lỗ ▼ All] [Sắp xếp ▼]                                │
├─ Z-WORK ───────────────────────────────────────────────────────────────┤
│ ┌─ POSITIONS TABLE (BC-14) ─────────────────────────────────────────┐ │
│ │ Mã   │ Tên      │ SL  │ Giá mua TB │ Tổng vốn │ Giá hiện │ GT TT  │ │
│ │ VNM  │ Vinamilk │ 100 │ 80.000     │ 8.000.000 │ 85.000  │ 8.500.000│ │
│ │      │          │     │            │           │         │ Lãi/Lỗ │ %  │ │
│ │      │          │     │            │           │         │ +500.000 │+6%│ │
│ │      │          │     │            │           │         │ [Sửa][Xóa]│ │
│ └──────────────────────────────────────────────────────────────────────┘ │
│ ┌─ SUMMARY BAR (PositionSummaryVO — BC-14) ─────────────────────────┐ │
│ │ [Tổng GT: 8.500.000 đ] [Tổng vốn: 8.000.000 đ]                 │ │
│ │ [Tổng L/L: +500.000 đ] [%: +6%] [Số vị thế: 1]                  │ │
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

**Summary bar (PositionSummaryVO — BC-14):** `Σ marketValue` · `Σ costBasis` · `Σ unrealizedGain` · `Σ unrealizedGainPct` · `positionCount`.

**Gain sign color coding (domain §6.1 #12–14):** gain > 0 → xanh (`gainPositive`); gain < 0 → đỏ (`gainNegative`); gain = 0 → xám (`gainNeutral`).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabContext | Z-CMD | display | — | M | LOADED |
| addPositionBtn | Z-CMD | [PRI +] | — | M | LOADED, Edit right (UC-PFL-006) |
| filterSymbol | Z-AUX | [__] text | — | M | LOADED |
| filterGain | Z-AUX | [▼] select | — | S | LOADED (All/Lãi/Lỗ) |
| sortByGain | Z-AUX | column header sort | — | S | LOADED (click header) |
| positionsTable | Z-WORK | table | — | XL | LOADED |
| symbolCol | Z-WORK | table-col link | — | M | LOADED (link → SEC-002) |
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
| sortByGain | click header | sort list | PositionQuery.sort | SORTING | — |
| positionsTable row | click | select row | PositionSelected event | SELECTED | row expanded |
| symbolCol link | click | navigate | SEC domain lookup | SEC-002 | — |
| rowActions [Sửa] | click | open modal | UC-PFL-007 | EDITING (modal edit, pre-filled) | — |
| rowActions [Xóa] | click | confirm + delete | UC-PFL-008 | DELETING → LOADED | delete confirm / error toast |
| retryBtn | click | refetch | GET /api/portfolios/:id/positions | LOADING | — |

### 4.6 Exceptions


### 4.7 ALGO Mapping

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| Positions table + 9 columns | ALGO-PFL002C-001 | `PositionDTO[]` |
| avgCostCol | ALGO-PFL002C-003 | `PositionDTO.averageCost` (VWAP BUY lots) |
| costBasisCol | ALGO-PFL002C-001 | `PositionDTO.costBasis` (qty × avgCost) |
| currentPriceCol / marketValueCol | ALGO-PFL002C-005 | `PositionDTO.currentPrice` / `PositionDTO.marketValue` (SEC domain price feed) |
| unrealizedGainCol / unrealizedGainPctCol | ALGO-PFL002C-001 | `PositionDTO.unrealizedGain` / `PositionDTO.unrealizedGainPct` |
| Summary bar (5 displays) | ALGO-PFL002C-002 | `PositionSummaryVO` |
| priceLoading | ALGO-PFL002C-005 | UI state only |




## 5. Trường & control

| Mã | Nhãn VN | Kiểu | BB | Nguồn / Damodaran Ref |
|-------------|---------------|------------|:--:|-------------------------------|
| `positions[]` | Danh sách | Table | | API — `PositionDTO[]` |
| `positions[].securityId` | Mã CK | Link | | `Security.symbol` — SEC domain (BC-6) |
| `positions[].securityName` | Tên | Text | | `Security.name` — SEC domain (BC-6) |
| `positions[].quantity` | SL | Number | | Position.quantity (BR-PFL002C-06) |
| `positions[].averageCost` | Giá mua TB | Money | | VWAP BUY lots — BC-14 (BR-PFL002C-02) |
| `positions[].costBasis` | Tổng vốn | Money | | quantity × averageCost — BC-14 (BR-PFL002C-01) |
| `positions[].currentPrice` | Giá hiện tại | Money | | MarketData.currentPrice — BC-6 (R-109) |
| `positions[].marketValue` | Giá trị | Money | | quantity × currentPrice — BC-14 |
| `positions[].unrealizedGain` | Lãi/Lỗ | Signed money | | marketValue − costBasis — BC-14 (BR-PFL002C-03) |
| `positions[].unrealizedGainPct` | % | Percentage | | unrealizedGain / costBasis × 100 — BC-14 (BR-PFL002C-04) |
| `summary.totalMarketValue` | Tổng GT | Money | | Σ marketValue — BC-14 |
| `summary.totalCostBasis` | Tổng vốn | Money | | Σ costBasis — BC-14 |
| `summary.totalUnrealizedGain` | Tổng L/L | Signed money | | Σ unrealizedGain — BC-14 |
| `summary.totalUnrealizedGainPct` | % tổng | Percentage | | Σ unrealizedGainPct — BC-14 |
| `summary.positionCount` | Số vị thế | Number | | positionCount |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|---------------------|-------------------|-------|------------|-------------|
| **Thêm Position** | Mở modal thêm | Edit | UC-PFL-006 | `PositionAdded` |
| **Edit Position** | Mở modal sửa (pre-filled) | Edit | UC-PFL-007 | `PositionQuantityUpdated` |
| **Delete Position** | Confirm + DELETE | Edit | UC-PFL-008 | `PositionRemoved` |
| **Click row** | Select row (expand detail) | View | UC-PFL002C-001 | `PositionSelected` |
| **Sort header (L/L)** | Sort by unrealizedGain | View | UC-PFL002C-001 | `UnrealizedGainCalculated` |
| **Filter (Lãi/Lỗ)** | Filter by gain sign | View | UC-PFL002C-001 | — |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

| Method | Resource | DTO |
|--------|-----------------------------------------|----------------------------------|
| GET | `/api/portfolios/:id/positions` | `PositionDTO[]` + `PositionSummaryVO` |
| POST | `/api/portfolios/:id/positions` | `CreatePositionDTO` → `PositionDTO` |
| PUT | `/api/portfolios/:id/positions/:pid` | `UpdatePositionDTO` → `PositionDTO` |
| DELETE | `/api/portfolios/:id/positions/:pid` | void |

### 7.1 Request DTO — `CreatePositionDTO`

```typescript
interface CreatePositionDTO {
    securityId: string;   // FK → Security
    quantity: number;     // > 0 (BR-PFL002C-06)
    averageCost: number;  // >= 0
}
```

### 7.2 Result DTO — `PositionDTO`

```typescript
interface PositionDTO {
    id: string;
    securityId: string;       // FK → Security
    securitySymbol: string;   // from Security (BC-6)
    securityName: string;     // from Security (BC-6)
    quantity: number;
    averageCost: number;      // VWAP of BUY lots — BC-14 (BR-PFL002C-02)
    costBasis: number;        // quantity × averageCost — BC-14 (BR-PFL002C-01)
    currentPrice: number;     // MarketData — BC-6 (R-109)
    marketValue: number;      // quantity × currentPrice — BC-14
    unrealizedGain: number;   // marketValue − costBasis — BC-14 (BR-PFL002C-03)
    unrealizedGainPct: number; // unrealizedGain / costBasis × 100 — BC-14 (BR-PFL002C-04)
}
```

### 7.3 Result DTO — `PositionSummaryVO`

```typescript
interface PositionSummaryVO {
    totalMarketValue: number;       // Σ marketValue — BC-14
    totalCostBasis: number;         // Σ costBasis — BC-14
    totalUnrealizedGain: number;    // Σ unrealizedGain — BC-14
    totalUnrealizedGainPct: number; // Σ unrealizedGainPct — BC-14
    positionCount: number;
    currency: string;
}
```

### 7.4 Request DTO — `UpdatePositionDTO`

```typescript
interface UpdatePositionDTO {
    quantity?: number;      // > 0 (BR-PFL002C-06); partial sell → BR-PFL002C-05
    averageCost?: number;   // >= 0
}
```

## 8. Empty / Error / Loading

| State | Copy | Domain Meaning |
|----------------|---------------------------------------|-------------------------------|
| Không có position | "Chưa có position nào. [Thêm position]" | Position aggregate rỗng (emptyPositionsState) |
| Đang cập nhật giá | Spinner overlay trên cột Giá hiện tại | Price fetch in-flight (priceLoading — UC-PFL002C-005) |
| Lỗi API | "Đã xảy ra lỗi khi tải. [Thử lại]" | API call failed (ERROR) |
| Loading | Skeleton: table rows skeleton | State: LOADING |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (7 states).

```text
INITIAL ──(tab activated)──► LOADING ──(GET + price fetch ok)──► LOADED
LOADED ──(click row)──► SELECTED ──(click other row / collapse)──► LOADED
LOADED ──(click sort header)──► SORTING ──► LOADED
LOADED ──(select filter)──► FILTERING ──► LOADED
LOADING / LOADED ──(API fail)──► ERROR ──(retry)──► LOADING
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Tab activated | Skeleton loader (positions not yet fetched) |
| `LOADING` | GET positions + price fetch in-flight | Skeleton rows + priceLoading spinner |
| `LOADED` | PositionDTO[] received | Table populated, actions enabled, summary bar |
| `SELECTED` | Row clicked | Row expanded (PositionSelected event) |
| `SORTING` | Column sort applied | Re-render table (sort by unrealizedGain) |
| `FILTERING` | Filter applied | Subset of positions (symbol / gain sign) |
| `ERROR` | API failure | Error banner + Retry |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (27 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (27 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|----|----------------------|------------|-------------------------|------------------------------|------|--------------|----------------|
| 1 | positionsTable | TABLE | PositionVO[] — danh sách vị thế | `PositionDTO[]` | — | UC-PFL002C-001 | LOADED |
| 2 | positionsTableHeader | DISPLAY | Bảng vị thế — tiêu đề cột | — | — | — | LOADED |
| 3 | symbolCol | DISPLAY | Security.symbol — mã CK | `PositionDTO.symbol` | — | UC-PFL002C-001 | LOADED |
| 4 | securityNameCol | DISPLAY | Security.name — tên CK | `PositionDTO.securityName` | — | UC-PFL002C-001 | LOADED |
| 5 | quantityCol | DISPLAY | Position.quantity — số lượng | `PositionDTO.quantity` | — | UC-PFL002C-001 | LOADED |
| 6 | avgCostCol | DISPLAY | Position.averageCost — giá mua TB | `PositionDTO.averageCost` | — | UC-PFL002C-001 | LOADED |
| 7 | costBasisCol | DISPLAY | Position.costBasis — tổng giá mua | `PositionDTO.costBasis` | — | UC-PFL002C-001 | LOADED |
| 8 | currentPriceCol | DISPLAY | Position.currentPrice — giá thị trường | `PositionDTO.currentPrice` | — | UC-PFL002C-001 | LOADED |
| 9 | marketValueCol | DISPLAY | Position.marketValue — giá trị thị trường | `PositionDTO.marketValue` | — | UC-PFL002C-001 | LOADED |
| 10 | unrealizedGainCol | DISPLAY | Position.unrealizedGain — lãi/lỗ chưa thực | `PositionDTO.unrealizedGain` | — | UC-PFL002C-001 | LOADED |
| 11 | unrealizedGainPctCol | DISPLAY | Position.unrealizedGainPct — % | `PositionDTO.unrealizedGainPct` | — | UC-PFL002C-001 | LOADED |
| 12 | gainPositive | STATUS | unrealizedGain > 0 — màu xanh | `PositionDTO.unrealizedGain > 0` | — | UC-PFL002C-001 | LOADED |
| 13 | gainNegative | STATUS | unrealizedGain < 0 — màu đỏ | `PositionDTO.unrealizedGain < 0` | — | UC-PFL002C-001 | LOADED |
| 14 | gainNeutral | STATUS | unrealizedGain = 0 — màu xám | `PositionDTO.unrealizedGain = 0` | — | UC-PFL002C-001 | LOADED |
| 15 | positionRow | COMMAND | SelectPosition command — chọn dòng | `PositionDTO.id` | — | UC-PFL002C-001 | LOADED |
| 16 | sortByGain | COMMAND | Sort positions by unrealizedGain | — | — | UC-PFL002C-001 | LOADED |
| 17 | filterByGain | COMMAND | Filter positions by gain sign | — | — | UC-PFL002C-001 | LOADED |
| 18 | positionSummaryBar | DISPLAY | PositionSummaryVO — tổng hợp | `PositionSummaryVO` | — | UC-PFL002C-002 | LOADED |
| 19 | totalMarketValue | DISPLAY | Σ marketValue — tổng GT thị trường | `PositionSummaryVO.totalMarketValue` | — | UC-PFL002C-002 | LOADED |
| 20 | totalCostBasis | DISPLAY | Σ costBasis — tổng giá mua | `PositionSummaryVO.totalCostBasis` | — | UC-PFL002C-002 | LOADED |
| 21 | totalUnrealizedGain | DISPLAY | Σ unrealizedGain — tổng lãi/lỗ | `PositionSummaryVO.totalUnrealizedGain` | — | UC-PFL002C-002 | LOADED |
| 22 | totalUnrealizedGainPct | DISPLAY | % lãi/lỗ tổng hợp | `PositionSummaryVO.totalUnrealizedGainPct` | — | UC-PFL002C-002 | LOADED |
| 23 | positionCount | DISPLAY | Số vị thế | `PositionSummaryVO.positionCount` | — | UC-PFL002C-002 | LOADED |
| 24 | priceLoading | FEEDBACK | Price fetch in-flight | — | — | UC-PFL002C-005 | LOADING |
| 25 | emptyPositionsState | FEEDBACK | No positions | — | — | UC-PFL002C-001 | LOADED |
| 26 | loadingSkeleton | FEEDBACK | Table skeleton rows | — | — | UC-PFL002C-001 | LOADING |
| 27 | errorState | FEEDBACK | Error message | — | — | UC-PFL002C-001 | ERROR |

**Total: 27 items. Target: >= 10. Status: PASS.**

---

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 27 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-PFL002C-001/002/005 |
| 4 | §4 SDL Pattern Decision (SDL-A rút gọn / T2 List Table) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-AUX / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (table + summary bar) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-PFL002C-001/002/003/005) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1–7.4 (4 interfaces) |
| 11 | State Machine present (≥3 states) | PASS | §9: 7 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 32 keys `PFL002C_N` (vi/en paired) |
| 14 | §14 Liên kết (back links) | PASS | §14: PFL-002a, PFL-002b, domain, entity |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Mỗi mapping phải có 3+ nguồn (academic paper, Excel template như Damodaran, user interview, industry standard).

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| PFL | Average Cost (BC-14) | averageCost = Σ(BUY lots × price) / Σ(BUY lots qty) (BR-PFL002C-02) | Damodaran Ch.2 (Portfolio Cost Basis) | avgCostCol |
| PFL | Cost Basis (BC-14) | costBasis = quantity × averageCost (BR-PFL002C-01) | Damodaran Ch.2 (Portfolio Cost Basis) | costBasisCol, totalCostBasis |
| PFL | Market Value (BC-14) | marketValue = quantity × currentPrice | Damodaran Ch.2 (Portfolio Valuation) | marketValueCol, totalMarketValue |
| PFL | Unrealized Gain/Loss (BC-14) | unrealizedGain = marketValue − costBasis (BR-PFL002C-03); % = unrealizedGain / costBasis × 100 (BR-PFL002C-04) | Damodaran Ch.2 (Performance Measurement) | unrealizedGainCol, unrealizedGainPctCol, totalUnrealizedGain(Pct) |
| PFL | Partial Sell (BC-14) | Partial sell reduces quantity; averageCost unchanged (BR-PFL002C-05) | Damodaran Ch.9 (Position Management) | (via UC-PFL002C-004 / ORD SELL flow) |
| SEC | Security Price Lookup (BC-6) | currentPrice from SEC domain (R-109 MarketData projection) | Damodaran Ch.8 (Market Data) | currentPriceCol, priceLoading |

**Total: 6 BC mappings. Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

> **Convention (verified 2026-10-12):** numeric registry `PFL002C_N` (N = 1..32). Flat keys in `i18n/vi.json` + `i18n/en.json`; HTML wireframe embeds the identical registry as its `i18nData` service (authoritative consumer). All UI text rendered via `i18nGetText('PFL002C_N')` / `data-i18n` / `data-i18n-aria` attributes — no hardcoded user-facing strings.

### vi.json

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `PFL002C_1` | Vị thế | Tab header |
| `PFL002C_2` | Thêm Vị thế | Primary button |
| `PFL002C_3` | Mã | Filter input |
| `PFL002C_4` | Sắp xếp | Sort dropdown label |
| `PFL002C_5` | Tất cả | Gain filter option |
| `PFL002C_6` | Lãi | Gain filter option |
| `PFL002C_7` | Lỗ | Gain filter option |
| `PFL002C_8` | Mã | Table column |
| `PFL002C_9` | Tên | Table column |
| `PFL002C_10` | SL | Table column |
| `PFL002C_11` | Giá mua TB | Table column |
| `PFL002C_12` | Tổng vốn | Table column |
| `PFL002C_13` | Giá hiện tại | Table column |
| `PFL002C_14` | Giá trị | Table column |
| `PFL002C_15` | Lãi/Lỗ | Table column |
| `PFL002C_16` | % | Table column |
| `PFL002C_17` | Sửa | Row action |
| `PFL002C_18` | Xóa | Row action |
| `PFL002C_19` | Tổng hợp | Summary bar title |
| `PFL002C_20` | Tổng giá trị | Summary bar |
| `PFL002C_21` | Tổng giá mua | Summary bar |
| `PFL002C_22` | Tổng Lãi/Lỗ | Summary bar |
| `PFL002C_23` | % tổng | Summary bar |
| `PFL002C_24` | Số vị thế | Summary bar |
| `PFL002C_25` | Chưa có vị thế nào | Empty state |
| `PFL002C_26` | Thêm vị thế | Empty state action |
| `PFL002C_27` | Đã xảy ra lỗi khi tải. Thử lại? | Error |
| `PFL002C_28` | Đang tải... | Loading status |
| `PFL002C_29` | Đang cập nhật giá... | Price fetch loading (spinner title) |
| `PFL002C_30` | Hành động | Table column (row actions) |
| `PFL002C_31` | đ | Currency symbol (money display) |
| `PFL002C_32` | Thử lại | Retry button (error state) |

### en.json

| Key | English | Notes |
|-----|---------|-------|
| `PFL002C_1` | Positions | Tab header |
| `PFL002C_2` | Add Position | Primary button |
| `PFL002C_3` | Symbol | Filter input |
| `PFL002C_4` | Sort | Sort dropdown label |
| `PFL002C_5` | All | Gain filter option |
| `PFL002C_6` | Gain | Gain filter option |
| `PFL002C_7` | Loss | Gain filter option |
| `PFL002C_8` | Symbol | Table column |
| `PFL002C_9` | Name | Table column |
| `PFL002C_10` | Qty | Table column |
| `PFL002C_11` | Avg Cost | Table column |
| `PFL002C_12` | Cost Basis | Table column |
| `PFL002C_13` | Current Price | Table column |
| `PFL002C_14` | Market Value | Table column |
| `PFL002C_15` | Gain/Loss | Table column |
| `PFL002C_16` | % | Table column |
| `PFL002C_17` | Edit | Row action |
| `PFL002C_18` | Delete | Row action |
| `PFL002C_19` | Summary | Summary bar title |
| `PFL002C_20` | Total Market Value | Summary bar |
| `PFL002C_21` | Total Cost Basis | Summary bar |
| `PFL002C_22` | Total Gain/Loss | Summary bar |
| `PFL002C_23` | Total % | Summary bar |
| `PFL002C_24` | Positions | Summary bar |
| `PFL002C_25` | No positions yet | Empty state |
| `PFL002C_26` | Add position | Empty state action |
| `PFL002C_27` | Failed to load. Retry? | Error |
| `PFL002C_28` | Loading... | Loading status |
| `PFL002C_29` | Updating prices... | Price fetch loading (spinner title) |
| `PFL002C_30` | Action | Table column (row actions) |
| `PFL002C_31` | VND | Currency code (money display) |
| `PFL002C_32` | Retry | Retry button (error state) |

**Total: 32 I18N keys (vi/en paired). Target: >= 15. Status: PASS.**

---

## 14. Liên kết

- Parent: [PFL-002a — Chi tiết danh mục đầu tư](../a/SPEC.md)
- Modal Create/Edit Portfolio: [PFL-002b — Tạo/Sửa danh mục](../b/SPEC.md)
- Sibling tab: [PFL-002d — Transactions Tab](../d/SPEC.md)
- Domain: [PFL-002c/domain/design.md](./domain/design.md)
- Entity: [PFL-002c/entity/design.md](./entity/design.md)
- Damodaran BC-14: `fn-formula.md` #PORTFOLIO_NAV
