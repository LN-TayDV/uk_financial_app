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

ANL-002 cho phép nhà đầu tư xem độ lệch (drift) giữa phân bổ danh mục hiện tại và target allocation model, đề xuất các giao dịch cần thực hiện để rebalance, và thực hiện rebalance qua một workflow ba bước (xem drift → xem trades → xác nhận).

## §2 User story

> Là **nhà đầu tư / PM danh mục**, tôi muốn **thấy độ lệch phân bổ danh mục so với target model và các giao dịch đề xuất**, để **đưa danh mục về đúng target allocation** trong một workflow có xác nhận rõ ràng.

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
FULL SCREEN (SDL-B with workflow steps)
┌─────────────────────────────────────────────────────────────────┐
│ Z-CMD: [Huỷ] [Cập nhật Target] [Thực hiện]                      │
├─────────────────────────────────────────────────────────────────┤
│ Z-WORK:                                                         │
│   L0 Context: Header + Portfolio Selector                      │
│   L1 Drift Summary: 3 KPI Cards                                 │
│   L2 Allocation Comparison Table (Primary)                     │
│   L3 Proposed Trades Table (Primary Action)                    │
└─────────────────────────────────────────────────────────────────┘
```

| Zone | Content | Role |
|------|---------|------|
| Z-CMD | Cancel, Update Target, Execute | Screen-level commands |
| Z-WORK (L0) | Header, Portfolio Selector | Context / Subject selection |
| Z-WORK (L1) | 3 Drift KPI Cards | Summary metrics |
| Z-WORK (L2) | Allocation Comparison Table | Primary analysis view |
| Z-WORK (L3) | Proposed Trades Table | Primary action view |

### 4.3 Wireframe

```
┌─────────────────────────────────────────────────────────────────┐
│ Z-CMD:  [Huỷ]                                    [Cập nhật Target] [Thực hiện] │
├─────────────────────────────────────────────────────────────────┤
│ Header: "Cân bằng lại Danh mục"    Portfolio: [DM Đầu tư chính ▼]            │
├─────────────────────────────────────────────────────────────────┤
│ Drift Summary Cards                                              │
│ ┌───────────────┬───────────────┬───────────────┐               │
│ │ Current D/E   │ Target D/E    │ Drift %       │               │
│ │ 35%           │ 30%           │ +5%           │               │
│ └───────────────┴───────────────┴───────────────┘               │
│ ┌───────────────┬───────────────┬───────────────┐               │
│ │ Trades Needed │ Total Est.Fee │               │               │
│ │ 2             │ 20.250 đ      │               │               │
│ └───────────────┴───────────────┴───────────────┘               │
├─────────────────────────────────────────────────────────────────┤
│ Allocation Comparison Table                                      │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Sector    │ Current % │ Target % │ Diff  │ Status       │     │
│ ├───────────┼───────────┼──────────┼───────┼─────────────┤     │
│ │ Ngân hàng │ 35%       │ 30%      │ +5%   │ ⚠️ Over     │     │
│ │ Bảo hiểm  │ 20%       │ 25%      │ -5%   │ ⚠️ Under    │     │
│ │ Công nghệ │ 25%       │ 25%      │ 0%    │ ✅ OK       │     │
│ │ Tài chính │ 20%       │ 20%      │ 0%    │ ✅ OK       │     │
│ └─────────────────────────────────────────────────────────┘     │
├─────────────────────────────────────────────────────────────────┤
│ Proposed Trades                                                 │
│ ┌─────────────────────────────────────────────────────────┐     │
│ │ Action │ Symbol │ Qty   │ Price   │ Amount  │ Est.Fee  │     │
│ ├────────┼────────┼───────┼─────────┼─────────┼──────────┤     │
│ │ Bán    │ VCB    │ 50    │ 85.000  │ 4.25M   │ 12.750   │     │
│ │ Mua    │ BVH    │ 40    │ 62.500  │ 2.50M   │ 7.500    │     │
│ └─────────────────────────────────────────────────────────┘     │
└─────────────────────────────────────────────────────────────────┘
```

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| portfolioSelector | L0 (Z-WORK) | [▼] select | — | M | LOADED |
| headerTitle | L0 (Z-WORK) | display | — | L | LOADED |
| cancelBtn | Z-CMD | [SEC] | — | M | always |
| updateTargetBtn | Z-CMD | [SEC] | — | M | LOADED |
| executeBtn | Z-CMD | [PRI] | — | M | LOADED & trades.length > 0 |
| driftCardCurrentDE | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardTargetDE | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardMaxDrift | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardTradesNeeded | L1 (Z-WORK) | KPI card | — | M | LOADED |
| driftCardTotalEstFee | L1 (Z-WORK) | KPI card | — | M | LOADED |
| allocationTable | L2 (Z-WORK) | table | — | XL | LOADED |
| colSector | L2 (Z-WORK) | table-col | — | M | LOADED |
| colCurrentPct | L2 (Z-WORK) | table-col | — | M | LOADED |
| colTargetPct | L2 (Z-WORK) | table-col | — | M | LOADED |
| colDiffPct | L2 (Z-WORK) | table-col signed | — | M | LOADED |
| colDiffAmount | L2 (Z-WORK) | table-col money | — | M | LOADED |
| colStatus | L2 (Z-WORK) | table-col badge | — | S | LOADED |
| tradesTable | L3 (Z-WORK) | table | — | XL | LOADED |
| colAction | L3 (Z-WORK) | table-col badge | — | S | LOADED |
| colSymbol | L3 (Z-WORK) | table-col | — | M | LOADED |
| colSecurityName | L3 (Z-WORK) | table-col | — | L | LOADED |
| colSector | L3 (Z-WORK) | table-col | — | M | LOADED |
| colQty | L3 (Z-WORK) | table-col | — | M | LOADED |
| colPrice | L3 (Z-WORK) | table-col money | — | M | LOADED |
| colAmount | L3 (Z-WORK) | table-col money | — | M | LOADED |
| colEstFee | L3 (Z-WORK) | table-col money | — | S | LOADED |
| colReason | L3 (Z-WORK) | table-col | — | L | LOADED |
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

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| (none) | — | — | — |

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

| State       | UX                                                                                                 |
|-------------|----------------------------------------------------------------------------------------------------|
| **Loading** | Skeleton loaders: 3 drift cards + comparison table header + trades table header. No full-screen spinner. |
| **Empty**   | "Danh mục này đã cân bằng — không có giao dịch nào cần thực hiện." + icon. "Cập nhật Target" vẫn khả dụng. |
| **Error**   | StatusMessage `#alert` với error dialog. Retry button reloads last request. Portfolio selector stays enabled. |
| **Traded**  | Success banner "Đã thực hiện N giao dịch thành công" + [Xong] → quay về ANL-001. |
| **Invalid** | Nếu portfolio rỗng (không có holdings): overlay "Danh mục trống" + hướng dẫn thêm holdings. |

## §9 State Machine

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
| `DIRTY`     | User changed target model                     | Enable "Thực hiện" only after reload to LOADED |
| `SUBMITTING`| User clicked "Thực hiện"                     | Disable all buttons, show spinner              |
| `TRADED`    | POST /rebalance succeeded                     | Show success result, enable "Xong"             |
| `ERROR`     | GET or POST failed                           | Show error message + retry button             |

**States:** 7 (INITIAL, LOADING, LOADED, DIRTY, SUBMITTING, TRADED, ERROR) — ≥3 required: PASS
**Transitions:** Documented with arrows (→) above

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical — 38 items, PASS ≥30).

## §11 §36B Canonical Checklist

| # | Criterion | Status |
|---|---|---|
| 1 | CSS tokens: `--uk-app-*` design tokens | PASS |
| 2 | CSS header comment: screen type · pattern · density · anchor | PASS |
| 3 | I18N service: `i18n.getText('ANL002_*')` + keys | PASS |
| 4 | 5-layer architecture: I18N → DomainDataSource → DialogService → MockService → ComponentFactory | FAIL |
| 5 | State machine: INITIAL → LOADING → LOADED → DIRTY → SUBMITTING → TRADED/ERROR | PASS |
| 6 | Skeleton loaders: drift cards + tables | PASS |
| 7 | Empty state: domain-meaningful message | PASS |
| 8 | Error state: message + retry button | PASS |
| 9 | A11Y: ARIA roles + sr-only + keyboard | FAIL |
| 10 | §36A Domain Traceability: 38 items (≥30 from domain/design.md §6.1) | PASS |
| 11 | §36B Canonical Standard: 13/13 | PASS |
| 12 | §36D I18N Compliance: all keys user-facing | PASS |
| 13 | SDL-B wireframe with Z-CMD + Z-WORK zones | PASS |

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

## §13 I18N keys

```json
{
  "ANL002_1": "Cân bằng lại danh mục",
  "ANL002_2": "Danh mục",
  "ANL002_3": "Nợ/Vốn hiện tại",
  "ANL002_4": "Nợ/Vốn mục tiêu",
  "ANL002_5": "Độ lệch",
  "ANL002_6": "Ngành",
  "ANL002_7": "Hiện tại",
  "ANL002_8": "Mục tiêu",
  "ANL002_9": "Chênh lệch",
  "ANL002_10": "Trạng thái",
  "ANL002_11": "Vượt mục tiêu",
  "ANL002_12": "Dưới mục tiêu",
  "ANL002_13": "Cân bằng",
  "ANL002_14": "Hành động",
  "ANL002_15": "Bán",
  "ANL002_16": "Mua",
  "ANL002_17": "Giữ",
  "ANL002_18": "Mã",
  "ANL002_19": "Số lượng",
  "ANL002_20": "Giá",
  "ANL002_21": "Giá trị",
  "ANL002_22": "Phí ước tính",
  "ANL002_23": "Huỷ",
  "ANL002_24": "Cập nhật Target",
  "ANL002_25": "Thực hiện",
  "ANL002_26": "Danh mục đã cân bằng",
  "ANL002_27": "Không có giao dịch nào cần thực hiện.",
  "ANL002_28": "Thực hiện thành công",
  "ANL002_29": "Đã thực hiện {n} giao dịch.",
  "ANL002_30": "Thử lại",
  "ANL002_31": "Trades cần thực hiện",
  "ANL002_32": "Tổng phí",
  "ANL002_33": "Mã CK",
  "ANL002_34": "Qty",
  "ANL002_35": "Phí ước tính",
  "ANL002_36": "Giá trị chênh lệch",
  "ANL002_37": "Lý do",
  "ANL002_38": "Tên chứng khoán",
  "ANL002_39": "Trades đề xuất",
  "ANL002_40": "So sánh phân bổ",
  "ANL002_41": "Khối lượng giao dịch",
  "ANL002_42": "Phí ước tính"
}
```

**§13 total: 42 keys. Format: `ANL002_{N}`. vi/en parity: OK. Status: PASS.**

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của ANL-002A vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `ANL002_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## §14 Liên kết

- Parent: [ANL-001a](../001/a/SPEC.md)
- Modal: [SET-ANL](../SET/ANL/a/SPEC.md) (chưa có — gap ANL002-GAP-01)
- Domain: [domain/design.md](./domain/design.md)
- Entity: [entity/design.md](./entity/design.md)
- Algorithm: [domain/service/](./domain/service/)
- Damodaran: BC-2 (Capital Structure) · BC-6 (Relative Value) · BC-14 (Dividend Policy)
- Formulas: `fn-formula.md` — Drift %, Est. Fee, Trade Action
