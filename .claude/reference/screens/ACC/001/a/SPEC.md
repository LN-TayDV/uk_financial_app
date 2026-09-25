# ACC-001 — Tài khoản

| | |
|--|--|
| **Loại** | Main |
| **Phân hệ** | ACC |
| **Menu** | Tài khoản |
| **Priority** | P0 |
| **Độ chín** | A |

---

## 1. Mục đích

Trang quản lý tài khoản — hiển thị số dư, lịch sử giao dịch, nạp/rút tiền.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem số dư và quản lý tiền**, để **nạp/rút tiền khi cần**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| Menu | Có quyền | ACC-001 |
| HOM-001 | Click Tài khoản | ACC-001 |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: "Tài khoản" + [Nạp tiền] [Rút tiền]               │
├─────────────────────────────────────────────────────────────────┤
│ Số dư chính                                                    │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tiền khả dụng: 50.000.000 đ                               ││
│ │ Tiền đang xử lý: 5.000.000 đ                              ││
│ │ Tổng: 55.000.000 đ                                        ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Lịch sử giao dịch                                            │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  │ Loại     │ Số tiền    │ Trạng thái              ││
│ ├───────┼──────────┼─────────────┼─────────────────────────││
│ │ 19/09 │ Nạp tiền│ +10.000.000│ Hoàn thành             ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã | Nhãn | Kiểu | BB | Nguồn |
|----|-------|------|:--:|--------|
| availableBalance | Tiền khả dụng | Money | | API |
| pendingBalance | Tiền đang xử lý | Money | | API |
| totalBalance | Tổng | Money | | API |
| transactions | Lịch sử | Table | | API |

## 6. Hành động

| Nút | Kết quả | Quyền |
|-----|---------|--------|
| **Nạp tiền** | Mở modal ACC-002b | Edit |
| **Rút tiền** | Mở modal ACC-002c | Edit |

## 7. API / dữ liệu

| Method | Resource |
|--------|----------|
| GET | /api/accounts/balance |
| GET | /api/accounts/transactions |
| POST | /api/accounts/deposit |
| POST | /api/accounts/withdraw |

## 8. ENUM

| Field | Values |
|-------|--------|
| TRANSACTION_TYPE | DEPOSIT, WITHDRAW, TRADE, DIVIDEND, FEE |
| TRANSACTION_STATUS | PENDING, COMPLETED, FAILED, CANCELLED |

## 9. Liên kết

- Deposit: ACC-002b
- Withdraw: ACC-002c
