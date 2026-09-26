# ORD-002 — Domain Design

## Bounded Context: Order Management

## Ubiquitous Language

| Term       | Definition                         |
|------------|------------------------------------|
| Order      | Lệnh giao dịch mua/bán chứng khoán |
| Fill       | Lần khớp lệnh                      |
| Side       | Hướng lệnh (BUY/SELL)              |
| Order Type | Loại lệnh (MARKET/LIMIT)           |
| Status     | Trạng thái lệnh                    |
| Commission | Phí giao dịch                      |

---

## Aggregates

### Order (Aggregate Root)

```typescript
interface Order {
  id: string;
  userId: string;
  portfolioId: string;
  securityId: string;
  
  // Order Details
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  quantity: number;
  price: number; // For LIMIT orders
  currentPrice: number; // Market price at order time
  
  // Fill Tracking
  filledQuantity: number;
  remainingQuantity: number;
  fills: Fill[];
  
  // Amounts
  totalAmount: number; // quantity * price
  filledAmount: number; // filledQuantity * avgPrice
  fee: number;
  
  // Status
  status: OrderStatus;
  
  // Timestamps
  createdAt: Date;
  updatedAt: Date;
  executedAt: Date;
  
  // Methods
  fill(quantity: number, price: number): Fill;
  cancel(): void;
  calculateRemainingQuantity(): number;
  calculateFee(): number;
  canCancel(): boolean;
  canModify(): boolean;
}

type OrderStatus = 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED' | 'EXPIRED';
```

### Fill Entity

```typescript
interface Fill {
  id: string;
  orderId: string;
  quantity: number;
  price: number;
  amount: number;
  fee: number;
  executedAt: Date;
}
```

---

## Value Objects

```typescript
interface OrderRequest {
  portfolioId: string;
  securityId: string;
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  quantity: number;
  price?: number; // Required for LIMIT
}

interface OrderSummary {
  orderId: string;
  side: 'BUY' | 'SELL';
  symbol: string;
  quantity: number;
  filledQuantity: number;
  remainingQuantity: number;
  price: number;
  totalAmount: number;
  filledAmount: number;
  fee: number;
  status: OrderStatus;
  createdAt: Date;
}

interface OrderValidation {
  isValid: boolean;
  errors: ValidationError[];
}

interface ValidationError {
  field: string;
  message: string;
}
```

---

## Domain Services

```typescript
class OrderService {
  // Order CRUD
  createOrder(request: OrderRequest): Order;
  getOrder(orderId: string): Order;
  getOrders(filters?: OrderFilters): Order[];
  cancelOrder(orderId: string): Order;
  
  // Validation
  validateOrderRequest(request: OrderRequest): OrderValidation;
  checkBalance(userId: string, amount: number): boolean;
  checkPosition(userId: string, securityId: string, quantity: number): boolean;
  
  // Processing
  processFill(orderId: string, quantity: number, price: number): Fill;
  
  // Calculations
  calculateFee(amount: number): number;
  calculateTotal(order: Order): number;
}

interface OrderFilters {
  portfolioId?: string;
  securityId?: string;
  side?: 'BUY' | 'SELL';
  status?: OrderStatus;
  fromDate?: Date;
  toDate?: Date;
}
```

---

## Domain Events

```typescript
interface OrderCreated {
  eventType: 'OrderCreated';
  orderId: string;
  userId: string;
  portfolioId: string;
  side: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  timestamp: Date;
}

interface OrderPartiallyFilled {
  eventType: 'OrderPartiallyFilled';
  orderId: string;
  filledQuantity: number;
  remainingQuantity: number;
  timestamp: Date;
}

interface OrderFullyFilled {
  eventType: 'OrderFullyFilled';
  orderId: string;
  totalAmount: number;
  fee: number;
  timestamp: Date;
}

interface OrderCancelled {
  eventType: 'OrderCancelled';
  orderId: string;
  reason: string;
  timestamp: Date;
}
```

---

## Business Rules

1. **Order Validation**
    - `quantity > 0`
    - `price > 0` for LIMIT orders
    - Portfolio must exist and be active
    - Security must exist

2. **Balance Check (BUY)**
    - `available_balance >= total_amount + fee`
    - Total = quantity × price
    - Fee = total × 0.003 (0.3%)

3. **Position Check (SELL)**
    - `position.quantity >= order.quantity`
    - Position must be in the same portfolio

4. **Fill Processing**
    - Fills are recorded immediately
    - `filledQuantity` increases with each fill
    - `remainingQuantity = quantity - filledQuantity`
    - When `remainingQuantity = 0`, order becomes FILLED

5. **Cancellation**
    - Only PENDING and PARTIAL orders can be cancelled
    - FILLED, CANCELLED, REJECTED orders cannot be cancelled

6. **Fee Calculation**
    - Fee rate: 0.3%
    - `fee = filledAmount × 0.003`
    - Minimum fee: 0 (no minimum for MVP)

---

## API Contract

### Order Endpoints

```typescript
// POST /api/orders
// Request: OrderRequest
// Response: Order

// GET /api/orders
// Query: OrderFilters
// Response: Order[]

// GET /api/orders/:id
// Response: Order

// PUT /api/orders/:id/cancel
// Response: Order

// GET /api/orders/:id/fills
// Response: Fill[]
```

### Order Request

```typescript
interface OrderRequest {
  portfolioId: string;
  securityId: string;
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  quantity: number;
  price?: number;
}
```

### Order Response

```typescript
interface OrderResponse {
  id: string;
  orderNumber: string;
  portfolioId: string;
  securityId: string;
  symbol: string;
  side: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  quantity: number;
  price: number;
  filledQuantity: number;
  remainingQuantity: number;
  totalAmount: number;
  filledAmount: number;
  fee: number;
  status: OrderStatus;
  fills: Fill[];
  createdAt: Date;
  updatedAt: Date;
}
```
