# ORD-001 — Domain Design

> **Bounded Context**: Order Management (Core — Transaction)
> **Sub-domain**: Order Execution & Lifecycle
> **Parent screen**: PFL-001 (Portfolio Overview) or sidebar menu
> **Screen mapping**: PFL-001 / Menu → ORD-001 (order list) → ORD-002 (order detail)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| Bounded Context | ORD (Order Management — Core Transaction) |
| Sub-domain | Order Execution & Lifecycle |
| Sub-domain Type | Core |
| Business Logic Pattern | Domain Model |
| Architecture | Ports & Adapters (FE Vue-TS + BE Django DDD) |
| Screen mapping | Menu → ORD-001 (order list) → ORD-002 (order detail) → ORD-002b (order modal) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `OrderCreated` | New order submitted (BUY/SELL) — saved with PENDING status |
| `OrderFilled` | Order partially or fully filled — status updated to FILLED/PARTIAL |
| `OrderCancelled` | User cancelled pending/partial order — status updated to CANCELLED |
| `OrderRejected` | Order rejected by exchange/system — status updated to REJECTED |
| `TransactionCreated` | FILLED order → creates Transaction entity in PFL domain |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| **Order** | BUY/SELL instruction for a security in a portfolio | PFL OrderAggregate |
| **Transaction** | FILLED order → cash/security movement | PFL TransactionEntity |
| **Order Status** | PENDING → PARTIAL → FILLED / CANCELLED / REJECTED lifecycle | SPEC §7.2 |
| **Order Type** | BUY = purchase, SELL = sale | SPEC §7.2 |
| **Order Side** | MARKET (thị trường) / LIMIT (giới hạn) | SPEC §7.2 |
| **Portfolio** | Portfolio owning the order (FK → PFL domain) | PFL domain |
| **Security** | Security being traded (FK → SEC domain) | SEC domain |

---

## 4. Value Objects

### OrderTypeVO
```typescript
type OrderType = 'BUY' | 'SELL';
// BUY: lệnh mua chứng khoán
// SELL: lệnh bán chứng khoán
```

### OrderStatusVO
```typescript
type OrderStatus = 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED';
// PENDING: chờ khớp
// PARTIAL: khớp một phần
// FILLED: đã khớp toàn bộ
// CANCELLED: đã hủy bởi user
// REJECTED: bị từ chối bởi hệ thống/exchange
```

### OrderSideVO
```typescript
type OrderSide = 'MARKET' | 'LIMIT';
// MARKET: thị trường — executes at current market price
// LIMIT: giới hạn — executes only at specified price or better
```

### OrderRequestVO
```typescript
interface OrderRequestVO {
  portfolioId: string;
  securityId: string;
  type: 'BUY' | 'SELL';
  side: 'MARKET' | 'LIMIT';
  quantity: number;
  price?: number;  // required for LIMIT orders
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

> The Order is the aggregate root. It encapsulates all order behavior from creation through fill/cancellation.

```typescript
class Order {
  // Identity
  id: string;

  // Foreign keys
  portfolioId: string;   // FK → PFL PortfolioAggregate
  securityId: string;    // FK → SEC SecurityAggregate

  // Order specification
  type: 'BUY' | 'SELL';
  side: 'MARKET' | 'LIMIT';
  quantity: number;
  price: number;         // null for MARKET orders

  // Execution tracking
  filledQuantity: number;
  remainingQuantity: number;
  status: 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED';

  // Audit
  createdAt: string;     // ISO 8601
  updatedAt: string;     // ISO 8601

  // Computed
  get totalAmount(): number { return this.quantity * this.price; }

  // Methods
  fill(quantity: number, price: number): void;
  cancel(): void;
  reject(): void;

  // Invariants
  canFill(): boolean;    // status === PENDING or PARTIAL
  canCancel(): boolean;  // status === PENDING or PARTIAL only
  canReject(): boolean;  // always allowed (system action)
}
```

### Transaction Entity

> Created when an order is filled. Links to PFL domain for cash/security movement.

```typescript
class Transaction {
  id: string;
  orderId: string;       // FK → Order aggregate
  securityId: string;    // FK → SEC SecurityAggregate

  type: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  amount: number;         // qty × price
  fee: number;            // transaction fee
  taxAmount: number;      // TNCN withholding (0.1% for SELL, per STEP1_MASTER.md §B-3)
  executedAt: string;     // ISO 8601

  // Links to PFL
  portfolioId: string;
  cashMovementId: string; // FK → ACC domain (CashMovement for cash impact)
}
```

---

## 6. Business Rules & Invariants

| ID | Rule | Severity |
|---|---|---|
| BR-ORD-001 | Order price must be > 0 for LIMIT orders | CRITICAL |
| BR-ORD-002 | Order quantity must be > 0 | CRITICAL |
| BR-ORD-003 | Only PENDING or PARTIAL orders can be cancelled | CRITICAL |
| BR-ORD-004 | filledQuantity + newFillQty <= original order quantity | CRITICAL |
| BR-ORD-005 | Order status transitions: PENDING → PARTIAL → FILLED (fill sequence) | CRITICAL |
| BR-ORD-006 | BUY order creates Transaction → cash outflow in ACC domain | CRITICAL |
| BR-ORD-007 | SELL order creates Transaction → cash inflow in ACC domain | CRITICAL |
| BR-ORD-008 | SELL order requires sufficient holdings in portfolio | CRITICAL |
| BR-ORD-009 | MARKET order executes at current market price (fetched from SEC domain) | WARNING |
| BR-ORD-010 | Order rejection by exchange → status = REJECTED, no Transaction created | WARNING |
| BR-ORD-011 | Cancel order emits OrderCancelled event | WARNING |
| BR-ORD-012 | Order is scoped to a single portfolio | WARNING |
| BR-ORD-013 | TNCN = 0.1% on gross SELL proceeds — TT 111/2013 §B-3 | WARNING |

---

## 7. Domain State (LOCKED scenario)

**Order Status Lifecycle:**

```
PENDING ──(fill partial)──> PARTIAL ──(fill remaining)──> FILLED
    │                                                    │
    ├──(cancel)──> CANCELLED                             │
    │                                                    │
    └──(reject)──> REJECTED ────────────────────────────┘
```

**Screen State Machine (ORD-001):**

| State | Description |
|---|---|
| `INITIAL` | Page loaded, orders not yet fetched |
| `LOADING` | API call in-flight |
| `LOADED` | Orders list displayed |
| `ERROR` | API error occurred |
| `SUBMITTING` | Order modal submitting |
| `CANCELLING` | Cancel request in-flight |

**LOCKED Domain State:**

```
ORD001ScreenState {
  orders: Order[]                    // loaded from GET /api/orders
  filters: OrderFilters {
    status: OrderStatus | null       // from statusFilter select
    type: 'BUY' | 'SELL' | null     // from typeFilter select
    dateFrom: string | null         // from dateFrom picker
    dateTo: string | null           // from dateTo picker
    q: string | null                // from security search input
  }
  pagination: {
    current: number                  // default 1
    pageSize: number                 // default 20
    total: number
    totalPages: number
  }
  summary: {
    totalOrders: number
    filledCount: number
    pendingCount: number
    cancelledCount: number
  }
  screenState: ScreenState           // INITIAL | LOADING | LOADED | ERROR | SUBMITTING | CANCELLING
  errorMessage: string | null        // from API error
}

OrderAggregate instances in memory:
  Order {
    id: "ord-001"
    portfolioId: "pf-001"
    securityId: "sec-vnm"
    type: "BUY"
    side: "LIMIT"
    quantity: 100
    price: 85000
    filledQuantity: 100
    remainingQuantity: 0
    status: "FILLED"
    createdAt: "2026-10-01T09:30:00Z"
    updatedAt: "2026-10-01T09:35:00Z"
  }
  Order {
    id: "ord-002"
    portfolioId: "pf-001"
    securityId: "sec-vnm"
    type: "SELL"
    side: "MARKET"
    quantity: 50
    price: 0           // MARKET: null at creation, filled at execution
    filledQuantity: 0
    remainingQuantity: 50
    status: "PENDING"
    createdAt: "2026-10-06T10:00:00Z"
    updatedAt: "2026-10-06T10:00:00Z"
  }
```

---

## 8. Domain Service

```typescript
// TypeScript signatures

// Query / Command DTOs
interface OrderFilters {
  portfolioId?: string;
  status?: OrderStatus;
  type?: 'BUY' | 'SELL';
  dateFrom?: string;
  dateTo?: string;
  securityId?: string;
  page?: number;
  pageSize?: number;
}

interface CreateOrderDTO {
  portfolioId: string;
  securityId: string;
  type: 'BUY' | 'SELL';
  side: 'MARKET' | 'LIMIT';
  quantity: number;
  price?: number;   // required for LIMIT
}

interface OrderDTO {
  id: string;
  portfolioId: string;
  securityId: string;
  securitySymbol: string;
  type: OrderType;
  side: OrderSide;
  quantity: number;
  price: number;
  totalAmount: number;
  status: OrderStatus;
  filledQuantity: number;
  remainingQuantity: number;
  createdAt: string;
  updatedAt: string;
}

interface OrderListResponse {
  orders: OrderDTO[];
  pagination: {
    current: number;
    pageSize: number;
    total: number;
    totalPages: number;
  };
  summary: {
    totalOrders: number;
    filledCount: number;
    pendingCount: number;
    cancelledCount: number;
  };
}

// Service interface
interface IOrderService {
  /** UC-ORD-001: Create BUY order — creates Order with PENDING status, emits OrderCreated */
  createBuyOrder(request: CreateOrderDTO): Promise<OrderDTO>;

  /** UC-ORD-002: Create SELL order — validates holdings, creates Order with PENDING status */
  createSellOrder(request: CreateOrderDTO): Promise<OrderDTO>;

  /** UC-ORD-003: Get all orders for portfolio with filters, pagination, summary */
  getOrders(filters: OrderFilters): Promise<OrderListResponse>;

  /** UC-ORD-004: Get single order by ID */
  getOrder(orderId: string): Promise<OrderDTO>;

  /** UC-ORD-005: Cancel order — only PENDING or PARTIAL, emits OrderCancelled */
  cancelOrder(orderId: string): Promise<void>;

  /** UC-ORD-006: Get order history (transactions) for portfolio */
  getOrderHistory(portfolioId: string): Promise<Transaction[]>;
}
```

---

## 9. Data Lineage

### §6.1 Screen Item Traceability

| Screen Item | Data Source | API / Formula | Lineage |
|---|---|---|---|
| ordersTable | OrderAggregate[] | GET /api/orders → OrderListResponse.orders | ORD-001 |
| colId | Order.id | OrderDTO.id | ORD-001 |
| colCreatedAt | Order.createdAt | OrderDTO.createdAt | ORD-001 |
| colSymbol | Security.symbol | OrderDTO.securitySymbol | SEC domain |
| colType | OrderType enum | OrderDTO.type | ORD-001 |
| colQuantity | Order.quantity | OrderDTO.quantity | ORD-001 |
| colPrice | Order.price | OrderDTO.price | ORD-001 |
| colTotalAmount | Order.totalAmount (qty × price) | OrderDTO.totalAmount | ORD-001 |
| colStatus | OrderStatus enum | OrderDTO.status | ORD-001 |
| statusFilter | OrderStatus filter | GET /api/orders?status={value} | ORD-001 |
| dateFromFilter | Date range start | GET /api/orders?dateFrom={value} | ORD-001 |
| dateToFilter | Date range end | GET /api/orders?dateTo={value} | ORD-001 |
| searchFilter | Security search | GET /api/orders?q={value} | SEC domain |
| buyBtn | UC-ORD-001 | POST /api/orders (type=BUY) | ORD-001 |
| sellBtn | UC-ORD-002 | POST /api/orders (type=SELL) | ORD-001 |
| cancelBtn | UC-ORD-005 | PUT /api/orders/:id/cancel | ORD-001 |
| pagination | OrderListResponse.pagination | GET /api/orders?page={n}&pageSize={n} | ORD-001 |
| emptyState | Order aggregate empty | — | no Order records |
| errorState | API error | — | GET /api/orders → ERROR |
| loadingSkeleton | State: LOADING | — | initial fetch |

### §6.2 Domain Traceability Summary

| Domain Artifact | File | Used by Screen | Type |
|---|---|---|---|
| OrderAggregate | fn.ctx/.../dom/order/order_aggregate.py | ORD-001, ORD-002, ORD-002b | Aggregate Root |
| TransactionEntity | fn.ctx/.../dom/transaction/transaction_entity.py | ORD-001 (via OrderHistory) | Entity |
| OrderRepository | fn.ctx/.../dom/order/order_repository.py | ORD-001 | Repository |
| OrderDTO | fn.ctx/.../dto/order_dto.py | ORD-001 | DTO |
| CreateOrderDTO | fn.ctx/.../dto/create_order_dto.py | ORD-002b | DTO |
| SecurityAggregate | SEC domain | ORD-001 (symbol lookup) | Aggregate Root |
| PortfolioAggregate | PFL domain | ORD-001 (portfolio context) | Aggregate Root |
| CashMovement | ACC domain | ORD-001 (BUY/SELL → cash flow) | Entity |
| TNCN calculation | STEP1_MASTER.md §B-3 (TT 111/2013) | SELL transaction (0.1%) | Business Rule |

### §6.3 I18N Key Coverage

| Key | VN | EN | Used In |
|---|---|---|---|
| ORD001.title | Lệnh | Orders | Screen header |
| ORD001.btn.buy | Mua | Buy | buyBtn |
| ORD001.btn.sell | Bán | Sell | sellBtn |
| ORD001.btn.newOrder | Lệnh mới | New Order | newOrderBtn |
| ORD001.btn.cancel | Hủy lệnh | Cancel Order | cancelBtn |
| ORD001.filter.status | Trạng thái | Status | statusFilter |
| ORD001.filter.dateFrom | Từ ngày | From Date | dateFromFilter |
| ORD001.filter.dateTo | Đến ngày | To Date | dateToFilter |
| ORD001.filter.search | Tìm kiếm | Search | searchFilter |
| ORD001.col.date | Ngày | Date | colCreatedAt |
| ORD001.col.symbol | Mã CK | Symbol | colSymbol |
| ORD001.col.type | Loại | Type | colType |
| ORD001.col.quantity | Số lượng | Quantity | colQuantity |
| ORD001.col.price | Giá | Price | colPrice |
| ORD001.col.total | Tổng | Total | colTotalAmount |
| ORD001.col.status | Trạng thái | Status | colStatus |
| ORD001.status.pending | Chờ khớp | Pending | OrderStatus badge |
| ORD001.status.partial | Khớp một phần | Partial | OrderStatus badge |
| ORD001.status.filled | Đã khớp | Filled | OrderStatus badge |
| ORD001.status.cancelled | Đã hủy | Cancelled | OrderStatus badge |
| ORD001.status.rejected | Từ chối | Rejected | OrderStatus badge |
| ORD001.type.buy | Mua | Buy | Type badge |
| ORD001.type.sell | Bán | Sell | Type badge |
| ORD001.empty | Chưa có lệnh nào. | No orders yet. | emptyState |
| ORD001.error | Đã xảy ra lỗi khi tải lệnh. | Failed to load orders. | errorState |
| ORD001.retry | Thử lại | Retry | retryBtn |
| ORD001.pagination.page | Trang {n}/{total} | Page {n}/{total} | pagination |

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-ORD-001 | createBuyOrder | CreateOrderDTO | OrderDTO | fn.ctx/.../dom/order/order_service.py |
| ALGO-ORD-002 | createSellOrder | CreateOrderDTO | OrderDTO | fn.ctx/.../dom/order/order_service.py |
| ALGO-ORD-003 | getOrders | OrderFilters | OrderListResponse | fn.ctx/.../dom/order/order_service.py |
| ALGO-ORD-004 | getOrder | orderId | OrderDTO | fn.ctx/.../dom/order/order_service.py |
| ALGO-ORD-005 | cancelOrder | orderId | void | fn.ctx/.../dom/order/order_service.py |
| ALGO-ORD-006 | getOrderHistory | portfolioId | Transaction[] | fn.ctx/.../dom/order/order_service.py |
| ALGO-ORD-007 | applyFill | orderId, qty, price | void | fn.ctx/.../dom/order/order_service.py |
| ALGO-ORD-008 | computeTNCN | SELL qty × price | TNCN = 0.1% × proceeds | fn.ctx/.../dom/tax/tax_service.py (STEP1_MASTER.md §B-3) |
