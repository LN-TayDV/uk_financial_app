# ORD-001 — Danh sách lệnh

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ORD                          |
| **Menu**     | Lệnh                         |
| **Priority**  | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Main — List + Action Bar    |
| **Pattern**   | PATTERN-007 (List Table + Filter Bar) |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## 1. Mục đích (1–2 câu)

Trang quản lý lệnh — hiển thị danh sách lệnh với trạng thái, cho phép tạo lệnh mới và xem chi tiết. Lệnh BUY/SELL khi khớp sinh Transaction trong PFL domain.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem danh sách lệnh và trạng thái**, để **theo dõi và quản lý giao dịch**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện       | Đến tiếp         |
|-----------|-------------------|------------------|
| Menu       | Có quyền          | ORD-001          |
| HOM-001   | Click Lệnh         | ORD-001          |
| ORD-001   | Click lệnh         | ORD-002 (Detail) |
| Deep-link  | `/orders`          | ORD-001          |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Lệnh" + [Mua] [Bán] [+ Lệnh mới]                  │
├─────────────────────────────────────────────────────────────────┤
│ Filters: [Trạng thái ▼] [Từ ngày] [Đến ngày] [Tìm kiếm]   │
├─────────────────────────────────────────────────────────────────┤
│ Bảng lệnh                                                      │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  │ Mã  │ Loại │ SL  │ Giá   │ TT    │ Trạng thái ││
│ ├───────┼──────┼───────┼──────┼────────┼───────┼────────────┤│
│ │ 19/09 │ VNM │ Mua  │ 100  │ 85.000│ 8.5M │ Đã khớp  ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                   | Nhãn VN        | Kiểu     | BB | Nguồn / Domain         |
|----------------------|----------------|----------|:--:|------------------------|
| `orders`             | Danh sách lệnh | Table    |    | API                   |
| `orders[].id`         | ID             | Text     |    | Order.id               |
| `orders[].createdAt`  | Ngày           | DateTime |    | Order.createdAt        |
| `orders[].symbol`     | Mã CK          | Link     |    | Order.securityId → Security.symbol |
| `orders[].type`       | Loại           | Enum     |    | OrderType: BUY, SELL  |
| `orders[].quantity`   | Số lượng       | Number   |    | Order.quantity         |
| `orders[].price`      | Giá            | Money    |    | Order.price            |
| `orders[].totalAmount`| Tổng           | Money    |    | Order.quantity × price |
| `orders[].status`     | Trạng thái     | Enum     |    | OrderStatus           |
| `statusFilter`        | Trạng thái     | Select   |    | Query param           |
| `dateFrom`           | Từ ngày        | Date     |    | Query param           |
| `dateTo`             | Đến ngày       | Date     |    | Query param           |

## 6. Hành động

| Nút           | Kết quả                 | Quyền | Use Case    | Đến tiếp |
|---------------|--------------------------|-------|------------|----------|
| **Mua**       | Mở modal Buy             | Edit  | UC-ORD-001 | ORD-002b |
| **Bán**       | Mở modal Sell            | Edit  | UC-ORD-002 | ORD-002b |
| **Lệnh mới**  | Mở modal ORD-002b       | Edit  | UC-ORD-003 | ORD-002b |
| **Click row** | Navigate ORD-002          | View  | —          | ORD-002  |
| **Hủy lệnh**  | PUT /api/orders/:id/cancel | Edit  | UC-ORD-004 | —        |

## 7. API / dữ liệu

| Method | Resource               | DTO                            |
|--------|------------------------|-------------------------------|
| GET    | `/api/orders`           | `OrderDTO[]`                  |
| GET    | `/api/orders/:id`       | `OrderDTO`                    |
| POST   | `/api/orders`           | `CreateOrderDTO` → `OrderDTO` |
| PUT    | `/api/orders/:id/cancel`| void                         |
| DELETE | `/api/orders/:id`       | void                          |

### 7.1 Result DTO — `OrderDTO`

```typescript
interface OrderDTO {
    id: string;
    portfolioId: string;
    securityId: string;
    securitySymbol: string;      // from Security
    type: OrderType;            // 'BUY' | 'SELL'
    side: OrderSide;             // 'MARKET' | 'LIMIT'
    quantity: number;
    price: number;              // Limit price (null for MARKET)
    totalAmount: number;         // qty × price
    status: OrderStatus;
    filledQuantity: number;
    remainingQuantity: number;
    createdAt: string;
    updatedAt: string;
}
```

### 7.2 Enums

**OrderType:**

| Value   | Label VN |
|---------|----------|
| `BUY`  | Mua     |
| `SELL` | Bán     |

**OrderStatus:**

| Value      | Label VN    |
|------------|------------|
| `PENDING`   | Chờ khớp |
| `PARTIAL`   | Khớp một phần |
| `FILLED`    | Đã khớp  |
| `CANCELLED` | Đã hủy   |
| `REJECTED`  | Từ chối  |

## 8. Empty / Error

| State        | Copy                                   | Domain Meaning         |
|-------------|---------------------------------------|----------------------|
| Chưa có lệnh | "Chưa có lệnh nào. [Tạo lệnh mới]" | Order aggregate rỗng |
| Lỗi          | "Đã xảy ra lỗi khi tải lệnh"     | API error             |
| Loading      | Skeleton rows                           | State: LOADING       |

## 9. §36A Domain Traceability

| Screen Item           | Domain Concept                | DTO Field                   |
|--------------------|------------------------------|----------------------------|
| Table: Orders        | Order aggregate              | `OrderDTO[]`               |
| Col: ID            | Order.id                     | `OrderDTO.id`              |
| Col: Ngày          | Order.createdAt              | `OrderDTO.createdAt`       |
| Col: Mã CK         | Security.symbol              | `OrderDTO.securitySymbol`  |
| Col: Loại         | OrderType enum               | `OrderDTO.type`            |
| Col: Số lượng      | Order.quantity               | `OrderDTO.quantity`        |
| Col: Giá           | Order.price                  | `OrderDTO.price`           |
| Col: Tổng         | Order.totalAmount (qty×price) | `OrderDTO.totalAmount`     |
| Col: Trạng thái    | OrderStatus enum             | `OrderDTO.status`         |
| Filter: Trạng thái | OrderStatus filter           | Query param: `status`     |
| Filter: Từ/Đến ngày | Date range filter           | Query params: `from`, `to` |
| Button: Mua        | UC-ORD-001 CreateBuyOrder    | `CreateOrderDTO` (BUY)    |
| Button: Bán        | UC-ORD-002 CreateSellOrder   | `CreateOrderDTO` (SELL)   |
| Action: Hủy lệnh   | UC-ORD-004 CancelOrder      | PUT /orders/:id/cancel   |
| Empty state        | Order aggregate rỗng          | —                         |
| Error state        | API error                     | —                         |

**§36A total: 16 items**

## §13 I18N Keys

| Key | Label |
|---|---|
| ORD001A_1 | Mua |
| ORD001A_2 | Bán |
| ORD001A_3 | Lệnh mới |
| ORD001A_4 | Trạng thái |
| ORD001A_5 | Từ ngày |
| ORD001A_6 | Đến ngày |
| ORD001A_7 | Tìm kiếm |
| ORD001A_8 | Nút hành động |
| ORD001A_9 | Mở modal Mua |
| ORD001A_10 | **Bán** |
| ORD001A_11 | **Lệnh mới** |
| ORD001A_12 | Chọn dòng |
| ORD001A_13 | **Hủy lệnh** |
|ORD001A_14|Phương pháp|
|ORD001A_15|Giá trị|
| ORD001A_16 | Chờ khớp |
| ORD001A_17 | Khớp một phần |
| ORD001A_18 | Đã khớp |
| ORD001A_19 | Đã hủy |
| ORD001A_20 | Từ chối |
| ORD001A_21 | Tải |
| ORD001A_22 | Thử lại |
| ORD001A_23 | Đóng |
| ORD001A_24 | Đang tải... |
| ORD001A_25 | Không có dữ liệu |
| ORD001A_26 | Đã xảy ra lỗi |

**§13 total: 26 keys. Format: `{BC}_{N}`. Status: PASS.**


## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Order Management (Core — Transaction) |
| §36A traceable | ✅ | §9: 16 screen items traceable |
| DTO definitions | ✅ | §7.1: OrderDTO with domain fields |
| State machine | ✅ | List states: INITIAL→LOADING→LOADED→ERROR |
| Error state | ✅ | §8: error message + retry |
| Filter before result | ✅ | §5: filters precede table |

## 11. I18N Keys

| Key | Label |
|---|---|
| ORD001_1 | Lệnh |
| ORD001_2 | Mua |
| ORD001_3 | Bán |
| ORD001_4 | Lệnh mới |
| ORD001_5 | Trạng thái |
| ORD001_6 | Từ ngày |
| ORD001_7 | Đến ngày |
| ORD001_8 | Tìm kiếm |
| ORD001_9 | Ngày |
| ORD001_10 | Mã CK |
| ORD001_11 | Loại |
| ORD001_12 | Số lượng |
| ORD001_13 | Giá |
| ORD001_14 | Tổng |
| ORD001_15 | Chưa có lệnh |
| ORD001_16 | Tạo lệnh mới |
| ORD001_17 | Đã xảy ra lỗi |

## 12. Liên kết

- Detail: [ORD-002](./../002/a/SPEC.md)
- Modal: [ORD-002b](./../002/b/SPEC.md)
- Security domain: SEC domain (FK lookup)
- Portfolio domain: PFL domain (FK reference)
