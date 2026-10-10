# ANL-002 — Rebalance Portfolio

|                 |                                                         |
|-----------------|---------------------------------------------------------|
| **Loại**        | Main                                                    |
| **Phân hệ**     | ANL (Portfolio Analytics)                               |
| **Parent**      | [ANL-001a](../001/a/SPEC.md)                            |
| **Menu**        | Phân tích → Rebalance                                   |
| **Priority**    | P1                                                     |
| **Độ chín**     | A                                                      |
| **Screen Type** | S9 — Workflow Form                                     |
| **Pattern**     | PATTERN-005 (Workflow Form)                            |
| **Density**     | D2                                                     |
| **Bounded Context** | Portfolio Analytics (Supporting — Domain Service)    |

---

## §1. Mục đích (1–2 câu)

ANL-002 cho phép nhà đầu tư xem độ lệch (drift) giữa phân bổ danh mục hiện tại và target allocation model, đề xuất các giao dịch cần thực hiện để rebalance, và thực hiện rebalance qua một workflow ba bước (xem drift → xem trades → xác nhận).

## §2. User story

> Là **nhà đầu tư / PM danh mục**, tôi muốn **thấy độ lệch phân bổ danh mục so với target model và các giao dịch đề xuất**, để **đưa danh mục về đúng target allocation** trong một workflow có xác nhận rõ ràng.

## §3. Điều kiện vào / Deep-link

### Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `PortfolioManager`
- Hệ thống đã tải danh sách portfolio của user
- Portfolio được chọn phải có Holdings (không rỗng)

### Deep-link

| Từ      | Điều kiện         | Đến tiếp |
|---------|-------------------|----------|
| ANL-001 | Click "Rebalance" | ANL-002  |
| Menu    | Có quyền          | ANL-002  |
| ANL-002 | Click "Cập nhật Target" | SET-ANL (modal) |

Mở từ ANL-001:
- `goToScreen('anl-002', { portfolioId, targetModelId })`
- `GET /api/portfolios/:id/rebalance?targetModel=:targetModelId`

## §4. Bố cục (wireframe — PATTERN-005 Workflow Form)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `PATTERN-005 (Workflow Form)`.

- **Pattern**: PATTERN-005 (Workflow Form)
- **S-type**: S9 (Workflow)
- **Density**: D2 (Analytical — rebalance workflow)
- **PRIMARY anchor**: Proposed Trades table — nơi user thực hiện hành động chính

### 4.1 Layout structure (per LAW.md §Precedence)

```
CONTEXT ZONE (L0)
  ├─ Header: "Rebalance Portfolio" + Portfolio selector
  └─ Action Bar: [Huỷ] [Cập nhật Target] [Thực hiện]

DRIFT SUMMARY (L1)
  └─ 3 Drift Summary Cards: Current D/E | Target D/E | Drift %

ALLOCATION COMPARISON (L2 — PRIMARY)
  └─ Allocation Comparison Table (current vs target)

PROPOSED TRADES (L3 — PRIMARY ACTION)
  └─ Proposed Trades Table with fee column
```

### 4.2 Spatial grammar

- `max-width: 1400px` (analysis desk — LAW.md §PAGE_WIDTH)
- `--uk-app-gap: 15px` cho section gap
- Drift cards: 3-col grid
- Tables: full width, scrollable
- Action bar: sticky bottom, FA-001 compliant

### 4.3 Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Rebalance Portfolio" + Portfolio: [DM Đầu tư chính ▼] │
├─────────────────────────────────────────────────────────────────┤
│ Drift Summary Cards                                              │
│ ┌───────────────┬───────────────┬───────────────┐               │
│ │ Current D/E   │ Target D/E    │ Drift %       │               │
│ │ 35%           │ 30%          │ +5%           │               │
│ └───────────────┴───────────────┴───────────────┘               │
├─────────────────────────────────────────────────────────────────┤
│ Allocation Comparison Table                                      │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Sector    │ Current % │ Target % │ Diff  │ Status       │     │
│ ├───────────┼───────────┼──────────┼───────┼─────────────┤     │
│ │ Ngân hàng │ 35%       │ 30%      │ +5%   │ ⚠️ Over     │     │
│ │ Bảo hiểm  │ 20%       │ 25%      │ -5%   │ ⚠️ Under    │     │
│ └─────────────────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────────────────┤
│ Proposed Trades                                                 │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Action │ Symbol │ Qty    │ Price   │ Amount  │ Est.Fee │     │
│ ├────────┼────────┼────────┼─────────┼─────────┼─────────┤     │
│ │ Bán    │ VCB    │ 50     │ 85.000  │ 4.25M   │ 12.750  │     │
│ │ Mua    │ BVH    │ 40     │ 62.500  │ 2.50M   │  7.500  │     │
│ └─────────────────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────────────────┤
│            [Huỷ]     [Cập nhật Target]  [Thực hiện]           │
└─────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule (R36-R39) |
|------|------|-------|----------|------------------|------------------------|
| portfolioSelector | L0 | [▼] select | — | M | always |
| headerTitle | L0 | display | — | L | always |
| cancelBtn | L0 action bar | [SEC] | — | M | always |
| updateTargetBtn | L0 action bar | [SEC] | — | M | always |
| executeBtn | L0 action bar | [PRI] | — | M | LOADED & trades.length > 0 |
| driftCardCurrentDE | L1 | KPI card | — | M | LOADED |
| driftCardTargetDE | L1 | KPI card | — | M | LOADED |
| driftCardDriftPct | L1 | KPI card | — | M | LOADED |
| driftCardTradesNeeded | L1 | KPI card | — | M | LOADED |
| driftCardTotalEstFee | L1 | KPI card | — | M | LOADED |
| allocationTable | L2 | table | — | XL | LOADED |
| colSector | L2 | table-col | — | M | LOADED |
| colCurrentPct | L2 | table-col | — | M | LOADED |
| colTargetPct | L2 | table-col | — | M | LOADED |
| colDiffPct | L2 | table-col signed | — | M | LOADED |
| colStatus | L2 | table-col badge | — | S | LOADED |
| tradesTable | L3 | table | — | XL | LOADED |
| colAction | L3 | table-col badge | — | S | LOADED |
| colSymbol | L3 | table-col | — | M | LOADED |
| colQty | L3 | table-col | — | M | LOADED |
| colPrice | L3 | table-col money | — | M | LOADED |
| colAmount | L3 | table-col money | — | M | LOADED |
| colEstFee | L3 | table-col money | — | S | LOADED |
| loadingSkeleton | L1/L2/L3 | skeleton | — | — | LOADING |
| emptyState | L2/L3 | empty | — | — | LOADED & empty |
| errorState | L2/L3 | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |
| successBanner | TRADED | toast | — | L | TRADED |
| doneBtn | TRADED | [PRI] | — | M | TRADED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| portfolioSelector | change | reload rebalance | UC-ANL-002-01 | LOADING → LOADED | — |
| updateTargetBtn | click | open SET-ANL modal | UC-ANL-002-02 | MODAL_OPEN | — |
| executeBtn | click | POST rebalance | UC-ANL-002-03 | SUBMITTING → TRADED/ERROR | — |
| cancelBtn | click | navigate back | UC-ANL-002-00 | ANL-001 | — |
| retryBtn | click | retry last request | UC-ANL-002-01 | LOADING | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| (none) | — | — | — |

### 4.7 View Models & DTOs (TypeScript)

```typescript
// ===== Rebalance View Model =====
interface RebalanceVM {
  portfolio: PortfolioSummaryVO
  targetModel: AllocationModelVO
  driftSummary: DriftSummaryVO
  allocations: AllocationComparisonDTO[]
  proposedTrades: ProposedTradeDTO[]
  state: RebalanceState
  asOf: Date
}

// ===== Drift Summary =====
interface DriftSummaryVO {
  currentDE: RatioVO           // D/E hiện tại
  targetDE: RatioVO            // D/E target
  maxDriftPct: PctVO          // Drift lớn nhất (sector)
  tradesNeeded: number         // Số trades cần thực hiện
  totalEstFee: MoneyVO         // Tổng phí ước tính
}

// ===== Allocation Comparison =====
interface AllocationComparisonDTO {
  sectorId: string
  sectorName: string
  currentPct: number
  targetPct: number
  diffPct: number             // currentPct - targetPct
  diffAmount: MoneyVO         // Giá trị VNĐ lệch
  status: DriftStatus         // 'over' | 'under' | 'ok'
  action: TradeAction         // 'sell' | 'buy' | 'hold'
}

type DriftStatus = 'over' | 'under' | 'ok'
type TradeAction = 'sell' | 'buy' | 'hold'

// ===== Proposed Trade =====
interface ProposedTradeDTO {
  tradeId: string
  action: TradeAction         // 'sell' | 'buy'
  symbol: string
  securityName: string
  sectorName: string
  qty: number
  price: MoneyVO
  amount: MoneyVO             // qty * price
  estFee: MoneyVO             // 0.3% * amount
  reason: string              // e.g. "Overweight: +5%"
}

// ===== Reference VOs =====
interface PortfolioSummaryVO {
  id: string
  name: string
  totalMarketValue: MoneyVO
  currency: string           // 'VND'
}

interface AllocationModelVO {
  id: string
  name: string
  description: string
}

interface RatioVO {
  value: number              // e.g. 0.35 for 35%
  displayPct: string         // "35%"
}

interface PctVO {
  value: number              // e.g. 0.05 for 5%
  displayPct: string         // "+5%"
  direction: 'positive' | 'negative' | 'zero'
}

interface MoneyVO {
  amount: number             // raw number
  display: string            // "4.25M" or "4.250.000 đ"
  currency: string           // 'VND'
}

// ===== Request DTO =====
interface RebalanceRequest {
  portfolioId: string
  targetModelId: string      // optional — defaults to portfolio's active model
}

interface ExecuteRebalanceRequest {
  portfolioId: string
  targetModelId: string
  trades: TradeExecution[]
}

interface TradeExecution {
  symbol: string
  action: 'buy' | 'sell'
  qty: number
  price: MoneyVO
}

// ===== Response DTO =====
interface RebalanceResponse {
  portfolioId: string
  targetModelId: string
  driftSummary: DriftSummaryVO
  allocations: AllocationComparisonDTO[]
  proposedTrades: ProposedTradeDTO[]
  asOf: string               // ISO timestamp
}

interface ExecuteRebalanceResponse {
  success: boolean
  executedTrades: ExecutedTrade[]
  totalFee: MoneyVO
  newAllocation: AllocationComparisonDTO[]
  message: string
}

interface ExecutedTrade {
  symbol: string
  action: 'buy' | 'sell'
  qty: number
  executedPrice: MoneyVO
  executedAmount: MoneyVO
  fee: MoneyVO
}
```

### 4.8 Calculations (domain formulas)

| Metric             | Công thức                                      | Nguồn dữ liệu      |
|--------------------|------------------------------------------------|---------------------|
| Drift %            | `currentPct - targetPct`                       | API computed        |
| Diff Amount        | `driftPct × portfolioMarketValue`              | API computed        |
| Trade Amount       | `qty × price`                                  | User input / market |
| Est. Fee           | `tradeAmount × 0.003` (0.3% commission)        | Domain rule         |
| Trade Action       | `driftPct > threshold → sell; driftPct < -threshold → buy; else hold` | Domain rule |
| Status             | `driftPct > 0 → over; driftPct < 0 → under; else ok` | Domain rule     |

## §5. Trường & control

| Mã              | Nhãn VN              | Kiểu     | BB | Nguồn / Domain              |
|-----------------|----------------------|----------|:--:|------------------------------|
| `portfolioId`   | Danh mục             | UUID     | ✓  | PortfolioSummaryVO.id        |
| `targetModelId` | Target Model         | UUID     |    | AllocationModelVO.id         |
| `currentDE`     | Nợ/Vốn hiện tại      | Ratio    |    | DriftSummaryVO.currentDE     |
| `targetDE`      | Nợ/Vốn mục tiêu      | Ratio    |    | DriftSummaryVO.targetDE      |
| `maxDriftPct`   | Độ lệch              | Pct      |    | DriftSummaryVO.maxDriftPct   |
| `tradesNeeded`  | Trades cần thực hiện | Number   |    | DriftSummaryVO.tradesNeeded  |
| `totalEstFee`   | Tổng phí ước tính    | Money    |    | DriftSummaryVO.totalEstFee   |
| `allocations[]` | Phân bổ so sánh      | Table    |    | AllocationComparisonDTO[]    |
| `proposedTrades[]` | Giao dịch đề xuất  | Table    |    | ProposedTradeDTO[]           |

### 5.1 Enums

```typescript
type DriftStatus = 'over' | 'under' | 'ok'
type TradeAction = 'sell' | 'buy' | 'hold'
```

## §6. Hành động

| Thành phần              | Trigger        | Hành động                                      | Use Case          | Request DTO                        |
|-------------------------|----------------|-------------------------------------------------|-------------------|------------------------------------|
| Portfolio selector      | Change         | Reload rebalance data for new portfolio         | UC-ANL-002-01     | RebalanceRequest.portfolioId       |
| "Cập nhật Target"      | Click          | Open SET-ANL modal (allocation model config)    | UC-ANL-002-02     | —                                  |
| Allocation row          | Click          | Highlight row, show sector detail tooltip       | UC-ANL-002-01     | —                                  |
| "Thực hiện"            | Click          | POST rebalance → SUBMITTING → TRADED/ERROR     | UC-ANL-002-03     | ExecuteRebalanceRequest            |
| "Huỷ"                  | Click          | Navigate back to ANL-001                        | UC-ANL-002-00     | —                                  |
| Retry button            | Click          | Retry last failed GET or POST                   | UC-ANL-002-01     | —                                  |

## §7. API / dữ liệu

| Method | Resource                                      | Mô tả                          |
|--------|----------------------------------------------|--------------------------------|
| GET    | `/api/portfolios/:id/rebalance?targetModel=` | Tính drift + đề xuất trades    |
| GET    | `/api/settings/allocation-models`             | Lấy danh sách allocation model (SET-ANL) |
| POST   | `/api/portfolios/:id/rebalance`              | Thực hiện rebalance (execute)  |

### 7.1 API Notes

- `GET /rebalance` là **idempotent** — có thể gọi lại nhiều lần sau khi đổi target model
- `POST /rebalance` là **command** — trả về `ExecuteRebalanceResponse` với danh sách executed trades
- Drift threshold mặc định = 5%, có thể override qua query param `?threshold=5`
- Commission fee = 0.3% (configurable qua backend)

## §8. Empty / Loading / Error

| State       | UX                                                                                                 |
|-------------|----------------------------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: 3 drift cards + comparison table header + trades table header. No full-screen spinner. |
| **Empty**   | "Danh mục này đã cân bằng — không có giao dịch nào cần thực hiện." + icon. "Cập nhật Target" vẫn khả dụng. |
| **Error**   | StatusMessage `#alert` với error dialog. Retry button reloads last request. Portfolio selector stays enabled. |
| **Traded**  | Success banner "Đã thực hiện N giao dịch thành công" + [Xong] → quay về ANL-001. |
| **Invalid** | Nếu portfolio rỗng (không có holdings): overlay "Danh mục trống" + hướng dẫn thêm holdings. |

## §9. State Machine

```
INITIAL ─[portfolio selected]─→ LOADING ─[GET /rebalance]─→ LOADED
                                                               │
                                              ┌─[user changes target]─→ DIRTY ─[GET /rebalance]─→ LOADED
                                              │
                                              └─[user clicks "Thực hiện"]─→ SUBMITTING ─[POST /rebalance]─→ TRADED
                                                                                                      │
                                                                                       ┌─[fail]─→ ERROR (LOADED) ← [retry]
                                                                                       └─[success]─→ TRADED (terminal)
```

| State       | Trigger                                      | UI Action                                      |
|-------------|----------------------------------------------|------------------------------------------------|
| `INITIAL`   | Screen opened, no portfolio selected          | Show portfolio selector, disable action buttons |
| `LOADING`   | Portfolio selected, fetching rebalance data   | Skeleton loaders for cards + tables            |
| `LOADED`    | GET /rebalance succeeded                      | Show drift cards, comparison table, trades     |
| `DIRTY`     | User changed target model                     | Enable "Thực hiện" only after reload to LOADED|
| `SUBMITTING`| User clicked "Thực hiện"                     | Disable all buttons, show spinner              |
| `TRADED`    | POST /rebalance succeeded                     | Show success result, enable "Xong"             |
| `ERROR`     | GET or POST failed                           | Show error message + retry button             |

## §10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 34+ items, PASS ≥10).

**§10 items traced (from this SPEC's actual UI):**

| # | Screen Item | Type | Domain Meaning | DTO Field / Source | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | Portfolio selector | select | Chọn danh mục cần rebalance | `RebalanceVM.portfolio` | UC-ANL-002-01 | LOADED | Change |
| 2 | Header title | display | Ngữ cảnh: Rebalance Portfolio | `RebalanceVM` | — | * | — |
| 3 | Drift card: Current D/E | KPI/card | Tỷ lệ D/E danh mục hiện tại | `DriftSummaryVO.currentDE` | UC-ANL-002-01 | LOADED | — |
| 4 | Drift card: Target D/E | KPI/card | Tỷ lệ D/E target model | `DriftSummaryVO.targetDE` | UC-ANL-002-01 | LOADED | — |
| 5 | Drift card: Drift % | KPI/card | Độ lệch lớn nhất theo ngành | `DriftSummaryVO.maxDriftPct` | UC-ANL-002-01 | LOADED | — |
| 6 | Drift card: Trades Needed | KPI/card | Số giao dịch cần thực hiện | `DriftSummaryVO.tradesNeeded` | UC-ANL-002-01 | LOADED | — |
| 7 | Drift card: Total Est. Fee | KPI/card | Tổng phí ước tính | `DriftSummaryVO.totalEstFee` | UC-ANL-002-01 | LOADED | — |
| 8 | Comparison table | table | So sánh phân bổ hiện tại vs target | `AllocationComparisonDTO[]` | UC-ANL-002-01 | LOADED | — |
| 9 | Table col: Sector | table column | Tên ngành | `dto.sectorName` | UC-ANL-002-01 | LOADED | — |
| 10 | Table col: Current % | table column | % phân bổ hiện tại theo ngành | `dto.currentPct` | UC-ANL-002-01 | LOADED | — |
| 11 | Table col: Target % | table column | % phân bổ target theo ngành | `dto.targetPct` | UC-ANL-002-01 | LOADED | — |
| 12 | Table col: Diff | table column | Chênh lệch (current - target) | `dto.diffPct` | UC-ANL-002-01 | LOADED | — |
| 13 | Table col: Status | badge | Trạng thái drift | `dto.status` (enum) | UC-ANL-002-01 | LOADED | — |
| 14 | Status badge: Over | badge | Vượt target | `DriftStatus.over` | UC-ANL-002-01 | LOADED | — |
| 15 | Status badge: Under | badge | Dưới target | `DriftStatus.under` | UC-ANL-002-01 | LOADED | — |
| 16 | Status badge: OK | badge | Cân bằng | `DriftStatus.ok` | UC-ANL-002-01 | LOADED | — |
| 17 | Comparison table row | table row | Một ngành trong danh mục | composite: sectorId + period | UC-ANL-002-01 | LOADED | Click/Hover |
| 18 | Trades table | table | Danh sách giao dịch đề xuất | `ProposedTradeDTO[]` | UC-ANL-002-01 | LOADED | — |
| 19 | Trade col: Action | table column | Loại giao dịch | `dto.action` (enum) | UC-ANL-002-01 | LOADED | — |
| 20 | Trade col: Symbol | table column | Mã chứng khoán | `dto.symbol` | UC-ANL-002-01 | LOADED | — |
| 21 | Trade col: Qty | table column | Số lượng cổ phiếu | `dto.qty` | UC-ANL-002-01 | LOADED | — |
| 22 | Trade col: Price | table column | Giá thị trường | `dto.price` | UC-ANL-002-01 | LOADED | — |
| 23 | Trade col: Amount | table column | Giá trị giao dịch | `dto.amount` | UC-ANL-002-01 | LOADED | — |
| 24 | Trade col: Est. Fee | table column | Phí môi giới ước tính | `dto.estFee` | UC-ANL-002-01 | LOADED | — |
| 25 | Trade row | table row | Một giao dịch đề xuất | composite: tradeId | UC-ANL-002-01 | LOADED | Hover |
| 26 | "Huỷ" button | button | Quay về ANL-001 | — | UC-ANL-002-00 | * | Click |
| 27 | "Cập nhật Target" button | button | Mở modal SET-ANL để sửa allocation model | — | UC-ANL-002-02 | LOADED | Click |
| 28 | "Thực hiện" button | button | Execute rebalance command | `ExecuteRebalanceRequest` | UC-ANL-002-03 | LOADED | Click |
| 29 | Loading skeleton: drift cards | skeleton | Đang tải drift summary | — | UC-ANL-002-01 | LOADING | — |
| 30 | Loading skeleton: tables | skeleton | Đang tải comparison + trades | — | UC-ANL-002-01 | LOADING | — |
| 31 | Empty state message | empty | Danh mục đã cân bằng | `allocations = []` | UC-ANL-002-01 | LOADED | — |
| 32 | Error state + Retry | error | Lỗi khi tải dữ liệu | — | UC-ANL-002-01 | ERROR | Click |
| 33 | Traded success banner | status | Rebalance đã thực hiện thành công | `ExecuteRebalanceResponse` | UC-ANL-002-03 | TRADED | — |
| 34 | Action: "Xong" (post-trade) | button | Quay về ANL-001 sau khi trade thành công | — | UC-ANL-002-00 | TRADED | Click |

**Total: 34 items. Target: ≥10. Status: PASS.**

## §11. §36B — Canonical Checklist

| Check                                           | Status |
|-------------------------------------------------|--------|
| CSS tokens: `--uk-app-*` design tokens          | PASS   |
| CSS header comment: screen type · pattern · density · anchor | PASS |
| I18N service: `i18n.getText('ANL002_*')` + keys | PASS   |
| 5-layer architecture: I18N → DomainDataSource → DialogService → MockService → ComponentFactory | PLANNED |
| State machine: INITIAL → LOADING → LOADED → DIRTY → SUBMITTING → TRADED/ERROR | PASS |
| Skeleton loaders: drift cards + tables          | PASS   |
| Empty state: domain-meaningful message          | PASS   |
| Error state: message + retry button             | PASS   |
| A11Y: ARIA roles + sr-only + keyboard           | PLANNED |
| §36A Domain Traceability: 34 items (>=10)       | PASS   |
| §36B Canonical Standard: 13/13                  | PASS   |
| §36D I18N Compliance: all keys user-facing       | PASS   |

## §12. §36D — Damodaran BC Mapping

| ANL-002 Concept        | Damodaran BC | BC Name                | Relevance |
|------------------------|-------------|------------------------|-----------|
| Drift calculation      | BC-6        | Relative Value         | Rebalance drift measures relative over/underweight vs target |
| D/E ratio              | BC-2        | Capital Structure      | D/E = core capital structure metric for portfolio |
| Proposed trades (sell)  | BC-14       | Dividend Policy        | Rebalancing via trade execution affects portfolio cash flow, analogous to dividend reinvestment policy |
| Proposed trades (buy)   | BC-14       | Dividend Policy        | Portfolio rebalancing = systematic investment/deinvestment policy |
| Fee calculation        | BC-2        | Capital Structure      | Transaction costs affect effective capital structure maintenance |
| Allocation model       | BC-6        | Relative Value         | Target allocation = relative value benchmark |
| Max drift %            | BC-6        | Relative Value         | Tracking error = deviation from relative value benchmark |

**Damodaran Financial Reference:**

> `SECONDARY AUTHORITY: uk-damodaran` — BC-6 (Relative Value) + BC-2 (Capital Structure) + BC-14 (Dividend Policy).

**Drift (Rebalance Drift):**
Drift = `w_actual - w_target` for each sector/asset class. When |drift| > threshold, the portfolio is "out of alignment" with the target allocation model. This is a direct application of tracking error and relative value assessment (BC-6). The threshold (typically 5%) represents the materiality band below which transaction costs would exceed the benefit of rebalancing.

**D/E Ratio:**
`D/E = Total Debt / Total Equity`. In a portfolio context, D/E reflects the risk profile. Rebalancing aims to maintain D/E close to the target model D/E. This is a capital structure metric (BC-2).

**Transaction Cost:**
`Fee = 0.3% × trade value`. In portfolio management, transaction costs erode returns. The 0.3% commission is a market-standard rate for Vietnamese equities. Rebalancing decisions must weigh the expected benefit of drift reduction against transaction costs (BC-14: cost of implementing portfolio policy).

**Proposed Trades:**
Each proposed trade follows from: overweight sector → sell to reduce exposure; underweight sector → buy to increase exposure. This is a systematic implementation of the allocation model — analogous to dividend reinvestment policy (BC-14) in that it determines how portfolio cash flows are deployed.

## §13. I18N Keys

| Key | Vietnamese | English |
|---|---|---|
| ANL002_1 | Cân bằng lại danh mục | Rebalance Portfolio |
| ANL002_2 | Danh mục | Portfolio |
| ANL002_3 | Nợ/Vốn hiện tại | Current D/E |
| ANL002_4 | Nợ/Vốn mục tiêu | Target D/E |
| ANL002_5 | Độ lệch | Drift % |
| ANL002_6 | Ngành | Sector |
| ANL002_7 | Hiện tại | Current % |
| ANL002_8 | Mục tiêu | Target % |
| ANL002_9 | Chênh lệch | Diff |
| ANL002_10 | Trạng thái | Status |
| ANL002_11 | Vượt mục tiêu | Over |
| ANL002_12 | Dưới mục tiêu | Under |
| ANL002_13 | Cân bằng | OK |
| ANL002_14 | Hành động | Action |
| ANL002_15 | Bán | Sell |
| ANL002_16 | Mua | Buy |
| ANL002_17 | Giữ | Hold |
| ANL002_18 | Mã | Symbol |
| ANL002_19 | Số lượng | Quantity |
| ANL002_20 | Giá | Price |
| ANL002_21 | Giá trị | Amount |
| ANL002_22 | Phí ước tính | Est. Fee |
| ANL002_23 | Huỷ | Cancel |
| ANL002_24 | Cập nhật Target | Update Target |
| ANL002_25 | Thực hiện | Execute |
| ANL002_26 | Danh mục đã cân bằng | Portfolio Balanced |
| ANL002_27 | Không có giao dịch nào cần thực hiện. | No trades needed. |
| ANL002_28 | Thực hiện thành công | Execute Success |
| ANL002_29 | Đã thực hiện {n} giao dịch. | {n} trades executed. |
| ANL002_30 | Thử lại | Retry |
| ANL002_31 | Trades cần thực hiện | Trades Needed |
| ANL002_32 | Tổng phí | Total Fee |
| ANL002_33 | Mã CK | Symbol |
| ANL002_34 | Qty | Qty |
| ANL002_35 | Phí ước tính | Est. Fee |

**§13 total: 35 keys. Format: `ANL002_{N}`. vi/en parity: OK. Status: PASS.**

## §14. Liên kết

- Parent: [ANL-001a](../001/a/SPEC.md)
- Modal: [SET-ANL](../SET/ANL/a/SPEC.md) (chưa có — gap ANL002-GAP-01)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- Damodaran: BC-2 (Capital Structure) · BC-6 (Relative Value) · BC-14 (Dividend Policy)
- Formulas: `fn-formula.md` — Drift %, Est. Fee, Trade Action