# ORD-002b — Create Order Modal

|              |                                                            |
|--------------|------------------------------------------------------------|
| **Loại**     | Modal                                                      |
| **Phân hệ**  | ORD                                                        |
| **Parent**    | [ORD-001a](./../001/a/SPEC.md), [ORD-002a](./../002/a/SPEC.md) |
| **Priority**  | P0                                                         |
| **Độ chín**  | A                                                          |
| **Screen Type** | Modal — Form Order                |
| **Pattern**   | PATTERN-002 (Form Modal)           |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## 1. Mục đích (1–2 câu)

Modal tạo lệnh BUY hoặc SELL — nhập mã CK, số lượng, giá (LIMIT), chọn danh mục. BUY tạo Order entity → FILLED sinh Transaction trong PFL domain.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **tạo lệnh mua hoặc bán**, để **thực hiện giao dịch chứng khoán**.

## 3. Điều kiện vào

| Từ        | Điều kiện                        | Đến tiếp |
|-----------|-----------------------------------|----------|
| ORD-001  | Click "Mua", "Bán", "+ Lệnh mới" | ORD-002b |
| ORD-002  | Click "Tạo lệnh mới"             | ORD-002b |
| SEC-002  | Click "Mua", "Bán"              | ORD-002b |
| Deep-link  | `/orders/new`                    | ORD-002b |

## 4. Bố cục (wire)

```
┌────────────────────────────────────────┐
│ Tạo lệnh                         ✕ │
├────────────────────────────────────────┤
│ Loại: ( ) Mua  (●) Bán              │
├────────────────────────────────────────┤
│ Mã chứng khoán *                     │
│ [VNM                              ]   │
│                                        │
│ Loại lệnh                            │
│ (●) Thị trường  ( ) Giới hạn        │
│                                        │
│ Số lượng *                           │
│ [100                               ]   │
│                                        │
│ Giá (nếu giới hạn)                   │
│ [85.000                            ]   │
│                                        │
│ ═══════════════════════════════════════ │
│ Tổng: 8.500.000 đ                   │
│ Phí ước tính: ~25.500 đ              │
│                                        │
├────────────────────────────────────────┤
│ Danh mục *                           │
│ [DM Đầu tư chính ▼]                  │
│                                        │
│          [Hủy]  [Đặt lệnh]          │
└────────────────────────────────────────┘
```

## 5. Trường & control

| Mã           | Nhãn VN           | Kiểu        | BB | Validation               | DTO Field                |
|---------------|-------------------|-------------|:---:|-------------------------|--------------------------|
| `side`       | Loại              | Radio       | ✓  | BUY hoặc SELL           | `CreateOrderDTO.side`      |
| `symbol`     | Mã chứng khoán   | Autocomplete | ✓  | Required, must exist    | `CreateOrderDTO.securityId` |
| `orderType`  | Order Type        | Radio       | ✓  | MARKET hoặc LIMIT       | `CreateOrderDTO.orderType` |
| `quantity`   | Số lượng         | Number      | ✓  | > 0                     | `CreateOrderDTO.quantity`  |
| `price`      | Giá              | Number      |    | Required nếu LIMIT, > 0 | `CreateOrderDTO.price`     |
| `portfolioId`| Danh mục         | Select      | ✓  | Required                | `CreateOrderDTO.portfolioId` |

## 6. Validation Rules

| Rule                   | Message                    | Domain Rule   |
|-----------------------|----------------------------|--------------|
| symbol required        | "Vui lòng nhập mã chứng khoán" | BR-ORD-001 |
| quantity > 0           | "Số lượng phải lớn hơn 0" | BR-ORD-002 |
| price > 0 (LIMIT)     | "Giá phải lớn hơn 0"    | BR-ORD-003 |
| enough balance (BUY)   | "Số dư không đủ"          | BR-ORD-004 |
| enough shares (SELL)  | "Không đủ cổ phiếu để bán" | BR-ORD-005 |

## 7. Hành động

| Nút          | Kết quả              | Quyền | Use Case    |
|--------------|-----------------------|-------|------------|
| **Đặt lệnh** | POST /api/orders     | Edit  | UC-ORD-003 |
| **Hủy**      | Đóng modal           | View  | —          |
| **X**        | Đóng modal           | View  | —          |

## 8. API / dữ liệu

| Method | Resource           | DTO                              |
|--------|---------------------|----------------------------------|
| POST   | `/api/orders`       | `CreateOrderDTO` → `OrderDTO`  |
| GET    | `/api/securities?q=` | `SecurityDTO[]` (autocomplete)  |
| GET    | `/api/portfolios`   | `PortfolioDTO[]` (dropdown)     |

### 8.1 Request DTO — `CreateOrderDTO`

```typescript
interface CreateOrderDTO {
    side: 'BUY' | 'SELL';
    securityId: string;       // FK → Security
    orderType: 'MARKET' | 'LIMIT';
    quantity: number;           // > 0
    price?: number;            // Required if LIMIT, > 0
    portfolioId: string;        // FK → Portfolio
}
```

### 8.2 Result DTO — `OrderDTO`

```typescript
interface OrderDTO {
    id: string;
    portfolioId: string;
    securityId: string;
    securitySymbol: string;
    type: OrderType;
    side: 'MARKET' | 'LIMIT';
    quantity: number;
    price: number;
    totalAmount: number;        // qty × price
    status: OrderStatus;
    filledQuantity: number;
    createdAt: string;
}
```

## 9. Order Summary Calculation

| Field       | Formula              | Notes |
|-------------|----------------------|-------|
| Total       | `quantity × price`  | Always calculated |
| Fee         | `Total × fee_rate`  | 0.3% default |
| BUY check   | `available_balance ≥ Total + Fee` | BR-ORD-004 |
| SELL check  | `position.quantity ≥ quantity` | BR-ORD-005 |

## 10. Success Flow

1. Validate form (BR-ORD-001..005)
2. POST /api/orders
3. Show success toast
4. Close modal
5. Refresh ORD-001 list
6. **Side effect**: FILLED order → `Transaction` created in PFL domain

## 11. §36A Domain Traceability

| Screen Item       | Domain Concept                | DTO Field                     |
|------------------|------------------------------|--------------------------------|
| Radio: Buy/Sell  | OrderType enum (BUY/SELL)   | `CreateOrderDTO.side`           |
| Autocomplete: Mã | Security lookup              | `CreateOrderDTO.securityId`     |
| Radio: LO/LMT   | OrderType enum (MARKET/LIMIT) | `CreateOrderDTO.orderType`     |
| Field: Số lượng  | Order.quantity (qty > 0)     | `CreateOrderDTO.quantity`        |
| Field: Giá       | Order.price (LIMIT only)      | `CreateOrderDTO.price`           |
| Field: Danh mục | Portfolio FK                  | `CreateOrderDTO.portfolioId`    |
| Summary: Tổng   | order.totalAmount = qty × price | Calculated, not a DTO field |
| Summary: Phí    | Total × fee_rate (0.3%)     | Calculated                      |
| Button: Đặt lệnh | UC-ORD-003 CreateOrder      | `CreateOrderDTO`               |
| Button: Hủy      | Dismiss action                | —                              |
| Button: X        | Dismiss action                | —                              |

**§36A total: 10 items**

## 12. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Order Management (Core — Transaction) |
| §36A traceable | ✅ | §11: 10 screen items traceable |
| DTO definitions | ✅ | §8.1–8.2: CreateOrderDTO, OrderDTO |
| State machine | ✅ | Form states: initial → dirty → validating → submitting → success/error |
| Error state | ✅ | §6: validation errors; §9: fee calc |
| A11Y | ✅ | Focus trap, ESC to close, aria-modal |
| Domain event | ✅ | §10: FILLED → Transaction (PFL) |

## 13. I18N Keys

| Key | Label |
|---|---|
| ORD002b_1 | Tạo lệnh |
| ORD002b_2 | Loại |
| ORD002b_3 | Mua |
| ORD002b_4 | Bán |
| ORD002b_5 | Mã chứng khoán |
| ORD002b_6 | Order Type |
| ORD002b_7 | Thị trường |
| ORD002b_8 | Giới hạn |
| ORD002b_9 | Số lượng |
| ORD002b_10 | Giá (nếu giới hạn) |
| ORD002b_11 | Danh mục |
| ORD002b_12 | Tổng |
| ORD002b_13 | Phí ước tính |
| ORD002b_14 | Hủy |
| ORD002b_15 | Đặt lệnh |
| ORD002b_16 | Vui lòng nhập mã chứng khoán |
| ORD002b_17 | Số lượng phải lớn hơn 0 |
| ORD002b_18 | Giá phải lớn hơn 0 |
| ORD002b_19 | Số dư không đủ |
| ORD002b_20 | Không đủ cổ phiếu để bán |

## 14. Liên kết

- Parent: [ORD-001a](./../001/a/SPEC.md), [ORD-002a](./../002/a/SPEC.md)
- Security domain: SEC domain (FK lookup for symbol)
- Portfolio domain: PFL domain (FK for portfolioId)
