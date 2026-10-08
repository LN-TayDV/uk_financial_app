# ORD-002 — Chi tiết lệnh

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ORD                          |
| **Parent**   | [ORD-001a](./../001/a/SPEC.md) |
| **Menu**     | Orders → Chi tiết            |
| **Priority**  | P0                           |
| **Độ chín**  | A                            |
| **Screen Type** | Main — Detail + Tabs        |
| **Pattern**   | PATTERN-003 (Detail View + Tabs) |
| **Bounded Context** | Order Management (Core — Transaction) |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết lệnh — thông tin lệnh, fills, status. BUY/SELL orders sinh Transactions trong PFL domain khi khớp.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết lệnh với fills và status**, để **theo dõi trạng thái giao dịch**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|----------------|----------|
| ORD-001   | Click vào lệnh | ORD-002  |
| Deep-link  | `/orders/:id`  | ORD-002  |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-003 (Detail View + Tabs) |`.

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: [← Back] "ORD-001" "Mua VNM" [Hủy lệnh]          │
├─────────────────────────────────────────────────────────────────┤
│ Order Status Card                                              │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Trạng thái: Đã khớp 1/2                                  ││
│ │ [████████████░░░░░░] 50%                               ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Order Details                                                 │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Mã lệnh: ORD-001    Loại: Mua                          ││
│ │ Mã CK: VNM         SL: 100 (Khớp: 50)                  ││
│ │ Giá: 85.000        Tổng: 8.500.000 (4.250.000)          ││
│ │ Thời gian: 19/09/2026 10:30                             ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Fills Table                                                   │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Thời gian │ Giá │ Số lượng │ Tổng │                     ││
│ ├────────────┼────────┼───────────┼────────┤               ││
│ │ 10:30:05  │ 85.000│ 50       │4.250.000│                 ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã                  | Nhãn VN          | Kiểu     | BB | Nguồn / Domain        |
|---------------------|-------------------|----------|:--:|----------------------|
| `orderId`           | Mã lệnh           | Text     | ✓  | URL param            |
| `status`            | Trạng thái        | Enum     |    | OrderStatus enum     |
| `type`              | Loại              | Enum     |    | OrderType: BUY, SELL |
| `orderType`         | Order Type        | Enum     |    | MARKET, LIMIT       |
| `symbol`            | Mã CK             | Text     |    | Security.symbol      |
| `quantity`          | Số lượng          | Number   |    | Order.quantity       |
| `filledQuantity`    | Đã khớp           | Number   |    | Order.filledQuantity |
| `remainingQuantity` | Còn lại           | Number   |    | Order.remainingQuantity |
| `price`             | Giá               | Money    |    | Order.price         |
| `totalAmount`       | Tổng              | Money    |    | qty × price         |
| `filledAmount`       | Đã khớp (tiền)    | Money    |    | filledQty × price   |
| `fee`               | Phí                | Money    |    | Transaction.fee     |
| `createdAt`         | Thời gian tạo     | DateTime |    | Order.createdAt     |
| `fills`             | Fills              | Table    |    | API: /orders/:id/fills |

## 6. Tabs

### Tab Details (ORD-002a — main)

```
┌─────────────────────────────────────────────────────────────┐
│ Order Summary                                               │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Order ID: ORD-001                                      ││
│ │ Status: PARTIAL                                        ││
│ │ Symbol: VNM | Type: BUY | Side: MARKET               ││
│ │ Quantity: 100 | Filled: 50 | Remaining: 50          ││
│ │ Price: 85.000 | Total: 8.500.000                     ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### Tab Fills (ORD-002b)

```
┌─────────────────────────────────────────────────────────────┐
│ Fills History                                              │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Time │ Price │ Quantity │ Amount │ Fee              ││
│ ├──────┼───────┼──────────┼────────┼─────────┤       ││
│ │10:30 │85.000 │ 50      │4.250.000│ 21.250│      ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

## 7. Hành động

| Nút              | Kết quả            | Quyền | Use Case    | Điều kiện     |
|------------------|--------------------|-------|------------|--------------|
| **Hủy lệnh**     | Cancel order        | Edit  | UC-ORD-004 | Chỉ PENDING  |
| **Tạo lệnh mới** | Mở ORD-002b       | Edit  | UC-ORD-003 | Always       |

## 8. API / dữ liệu

| Method | Resource               | DTO                            |
|--------|------------------------|-------------------------------|
| GET    | `/api/orders/:id`       | `OrderDTO`                    |
| GET    | `/api/orders/:id/fills` | `FillDTO[]`                  |
| PUT    | `/api/orders/:id/cancel`| void                          |

### 8.1 Result DTO — `FillDTO`

```typescript
interface FillDTO {
    id: string;
    orderId: string;
    price: number;
    quantity: number;
    amount: number;          // qty × price
    fee: number;
    executedAt: string;       // ISO datetime
}
```

## 9. Empty / Error

| State               | Copy                             | Domain Meaning         |
|--------------------|---------------------------------|----------------------|
| Không tìm thấy lệnh | "Không tìm thấy lệnh này"   | Order not found       |
| Lỗi                 | "Đã xảy ra lỗi khi tải dữ liệu" | API error            |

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

## §13 I18N Keys

| Key | Label |
|---|---|
| ORD002_1 | Chi tiết lệnh |
| ORD002_2 | Quay lại |
| ORD002_3 | Mã lệnh |
| ORD002_4 | Trạng thái |
| ORD002_5 | Đã khớp |
| ORD002_6 | Khớp một phần |
| ORD002_7 | Loại |
| ORD002_8 | Mã CK |
| ORD002_9 | Số lượng |
| ORD002_10 | Đã khớp |
| ORD002_11 | Còn lại |
| ORD002_12 | Giá |
| ORD002_13 | Tổng |
| ORD002_14 | Thời gian |
| ORD002_15 | Hủy lệnh |
| ORD002_16 | Tạo lệnh mới |
| ORD002_17 | Không tìm thấy lệnh |
| ORD002_18 | Đã xảy ra lỗi |

## 14. Liên kết

- Parent: [ORD-001a](./../001/a/SPEC.md)
- Create Order Modal: [ORD-002b](./../b/SPEC.md)
- Fills → Transaction (PFL domain): BUY/SELL fill creates Transaction record
