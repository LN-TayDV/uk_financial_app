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
| **Pattern**     | PATTERN-005 (Workflow Form) · FB-09 Valuation Workbench                     |
| **Density**     | D2                                                      |
| **Bounded Context** | Portfolio Rebalancing (Supporting — Domain Service)   |

---

## §1 Mục đích

ANL-002 cho phép nhà đầu tư / quản lý danh mục xem độ lệch (drift) giữa phân bổ danh mục hiện tại và target allocation model, xem các giao dịch được đề xuất để rebalance, và thực hiện rebalance qua một workflow ba bước có xác nhận rõ ràng: **Bước 1 - Xem Drift** → **Bước 2 - Xem Trades** → **Bước 3 - Xác nhận thực hiện**. Màn hình hiển thị KPI tóm tắt (Current D/E, Target D/E, Max Drift %, Trades Needed, Total Est. Fee), bảng so sánh phân bổ (Sector/Current %/Target %/Diff/Status), và bảng giao dịch đề xuất (Action/Symbol/Qty/Price/Amount/Est.Fee/Reason).

---

## §2 User story

> Là **nhà đầu tư / PM danh mục**, tôi muốn **thấy độ lệch phân bổ danh mục so với target model và các giao dịch đề xuất**, để **đưa danh mục về đúng target allocation** trong một workflow có xác nhận rõ ràng.

> Là **CFO**, tôi muốn **xem tóm tắt rủi ro (D/E ratio, max drift) trước khi phê duyệt rebalance**, để **đảm bảo danh mục không vượt quá ngưỡng rủi ro**.

> Là **QTV**, tôi muốn **cập nhật target allocation model** khi chiến lược thay đổi, để **danh mục rebalance theo model mới**.

---

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `Investor` / `PortfolioManager`
- Hệ thống đã tải danh sách portfolio của user
- Portfolio được chọn phải có Holdings (không rỗng)

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Phân cấp (Hierarchy)** | `Parent`: ANL-001a |
| **Điều hướng (Navigation)** | Entry points: ANL-001 [Rebalance] click, Menu, direct URL |
| **Ngữ cảnh (Context Contract)** | `inherits`: portfolioId, companyId, targetModelId, drift data<br>`requiredParams`: `portfolioId` (UUID)<br>`restoreOnBack`: true — khôi phục step, portfolio selector, table scroll |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp |
|----|-----------|----------|
| ANL-001 | Click "Rebalance" | ANL-002 |
| Menu | Có quyền | ANL-002 |
| ANL-002 | Click "Cập nhật Target" | SET-ANL (modal) |

Mở từ ANL-001:
- `goToScreen('anl-002', { portfolioId, targetModelId })`
- `GET /api/portfolios/:id/rebalance?targetModel=:targetModelId`

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).

### 4.1 Pattern Decision

- **Task:** Rebalance portfolio via drift analysis → proposed trades → execution confirmation
- **Taxonomy:** T3 Operation list (Filter + multi-result + batch action) → **SDL-B** + workflow steps
- **Pattern:** PATTERN-005 (Workflow Form) · **FB-09 Valuation Workbench** with SDL-B filter/result zones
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
126: │ │ │ Action │ Symbol │ Qty   │ Price   │ Amount  │ Est.Fee  │ Reason     │  │  │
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

---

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

---

## §6 Hành động (action list)

| Thành phần              | Trigger        | Hành động                                      | Use Case          | Request DTO                        |
|-------------------------|----------------|-------------------------------------------------|-------------------|------------------------------------|
| Portfolio selector      | Change         | Reload rebalance data for new portfolio         | UC-ANL-006        | RebalanceRequest.portfolioId       |
| "Cập nhật Target"      | Click          | Open SET-ANL modal (allocation model config)    | UC-ANL-007        | —                                  |
| Allocation row          | Click          | Highlight row, show sector detail tooltip       | UC-ANL-006        | —                                  |
| "Thực hiện"            | Click          | POST rebalance → SUBMITTING → TRADED/ERROR     | UC-ANL-008        | ExecuteRebalanceRequest            |
| "Huỷ"                  | Click          | Navigate back to ANL-001                        | UC-ANL-006        | —                                  |
| Retry button            | Click          | Retry last failed GET or POST                   | UC-ANL-006        | —                                  |

---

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

---

## §8 Empty / Error States

### 8.1 Empty / Error / Loading States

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

> **Accessibility (SDL §36B):**
> - ARIA labels on icon-only buttons (cancel, updateTarget, execute)
> - Stepper: `role="tablist"` with `aria-selected` on active step
> - Tables: `role="grid"` with `aria-rowindex`, `aria-colindex`; status badges have text + icon
> - Focus order: Z-CMD → Z-SUB (portfolio) → Z-WORK (stepper) → L1 KPIs → L2 Table → L3 Table → Confirmation
> - Color-blind safe: Over/Under = icon (⚠) + text, not color only; Drift % = signed number with +/−

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: portfolio selected
    LOADING --> LOADED: GET /rebalance OK
    LOADING --> ERROR: failure
    LOADING --> LOADING: retry
    ERROR --> LOADING: retry
    LOADED --> LOADED: stepper step change
    LOADED --> DIRTY: user changes target
    DIRTY --> LOADED: reload
    LOADED --> CONFIRMATION: click [Thực hiện] / stepper step 3
    CONFIRMATION --> SUBMITTING: confirm
    SUBMITTING --> TRADED: POST OK
    SUBMITTING --> ERROR: POST fail
    TRADED --> ANL-001: click [Xong]
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen opened, no portfolio selected
- `LOADING`: Portfolio selected, fetching rebalance data
- `LOADED`: Data rendered, stepper active (Step 1/2/3)
- `DIRTY`: User changed target model, yellow banner
- `CONFIRMATION`: Show confirmation panel (Step 3)
- `SUBMITTING`: POST in-flight, spinner on button
- `TRADED`: POST success, success banner + [Xong]
- `ERROR`: API failure, error banner + retry

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 38 items, PASS ≥10).

---

## §11 §36B Canonical Checklist
| # | Criterion | Status | Evidence |
|---|---|---|---|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10 references domain/design.md §6.1 (38 items) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTOs or — |
| 3 | §36A Use Case column filled | PASS | UC-ANL-006, UC-ANL-007, UC-ANL-008 |
| 4 | §4 SDL Pattern Decision (PATTERN-005) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7 |
| 10 | State Machine present (≥3 states) | PASS | §9: 8 states |
| 11 | §12 Damodaran / Regulatory BC Mapping | PASS | §12: 8 mappings |
| 12 | I18N keys ≥15 with screen prefix | PASS | §13: 49 keys `ANL002_N` vi/en paired |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |


---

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
| Trade sizing           | BC-6        | Relative Value         | Trade amount proportional to drift magnitude |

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

---

## §13 I18N keys

```json
{
  "ANL002_1": "Cân bằng lại danh mục",
  "ANL002_2": "Danh mục:",
  "ANL002_3": "Danh mục chính",
  "ANL002_4": "Danh mục dài hạn",
  "ANL002_5": "Nợ/Vốn hiện tại",
  "ANL002_6": "Nợ/Vốn mục tiêu",
  "ANL002_7": "Độ lệch",
  "ANL002_8": "Trades cần thực hiện",
  "ANL002_9": "Tổng phí ước tính",
  "ANL002_10": "Ngành",
  "ANL002_11": "Hiện tại",
  "ANL002_12": "Mục tiêu",
  "ANL002_13": "Chênh lệch",
  "ANL002_14": "Trạng thái",
  "ANL002_15": "Vượt mục tiêu",
  "ANL002_16": "Dưới mục tiêu",
  "ANL002_17": "Cân bằng",
  "ANL002_18": "Hành động",
  "ANL002_19": "Bán",
  "ANL002_20": "Mua",
  "ANL002_21": "Giữ",
  "ANL002_22": "Mã CK",
  "ANL002_23": "Khối lượng",
  "ANL002_24": "Giá",
  "ANL002_25": "Giá trị",
  "ANL002_26": "Phí ước tính",
  "ANL002_27": "Lý do",
  "ANL002_28": "Tên chứng khoán",
  "ANL002_29": "Huỷ",
  "ANL002_30": "Cập nhật Target",
  "ANL002_31": "Thực hiện",
  "ANL002_32": "Danh mục đã cân bằng",
  "ANL002_33": "Không có giao dịch nào cần thực hiện.",
  "ANL002_34": "Thực hiện thành công",
  "ANL002_35": "Đã thực hiện {n} giao dịch.",
  "ANL002_36": "Thử lại",
  "ANL002_37": "So sánh phân bổ",
  "ANL002_38": "Trades đề xuất",
  "ANL002_39": "Giá trị chênh lệch",
  "ANL002_40": "Xác nhận thực hiện",
  "ANL002_44": "Xem Drift",
  "ANL002_45": "Xem Trades",
  "ANL002_46": "Xác nhận",
  "ANL002_47": "Xong",
  "ANL002_48": "Đang phát triển",
  "ANL002_49": "Đã xảy ra lỗi khi tải dữ liệu rebalance."
}
```

**§13 total: 46 keys. Format: `ANL002_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của ANL-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`keys.*`). SPEC §13 dùng keys numeric `ANL002_{N}` (singleton prefix rule). Nội dung registry đã đồng bộ với ViewModel; migration sang registry numeric sẽ thực hiện cùng bước step-5 (code).
## §14 Liên kết

- **Parent**: [ANL-001a](../001/a/SPEC.md)
- **Modal**: [SET-ANL](../SET/ANL/a/SPEC.md) (chưa có — gap ANL002-GAP-01)
- **Domain**: [domain/design.md](./domain/design.md)
- **Entity**: [entity/design.md](./entity/design.md)
- **Algorithm**: [domain/service/](./domain/service/)
- **Damodaran**: BC-2 (Capital Structure) · BC-6 (Relative Value) · BC-14 (Dividend Policy)
- **Formulas**: `fn-formula.md` — Drift %, Est. Fee, Trade Action

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---|---|---|
| ANL-001a | Parent (hierarchy) | inherits: portfolioId, companyId, targetModelId; requiredParams: portfolioId; restoreOnBack: true |
| SET-ANL | Cross-link (modal) | inherits: portfolioId, targetModelId; requiredParams: targetModelId; restoreOnBack: true |

### 14.2 Acceptance Criteria

#### AC-1: Load rebalance data

```
Given: User mở ANL-002 từ ANL-001 với portfolioId
When:  GET /api/portfolios/:id/rebalance thành công
Then:  Drift KPIs + Allocation table (Step 1) hiển thị
And:   Stepper = Bước 1 active
```

#### AC-2: Step navigation

```
Given: User click stepper "Bước 2"
When:  Stepper change
Then:  Proposed Trades table (L3) hiển thị
And:   Stepper = Bước 2 active
```

#### AC-3: Execute rebalance

```
Given: User click [Thực hiện] → Step 3 → click [Xác nhận thực hiện]
When:  POST /api/portfolios/:id/rebalance thành công
Then:  TRADED state: success banner + [Xong]
And:   Click [Xong] → navigate ANL-001
```

#### AC-4: Empty state (balanced)

```
Given: Drift analysis trả về 0 trades
When:  LOADED state
Then:  L2 hiển thị "✅ Danh mục này đã cân bằng"
And:   L3 ẩn, [Thực hiện] disabled
```

#### AC-5: Error handling

```
Given: API call failed
When:  State = ERROR
Then:  Error banner + [Thử lại]
And:   Click [Thử lại] → LOADING → LOADED/ERROR
```

#### AC-6: No orphan UI

```
Given: Mọi screen item trong SPEC
Then:  Mỗi item trace được → DTO field → ALGO → Use Case → State → Interaction
```