# SBIZ-002b — Domain Design

> **Screen:** SBIZ-002b — Create Order Modal
> **Bounded Context:** Order Management (ORD) — Core Transaction
> **Parent screens:** SBIZ-002a (Business Profile) · ORD-001 (Order List) · SEC-002 (Security Detail)
> **Pattern:** PATTERN-002 (Form Modal)
> **Formula trace:** STEP1_MASTER.md §B-3 (TNCN Securities, TT 111/2013) · fn-formula.md §6 (Fee = trade_value × 0.3%)

---

## 1. Bounded Context & Sub-domain

| Field | Value |
|---|---|
| **Bounded Context** | Order Management (ORD) |
| **Sub-domain** | Order Creation Command |
| **Sub-domain Type** | Core |
| **Business Logic Pattern** | Domain Model (Order Aggregate Root — create command) |
| **Architecture** | Ports & Adapters |
| **Screen mapping** | SBIZ-002a (parent) → SBIZ-002b (modal) → ORD-001 (list refresh) |

---

## 2. Domain Events

| Event | Description |
|---|---|
| `OrderCreated` | A new order was created via modal submission (BUY or SELL) — consumed by ORD-001 (list refresh) and PFL-002 (portfolio balance refresh) |
| `OrderRejected` | Order submission rejected due to business rule violation (balance / position) |
| `OrderFilled` | Order was fully matched and FILLED — triggers `Transaction` entity creation in PFL domain |

---

## 3. Core Domain Concepts

| Concept | Description | Consistent with parent |
|---|---|---|
| **Order** | Aggregate Root — BUY or SELL instruction for a security, created by the modal | ORD-002/a `Order` entity |
| **OrderSide** | Enum: BUY, SELL | ORD-002/a `side` field |
| **OrderType** | Enum: MARKET (ATC/ATO), LIMIT (LO) | ORD-002/a `orderType` field |
| **OrderStatus** | PENDING, PARTIAL, FILLED, CANCELLED, REJECTED, EXPIRED | ORD-002/a `OrderStatus` type |
| **Portfolio** | Aggregate Root — the investment account executing the order | PFL-001/a `Portfolio` entity |
| **Security** | Entity — the stock being traded (looked up by symbol autocomplete) | SEC-002/a `Security` entity |
| **Position** | Holdings within a Portfolio — used for SELL validation: position.quantity >= order.quantity | PFL-002/a `Position` entity |
| **Transaction** | Created in PFL domain when order reaches FILLED status | PFL domain |
| **TradingFee** | Commission on order execution: BUY = 0; SELL = Total × 0.3% | fn-formula.md §6 |
| **TNCN Tax** | Personal income tax on SELL gross proceeds: 0.1% (TT 111/2013 Art. 11.b.2) — applied in PFL domain, not in this modal | STEP1_MASTER.md §B-3 |

---

## 4. Value Objects

```typescript
/** OrderSide enum — BUY or SELL */
type OrderSide = 'BUY' | 'SELL';

/** OrderType enum — MARKET (ATC/ATO) or LIMIT (LO) */
type OrderType = 'MARKET' | 'LIMIT';

/** OrderStatus enum */
type OrderStatus = 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED' | 'EXPIRED';

/** Money VO — monetary amounts in VND */
interface Money {
    amount: number;
    currency: 'VND';
}

/** OrderRequest VO — command inputs from the modal form */
interface OrderRequest {
    side: OrderSide;
    securityId: string;       // resolved from symbol autocomplete
    symbol: string;          // display only, resolved from securityId
    orderType: OrderType;
    quantity: number;         // > 0, decimal shares (Decimal(18,4))
    price?: number;          // required if LIMIT, > 0 (Decimal(18,2))
    portfolioId: string;      // FK → Portfolio
}

/** OrderSummary VO — read-only summary shown in the modal preview panel */
interface OrderSummary {
    total: Money;             // quantity × price
    fee: Money;               // BUY: 0; SELL: total × 0.003
    tax: Money;               // BUY: 0; SELL: total × 0.001 (TNCN, PFL domain)
    netAmount: Money;          // BUY: total; SELL: total − fee − tax
    availableBalance: Money;   // for BUY validation (BR-ORD-004)
    availableShares: number;   // for SELL validation (BR-ORD-005)
    sufficientBalance: boolean;
    sufficientPosition: boolean;
}

/** FeeVO — full fee breakdown */
interface FeeVO {
    grossAmount: number;
    feeRate: number;          // 0.0 for BUY; 0.003 for SELL
    feeAmount: number;
    taxRate: number;          // 0.0 for BUY; 0.001 for SELL (TNCN TT 111/2013)
    taxAmount: number;
    netAmount: number;        // BUY: grossAmount; SELL: grossAmount − feeAmount − taxAmount
}
```

---

## 5. Entity & Aggregate Root

```
Order (Aggregate Root)
  ├── id: string                   // UUID — generated server-side
  ├── orderNumber: string         // O{timestamp}{random}, e.g. ORD20231006123456A
  ├── portfolioId: string          // FK → Portfolio
  ├── securityId: string          // FK → Security
  ├── symbol: string              // display only, resolved from securityId
  ├── side: OrderSide
  ├── orderType: OrderType
  ├── quantity: number             // Decimal(18,4)
  ├── price: number | null        // Decimal(18,2), null for MARKET at submission time
  ├── filledQuantity: number       // Decimal(18,4), starts at 0
  ├── remainingQuantity: number    // quantity − filledQuantity, >= 0
  ├── totalAmount: number          // quantity × price (Decimal(18,2))
  ├── filledAmount: number        // filledQuantity × avgFillPrice
  ├── fee: number                 // BUY: 0; SELL: totalAmount × 0.003
  ├── status: OrderStatus
  ├── fills: Fill[]
  ├── createdAt: string            // ISO 8601
  ├── updatedAt: string
  └── executedAt: string | null

      └── Fill (Entity, child of Order)
            ├── id: string
            ├── orderId: string
            ├── quantity: number
            ├── price: number
            ├── amount: number      // qty × price
            ├── fee: number         // BUY: 0; SELL: amount × 0.003
            └── executedAt: string
```

**AR invariants:**
- `filledQuantity` can never exceed `quantity`.
- `remainingQuantity = quantity - filledQuantity` must always be >= 0.
- `totalAmount = quantity × price` (for LIMIT) or `quantity × currentMarketPrice` (for MARKET).
- BUY: `fee = 0`. SELL: `fee = totalAmount × 0.003` (fn-formula.md §6).

> **Persistence:** `order` and `fill` tables are defined in ORD-002/a. SBIZ-002/b is a write-through modal — it does not introduce new tables. FK references: `portfolio` (PFL-002/a), `security` (SEC-002/a).

---

## 6. Business Rules & Invariants

| ID | Rule | Message | Validation Point | Type |
|---|---|---|---|---|
| BR-ORD-001 | `securityId` (symbol) is required and must exist in the security master | "Vui lòng nhập mã chứng khoán" | On symbol autocomplete select | Validation |
| BR-ORD-002 | `quantity > 0` | "Số lượng phải lớn hơn 0" | On quantity field change | Validation |
| BR-ORD-003 | `price > 0` when `orderType = 'LIMIT'` | "Giá phải lớn hơn 0" | On price field change | Validation |
| BR-ORD-004 | `BUY`: `availableBalance >= totalAmount` (fee = 0 for BUY) | "Số dư không đủ" | On submit (server-side) | Precondition |
| BR-ORD-005 | `SELL`: `position.quantity >= quantity` (within portfolio) | "Không đủ cổ phiếu để bán" | On submit (server-side) | Precondition |
| BR-ORD-006 | `portfolioId` is required | "Vui lòng chọn danh mục" | On portfolio select | Validation |

**Derived invariants:**

| Invariant | Formula | Source |
|---|---|---|
| BUY Total | `totalAmount = quantity × price` | fn-formula.md §6 |
| SELL Fee | `fee = totalAmount × 0.003` (0.3%) | fn-formula.md §6 |
| SELL TNCN Tax | `tax = totalAmount × 0.001` (0.1%) | STEP1_MASTER §B-3 (TT 111/2013) |
| SELL Net Proceeds | `netAmount = totalAmount − fee − tax` | STEP1_MASTER §B-3 |
| Order Number | `ORD_{unix_ts}_{3-digit_seq}` | ORD-002/a |
| Remaining Quantity | `remainingQuantity = quantity − filledQuantity` | ORD-002/a BR-3 |

**Aggregate invariant:** `filledQuantity <= quantity` and `remainingQuantity >= 0` always hold.

---

## 7. Domain State (LOCKED scenario — N/A for modal)

SBIZ-002b is a form modal that writes to the ORD domain. It does not own a LOCKED scenario — the state it manages is the **form submission state**, not a domain entity scenario.

**Form Submission State Machine:**

| State | Description | Transitions |
|---|---|---|
| `INITIAL` | Modal opened with defaults (side=BUY, orderType=MARKET) | → DIRTY on any input |
| `DIRTY` | User has made at least one input change | → VALIDATING on submit attempt |
| `VALIDATING` | Client-side validation running (BR-ORD-001..003, BR-ORD-006) | → SUBMITTING if valid; → ERROR if invalid |
| `SUBMITTING` | `POST /api/orders` in flight | → SUCCESS on 200; → ERROR on 4xx/5xx |
| `SUCCESS` | Order created, toast shown, modal closes | Terminal |
| `ERROR` | Validation or API error — error message displayed inline | → DIRTY on user retry |

---

## 8. Domain Service

```typescript
/** OrderCreationService — orchestrates order creation from SBIZ-002/b modal */
class OrderCreationService {

    /** Validate the form inputs against BR-ORD-001..006 (client-side) */
    validateOrderRequest(request: OrderRequest): OrderValidation;

    /** Check BUY: available balance >= totalAmount (BR-ORD-004, server-side) */
    checkBuyBalance(portfolioId: string, totalAmount: number): Promise<boolean>;

    /** Check SELL: position quantity >= order quantity (BR-ORD-005, server-side) */
    checkSellPosition(portfolioId: string, securityId: string, quantity: number): Promise<boolean>;

    /** Create the order — generates orderNumber, persists, emits OrderCreated event */
    createOrder(request: OrderRequest): Promise<Order>;

    /** Calculate order summary for the modal preview panel */
    calculateSummary(request: OrderRequest): OrderSummary;

    /** Full fee breakdown: BUY = 0 fee; SELL = 0.3% fee + 0.1% TNCN */
    calculateFeeVO(grossAmount: number, side: OrderSide): FeeVO;

    /** Security lookup for autocomplete */
    searchSecurities(query: string): Promise<SecurityDTO[]>;

    /** Portfolio list for dropdown */
    getPortfolios(): Promise<PortfolioDTO[]>;
}

interface OrderValidation {
    isValid: boolean;
    errors: ValidationError[];
}

interface ValidationError {
    field: keyof OrderRequest | 'server';
    code: string;             // e.g. 'BR-ORD-001'
    message: string;          // User-facing, matches BR-ORD-xxx error messages
}

interface SecurityDTO {
    id: string;
    symbol: string;
    companyName: string;
    exchange: string;
    currentPrice: number;
}

interface PortfolioDTO {
    id: string;
    name: string;
    currency: string;
    availableBalance: number;
    totalValue: number;
}
```

---

## 9. Data Lineage

```
SBIZ-002/b modal (SBIZ-002a context)
  → OrderRequest (form inputs)
  → OrderCreationService.validateOrderRequest()    [client-side BR-ORD-001..003, 006]
  → OrderCreationService.checkBuyBalance()        [server-side BR-ORD-004]
  → OrderCreationService.checkSellPosition()      [server-side BR-ORD-005]
  → POST /api/orders                             [CreateOrderDTO]
  → Order (Aggregate Root, persisted)
  → OrderCreated (Domain Event)
      → ORD-001 list refresh
      → PFL-002 portfolio balance refresh
  → OrderFilled (Domain Event)
      → Transaction created in PFL domain
          (BUY: debits portfolio cash; SELL: credits portfolio cash + shares)
```

**Upstream dependencies:**
- SEC domain: security lookup via `GET /api/securities?q=`
- PFL domain: portfolio list via `GET /api/portfolios`; balance check; position check; Transaction creation

**Formula trace:**
- `total = quantity × price` — fn-formula.md §6
- BUY: `fee = 0`
- SELL: `fee = total × 0.003` (0.3%) — fn-formula.md §6
- SELL: `tax = total × 0.001` (0.1% TNCN) — STEP1_MASTER.md §B-3 (TT 111/2013 Art. 11.b.2) — applied in PFL domain on Transaction

### §9.1 Screen Item Traceability

> **Screen**: SBIZ-002b — Create Order Modal
> **Screen Type**: S1 Form Modal | **Density**: D2 | **Anchor**: orderForm
> **Screen Role**: primary-action | **Pattern**: PATTERN-002 (Form Modal)

| # | Screen Item ID | Type | Domain Meaning | DTO Field | BR | State | Interaction |
|---|---|---|---|---|---|---|---|
| 1 | modalTitle | DISPLAY | "Tạo lệnh" — BUY/SELL in subtitle | — | — | Static | — |
| 2 | sideRadioBuy | INPUT | BUY side selection | `CreateOrderDTO.side = 'BUY'` | — | Idle/Selected | Click → set side; re-validate |
| 3 | sideRadioSell | INPUT | SELL side selection | `CreateOrderDTO.side = 'SELL'` | — | Idle/Selected | Click → set side; re-validate |
| 4 | symbolAutocomplete | INPUT | Security lookup by symbol | `CreateOrderDTO.securityId` | BR-ORD-001 | Idle/Dirty/Error | Type → search `/api/securities?q=` |
| 5 | symbolError | FEEDBACK | "Vui lòng nhập mã chứng khoán" | — | BR-ORD-001 | Hidden/Visible | BR-ORD-001 violation |
| 6 | orderTypeMarket | INPUT | MARKET order (ATC/ATO) — no price input | `CreateOrderDTO.orderType = 'MARKET'` | — | Idle/Selected | Click → set type; hide priceField |
| 7 | orderTypeLimit | INPUT | LIMIT order (LO) — price input required | `CreateOrderDTO.orderType = 'LIMIT'` | — | Idle/Selected | Click → set type; show priceField |
| 8 | priceField | INPUT | Limit price in VND | `CreateOrderDTO.price` | BR-ORD-003 | Idle/Dirty/Disabled/Hidden | Type → numeric input; hidden if MARKET |
| 9 | priceError | FEEDBACK | "Giá phải lớn hơn 0" | — | BR-ORD-003 | Hidden/Visible | BR-ORD-003 violation |
| 10 | quantityField | INPUT | Number of shares | `CreateOrderDTO.quantity` | BR-ORD-002 | Idle/Dirty/Error | Type → numeric input |
| 11 | quantityError | FEEDBACK | "Số lượng phải lớn hơn 0" | — | BR-ORD-002 | Hidden/Visible | BR-ORD-002 violation |
| 12 | totalDisplay | DISPLAY | qty × price preview | Calculated (not DTO) | — | Dirty/Ready | Updates on qty/price change |
| 13 | feeDisplay | DISPLAY | BUY: 0; SELL: total × 0.3% | FeeVO.feeAmount | fn-formula §6 | Ready | Updates on side/total change |
| 14 | taxDisplay | DISPLAY | BUY: hidden; SELL: total × 0.1% (TNCN) | FeeVO.taxAmount | STEP1 §B-3 | Ready | Visible when side=SELL |
| 15 | netAmountDisplay | DISPLAY | BUY: total; SELL: total − fee − tax | FeeVO.netAmount | — | Ready | — |
| 16 | portfolioSelect | INPUT | Target portfolio | `CreateOrderDTO.portfolioId` | BR-ORD-006 | Idle/Dirty/Error | Select → dropdown, `GET /api/portfolios` |
| 17 | portfolioError | FEEDBACK | "Vui lòng chọn danh mục" | — | BR-ORD-006 | Hidden/Visible | BR-ORD-006 violation |
| 18 | balanceWarning | FEEDBACK | "Số dư không đủ" — BUY only | — | BR-ORD-004 | Hidden/Visible | BR-ORD-004 violation (server) |
| 19 | positionWarning | FEEDBACK | "Không đủ cổ phiếu để bán" — SELL only | — | BR-ORD-005 | Hidden/Visible | BR-ORD-005 violation (server) |
| 20 | submitButton | COMMAND | Place order ("Đặt lệnh") | `CreateOrderDTO` | BR-ORD-004, BR-ORD-005 | Idle/Submitting/Disabled | Click → validate → check → POST |
| 21 | cancelButton | COMMAND | Close modal ("Hủy") | — | — | Idle | Click → close modal |
| 22 | closeButton | COMMAND | Close modal (X icon) | — | — | Idle | Click → close modal |
| 23 | validationErrors | FEEDBACK | Inline error messages | — | — | Error | Display BR-ORD-xxx messages |
| 24 | loadingOverlay | FEEDBACK | Submit in progress | — | — | Submitting | Spinner overlay during submission |

**Total: 24 items. Target: >= 10. Status: PASS.**

### §9.2 Domain Traceability Summary

| Domain Layer | SBIZ-002/b Mapping |
|---|---|
| **Bounded Context** | Order Management (ORD) — Core Transaction |
| **Entity / AR** | Order (Aggregate Root) — created on submit; Fill (Entity) — child of Order |
| **Value Object** | OrderSide, OrderType, OrderStatus, Money, OrderSummary, FeeVO |
| **Domain Service** | OrderCreationService (validate, checkBuyBalance, checkSellPosition, createOrder, calculateSummary, calculateFeeVO, searchSecurities, getPortfolios) |
| **Domain Event** | OrderCreated, OrderRejected, OrderFilled |
| **Business Rules** | BR-ORD-001..006 with error messages |
| **Invariant** | `filledQuantity <= quantity`; `remainingQuantity >= 0`; `BUY: balance >= total`; `SELL: positionQty >= qty` |
| **Formula** | BUY: fee = 0; SELL: fee = total × 0.003 (fn-formula §6); TNCN = total × 0.001 (STEP1 §B-3, PFL domain) |
| **External Dependencies** | PFL domain (portfolio balance, position holdings, Transaction creation); SEC domain (securityId lookup) |

### §9.3 I18N Key Coverage

| i18n Key Prefix | Screen Item | Count |
|---|---|---|
| SBIZ002B_1..10 | Modal title, field labels, placeholders | 10 keys |
| SBIZ002B_ENUMS | BUY, SELL, MARKET, LIMIT, ATC, ATO, LO | 7 keys |
| SBIZ002B_VALIDATION | BR-ORD-001..006 error messages | 6 keys |
| SBIZ002B_BUTTONS | Submit ("Đặt lệnh"), Cancel ("Hủy"), Close ("X") | 3 keys |
| SBIZ002B_SUMMARY | Total ("Tổng"), Fee ("Phí ước tính"), Tax ("Thuế TNCN"), Net ("Thực nhận") | 4 keys |
| SBIZ002B_FEEDBACK | Success toast, error messages, loading overlay | 4 keys |
| **Total** | | **34+ keys** |

---

## 10. Service Algorithm Index

| ALGO-ID | Method | Input | Output | File |
|---|---|---|---|---|
| ALGO-001 | validateOrderRequest | OrderRequest | OrderValidation | domain/service/ALGO-001_validate-order-request.md |
| ALGO-002 | checkBuyBalance | portfolioId, totalAmount | boolean | domain/service/ALGO-002_check-buy-balance.md |
| ALGO-003 | checkSellPosition | portfolioId, securityId, quantity | boolean | domain/service/ALGO-003_check-sell-position.md |
| ALGO-004 | createOrder | OrderRequest | Order | domain/service/ALGO-004_create-order.md |
| ALGO-005 | calculateSummary | OrderRequest | OrderSummary | domain/service/ALGO-005_calculate-summary.md |
| ALGO-006 | calculateFeeVO | grossAmount, OrderSide | FeeVO | domain/service/ALGO-006_calculate-fee.md |

---

## §36A Audit (10 items)

| # | Checkpoint | SBIZ-002/b Status |
|---|---|---|
| 1 | Bounded Context defined with type | PASS — Core Transaction |
| 2 | Entity & Aggregate Root listed | PASS — Order (AR), Fill (Entity) |
| 3 | Value Objects enumerated | PASS — 6 VOs defined (OrderSide, OrderType, OrderStatus, Money, OrderSummary, FeeVO) |
| 4 | Business Rules with message mapping | PASS — BR-ORD-001..006 with Vietnamese error messages |
| 5 | Domain Events listed | PASS — OrderCreated, OrderRejected, OrderFilled |
| 6 | Domain Service TypeScript signatures | PASS — OrderCreationService with 8 methods |
| 7 | API DTOs (request/result) | PASS — OrderRequest, Order, SecurityDTO, PortfolioDTO, FeeVO, OrderValidation |
| 8 | Data Lineage (§9.1..9.3) | PASS — 24 items traced; formula trace to fn-formula §6 and STEP1 §B-3 |
| 9 | Service Algorithm Index | PASS — 6 ALGO entries |
| 10 | §36B 6/6 PASS | PASS — confirmed in §36B section below |

**§36A Result: 10/10 PASS**

---

## §36B Audit (6 items)

| # | Checkpoint | SBIZ-002/b Status |
|---|---|---|
| 1 | Domain entity not invented from Screen | PASS — Order AR consistent with ORD-002/a canonical design; Fill entity child of Order |
| 2 | Calculation formula sourced from SPEC/STEP1 | PASS — Fee = 0% (BUY) / 0.3% (SELL) from fn-formula.md §6; TNCN = 0.1% from STEP1_MASTER §B-3 (TT 111/2013) |
| 3 | Business rules mapped to BR-ID | PASS — BR-ORD-001..006 with Vietnamese error messages; TNCN tax traced to STEP1_MASTER §B-3 |
| 4 | DTO fields mapped to domain concepts | PASS — OrderRequest → Order AR; FeeVO breakdown (gross, fee, tax, net) |
| 5 | Screen → Domain traceability table | PASS — §9.1: 24 items traced to domain meaning, DTO field, BR, and formula source |
| 6 | Canonical template sections 1–10 complete | PASS — all sections filled including §36A and §36B audit sections |

**§36B Result: 6/6 PASS**
