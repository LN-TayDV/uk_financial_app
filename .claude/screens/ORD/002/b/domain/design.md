# ORD-002b — Domain Design

**Screen:** ORD-002b — Create Order Modal
**Bounded Context:** Order Management (Core — Transaction)
**Parent screen:** ORD-001 (Order List) · ORD-002 (Order Detail) · SEC-002 (Security Detail)

---

## Use Cases

### UC-ORD-003: Create Order
**Actor:** Investor
**Trigger:** Click "Đặt lệnh" on ORD-002b modal
**Precondition:** Portfolio selected, security validated
**Postcondition:** Order created with PENDING status

#### Main Flow
1. User fills: side (BUY/SELL), symbol, orderType (MARKET/LIMIT), quantity, price (if LIMIT), portfolio
2. System validates all fields
3. BUY: validate sufficient balance (`availableBalance >= totalAmount`)
4. SELL: validate sufficient shares (`holdings >= quantity`)
5. System generates order number (`ORD_{timestamp}_{random}`)
6. `POST /api/orders` → Order created PENDING
7. Emit `OrderCreated` event
8. Consumer: ORD-001 refresh, PFL-002/a portfolio balance refresh

#### Alternative Flows
- A1: Insufficient balance → Error: "Số dư không đủ"
- A2: Insufficient shares → Error: "Không đủ cổ phiếu để bán"
- A3: Invalid symbol → Error: "Mã chứng khoán không tồn tại"

---

## Validation Rules

| Rule                   | Message                        | Domain Rule   |
|------------------------|--------------------------------|--------------|
| side required           | "Vui lòng chọn Mua hoặc Bán" | BR-ORD-001   |
| symbol required         | "Vui lòng nhập mã chứng khoán" | BR-ORD-001 |
| quantity > 0           | "Số lượng phải lớn hơn 0"    | BR-ORD-002   |
| price > 0 (if LIMIT)  | "Giá phải lớn hơn 0"          | BR-ORD-003   |
| portfolioId required    | "Vui lòng chọn danh mục"      | BR-ORD-006   |
| BUY: balance >= total   | "Số dư không đủ"              | BR-ORD-004   |
| SELL: shares >= qty    | "Không đủ cổ phiếu để bán"   | BR-ORD-005   |

---

## Fee Calculation

- BUY order fee: `0 (no fee on buy)`
- SELL order fee: `totalAmount × 0.001` (0.1%, min 10,000, max 50,000)
- Total = `quantity × price + fee` (BUY)
- Total = `quantity × price - fee` (SELL)

---

## Domain Events

| Event          | Description                          | Consumers           |
|----------------|--------------------------------------|---------------------|
| `OrderCreated` | New order created                   | ORD-001, PFL-002   |
| `OrderFilled`  | Order fully filled                  | PFL-002, SEC-002   |

---

## API Contract

| Method | Resource              | DTO                                 |
|--------|-----------------------|-------------------------------------|
| POST   | `/api/orders`         | `CreateOrderDTO` → `OrderDTO`      |
| GET    | `/api/securities?q=`  | `SecurityDTO[]` (autocomplete)     |
| GET    | `/api/portfolios`     | `PortfolioDTO[]` (dropdown)         |

---

## UI State

| State       | Trigger                        |
|-------------|--------------------------------|
| INITIAL     | Modal opened                   |
| VALIDATING  | User input changed             |
| SUBMITTING  | Click "Đặt lệnh"             |
| SUCCESS     | API returns 200               |
| ERROR       | API returns 4xx/5xx           |
