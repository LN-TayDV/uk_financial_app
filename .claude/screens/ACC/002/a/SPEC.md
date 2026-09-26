# ACC-002 — Chi tiết tài khoản

|              |                              |
|--------------|------------------------------|
| **Loại**     | Main                         |
| **Phân hệ**  | ACC                          |
| **Parent**   | [ACC-001a](../001/a/SPEC.md) |
| **Menu**     | Accounts → Chi tiết          |
| **Priority** | P0                           |
| **Độ chín**  | A                            |

---

## 1. Mục đích (1–2 câu)

Xem chi tiết tài khoản — số dư, lịch sử giao dịch, thông tin tài khoản.

## 2. User story

> Là **nhà đầu tư**, tôi muốn **xem chi tiết tài khoản với số dư và lịch sử**, để **quản lý tiền**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện           | Đến tiếp |
|-----------|---------------------|----------|
| ACC-001   | Click vào tài khoản | ACC-002  |
| Deep-link | `/accounts/:id`     | ACC-002  |

## 4. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Header: [← Back] "Tài khoản chính" + [Nạp] [Rút]       │
├─────────────────────────────────────────────────────────────────┤
│ Balance Card                                                   │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Tiền khả dụng: 50.000.000 đ                             ││
│ │ Tiền đang xử lý: 5.000.000 đ                            ││
│ │ Tổng: 55.000.000 đ                                      ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Account Info                                                  │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Số tài khoản: 1234567890                                 ││
│ │ Ngân hàng: VietinBank                                    ││
│ │ Loại: Tài khoản chính                                   ││
│ └─────────────────────────────────────────────────────────────┘│
├─────────────────────────────────────────────────────────────────┤
│ Tabs: [Tất cả] [Nạp tiền] [Rút tiền] [Giao dịch]      │
├─────────────────────────────────────────────────────────────────┤
│ Transaction Table                                              │
│ ┌─────────────────────────────────────────────────────────────┐│
│ │ Ngày  | Loại     | Số tiền    | Trạng thái           ││
│ ├───────┼──────────┼─────────────┼───────────────────────┤│
│ │ 19/09 │ Nạp tiền│ +10.000.000│ Hoàn thành          ││
│ └─────────────────────────────────────────────────────────────┘│
└─────────────────────────────────────────────────────────────────┘
```

## 5. Trường & control

| Mã               | Nhãn            | Kiểu  | BB | Nguồn     |
|------------------|-----------------|-------|:--:|-----------|
| accountId        | Account ID      | UUID  | ✓  | URL param |
| accountNumber    | Số tài khoản    | Text  |    |           |
| bankName         | Ngân hàng       | Text  |    |           |
| accountType      | Loại tài khoản  | Enum  |    |           |
| availableBalance | Tiền khả dụng   | Money |    | API       |
| pendingBalance   | Tiền đang xử lý | Money |    | API       |
| totalBalance     | Tổng số dư      | Money |    | API       |
| transactions     | Transactions    | Table |    | API       |

## 6. Hành động

| Nút          | Kết quả           | Quyền |
|--------------|-------------------|-------|
| **Nạp tiền** | Mở modal ACC-002b | Edit  |
| **Rút tiền** | Mở modal ACC-002c | Edit  |

## 7. API / dữ liệu

| Method | Resource                       |
|--------|--------------------------------|
| GET    | /api/accounts/:id              |
| PUT    | /api/accounts/:id              |
| GET    | /api/accounts/:id/transactions |
| POST   | /api/accounts/:id/deposit      |
| POST   | /api/accounts/:id/withdraw     |

## 8. Empty / Error

| State              | Copy                            |
|--------------------|---------------------------------|
| Không có giao dịch | "Chưa có giao dịch nào"         |
| Lỗi                | "Đã xảy ra lỗi khi tải dữ liệu" |

## 9. Liên kết

- Parent: [ACC-001a](../001/a/SPEC.md)
- Deposit Modal: [ACC-002b](../b/SPEC.md)
- Withdraw Modal: [ACC-002c](../c/SPEC.md)
