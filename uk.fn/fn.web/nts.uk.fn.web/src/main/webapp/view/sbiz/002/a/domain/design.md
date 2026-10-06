# SBIZ-002 — Domain Design

> **Bounded Context**: ORD (Order Management) — Core — Transaction
> **Context**: ORD-002 — Chi tiet lenh
> **Screen mapping**: ORD-001 (order list) → SBIZ-002 / ORD-002 (order detail) → ORD-002a (Details tab) + ORD-002b (Fills tab)
> **Pattern**: PATTERN-003 (Detail View + Tabs)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | ORD (Order Management) |
| Sub-domain | Order Detail & Fill Tracking |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model |
| Architecture | Ports & Adapters |
| Screen mapping | ORD-001 → SBIZ-002 (detail) → ORD-002a (Details tab) + ORD-002b (Fills tab) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `OrderLoaded` | Order detail fetched by ID; emitted after GET /api/orders/:id |
| `OrderFillsLoaded` | Fill list fetched for an order; emitted after GET /api/orders/:id/fills |
| `OrderCancelled` | User cancelled a PENDING or PARTIAL order; emitted after PUT /api/orders/:id/cancel |
| `OrderPartiallyFilled` | Order partially filled; filledQuantity updated but remaining > 0 |
| `OrderFullyFilled` | Order fully filled; status changed to FILLED when remainingQuantity reaches 0 |
| `TransactionCreated` | Filled BUY/SELL order creates Transaction entity in PFL domain |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| **Order** | BUY/SELL instruction for a security in a portfolio — the aggregate root on this screen | ORD-001 OrderAggregate |
| **Fill** | A single execution of an order (partial or full) — value object | ORD-001 entity/design.md |
| **Transaction** | PFL domain entity created when an order fills; BUY creates cash outflow, SELL creates cash inflow | PFL domain |
| **Order Status** | PENDING / PARTIAL / FILLED / CANCELLED / REJECTED lifecycle | ORD-001 |
| **Order Side** | BUY (mua) / SELL (ban) | SPEC §5 |
| **Order Type** | MARKET (thi truong) / LIMIT (gioi han) | SPEC §5 |
| **TNCN** | Personal income tax withheld at source on SELL fill proceeds: amount x 0.1% | fn-formula.md §B-3, TT 111/2013 Die 11.b.2 |
| **Portfolio** | Owner of the order (FK into PFL domain) | PFL domain |
| **Security** | Traded security (FK into SEC domain) | SEC domain |

---

## 4. Value Objects

### OrderStatusVO

```typescript
type OrderStatus = 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED';
// PENDING: cho khớp
// PARTIAL: khớp một phần
// FILLED: đã khớp toàn bộ
// CANCELLED: đã hủy bởi user
// REJECTED: bị từ chối bởi hệ thống
```

### OrderSideVO

```typescript
type OrderSide = 'BUY' | 'SELL';
// BUY: mua chứng khoán
// SELL: bán chứng khoán
```

### OrderTypeVO

```typescript
type OrderType = 'MARKET' | 'LIMIT';
// MARKET: thị trường — executes at current market price (price may be null)
// LIMIT: giới hạn — executes only at specified price or better
```

### FillVO

```typescript
interface FillVO {
  id: string;
  orderId: string;
  price: number;       // Fill execution price
  quantity: number;    // Fill quantity
  amount: number;      // qty × price (gross proceeds)
  fee: number;         // commission: amount × 0.003 (0.3%)
  tncn: number;        // TNCN: amount × 0.001 (0.1%) — SELL only
  executedAt: string;   // ISO datetime
}
```

### OrderSummaryVO

```typescript
interface OrderSummaryVO {
  id: string;
  orderNumber: string;
  portfolioId: string;
  securityId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  quantity: number;
  filledQuantity: number;
  remainingQuantity: number;
  price: number | null;        // null for MARKET orders
  currentPrice: number | null;  // market price at order time
  totalAmount: number;         // qty × price (LIMIT) or qty × currentPrice (MARKET)
  filledAmount: number;        // Σ(fills: qty × price)
  avgFillPrice: number;        // filledAmount / filledQuantity (when filledQty > 0)
  totalFee: number;            // Σ fill.fee
  totalTNCN: number;           // Σ fill.tncn
  status: OrderStatus;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
  executedAt?: string;
  fills: FillVO[];
}
```

### MoneyVO

```typescript
interface MoneyVO {
  amount: number;
  currency: string;  // 'VND'
}
```

---

## 5. Entity & Aggregate Root

### Order (Aggregate Root)

> The Order aggregate root is the primary entity on this screen. It is loaded by ID and exposes fill tracking and cancellation capability. All changes to fills, status, and cancellation are co-ordinated through this root.

| Field | Type | Validation | Description |
|---|---|---|---|
| id | UUID | PK | Order identity |
| orderNumber | string | unique | Display order number (format: ORD-YYYYMMDD-NNNN) |
| portfolioId | UUID | required, FK | Owning portfolio → PFL domain |
| securityId | UUID | required, FK | Security being traded → SEC domain |
| symbol | string | derived | From Security entity |
| side | OrderSide | BUY or SELL | Direction of order |
| orderType | OrderType | MARKET or LIMIT | Execution type |
| quantity | number | > 0 | Original order quantity |
| price | number | > 0 (LIMIT), nullable (MARKET) | Limit price |
| currentPrice | number | nullable | Market price at order time for MARKET orders |
| filledQuantity | number | 0 to quantity | Accumulated fill quantity |
| remainingQuantity | number | computed | quantity − filledQuantity |
| totalAmount | number | computed | quantity × price (LIMIT) or qty × currentPrice (MARKET) |
| filledAmount | number | computed | Σ(fills: qty × price) |
| avgFillPrice | number | computed | filledAmount / filledQuantity (when filledQty > 0) |
| totalFee | number | computed | Σ fill.fee |
| totalTNCN | number | computed | Σ fill.tncn (SELL only) |
| status | OrderStatus | PENDING/PARTIAL/FILLED/CANCELLED/REJECTED | Current lifecycle state |
| cancellationReason | string | nullable | Reason for cancellation |
| fills | FillVO[] | derived | All fill executions |
| createdAt | string | ISO datetime | Order submission time |
| updatedAt | string | ISO datetime | Last modification |
| executedAt | string | nullable, ISO datetime | Completion time |

**AR Invariants:**
- `filledQuantity = Σ fills.quantity`
- `remainingQuantity = quantity − filledQuantity`
- `remainingQuantity >= 0` always
- When `remainingQuantity = 0`, `status` must be `FILLED`
- `totalAmount = quantity × price` (LIMIT) or `quantity × currentPrice` (MARKET)
- `filledAmount = Σ(fills.quantity × fills.price)`
- `avgFillPrice = filledAmount / filledQuantity` (when filledQuantity > 0)

### Fill (Value Object)

> A single partial or full execution of an order. Immutable once created. Each fill generates a Transaction in the PFL domain.

| Field | Type | Description |
|---|---|---|
| id | UUID | Fill identity |
| orderId | UUID | FK → parent Order |
| price | number | Execution price |
| quantity | number | Filled quantity |
| amount | number | qty × price |
| fee | number | amount × 0.003 (0.3% brokerage commission) |
| tncn | number | amount × 0.001 (0.1% TNCN) — SELL orders only |
| executedAt | string | ISO datetime of fill |

---

## 6. Business Rules & Invariants

| Rule ID | Statement | Priority |
|---|---|---|
| BR-ORD-001 | Order quantity > 0 | CRITICAL |
| BR-ORD-002 | Order price > 0 for LIMIT orders; nullable for MARKET | CRITICAL |
| BR-ORD-003 | Only PENDING or PARTIAL orders can be cancelled | CRITICAL |
| BR-ORD-004 | filledQuantity + newFillQty <= original order quantity | CRITICAL |
| BR-ORD-005 | Order status transitions: PENDING → PARTIAL → FILLED (fill sequence) | CRITICAL |
| BR-ORD-006 | BUY order fill creates Transaction → cash outflow in ACC domain | CRITICAL |
| BR-ORD-007 | SELL order fill creates Transaction → cash inflow in ACC domain | CRITICAL |
| BR-ORD-008 | SELL order requires sufficient holdings in portfolio | CRITICAL |
| BR-ORD-009 | MARKET order executes at current market price (fetched from SEC domain) | WARNING |
| BR-ORD-010 | Order rejection → status = REJECTED, no Transaction created | WARNING |
| BR-ORD-011 | Cancel order emits OrderCancelled event | WARNING |
| BR-ORD-012 | Order is scoped to a single portfolio | WARNING |
| BR-ORD-013 | FILLED and CANCELLED orders are in LOCKED state — no further modification | CRITICAL |
| BR-ORD-014 | remainingQuantity = 0 → status transitions to FILLED automatically | CRITICAL |
| BR-ORD-015 | Fee = filledAmount × 0.003 (0.3% standard brokerage rate) | DEFAULT |
| BR-ORD-016 | TNCN = fill.amount × 0.001 (0.1%) — SELL orders only | DEFAULT |
| BR-ORD-017 | TNCN tax base = gross proceeds (NOT realized gain) per TT 111/2013 Die 11.b.2 | CRITICAL |
| BR-ORD-018 | TNCN is withheld at source per-transaction lot per TT 111/2013 pp.64-65 | DEFAULT |

**Status Transition Diagram:**

```
PENDING ──(fill, remaining>0)──► PARTIAL ──(fill, remaining=0)──► FILLED
    │                                                                     ▲
    │                                                                     │
    └──────────(cancel)────────► CANCELLED ←────────(cancel)────────────┘
    │
    └──────────(reject)──► REJECTED
```

---

## 7. Domain State (LOCKED scenario)

**Screen State Machine:**

| State | Description |
|---|---|
| `INITIAL` | Screen loaded, no data yet |
| `LOADING` | GET /api/orders/:id in-flight |
| `LOADED` | Order detail displayed; tabs available |
| `LOADING_FILLS` | GET /api/orders/:id/fills in-flight (tab switch) |
| `CANCELLING` | PUT /api/orders/:id/cancel in-flight |
| `CANCELLED` | Cancellation confirmed; UI updated |
| `ERROR` | Load or cancel error |

**Valid transitions:** `INITIAL → LOADING`, `LOADING → LOADED | ERROR`, `LOADED → LOADING_FILLS`, `LOADING_FILLS → LOADED | ERROR`, `LOADED → CANCELLING`, `CANCELLING → CANCELLED | ERROR`.

**LOCKED Domain State:**

An order enters LOCKED state when its status is FILLED or CANCELLED:

```
LOCKED (FILLED):
  → status = FILLED
  → Transaction entity created in PFL domain
  → Order fills are immutable
  → Cancel button is disabled

LOCKED (CANCELLED):
  → status = CANCELLED
  → No Transaction created
  → Cancel button is disabled

UNLOCKED (PENDING / PARTIAL):
  → Cancel button is active
  → PUT /api/orders/:id/cancel available
```

---

## 8. Domain Service

```typescript
// TypeScript signatures

interface OrderDetailQuery {
  orderId: string;
}

interface OrderDetailDTO {
  id: string;
  orderNumber: string;
  portfolioId: string;
  securityId: string;
  symbol: string;
  side: OrderSide;
  orderType: OrderType;
  status: OrderStatus;
  quantity: number;
  filledQuantity: number;
  remainingQuantity: number;
  price: number | null;
  currentPrice: number | null;
  totalAmount: number;
  filledAmount: number;
  avgFillPrice: number;
  totalFee: number;
  totalTNCN: number;
  progressPercent: number;
  cancellationReason?: string;
  createdAt: string;
  updatedAt: string;
  executedAt?: string;
  fills: FillVO[];
}

interface FillsQuery {
  orderId: string;
}

interface CancelOrderCommand {
  orderId: string;
  reason?: string;
}

interface IOrderQueryService {
  /** UC-ORD-004: Load full order detail by ID */
  getOrderDetail(query: OrderDetailQuery): Promise<OrderDetailDTO>;
  /** UC-ORD-004b: Load fills for the Fills tab */
  getFills(query: FillsQuery): Promise<FillVO[]>;
}

interface IOrderCommandService {
  /** UC-ORD-005: Cancel order — PENDING or PARTIAL only */
  cancelOrder(cmd: CancelOrderCommand): Promise<OrderDetailDTO>;
}

interface IOrderDomainService {
  /** Pure: progress ratio as percentage */
  calculateProgress(filledQty: number, totalQty: number): number;
  /** Pure: remaining quantity */
  calculateRemaining(quantity: number, filledQty: number): number;
  /** Pure: brokerage fee = amount × 0.003 */
  calculateFee(amount: number): number;
  /** Pure: TNCN = amount × 0.001, SELL only */
  calculateTNCN(amount: number, side: OrderSide): number;
  /** Pure: weighted average fill price */
  calculateAvgFillPrice(fills: FillVO[]): number;
  /** Pure: cancel eligibility check */
  canCancel(status: OrderStatus): boolean;
  /** Pure: modify eligibility check */
  canModify(status: OrderStatus, orderType: OrderType): boolean;
  /** Pure: determine status from fill progress */
  determineStatus(filledQty: number, totalQty: number, current: OrderStatus): OrderStatus;
}
```

---

## 9. Data Lineage

```
ORD-001: OrderAggregate (list)
  └─ Click row → orderId (URL param) → SBIZ-002 / ORD-002 (detail)
        ├─ GET /api/orders/:id → OrderDetailDTO
        │     ├─ portfolioId → PFL domain (PortfolioAggregate)
        │     │     └─ holdings[] → shares owned
        │     ├─ securityId → SEC domain (SecurityAggregate)
        │     │     └─ currentPrice (for MARKET order execution)
        │     └─ fills[] → Transaction[] (PFL BC)
        │
        ├─ GET /api/orders/:id/fills → FillVO[]
        │     └─ each Fill → Transaction in PFL domain (via OrderFullyFilled event)
        │
        └─ PUT /api/orders/:id/cancel → Order (status = CANCELLED)
              └─ OrderCancelled event

Fill → PFL Transaction lineage:
  Fill (ORD) ──(BUY)──► Debit: Security qty, Credit: Cash amount + fee
  Fill (ORD) ──(SELL)──► Debit: Cash (gross − fee − TNCN), Credit: Security qty
  TNCN = fill.amount × 0.001 (SELL only) — withheld at source per TT 111/2013 Die 11.b.2
  Fee = fill.amount × 0.003 (0.3%) — per fn-formula.md §B-3

Upstream dependencies:
  - PFL domain: Portfolio balance (BUY order cash reservation, SELL order holdings reservation)
  - SEC domain: Security symbol lookup + market price

Downstream BCs:
  - PFL domain: Transaction records created from Fill events
  - ACC domain: Cash inflow (SELL) or outflow (BUY) from Transaction
```

### §6.2 Domain Traceability Summary

| Domain Layer | SBIZ-002 / ORD-002 Mapping |
|---|---|
| **Bounded Context** | ORD (Order Management) — Core — Transaction |
| **Entity** | Order (Aggregate Root) |
| **Value Object** | FillVO, OrderStatusVO, OrderSideVO, OrderTypeVO, MoneyVO |
| **Service** | IOrderQueryService.getOrderDetail(), getFills(); IOrderCommandService.cancelOrder() |
| **Domain Event** | OrderLoaded, OrderFillsLoaded, OrderCancelled, OrderFullyFilled, TransactionCreated |
| **External Dependency** | ORD-001 (parent list), PFL domain (portfolio/transaction), SEC domain (security/price) |
| **Formula Reference** | fn-formula.md §B-3 (TNCN), TT 111/2013 Die 11.b.2 |

### §6.3 I18N Key Coverage

| i18n Key | Label VN | Screen Section |
|---|---|---|
| SBIZ002_TITLE | Chi tiết lệnh | Header |
| SBIZ002_BACK | Quay lại | Header back button |
| SBIZ002_CANCEL | Hủy lệnh | Cancel button |
| SBIZ002_NEW_ORDER | Lệnh mới | New order button |
| SBIZ002_STATUS_PENDING | Chờ khớp | Status card |
| SBIZ002_STATUS_PARTIAL | Khớp một phần | Status card |
| SBIZ002_STATUS_FILLED | Đã khớp | Status card |
| SBIZ002_STATUS_CANCELLED | Đã hủy | Status card |
| SBIZ002_STATUS_REJECTED | Từ chối | Status card |
| SBIZ002_FLD_ORDER_ID | Mã lệnh | Order detail |
| SBIZ002_FLD_SIDE | Loại | Order detail |
| SBIZ002_FLD_SYMBOL | Mã CK | Order detail |
| SBIZ002_FLD_QUANTITY | Số lượng | Order detail |
| SBIZ002_FLD_FILLED | Đã khớp | Order detail |
| SBIZ002_FLD_REMAINING | Còn lại | Order detail |
| SBIZ002_FLD_PRICE | Giá | Order detail |
| SBIZ002_FLD_TOTAL | Tổng | Order detail |
| SBIZ002_FLD_FILLED_AMT | Đã khớp (tiền) | Order detail |
| SBIZ002_FLD_FEE | Phí | Order detail |
| SBIZ002_FLD_TNCN | Thuế TNCN | Order detail |
| SBIZ002_FLD_CREATED | Thời gian tạo | Order detail |
| SBIZ002_FLD_UPDATED | Cập nhật | Order detail |
| SBIZ002_TAB_DETAILS | Chi tiết | Tab |
| SBIZ002_TAB_FILLS | Lịch sử khớp | Tab |
| SBIZ002_FILL_TIME | Thời gian | Fill table |
| SBIZ002_FILL_PRICE | Giá | Fill table |
| SBIZ002_FILL_QTY | Số lượng | Fill table |
| SBIZ002_FILL_AMT | Tổng | Fill table |
| SBIZ002_FILL_FEE | Phí | Fill table |
| SBIZ002_PROGRESS | Tiến độ khớp | Status card |
| SBIZ002_ERR_NOT_FOUND | Không tìm thấy lệnh này | Error state |
| SBIZ002_ERR_LOAD | Đã xảy ra lỗi khi tải dữ liệu | Error state |
| SBIZ002_CANCEL_CONFIRM | Xác nhận hủy lệnh? | Confirmation dialog |
| SBIZ002_CANCEL_SUCCESS | Lệnh đã được hủy | Toast |
| SBIZ002_CANCEL_ERROR | Không thể hủy lệnh | Toast |
| SBIZ002_FILLS_EMPTY | Chưa có lần khớp nào | Empty fills state |
| SBIZ002_SIDE_BUY | Mua | Enum label |
| SBIZ002_SIDE_SELL | Bán | Enum label |
| SBIZ002_TYPE_MARKET | Thị trường | Enum label |
| SBIZ002_TYPE_LIMIT | Giới hạn | Enum label |
| **Total** | | **40+ keys** |

---

## §6.1 Screen Item Traceability

> **Screen**: SBIZ-002 / ORD-002 — Chi tiet lenh
> **Screen Type**: Main — Detail + Tabs | **Density**: D1 | **Anchor**: orderSummaryCard
> **Screen Role**: main | **Pattern**: PATTERN-003 (Detail View + Tabs)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | Use Case | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | headerBackBtn | COMMAND | Navigate back to ORD-001 | — | — | LOADED | Click → ORD-001 |
| 2 | headerTitle | DISPLAY | Page title — "Chi tiết lệnh" | — | — | Static | — |
| 3 | cancelBtn | COMMAND | Cancel order — hủy lệnh | — | UC-ORD-005 | IDLE/ACTIVE/CANCELLING/DISABLED | Click → PUT /api/orders/:id/cancel |
| 4 | newOrderBtn | COMMAND | Create new order modal | — | UC-ORD-003 | LOADED | Click → ORD-002b modal |
| 5 | statusCard | DISPLAY | Order status badge + fill progress | OrderDetailDTO.status | — | LOADING/LOADED | Visual: colored badge |
| 6 | statusLabel | DISPLAY | Status text — "Đã khớp 1/2" | OrderDetailDTO.status + filledQuantity + quantity | — | LOADED | — |
| 7 | progressBar | DISPLAY | Fill progress bar — filledQty / qty | Calculated: filledQuantity / quantity | — | LOADED | Width: percentage |
| 8 | progressPercent | DISPLAY | Progress percentage label | Calculated: (filledQty/qty)×100 | — | LOADED | — |
| 9 | tabDetails | NAVIGATION | Switch to Details tab (ORD-002a) | — | — | ACTIVE/IDLE | Click → Details view |
| 10 | tabFills | NAVIGATION | Switch to Fills tab (ORD-002b) | — | — | ACTIVE/IDLE | Click → Fills view |
| 11 | orderId | DISPLAY | Order identity — mã lệnh | OrderDetailDTO.id | — | LOADED | Mono code style |
| 12 | orderNumber | DISPLAY | Display order number | OrderDetailDTO.orderNumber | — | LOADED | Mono code style |
| 13 | orderSide | DISPLAY | BUY/SELL — loại lệnh | OrderDetailDTO.side | — | LOADED | Color: BUY=green, SELL=red |
| 14 | orderType | DISPLAY | MARKET/LIMIT — loại lệnh | OrderDetailDTO.orderType | — | LOADED | Badge |
| 15 | securitySymbol | DISPLAY | Mã chứng khoán | OrderDetailDTO.symbol | — | LOADED | SEC domain FK |
| 16 | quantity | DISPLAY | Số lượng đặt | OrderDetailDTO.quantity | — | LOADED | — |
| 17 | filledQuantity | DISPLAY | Số lượng đã khớp | OrderDetailDTO.filledQuantity | — | LOADED | — |
| 18 | remainingQuantity | DISPLAY | Số lượng còn lại | OrderDetailDTO.remainingQuantity | — | LOADED | — |
| 19 | price | DISPLAY | Giá lệnh | OrderDetailDTO.price | — | LOADED | VND format |
| 20 | currentPrice | DISPLAY | Giá thị trường (MARKET) | OrderDetailDTO.currentPrice | — | LOADED | VND format |
| 21 | totalAmount | DISPLAY | Tổng giá trị lệnh = qty × price | OrderDetailDTO.totalAmount | — | LOADED | VND format |
| 22 | filledAmount | DISPLAY | Giá trị đã khớp = filledQty × avgPrice | OrderDetailDTO.filledAmount | — | LOADED | VND format |
| 23 | avgFillPrice | DISPLAY | Giá khớp trung bình | OrderDetailDTO.avgFillPrice | — | LOADED | VND format |
| 24 | totalFee | DISPLAY | Tổng phí = Σ(fills) amount × 0.003 | OrderDetailDTO.totalFee | — | LOADED | VND format |
| 25 | totalTNCN | DISPLAY | Tổng TNCN = Σ(fills) amount × 0.001 (SELL only) | OrderDetailDTO.totalTNCN | — | LOADED | VND format |
| 26 | createdAt | DISPLAY | Thời gian tạo lệnh | OrderDetailDTO.createdAt | — | LOADED | DateTime format |
| 27 | updatedAt | DISPLAY | Thời gian cập nhật cuối | OrderDetailDTO.updatedAt | — | LOADED | DateTime format |
| 28 | executedAt | DISPLAY | Thời gian hoàn tất lệnh | OrderDetailDTO.executedAt | — | LOADED | DateTime format |
| 29 | portfolioId | DISPLAY | Mã danh mục | OrderDetailDTO.portfolioId | — | LOADED | PFL domain FK |
| 30 | fillsTable | TABLE | Bảng fills — danh sách các lần khớp | FillVO[] | UC-ORD-004b | LOADING/LOADED/EMPTY | — |
| 31 | fillExecutedAt | TABLE-COL | Thời gian khớp | FillVO.executedAt | — | LOADED | DateTime format |
| 32 | fillPrice | TABLE-COL | Giá khớp | FillVO.price | — | LOADED | VND format |
| 33 | fillQuantity | TABLE-COL | Số lượng khớp | FillVO.quantity | — | LOADED | — |
| 34 | fillAmount | TABLE-COL | Giá trị khớp = qty × price | FillVO.amount | — | LOADED | VND format |
| 35 | fillFee | TABLE-COL | Phí khớp = amount × 0.003 | FillVO.fee | — | LOADED | VND format |
| 36 | fillTNCN | TABLE-COL | TNCN = amount × 0.001 (SELL) | FillVO.tncn | — | LOADED | VND format |
| 37 | cancelConfirmDialog | MODAL | Confirmation before cancel | — | UC-ORD-005 | HIDDEN/VISIBLE | Confirm/Cancel |
| 38 | cancelSuccessToast | FEEDBACK | Cancel success feedback | — | UC-ORD-005 | HIDDEN/VISIBLE | Auto-dismiss |
| 39 | cancelErrorToast | FEEDBACK | Cancel error feedback | — | UC-ORD-005 | HIDDEN/VISIBLE | Error message |
| 40 | cancelBtnLocked | STATUS | Cancel disabled for FILLED/CANCELLED/REJECTED | OrderDetailDTO.status | — | LOADED | Grayed out |
| 41 | notFoundState | FEEDBACK | Order not found — "Không tìm thấy lệnh này" | — | — | ERROR | — |
| 42 | loadingSkeleton | FEEDBACK | Loading skeleton for order detail | — | UC-ORD-004 | LOADING | Skeleton rows |
| 43 | errorState | FEEDBACK | API error — "Đã xảy ra lỗi khi tải dữ liệu" | — | UC-ORD-004 | ERROR | Error + retry button |
| 44 | retryBtn | COMMAND | Retry loading order | — | UC-ORD-004 | ERROR | Click → reload |

**Total: 44 items. Target: >= 30. Status: PASS.**

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-ORD-004 | getOrderDetail | orderId: string | OrderDetailDTO | domain/service/ALGO-ORD-004_get-order.md |
| ALGO-ORD-004b | getOrderFills | orderId: string | FillVO[] | domain/service/ALGO-ORD-004b_get-fills.md |
| ALGO-ORD-005 | cancelOrder | orderId: string, reason?: string | OrderDetailDTO | domain/service/ALGO-ORD-005_cancel-order.md |
| ALGO-FEE-001 | calculateFee | amount: number | fee: number (amount × 0.003) | formula/native/calculate_fee.py |
| ALGO-TNCN-001 | calculateTNCN | amount: number, side: OrderSide | tncn: number (SELL: amount × 0.001; BUY: 0) | formula/native/calculate_tncn.py |
| ALGO-PROG-001 | calculateProgress | filledQty: number, totalQty: number | percent: number (0–100) | domain/service/progress_service.py |
| ALGO-AVG-001 | calculateAvgFillPrice | fills: FillVO[] | avgPrice: number | domain/service/avg_price_service.py |
