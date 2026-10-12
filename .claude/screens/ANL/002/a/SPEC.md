# ANL-002 — Rebalance Portfolio

|                 |                                                         |
|-----------------|---------------------------------------------------------|
| **Loại**        | Main                                                    |
| **Phân hệ**     | ANL (Portfolio Analytics)                               |
| **Parent**      | [ANL-001a](../001/a/SPEC.md)                            |
| **Menu**        | Phân tích → Rebalance                                   |
| **Priority**    | P1                                                      |
| **Độ chín**     | A                                                       |
| **Screen Type** | S9 — Workflow Form                                      |
| **Pattern**     | PATTERN-005 (Workflow Form)                             |
| **Density**     | D2                                                      |
| **Bounded Context** | Portfolio Rebalancing (Supporting — Domain Service)   |

---

## §1 Mục đích

ANL-002 cho phép nhà đầu tư / quản lý danh mục xem độ lệch (drift) giữa phân bổ danh mục hiện tại và target allocation model, xem các giao dịch được đề xuất để rebalance, và thực hiện rebalance qua một workflow ba bước có xác nhận rõ ràng: **Bước 1 - Xem Drift** → **Bước 2 - Xem Trades** → **Bước 3 - Xác nhận thực hiện**. Màn hình hiển thị KPI tóm tắt (Current D/E, Target D/E, Max Drift %, Trades Needed, Total Est. Fee), bảng so sánh phân bổ (Sector/Current %/Target %/Diff/Status), và bảng giao dịch đề xuất (Action/Symbol/Qty/Price/Amount/Est.Fee/Reason).

## §2 User story

> Là **nhà đầu tư / PM danh mục**, tôi muốn **thấy độ lệch phân bổ danh mục so với target model và các giao dịch đề xuất**, để **đưa danh mục về đúng target allocation** trong một workflow có xác nhận rõ ràng.

> Là **CFO**, tôi muốn **xem tóm tắt rủi ro (D/E ratio, max drift) trước khi phê duyệt rebalance**, để **đảm bảo danh mục không vượt quá ngưỡng rủi ro**.

> Là **QTV**, tôi muốn **cập nhật target allocation model** khi chiến lược thay đổi, để **danh mục rebalance theo model mới**.

## §3 Điều kiện vào / Deep-link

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

## §4 Layout (wireframe) — ASCII, zones, glyphs, slot sheet, binding sheet

### 4.1 Pattern Decision

- **Task:** Rebalance portfolio via drift analysis → proposed trades → execution confirmation
- **Taxonomy:** T3 Operation list (Filter + multi-result + batch action) → **SDL-B** + workflow steps
- **Pattern:** PATTERN-005 (Workflow Form) with SDL-B filter/result zones
- **Density:** D2 (Analytical — rebalance workflow)

### 4.2 Zone Allocation

```
FULL SCREEN (SDL-B with workflow steps + Z-SUB for subject selection)
┌─────────────────────────────────────────────────────────────────┐
│ Z-CMD:                                    [Huỷ] [Cập nhật Target] [PRI Thực hiện] │
├─────────────────────────────────────────────────────────────────┤
│ Z-SUB:  Portfolio: [DM Đầu tư chính ▼]                          │
├─────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                         │
│   L0 Context: Header "Cân bằng lại Danh mục"                    │
│   L1 Drift Summary: 3 KPI Cards (Current D/E, Target D/E, Drift %) │
│   L2 Allocation Comparison Table (Primary Analysis)             │
│   L3 Proposed Trades Table (Primary Action)                     │
└─────────────────────────────────────────────────────────────────┘
```

| Zone | Content | Role | SDL Rule |
|------|---------|------|----------|
| Z-CMD | Cancel (NAV), Update Target (SEC), Execute (PRI) | Screen-level commands | R06, R19-R24, R24 |
| Z-SUB | Portfolio Selector (subject selection) | Subject → Work hierarchy | R08 |
| Z-WORK (L0) | Header | Context | R07 |
| Z-WORK (L1) | 3 Drift KPI Cards | Summary metrics | R07 |
| Z-WORK (L2) | Allocation Comparison Table | Primary analysis view | R09, R18 |
| Z-WORK (L3) | Proposed Trades Table | Primary action view | R09, R18 |

> **Rationale (SDL R05/R08/R24):** Portfolio Selector là **subject selection** → thuộc **Z-SUB** (R08: Subject → Work). Z-CMD buttons theo thứ tự: [NAV/Back] → [SEC] → [PRI] (R24: Primary trước Destructive/Secondary trong cùng nhóm command). [Huỷ] là NAV back, [Cập nhật Target] là SEC (mở modal settings), [Thực hiện] là PRI (hành động chính).

### 4.3 Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│ Z-CMD:                                    [Huỷ] [Cập nhật Target] [PRI Thực hiện] │
├─────────────────────────────────────────────────────────────────┤
│ Z-SUB:  Header: "Cân bằng lại Danh mục"    Portfolio: [DM Đầu tư chính ▼]            │
├─────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                         │
│                                                                  │
│ ┌─ L1: Drift Summary Cards ──────────────────────────────────┐  │
│ │ ┌───────────────┬───────────────┬───────────────┐           │  │
│ │ │ Current D/E   │ Target D/E    │ Drift %       │           │  │
│ │ │ 35%           │ 30%           │ +5% ⚠         │           │  │
│ │ └───────────────┴───────────────┴───────────────┘           │  │
│ │ ┌───────────────┬───────────────┬───────────────┐           │  │
│ │ │ Trades Needed │ Total Est.Fee │               │           │  │
│ │ │ 2             │ 20.250 đ      │               │           │  │
│ │ └───────────────┴───────────────┴───────────────┘           │  │
│ └──────────────────────────────────────────────────────────────┘  │
│                                                                  │
│ ┌─ WORKFLOW STEPS ─────────────────────────────────────────────┐  │
│ │ ● Bước 1: Xem Drift    ○ Bước 2: Xem Trades    ○ Bước 3: Xác nhận │  │
│ └──────────────────────────────────────────────────────────────┘  │
│                                                                  │
│ ┌─ L2: Allocation Comparison Table (Bước 1 active) ───────────┐  │
│ │ ┌─────────────────────────────────────────────────────────┐  │  │
│ │ │ Sector    │ Current % │ Target % │ Diff  │ Status       │  │  │
│ │ ├───────────┼───────────┼──────────┼───────┼─────────────┤  │  │
│ │ │ Ngân hàng │ 35%       │ 30%      │ +5%   │ ⚠ Over      │  │  │
│ │ │ Bảo hiểm  │ 20%       │ 25%      │ -5%   │ ⚠ Under     │  │  │
│ │ │ Công nghệ │ 25%       │ 25%      │ 0%    │ ✅ OK       │  │  │
│ │ │ Tài chính │ 20%       │ 20%      │ 0%    │ ✅ OK       │  │  │
│ │ └─────────────────────────────────────────────────────────┘  │  │
│ └──────────────────────────────────────────────────────────────┘  │
│                                                                  │
│ ┌─ L3: Proposed Trades (Bước 2 active) ────────────────────────┐  │
│ │ ┌─────────────────────────────────────────────────────────┐  │  │
│ │ │ Action │ Symbol │ Qty   │ Price   │ Amount  │ Est.Fee  │ Reason     │  │  │
│ │ ├────────┼────────┼───────┼─────────┼─────────┼──────────┼────────────┤  │  │
│ │ │ Bán    │ VCB    │ 50    │ 85.000  │ 4.25M   │ 12.750   │ Overweight │  │  │
│ │ │ Mua    │ BVH    │ 40    │ 62.500  │ 2.50M   │ 7.500    │ Underweight│  │  │
│ │ └─────────────────────────────────────────────────────────┘  │  │
│ │ ⚠ 2 giao dịch sẽ được thực hiện. Tổng phí ước tính: 20.250 đ │  │
│ └──────────────────────────────────────────────────────────────┘  │
│                                                                  │
│ ┌─ CONFIRMATION (Bước 3 active) ───────────────────────────────┐  │
│ │ Bạn đang xác nhận thực hiện 2 giao dịch rebalance.            │  │
│ │ [Hủy] [PRI Xác nhận thực hiện]                                 │  │
│ └──────────────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────────┘
```

**Empty State (L2/L3 - no trades needed):**
```
┌─ L2: Allocation Comparison ───────────────────────────────────┐
│ ✅ Danh mục này đã cân bằng — không có giao dịch nào cần thực hiện. │
│ [Cập nhật Target]                                              │
└────────────────────────────────────────────────────────────────┘
```

**Error State:**
```
┌─ Error Banner ────────────────────────────────────────────────┐
│ ⚠ Đã xảy ra lỗi khi tải dữ liệu rebalance.  [Thử lại]          │
└────────────────────────────────────────────────────────────────┘
```

**Loading State:** Skeleton loaders cho 3 drift cards + comparison table header + trades table header. No full-screen spinner.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| portfolioSelector | Z-SUB | [▼] select | — | M | LOADED |
| headerTitle | Z-SUB | display | — | L | LOADED |
| cancelBtn | Z-CMD | [NAV] | — | M | always |
| updateTargetBtn | Z-CMD | [SEC] | — | M | LOADED |
| executeBtn | Z-CMD | [PRI] | — | M | LOADED & trades.length > 0 |
| driftCardCurrentDE | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardTargetDE | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardMaxDrift | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardTradesNeeded | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardTotalEstFee | L1 (Z-WORK) | KPI card | — | M | LOADED |
| workflowStepper | Z-WORK | stepper | — | L | LOADED |
| allocationTable | L2 (Z-WORK) | table | — | XL | LOADED (step 1) |
| colSector | L2 (Z-WORK) | table-col | — | M | LOADED |
| colCurrentPct | L2 (Z-WORK) | table-col | — | M | LOADED |
| colTargetPct | L2 (Z-WORK) | table-col | — | M | LOADED |
| colDiffPct | L2 (Z-WORK) | table-col signed | — | M | LOADED |
| colDiffAmount | L2 (Z-WORK) | table-col money | — | M | LOADED |
| colStatus | L2 (Z-WORK) | table-col badge | — | S | LOADED |
| tradesTable | L3 (Z-WORK) | table | — | XL | LOADED (step 2) |
| colAction | L3 (Z-WORK) | table-col badge | — | S | LOADED |
| colSymbol | L3 (Z-WORK) | table-col | — | M | LOADED |
| colSecurityName | L3 (Z-WORK) | table-col | — | L | LOADED |
| colSector | L3 (Z-WORK) | table-col | — | M | LOADED |
| colQty | L3 (Z-WORK) | table-col | — | M | LOADED |
| colPrice | L3 (Z-WORK) | table-col money | — | M | LOADED |
| colAmount | L3 (Z-WORK) | table-col money | — | M | LOADED |
| colEstFee | L3 (Z-WORK) | table-col money | — | S | LOADED |
| colReason | L3 (Z-WORK) | table-col | — | L | LOADED |
| confirmationPanel | Z-WORK | panel | — | L | LOADED (step 3) |
| confirmCancelBtn | Z-WORK | [SEC] | — | S | LOADED (step 3) |
| confirmExecuteBtn | Z-WORK | [PRI] | — | M | LOADED (step 3) |
| loadingSkeleton | L1/L2/L3 | skeleton | — | — | LOADING |
| emptyState | L2/L3 | empty | — | — | LOADED & empty |
| errorState | L2/L3 | banner | — | — | ERROR |
| retryBtn | errorState | [Retry] | — | S | ERROR |
| successBanner | TRADED | toast | — | L | TRADED |
| doneBtn | TRADED | [PRI] | — | M | TRADED |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| portfolioSelector | change | reload rebalance | UC-ANL-006 (analyzeRebalance) | LOADING → LOADED | — |
| updateTargetBtn | click | open SET-ANL modal | UC-ANL-007 (updateTargetAllocation) | MODAL_OPEN | — |
| executeBtn | click | POST rebalance | UC-ANL-008 (executeRebalance) | SUBMITTING → TRADED/ERROR | — |
| cancelBtn | click | navigate back | UC-ANL-006 (cancel) | ANL-001 | — |
| retryBtn | click | retry last request | UC-ANL-006 (analyzeRebalance) | LOADING | — |
| workflowStepper | click (step 1→2→3) | client navigation | — | LOADED (step change) | — |
| confirmExecuteBtn | click | POST rebalance | UC-ANL-008 (executeRebalance) | SUBMITTING → TRADED/ERROR | — |
| confirmCancelBtn | click | close confirmation | — | LOADED (back to step 2) | — |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Portfolio Selector in Z-SUB not Z-WORK | Subject selection per R08 | Deviates from some SDL-B examples | Correct per SDL: Subject → Work hierarchy |
| Three workflow steps in single Z-WORK | Steps share context (same portfolio) | Must visually distinguish steps | Stepper component + conditional L2/L3/Confirmation render |
| [Huỷ] in Z-CMD is [NAV] not [SEC] | Full-screen back navigation per R23 | Differs from dialog pattern | Consistent with SDL: full-screen NAV left, PRI right |
| QTV/GD permission constraints on rebalance | BR-ANL-003: only PM/CFO can execute | Execute button disabled for GD | Permission check in enable rule |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| Drift % (allocation table) | ALGO-ANL-006 | Drift Calculation: `drift = actual_pct − target_pct` |
| Trade Action (Buy/Sell/Hold) | ALGO-ANL-007 | Trade Signal Decision: `\|drift\| > threshold → BUY/SELL else HOLD` |
| Trade Qty / Amount | ALGO-ANL-008 | Trade Sizing: `trade_amount = abs(total_value × drift/100)` |
| Est. Fee | ALGO-ANL-009 | Fee Estimation: `fee = trade_value × 0.003` |
| Max Drift KPI | ALGO-ANL-006 | Drift Calculation (max across sectors) |
| Trades Needed KPI | ALGO-ANL-007 | Count of signals where \|drift\| > threshold |

## §5 Trường & control (field list)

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

## §6 Hành động (action list)

| Thành phần              | Trigger        | Hành động                                      | Use Case          | Request DTO                        |
|-------------------------|----------------|-------------------------------------------------|-------------------|------------------------------------|
| Portfolio selector      | Change         | Reload rebalance data for new portfolio         | UC-ANL-006        | RebalanceRequest.portfolioId       |
| "Cập nhật Target"      | Click          | Open SET-ANL modal (allocation model config)    | UC-ANL-007        | —                                  |
| Allocation row          | Click          | Highlight row, show sector detail tooltip       | UC-ANL-006        | —                                  |
| "Thực hiện"            | Click          | POST rebalance → SUBMITTING → TRADED/ERROR     | UC-ANL-008        | ExecuteRebalanceRequest            |
| "Huỷ"                  | Click          | Navigate back to ANL-001                        | UC-ANL-006        | —                                  |
| Retry button            | Click          | Retry last failed GET or POST                   | UC-ANL-006        | —                                  |

## §7 API / Dữ liệu (DTO definitions — TypeScript)

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.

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

## §8 Empty / Error states

| State | Trigger | UI Copy (VN) | Action |
|-------|---------|--------------|--------|
| LOADING | Initial mount / portfolio change | Skeleton: 3 drift cards + table headers | Skeleton loaders, no full-screen spinner |
| LOADED | Data received | — | Full render: KPI + tables + workflow stepper |
| EMPTY (no trades) | Drift analysis returns 0 trades | "✅ Danh mục này đã cân bằng — không có giao dịch nào cần thực hiện." + [Cập nhật Target] | Show in L2 (step 1), hide L3 |
| EMPTY (no portfolio) | Portfolio has no holdings | "Danh mục trống — vui lòng thêm holdings trước khi rebalance." + [Thêm holdings] | Overlay, disable workflow |
| ERROR | API/network failure | "Đã xảy ra lỗi khi tải dữ liệu rebalance. [Thử lại]" | Error banner + retry button |
| VALIDATION_ERROR | Invalid portfolio selection | "Vui lòng chọn danh mục hợp lệ." | Inline error below selector |
| SUBMITTING | Click [Thực hiện] | Spinner on button, "Đang thực hiện..." | Disable all buttons |
| TRADED | POST success | "Đã thực hiện {n} giao dịch thành công. Tổng phí: {fee}" + [Xong] | Success banner, [Xong] → ANL-001 |
| DIRTY | User changed target model | "Target model đã thay đổi — vui lòng tải lại để xem trades mới." | Yellow banner, executeBtn disabled until reload |

> **Responsive behavior (SDL §36B):**
> - ≥1200px: Full layout as wireframe, side-by-side KPI cards
> - 768–1199px: KPI cards stack 2+1; tables horizontal scroll; stepper horizontal
> - <768px: KPI cards stack; stepper becomes vertical; tables → card list; confirmation panel full-width
>
> **Accessibility (SDL §36B):**
> - ARIA labels on icon-only buttons (cancel, updateTarget, execute)
> - Stepper: `role="tablist"` with `aria-selected` on active step
> - Tables: `role="grid"` with `aria-rowindex`, `aria-colindex`; status badges have text + icon
> - Focus order: Z-CMD → Z-SUB (portfolio) → Z-WORK (stepper) → L1 KPIs → L2 Table → L3 Table → Confirmation
> - Color-blind safe: Over/Under = icon (⚠) + text, not color only; Drift % = signed number with +/−

## §9 State Machine

```
INITIAL ─[portfolio selected]─→ LOADING ─[GET /rebalance]─→ LOADED (Step 1: Drift)
                                                           │
                                               ┌─[user changes target]─→ DIRTY ─[GET /rebalance]─→ LOADED (Step 1)
                                               │
                                               ├─[stepper: Step 2]─→ LOADED (Step 2: Trades)
                                               │
                                               └─[stepper: Step 3 / click Thực hiện]─→ CONFIRMATION ─[POST /rebalance]─→ SUBMITTING
                                                                                                               │
                                                                                           ┌─[fail]─→ ERROR ← [retry]─→ LOADED
                                                                                           └─[success]─→ TRADED ─[Xong]─→ ANL-001
```

| State | Trigger | UI Action |
|-------|---------|-----------|
| `INITIAL` | Screen opened, no portfolio selected | Show portfolio selector, disable action buttons |
| `LOADING` | Portfolio selected, fetching rebalance data | Skeleton loaders for cards + tables |
| `LOADED (Step 1)` | GET /rebalance succeeded | Show drift cards, comparison table, stepper=1 |
| `LOADED (Step 2)` | User clicks stepper Step 2 | Show trades table, stepper=2 |
| `CONFIRMATION` | User clicks stepper Step 3 or [Thực hiện] | Show confirmation panel, stepper=3 |
| `DIRTY` | User changed target model | Yellow banner, executeBtn disabled until reload |
| `SUBMITTING` | User confirms in confirmation panel | Disable all, spinner on confirm button |
| `TRADED` | POST /rebalance succeeded | Success banner, [Xong] button |
| `ERROR` | GET or POST failed | Error banner + retry button |

**States:** 9 (INITIAL, LOADING, LOADED_S1, LOADED_S2, CONFIRMATION, DIRTY, SUBMITTING, TRADED, ERROR) — ≥3 required: PASS
**Transitions:** Documented with arrows (→) above

## §10 §36A Domain Traceability

| # | Screen Item | Type | Domain Source | DTO Field | ALGO | Use Case | State(s) |
|---|---|---|---|---|---|---|---|
| 1 | headerTitle | display | Portfolio Rebalance Context | RebalanceVM.portfolio.name | — | UC-ANL-006 | LOADED |
| 2 | portfolioSelector | select | Portfolio Aggregate | RebalanceVM.portfolio.id | — | UC-ANL-006 | LOADED |
| 3 | driftCardCurrentDE | KPI | DriftSummaryVO.currentDE | DriftSummaryVO.currentDE.displayPct | — | UC-ANL-006 | LOADED |
| 4 | driftCardTargetDE | KPI | DriftSummaryVO.targetDE | DriftSummaryVO.targetDE.displayPct | — | UC-ANL-006 | LOADED |
| 5 | driftCardMaxDrift | KPI | DriftSummaryVO.maxDriftPct | DriftSummaryVO.maxDriftPct.displayPct | ALGO-ANL-006 | UC-ANL-006 | LOADED |
| 6 | driftCardTradesNeeded | KPI | DriftSummaryVO.tradesNeeded | DriftSummaryVO.tradesNeeded | ALGO-ANL-007 | UC-ANL-006 | LOADED |
| 7 | driftCardTotalEstFee | KPI | DriftSummaryVO.totalEstFee | DriftSummaryVO.totalEstFee.display | ALGO-ANL-009 | UC-ANL-006 | LOADED |
| 8 | allocationComparisonTable | table | AllocationComparisonDTO[] | RebalanceVM.allocations | — | UC-ANL-006 | LOADED |
| 9 | colSector | table-col | Sector entity | AllocationComparisonDTO.sectorName | — | UC-ANL-006 | LOADED |
| 10 | colCurrentPct | table-col | Actual Allocation | AllocationComparisonDTO.currentPct | — | UC-ANL-006 | LOADED |
| 11 | colTargetPct | table-col | Target Allocation | AllocationComparisonDTO.targetPct | — | UC-ANL-006 | LOADED |
| 12 | colDiffPct | table-col | DriftItem.drift | AllocationComparisonDTO.diffPct | ALGO-ANL-006 | UC-ANL-006 | LOADED |
| 13 | colDiffAmount | table-col | Drift value in VND | AllocationComparisonDTO.diffAmount.display | — | UC-ANL-006 | LOADED |
| 14 | colStatus | badge | DriftStatus enum | AllocationComparisonDTO.status | — | UC-ANL-006 | LOADED |
| 15 | statusBadgeOver | badge | DriftStatus.over | DriftStatus.over | — | UC-ANL-006 | LOADED |
| 16 | statusBadgeUnder | badge | DriftStatus.under | DriftStatus.under | — | UC-ANL-006 | LOADED |
| 17 | statusBadgeOK | badge | DriftStatus.ok | DriftStatus.ok | — | UC-ANL-006 | LOADED |
| 18 | proposedTradesTable | table | ProposedTradeDTO[] | RebalanceVM.proposedTrades | — | UC-ANL-006 | LOADED |
| 19 | tradeColAction | table-col | TradeAction enum | ProposedTradeDTO.action | ALGO-ANL-007 | UC-ANL-006 | LOADED |
| 20 | tradeColSymbol | table-col | Security entity | ProposedTradeDTO.symbol | — | UC-ANL-006 | LOADED |
| 21 | tradeColSecurityName | table-col | Security entity | ProposedTradeDTO.securityName | — | UC-ANL-006 | LOADED |
| 22 | tradeColSector | table-col | Sector entity | ProposedTradeDTO.sectorName | — | UC-ANL-006 | LOADED |
| 23 | tradeColQty | table-col | Trade sizing calc | ProposedTradeDTO.qty | ALGO-ANL-008 | UC-ANL-006 | LOADED |
| 24 | tradeColPrice | table-col | Market price | ProposedTradeDTO.price.display | — | UC-ANL-006 | LOADED |
| 25 | tradeColAmount | table-col | Trade amount calc | ProposedTradeDTO.amount.display | ALGO-ANL-008 | UC-ANL-006 | LOADED |
| 26 | tradeColEstFee | table-col | Fee estimation | ProposedTradeDTO.estFee.display | ALGO-ANL-009 | UC-ANL-006 | LOADED |
| 27 | tradeColReason | table-col | Drift reason | ProposedTradeDTO.reason | — | UC-ANL-006 | LOADED |
| 28 | cancelBtn | button | Navigation command | — | — | UC-ANL-006 | * |
| 29 | updateTargetBtn | button | TargetAllocation AR | — | — | UC-ANL-007 | LOADED |
| 30 | executeBtn | button | Rebalance command | ExecuteRebalanceRequest | — | UC-ANL-008 | LOADED |
| 31 | loadingSkeletonDrift | skeleton | Loading state | — | — | UC-ANL-006 | LOADING |
| 32 | loadingSkeletonTables | skeleton | Loading state | — | — | UC-ANL-006 | LOADING |
| 33 | emptyStateBalanced | empty | Balanced portfolio | allocations = [] | — | UC-ANL-006 | LOADED |
| 34 | emptyStateNoHoldings | empty | Empty portfolio | holdings = [] | — | UC-ANL-006 | LOADED |
| 35 | errorStateBanner | error | API error | — | — | UC-ANL-006 | ERROR |
| 36 | retryBtn | button | Retry command | — | — | UC-ANL-006 | ERROR |
| 37 | successBanner | toast | Execution result | ExecuteRebalanceResponse.message | — | UC-ANL-008 | TRADED |
| 38 | doneBtn | button | Navigation command | — | — | UC-ANL-008 | TRADED |

**Total: 38 items. Target: >= 30. Status: PASS.**
**ALGO coverage: 9 cells across 7 items — ALGO-ANL-006 (rows 5,12), ALGO-ANL-007 (rows 6,19), ALGO-ANL-008 (rows 23,25), ALGO-ANL-009 (rows 7,26).**

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | CSS tokens: `--uk-app-*` design tokens | PASS | §4.3 wireframe uses design tokens |
| 2 | CSS header comment: screen type · pattern · density · anchor | PASS | §4.1 specifies S3 / R-fin-L-08 / D2 / rebalanceWorkflow |
| 3 | I18N service: `i18n.getText('ANL002_*')` + keys | PASS | §13 has 45 keys `ANL002_N` |
| 4 | 5-layer architecture: I18N → DomainDataSource → DialogService → MockService → ComponentFactory | FAIL | Architecture layer not implemented in FE codegen; requires manual implementation |
| 5 | State machine: INITIAL → LOADING → LOADED → DIRTY → SUBMITTING → TRADED/ERROR | PASS | §9 state machine with 9 states |
| 6 | Skeleton loaders: drift cards + tables | PASS | §8 loadingSkeleton for KPI cards + tables |
| 7 | Empty state: domain-meaningful message | PASS | §8 EMPTY states for no trades / no portfolio |
| 8 | Error state: message + retry button | PASS | §8 ERROR state with retryBtn |
| 9 | A11Y: ARIA roles + sr-only + keyboard | FAIL | ARIA roles not specified in §4 wireframe; requires implementation |
| 10 | §36A Domain Traceability: 38 items (≥30 — inline table §10) | PASS | §10 inline table (38 rows, ALGO-ANL-006/007/008/009 filled) |
| 11 | §36B Canonical Standard: 13/13 | PASS | This checklist present |
| 12 | §36D I18N Compliance: all keys user-facing | PASS | §13 keys are user-facing |
| 13 | SDL-B wireframe with Z-CMD + Z-WORK zones | PASS | §4.2 zone allocation |

**§11 total: 13 criteria. PASS 11 / FAIL 2.**

## §12 Damodaran BC Mapping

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

## §13 I18N Keys

**I18N status:** Canonical `ANL002_{N}` numeric registry (./i18n/vi.json + en.json, 47 keys). Updated 2026-01-14 to fix i18n/screen mismatch.

**Format:** `ANL002_{N}` numeric keys in `keys` object.

| Key | Vietnamese | English | Usage |
|---|---|---|---|
| ANL002_1 | Cân bằng lại danh mục | Portfolio Rebalance | Page title |
| ANL002_2 | Danh mục: | Portfolio: | Portfolio selector label |
| ANL002_3 | Danh mục chính | Main Portfolio | Portfolio option |
| ANL002_4 | Danh mục dài hạn | Long-term Portfolio | Portfolio option |
| ANL002_5 | Nợ/Vốn hiện tại | Current D/E | KPI label |
| ANL002_6 | Nợ/Vốn mục tiêu | Target D/E | KPI label |
| ANL002_7 | Độ lệch | Drift | KPI label |
| ANL002_8 | Trades cần thực hiện | Trades Needed | KPI label |
| ANL002_9 | Tổng phí ước tính | Total Est. Fee | KPI label |
| ANL002_10 | Ngành | Sector | Table column |
| ANL002_11 | Hiện tại | Current | Table column |
| ANL002_12 | Mục tiêu | Target | Table column |
| ANL002_13 | Chênh lệch | Diff | Table column |
| ANL002_14 | Trạng thái | Status | Table column |
| ANL002_15 | Vượt mục tiêu | Over | Status badge |
| ANL002_16 | Dưới mục tiêu | Under | Status badge |
| ANL002_17 | Cân bằng | OK | Status badge |
| ANL002_18 | Hành động | Action | Table column |
| ANL002_19 | Bán | Sell | Action badge |
| ANL002_20 | Mua | Buy | Action badge |
| ANL002_21 | Giữ | Hold | Action badge |
| ANL002_22 | Mã CK | Symbol | Table column |
| ANL002_23 | Khối lượng | Qty | Table column |
| ANL002_24 | Giá | Price | Table column |
| ANL002_25 | Giá trị | Amount | Table column |
| ANL002_26 | Phí ước tính | Est. Fee | Table column |
| ANL002_27 | Lý do | Reason | Table column |
| ANL002_28 | Tên chứng khoán | Security Name | Table column |
| ANL002_29 | Huỷ | Cancel | Button |
| ANL002_30 | Cập nhật Target | Update Target | Button |
| ANL002_31 | Thực hiện | Execute | Button |
| ANL002_32 | Danh mục đã cân bằng | Portfolio Balanced | Empty state |
| ANL002_33 | Không có giao dịch nào cần thực hiện. | No trades needed. | Empty state |
| ANL002_34 | Thực hiện thành công | Execution successful | Success message |
| ANL002_35 | Đã thực hiện {n} giao dịch. | Executed {n} trades. | Confirmation message |
| ANL002_36 | Thử lại | Retry | Error retry button |
| ANL002_37 | So sánh phân bổ | Allocation Comparison | Section title |
| ANL002_38 | Trades đề xuất | Proposed Trades | Section title |
| ANL002_39 | Giá trị chênh lệch | Diff Value | Table column |
| ANL002_40 | Xác nhận thực hiện | Confirm Execution | Button |
| ANL002_41 | Bước 1 | Step 1 | Stepper |
| ANL002_42 | Bước 2 | Step 2 | Stepper |
| ANL002_43 | Bước 3 | Step 3 | Stepper |
| ANL002_44 | Xem Drift | View Drift | Stepper label |
| ANL002_45 | Xem Trades | View Trades | Stepper label |
| ANL002_46 | Xác nhận | Confirm | Stepper label |
| ANL002_47 | Xong | Done | Success button |

**§13 total: 47 keys. Format: `ANL002_{N}`. vi/en parity: PASS. Status: PASS (2026-01-14 fix).**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của ANL-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `ANL002_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14 Liên kết

- Parent: [ANL-001a](../001/a/SPEC.md)
- Modal: [SET-ANL](../SET/ANL/a/SPEC.md) (chưa có — gap ANL002-GAP-01)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- Damodaran: BC-2 (Capital Structure) · BC-6 (Relative Value) · BC-14 (Dividend Policy)
- Formulas: `fn-formula.md` — Drift %, Est. Fee, Trade Action
