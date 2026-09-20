# ORD-001 — Domain Design

## Bounded Context: Order Management

## Aggregates

### Order (Aggregate Root)

```typescript
interface Order {
  id: string;
  userId: string;
  portfolioId: string;
  securityId: string;
  type: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT' | 'STOP';
  quantity: number;
  price: number;
  filledQuantity: number;
  filledPrice: number;
  status: 'PENDING' | 'PARTIAL' | 'FILLED' | 'CANCELLED' | 'REJECTED';
  createdAt: Date;
  updatedAt: Date;
  
  // Methods
  fill(quantity: number, price: number): void;
  cancel(): void;
  calculateTotalAmount(): number;
}
```

### Transaction Entity

```typescript
interface Transaction {
  id: string;
  orderId: string;
  securityId: string;
  type: 'BUY' | 'SELL';
  quantity: number;
  price: number;
  amount: number;
  fee: number;
  executedAt: Date;
}
```

## Value Objects

```typescript
interface Money {
  amount: number;
  currency: string;
}

interface OrderRequest {
  portfolioId: string;
  securityId: string;
  type: 'BUY' | 'SELL';
  orderType: 'MARKET' | 'LIMIT';
  quantity: number;
  price?: number;
}
```

## Domain Services

```typescript
class OrderService {
  createOrder(request: OrderRequest): Order;
  getOrders(filters: OrderFilters): Order[];
  getOrder(id: string): Order;
  cancelOrder(id: string): void;
  getOrderHistory(portfolioId: string): Transaction[];
}
```

## Events

```typescript
interface OrderCreated {
  eventType: 'OrderCreated';
  orderId: string;
  type: 'BUY' | 'SELL';
  timestamp: Date;
}

interface OrderFilled {
  eventType: 'OrderFilled';
  orderId: string;
  quantity: number;
  price: number;
  timestamp: Date;
}

interface OrderCancelled {
  eventType: 'OrderCancelled';
  orderId: string;
  reason: string;
  timestamp: Date;
}
```
