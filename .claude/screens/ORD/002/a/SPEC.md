# ORD-002 — Chi tiết lệnh

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ORD                          |
| **Parent**   | [ORD-001a](../001/a/SPEC.md) |
| **Menu**     | Orders → Chi tiết            |
| **Priority** | P0                           |
| **Độ chín**  | A                            |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết lệnh — thông tin lệnh, fills, status.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết lệnh với fills và status**, để **theo dõi trạng thái giao dịch**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|----------------|----------|
| ORD-001   | Click vào lệnh | ORD-002  |
| Deep-link | `/orders/:id`  | ORD-002  |

## 4. Bố cục (wire)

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

## 5. Tabs

### 5.1 Tab Details (ORD-002a)

```
┌─────────────────────────────────────────────────────────────┐
│ Order Summary                                               │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ Order ID: ORD-001                                      ││
│ │ Status: PARTIAL                                        ││
│ │ Symbol: VNM | Type: BUY | Side: MARKET               ││
│ │ Quantity: 100 | Filled: 50 | Remaining: 50            ││
│ │ Price: 85.000 | Total: 8.500.000                     ││
│ └─────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────┘
```

### 5.2 Tab Fills (ORD-002b)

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

## 6. Trường & control

| Mã                | Nhãn          | Kiểu     | BB | Nguồn         |
|-------------------|---------------|----------|:--:|---------------|
| orderId           | Mã lệnh       | Text     | ✓  | URL param     |
| status            | Trạng thái    | Enum     |    |               |
| type              | Loại          | Enum     |    | BUY, SELL     |
| orderType         | Order Type    | Enum     |    | MARKET, LIMIT |
| symbol            | Mã CK         | Text     |    |               |
| quantity          | Số lượng      | Number   |    |               |
| filledQuantity    | Đã khớp       | Number   |    |               |
| remainingQuantity | Còn lại       | Number   |    |               |
| price             | Giá           | Money    |    |               |
| totalAmount       | Tổng          | Money    |    |               |
| filledAmount      | Đã khớp       | Money    |    |               |
| fee               | Phí           | Money    |    |               |
| createdAt         | Thời gian tạo | DateTime |    |               |
| fills             | Fills         | Table    |    | API           |

## 7. Hành động

| Nút              | Kết quả      | Quyền | Điều kiện   |
|------------------|--------------|-------|-------------|
| **Hủy lệnh**     | Cancel order | Edit  | Chỉ PENDING |
| **Tạo lệnh mới** | Mở ORD-002b  | Edit  | Always      |

## 8. API / dữ liệu

| Method | Resource               |
|--------|------------------------|
| GET    | /api/orders/:id        |
| GET    | /api/orders/:id/fills  |
| PUT    | /api/orders/:id/cancel |

## 9. Empty / Error

| State               | Copy                            |
|---------------------|---------------------------------|
| Không tìm thấy lệnh | "Không tìm thấy lệnh"           |
| Lỗi                 | "Đã xảy ra lỗi khi tải dữ liệu" |

## 10. Liên kết

- Parent: [ORD-001a](../001/a/SPEC.md)
- Create Order Modal: [ORD-002b](./b/SPEC.md)
