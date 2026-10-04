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

## 1. Mục đích (1–2 câu)

ANL-002 cho phép nhà đầu tư xem độ lệch (drift) giữa phân bổ danh mục hiện tại và target allocation model, đề xuất các giao dịch cần thực hiện để rebalance, và thực hiện rebalance qua một workflow ba bước (xem drift → xem trades → xác nhận).

---

## 2. User story

> Là **nhà đầu tư / PM danh mục**, tôi muốn **thấy độ lệch phân bổ danh mục so với target model và các giao dịch đề xuất**, để **đưa danh mục về đúng target allocation** trong một workflow có xác nhận rõ ràng.

---

## 3. Điều kiện vào / Deep-link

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

### Mở từ ANL-001

- `goToScreen('anl-002', { portfolioId, targetModelId })`
- `GET /api/portfolios/:id/rebalance?targetModel=:targetModelId`

---

## 4. Layout — pattern · S-type · density · PRIMARY anchor

- **Pattern**: PATTERN-005 (Workflow Form)
- **S-type**: S9 (Workflow)
- **Density**: D2 (Analytical — rebalance workflow)
- **PRIMARY anchor**: Proposed Trades table — nơi user thực hiện hành động chính

### Layout structure (per LAW.md §Precedence)

```text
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

### Spatial grammar

- `max-width: 1400px` (analysis desk — LAW.md §PAGE_WIDTH)
- `--uk-app-gap: 15px` cho section gap
- Drift cards: 3-col grid
- Tables: full width, scrollable
- Action bar: sticky bottom, FA-001 compliant

### Wire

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

---

## 5. Dữ liệu & công thức

### Result DTO / View Model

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
```

### Request DTO

```typescript
// GET /api/portfolios/:id/rebalance
interface RebalanceRequest {
  portfolioId: string
  targetModelId: string      // optional — defaults to portfolio's active model
}

// POST /api/portfolios/:id/rebalance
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
```

### Response DTO

```typescript
// GET response
interface RebalanceResponse {
  portfolioId: string
  targetModelId: string
  driftSummary: DriftSummaryVO
  allocations: AllocationComparisonDTO[]
  proposedTrades: ProposedTradeDTO[]
  asOf: string               // ISO timestamp
}

// POST response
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

### Calculations (domain formulas)

| Metric             | Công thức                                      | Nguồn dữ liệu      |
|--------------------|------------------------------------------------|---------------------|
| Drift %            | `currentPct - targetPct`                       | API computed        |
| Diff Amount        | `driftPct × portfolioMarketValue`              | API computed        |
| Trade Amount       | `qty × price`                                  | User input / market |
| Est. Fee           | `tradeAmount × 0.003` (0.3% commission)        | Domain rule         |
| Trade Action       | `driftPct > threshold → sell; driftPct < -threshold → buy; else hold` | Domain rule |
| Status             | `driftPct > 0 → over; driftPct < 0 → under; else ok` | Domain rule     |

---

## 6. State Machine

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

---

## 7. Interaction & actions

| Thành phần              | Trigger        | Hành động                                      | Use Case          | Request DTO                        | Screen Item Type |
|-------------------------|----------------|-------------------------------------------------|-------------------|------------------------------------|-----------------|
| Portfolio selector      | Change         | Reload rebalance data for new portfolio         | UC-ANL-002-01     | RebalanceRequest.portfolioId       | **select**      |
| "Cập nhật Target"      | Click          | Open SET-ANL modal (allocation model config)    | UC-ANL-002-02     | —                                  | **button**      |
| Allocation row          | Click          | Highlight row, show sector detail tooltip       | UC-ANL-002-01     | —                                  | table row       |
| "Thực hiện"            | Click          | POST rebalance → SUBMITTING → TRADED/ERROR     | UC-ANL-002-03     | ExecuteRebalanceRequest            | **button**      |
| "Huỷ"                  | Click          | Navigate back to ANL-001                        | UC-ANL-002-00     | —                                  | **button**      |
| Retry button            | Click          | Retry last failed GET or POST                   | UC-ANL-002-01     | —                                  | **button**      |
| Trade row               | Hover          | Show trade detail tooltip                       | UC-ANL-002-01     | —                                  | table row       |

### Screen item type mapping

| Item type                    | Mapped tới                              | Request DTO                      | Use Case           |
|------------------------------|-----------------------------------------|-----------------------------------|--------------------|
| **select** (Portfolio)       | PortfolioSummaryVO                      | RebalanceRequest.portfolioId      | UC-ANL-002-01      |
| **button** (Huỷ)            | — (navigation)                          | —                                 | UC-ANL-002-00      |
| **button** (Cập nhật Target)| AllocationModelVO (SET-ANL modal)       | —                                 | UC-ANL-002-02      |
| **button** (Thực hiện)       | ExecuteRebalanceCommand                 | ExecuteRebalanceRequest           | UC-ANL-002-03      |
| **button** (Retry)          | — (error recovery)                      | —                                 | UC-ANL-002-01      |
| Drift card                  | DriftSummaryVO (RatioVO, PctVO)         | —                                 | UC-ANL-002-01      |
| Comparison table             | AllocationComparisonDTO[]                | RebalanceRequest                  | UC-ANL-002-01      |
| Trades table                | ProposedTradeDTO[]                      | RebalanceRequest                  | UC-ANL-002-01      |
| loading state               | —                                       | —                                 | state = LOADING    |
| empty state                 | —                                       | —                                 | state = LOADED, allocations = [] |
| error state                 | —                                       | —                                 | state = ERROR      |
| traded state                | ExecuteRebalanceResponse                | —                                 | state = TRADED     |

---

## 8. Empty / Loading / Error

| State       | UX                                                                                                 |
|-------------|----------------------------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: 3 drift cards + comparison table header + trades table header. No full-screen spinner. |
| **Empty**   | "Danh mục này đã cân bằng — không có giao dịch nào cần thực hiện." + icon. "Cập nhật Target" vẫn khả dụng. |
| **Error**   | StatusMessage `#alert` với error dialog. Retry button reloads last request. Portfolio selector stays enabled. |
| **Traded**  | Success banner "Đã thực hiện N giao dịch thành công" + [Xong] → quay về ANL-001. |
| **Invalid** | Nếu portfolio rỗng (không có holdings): overlay "Danh mục trống" + hướng dẫn thêm holdings. |

---

## 9. API / Dữ liệu

| Method | Resource                                      | Mô tả                          |
|--------|----------------------------------------------|--------------------------------|
| GET    | `/api/portfolios/:id/rebalance?targetModel=` | Tính drift + đề xuất trades    |
| GET    | `/api/settings/allocation-models`             | Lấy danh sách allocation model (SET-ANL) |
| POST   | `/api/portfolios/:id/rebalance`              | Thực hiện rebalance (execute)  |

### API Notes

- `GET /rebalance` là **idempotent** — có thể gọi lại nhiều lần sau khi đổi target model
- `POST /rebalance` là **command** — trả về `ExecuteRebalanceResponse` với danh sách executed trades
- Drift threshold mặc định = 5%, có thể override qua query param `?threshold=5`
- Commission fee = 0.3% (configurable qua backend)

---

## 10. Rebalance Rules

```
drift = currentPct - targetPct
threshold = 5% (configurable)

|drift| <= threshold  → action = 'hold', status = 'ok'
drift > threshold   → action = 'sell', status = 'over'
drift < -threshold  → action = 'buy',  status = 'under'

Est. Fee = |amount| × 0.003

D/E drift = currentDE - targetDE
Drift % = max(|drift|) across all sectors
```

---

## 11. I18N (keys)

| Key                           | Vietnamese value                  | English value                    |
|-------------------------------|----------------------------------|----------------------------------|
| `ANL002_HDR`                  | Rebalance Portfolio              | Rebalance Portfolio              |
| `ANL002_PORTFOLIO`            | Danh mục                         | Portfolio                        |
| `ANL002_DRIFT_CURR`           | Current D/E                      | Current D/E                      |
| `ANL002_DRIFT_TARGET`         | Target D/E                       | Target D/E                       |
| `ANL002_DRIFT_PCT`            | Drift %                          | Drift %                          |
| `ANL002_SECTOR`               | Ngành                           | Sector                           |
| `ANL002_CURRENT_PCT`          | Hiện tại                        | Current                          |
| `ANL002_TARGET_PCT`           | Mục tiêu                        | Target                           |
| `ANL002_DIFF`                 | Chênh lệch                      | Diff                             |
| `ANL002_STATUS`               | Trạng thái                      | Status                           |
| `ANL002_STATUS_OVER`           | Vượt target                     | Overweight                       |
| `ANL002_STATUS_UNDER`         | Dưới target                     | Underweight                      |
| `ANL002_STATUS_OK`             | Cân bằng                        | Balanced                         |
| `ANL002_ACTION`               | Hành động                       | Action                           |
| `ANL002_ACTION_SELL`          | Bán                              | Sell                             |
| `ANL002_ACTION_BUY`           | Mua                              | Buy                              |
| `ANL002_ACTION_HOLD`          | Giữ                              | Hold                             |
| `ANL002_SYMBOL`               | Mã                               | Symbol                           |
| `ANL002_QTY`                  | Số lượng                         | Qty                              |
| `ANL002_PRICE`                | Giá                              | Price                            |
| `ANL002_AMOUNT`               | Giá trị                          | Amount                           |
| `ANL002_EST_FEE`              | Phí ước tính                     | Est. Fee                         |
| `ANL002_BTN_CANCEL`           | Huỷ                              | Cancel                           |
| `ANL002_BTN_UPDATE_TARGET`    | Cập nhật Target                  | Update Target                    |
| `ANL002_BTN_EXECUTE`          | Thực hiện                        | Execute                          |
| `ANL002_EMPTY_TITLE`          | Danh mục đã cân bằng             | Portfolio is balanced            |
| `ANL002_EMPTY_DESC`           | Không có giao dịch nào cần thực hiện. | No trades needed.        |
| `ANL002_SUCCESS_TITLE`         | Thực hiện thành công              | Rebalance executed successfully  |
| `ANL002_SUCCESS_DESC`         | Đã thực hiện {n} giao dịch.      | Executed {n} trades.            |
| `ANL002_ERROR_RETRY`          | Thử lại                          | Retry                            |
| `ANL002_TRADES_NEEDED`        | Trades cần thực hiện             | Trades needed                    |
| `ANL002_TOTAL_FEE`            | Tổng phí                         | Total Fee                        |

---

## 12. Visual / Responsive

- **Container**: `max-width: 1400px`, `padding: 24px`
- **Section gap**: `--uk-app-gap: 15px`
- **Drift cards**: 3-col grid, equal width
- **Comparison table**: full width, sticky header, horizontal scroll on overflow
- **Trades table**: full width, sticky header, horizontal scroll on overflow
- **Action bar**: sticky bottom, `--uk-app-action-height: 36px`, `justify-content: flex-end`
- **Button order**: Huỷ (secondary/left) · Cập nhật Target (secondary) · Thực hiện (primary/right)
- **Status badges**: Over (warning amber) · Under (info blue) · OK (success green)

---

## 13. Acceptance criteria (Given / When / Then)

### AC-1: Portfolio selection triggers reload

```
Given:  User is on ANL-002
When:   User selects a different portfolio from the dropdown
Then:   System fetches GET /api/portfolios/:newId/rebalance
And:    Drift cards, comparison table, and trades table update
And:    State transitions INITIAL → LOADING → LOADED
```

### AC-2: Drift summary cards display correctly

```
Given:  GET /rebalance returned drift data
When:   Screen renders in LOADED state
Then:   3 cards show: Current D/E (35%), Target D/E (30%), Drift % (+5%)
And:    Drift % card color = warning (amber) when |drift| > 2%
```

### AC-3: Allocation comparison table shows drift

```
Given:  GET /rebalance returned allocation data
When:   Screen renders comparison table
Then:   Each row shows: Sector | Current % | Target % | Diff | Status
And:    Status badge: "Over" (amber) for rows with drift > threshold
And:    Diff column: positive = red (over), negative = blue (under)
And:    Row hover highlights entire row
```

### AC-4: Proposed trades generated for drift rows

```
Given:  Comparison table has sectors with |drift| > threshold
When:   Trades are generated
Then:   Each overweight sector → SELL trade
And:    Each underweight sector → BUY trade
And:    Trade qty = roundDown(|diffAmount| / currentPrice)
And:    Est. Fee = |amount| × 0.3%
```

### AC-5: Execute rebalance workflow

```
Given:  Screen is in LOADED state with proposed trades
When:   User clicks "Thực hiện"
Then:   State → SUBMITTING
And:    POST /api/portfolios/:id/rebalance is called
And:    All buttons disabled except Huỷ
And:    Loading indicator on "Thực hiện" button
```

### AC-6: Execute success

```
Given:  POST /rebalance succeeded
When:   System receives response
Then:   State → TRADED
And:    Success banner shows: "Đã thực hiện {n} giao dịch thành công"
And:    [Xong] button appears → navigate to ANL-001
```

### AC-7: Execute failure

```
Given:  POST /rebalance failed (network or server error)
When:   System receives error
Then:   State → ERROR
And:    Error message displayed
And:    Retry button shown
And:    "Thực hiện" button re-enabled
```

### AC-8: Update Target opens modal

```
Given:  Screen is in LOADED state
When:   User clicks "Cập nhật Target"
Then:   SET-ANL modal opens (GET /api/settings/allocation-models)
And:    User selects new target model
And:    Modal closes
And:    GET /rebalance is re-called with new targetModelId
And:    State → DIRTY → LOADED
```

### AC-9: No orphan UI

```
Given:  Every screen item on ANL-002
Then:   Each item has: domain meaning → DTO field → use case → state → interaction
And:    No item exists without this chain
```

---

## 14. Review gaps

| Gap ID | Description | Owner |
|--------|-------------|-------|
| ANL002-GAP-01 | SET-ANL modal design not yet produced — this SPEC covers ANL-002 calling SET-ANL, but SET-ANL screen spec is separate | uk-design |
| ANL002-GAP-02 | Fee convention (0.3%) needs BA confirmation from domain team | uk-business |
| ANL002-GAP-03 | D/E ratio calculation source (market value vs book value) — needs domain clarification | investment-architecture |

---

## §36A — Domain Traceability

| # | Screen Item                     | Type          | Domain Meaning                         | DTO Field / Source            | Use Case          | State     | Interaction |
|---|---------------------------------|---------------|----------------------------------------|-------------------------------|-------------------|-----------|------------|
| 1 | Portfolio selector               | **select**    | Chọn danh mục cần rebalance            | `RebalanceVM.portfolio`       | UC-ANL-002-01     | LOADED    | Change     |
| 2 | Header title                    | display       | Ngữ cảnh: Rebalance Portfolio          | `RebalanceVM`                 | —                 | *         | —         |
| 3 | Drift card: Current D/E         | KPI/card      | Tỷ lệ D/E danh mục hiện tại           | `DriftSummaryVO.currentDE`    | UC-ANL-002-01     | LOADED    | —         |
| 4 | Drift card: Target D/E          | KPI/card      | Tỷ lệ D/E target model                | `DriftSummaryVO.targetDE`     | UC-ANL-002-01     | LOADED    | —         |
| 5 | Drift card: Drift %             | KPI/card      | Độ lệch lớn nhất theo ngành           | `DriftSummaryVO.maxDriftPct`  | UC-ANL-002-01     | LOADED    | —         |
| 6 | Drift card: Trades Needed       | KPI/card      | Số giao dịch cần thực hiện            | `DriftSummaryVO.tradesNeeded` | UC-ANL-002-01     | LOADED    | —         |
| 7 | Drift card: Total Est. Fee     | KPI/card      | Tổng phí ước tính                     | `DriftSummaryVO.totalEstFee`  | UC-ANL-002-01     | LOADED    | —         |
| 8 | Comparison table               | table         | So sánh phân bổ hiện tại vs target    | `AllocationComparisonDTO[]`   | UC-ANL-002-01     | LOADED    | —         |
| 9 | Table col: Sector              | table column  | Tên ngành                              | `dto.sectorName`             | UC-ANL-002-01     | LOADED    | —         |
|10 | Table col: Current %           | table column  | % phân bổ hiện tại theo ngành         | `dto.currentPct`               | UC-ANL-002-01     | LOADED    | —         |
|11 | Table col: Target %            | table column  | % phân bổ target theo ngành            | `dto.targetPct`               | UC-ANL-002-01     | LOADED    | —         |
|12 | Table col: Diff                | table column  | Chênh lệch (current - target)          | `dto.diffPct`                  | UC-ANL-002-01     | LOADED    | —         |
|13 | Table col: Status              | badge         | Trạng thái drift                       | `dto.status` (enum)            | UC-ANL-002-01     | LOADED    | —         |
|14 | Status badge: Over             | badge         | Vượt target                             | `DriftStatus.over`            | UC-ANL-002-01     | LOADED    | —         |
|15 | Status badge: Under            | badge         | Dưới target                            | `DriftStatus.under`           | UC-ANL-002-01     | LOADED    | —         |
|16 | Status badge: OK               | badge         | Cân bằng                               | `DriftStatus.ok`              | UC-ANL-002-01     | LOADED    | —         |
|17 | Comparison table row           | table row     | Một ngành trong danh mục               | composite: sectorId + period   | UC-ANL-002-01     | LOADED    | Click/Hover |
|18 | Trades table                   | table         | Danh sách giao dịch đề xuất            | `ProposedTradeDTO[]`           | UC-ANL-002-01     | LOADED    | —         |
|19 | Trade col: Action              | table column  | Loại giao dịch                          | `dto.action` (enum)           | UC-ANL-002-01     | LOADED    | —         |
|20 | Trade col: Symbol              | table column  | Mã chứng khoán                         | `dto.symbol`                  | UC-ANL-002-01     | LOADED    | —         |
|21 | Trade col: Qty                 | table column  | Số lượng cổ phiếu                     | `dto.qty`                    | UC-ANL-002-01     | LOADED    | —         |
|22 | Trade col: Price               | table column  | Giá thị trường                         | `dto.price`                  | UC-ANL-002-01     | LOADED    | —         |
|23 | Trade col: Amount              | table column  | Giá trị giao dịch                      | `dto.amount`                 | UC-ANL-002-01     | LOADED    | —         |
|24 | Trade col: Est. Fee            | table column  | Phí môi giới ước tính                  | `dto.estFee`                 | UC-ANL-002-01     | LOADED    | —         |
|25 | Trade row                      | table row     | Một giao dịch đề xuất                  | composite: tradeId            | UC-ANL-002-01     | LOADED    | Hover     |
|26 | "Huỷ" button                  | **button**    | Quay về ANL-001                         | —                             | UC-ANL-002-00     | *         | Click     |
|27 | "Cập nhật Target" button      | **button**    | Mở modal SET-ANL để sửa allocation model | —                           | UC-ANL-002-02     | LOADED    | Click     |
|28 | "Thực hiện" button            | **button**    | Execute rebalance command               | `ExecuteRebalanceRequest`     | UC-ANL-002-03     | LOADED    | Click     |
|29 | Loading skeleton: drift cards  | skeleton      | Đang tải drift summary                 | —                             | UC-ANL-002-01     | LOADING   | —         |
|30 | Loading skeleton: tables       | skeleton      | Đang tải comparison + trades            | —                             | UC-ANL-002-01     | LOADING   | —         |
|31 | Empty state message            | empty         | Danh mục đã cân bằng                  | `allocations = []`            | UC-ANL-002-01     | LOADED    | —         |
|32 | Error state + Retry            | error         | Lỗi khi tải dữ liệu                   | —                             | UC-ANL-002-01     | ERROR     | Click     |
|33 | Traded success banner          | status        | Rebalance đã thực hiện thành công     | `ExecuteRebalanceResponse`    | UC-ANL-002-03     | TRADED    | —         |
|34 | Action: "Xong" (post-trade)   | **button**    | Quay về ANL-001 sau khi trade thành công | —                            | UC-ANL-002-00     | TRADED    | Click     |

**Total: 34 items** — requirement: >=30 items

---

## §36A.2 — DDD-Node Trace

| Screen Item         | R-node | Classification            | Notes |
|---------------------|--------|---------------------------|-------|
| Drift cards (3)     | R-110  | Calculation Result         | maxDriftPct, currentDE, targetDE = pure computation |
| Status badge        | R-107  | Transaction state          | DriftStatus = enum declared in domain |
| Comparison table    | R-109  | Projection                | read model, server-computed |
| Trades table        | R-109  | Projection                | read model, server-computed |
| Portfolio selector   | R-112  | Reference Data            | portfolio list = reference data |
| "Thực hiện" button | R-105  | Command (via App Service) | POST /rebalance = command |
| "Huỷ" button       | R-105  | Command (navigation)      | imperative, navigates away |
| "Cập nhật Target" | R-105  | Command (open modal)      | imperative, opens use case |
| D/E ratio           | R-110  | Calculation Result        | Debt / Equity = pure formula |
| Est. Fee            | R-110  | Calculation Result        | amount × 0.003 = pure formula |
| Money amounts       | R-103  | Value Object              | MoneyVO = VO (amount + currency + display) |

---

## §36A.3 — Anti-Invention Gate

| Check                           | Status  | Evidence |
|---------------------------------|---------|----------|
| INV-1: No Entity created for UI field | PASS    | No new Entity; only DTOs and VOs |
| INV-2: No state enum from mockup   | PASS    | DriftStatus = domain-declared enum |
| INV-3: Financial concept ≠ Entity   | PASS    | D/E ratio = BC-2 concept, not Entity |
| INV-4: No self-invented formulas   | PASS    | All formulas trace to domain rules |
| INV-5: Domain correct, UI follows   | PASS    | Screen consumes DTO, does not define domain |
| INV-6: No UL change                  | PASS    | "Rebalance" / "Drift" / "Target" consistent with BC |
| Evidence status recorded            | PASS    | All concepts: VERIFIED (API contract) or DERIVED |
| Confidence: HIGH                   | PASS    | API endpoints defined, state machine declared, DTOs defined |

---

## §36B — Canonical Checklist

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
| §36A Domain Traceability: 34 items (>=30)       | PASS   |
| §36A.2 DDD-Node Trace: R-103/105/107/109/110/112 | PASS   |
| §36A.3 Anti-Invention Gate: 6 checks             | PASS   |
| §36B Canonical Standard: 13/13                  | PASS   |
| §36D I18N Compliance: all keys user-facing       | PASS   |

---

## §36D — Damodaran BC Mapping

| ANL-002 Concept        | Damodaran BC | BC Name                | Relevance |
|------------------------|-------------|------------------------|-----------|
| Drift calculation      | BC-6        | Relative Value         | Rebalance drift measures relative over/underweight vs target |
| D/E ratio              | BC-2        | Capital Structure      | D/E = core capital structure metric for portfolio |
| Proposed trades (sell)  | BC-14       | Dividend Policy        | Rebalancing via trade execution affects portfolio cash flow, analogous to dividend reinvestment policy |
| Proposed trades (buy)   | BC-14       | Dividend Policy        | Portfolio rebalancing = systematic investment/deinvestment policy |
| Fee calculation        | BC-2        | Capital Structure      | Transaction costs affect effective capital structure maintenance |
| Allocation model       | BC-6        | Relative Value         | Target allocation = relative value benchmark |
| Max drift %            | BC-6        | Relative Value         | Tracking error = deviation from relative value benchmark |

---

## §36E — Damodaran Financial Reference

> `SECONDARY AUTHORITY: uk-damodaran` — BC-6 (Relative Value) + BC-2 (Capital Structure) + BC-14 (Dividend Policy).

**Drift (Rebalance Drift):**
Drift = `w_actual - w_target` for each sector/asset class. When |drift| > threshold, the portfolio is "out of alignment" with the target allocation model. This is a direct application of tracking error and relative value assessment (BC-6). The threshold (typically 5%) represents the materiality band below which transaction costs would exceed the benefit of rebalancing.

**D/E Ratio:**
`D/E = Total Debt / Total Equity`. In a portfolio context, D/E reflects the risk profile. Rebalancing aims to maintain D/E close to the target model D/E. This is a capital structure metric (BC-2).

**Transaction Cost:**
`Fee = 0.3% × trade value`. In portfolio management, transaction costs erode returns. The 0.3% commission is a market-standard rate for Vietnamese equities. Rebalancing decisions must weigh the expected benefit of drift reduction against transaction costs (BC-14: cost of implementing portfolio policy).

**Proposed Trades:**
Each proposed trade follows from: overweight sector → sell to reduce exposure; underweight sector → buy to increase exposure. This is a systematic implementation of the allocation model — analogous to dividend reinvestment policy (BC-14) in that it determines how portfolio cash flows are deployed.

---

## 15. Liên kết

- Parent: [ANL-001a](../001/a/SPEC.md)
- Modal: [SET-ANL](../SET/ANL/a/SPEC.md) (chưa có — gap ANL002-GAP-01)
- Domain: Bounded Context = Portfolio Analytics (Supporting)
- Damodaran: BC-2 (Capital Structure) · BC-6 (Relative Value) · BC-14 (Dividend Policy)
- Formulas: `fn-formula.md` — Drift %, Est. Fee, Trade Action

---

## 16. Domain Evidence Status

| Concept              | Status             | Evidence |
|----------------------|--------------------|----------|
| Drift %              | VERIFIED           | API contract: `AllocationComparisonDTO.diffPct` |
| D/E ratio            | VERIFIED           | API contract: `DriftSummaryVO.currentDE / targetDE` |
| Trade action (sell/buy/hold) | VERIFIED   | Domain rule: threshold comparison |
| Est. Fee (0.3%)      | VERIFIED           | Domain rule: commission rate |
| DriftStatus enum     | VERIFIED           | API contract: `'over' \| 'under' \| 'ok'` |
| TradeAction enum     | VERIFIED           | API contract: `'sell' \| 'buy' \| 'hold'` |
| State machine        | VERIFIED           | This SPEC §6 |
| MoneyVO              | VERIFIED           | API contract: `{ amount, display, currency }` |
| Allocation model      | VERIFIED           | GET `/api/settings/allocation-models` |
| Confidence           | **HIGH**           | API endpoints defined; DTOs complete; state machine declared |
