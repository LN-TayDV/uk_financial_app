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

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-002 (Form Modal)           |`.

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

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

