# SET-001c — Notifications Tab

|              |                          |
|--------------|--------------------------|
| **Loại**     | Tab                      |
| **Phân hệ**  | SET                      |
| **Parent**   | [SET-001a](../a/SPEC.md) |
| **Priority** | P2                       |
| **Độ chín**  | A                        |

---

## 1. Mục đích

Tab quản lý cài đặt thông báo của người dùng.

## 2. User story

> Là **người dùng**, tôi muốn **cài đặt thông báo**, để **nhận được thông báo quan trọng**.

## 3. Bố cục (wire)

```
┌─────────────────────────────────────────────────────────────────┐
│ Notifications                                                  │
├─────────────────────────────────────────────────────────────────┤
│ Email Notifications                                            │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [✓] Thông báo đơn hàng                               ││
│ │ [✓] Thông báo cổ tức                                 ││
│ │ [✓] Báo cáo hàng tuần                                ││
│ │ [ ] Báo cáo hàng tháng                               ││
│ │ [ ] Khuyến mãi                                        ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ Push Notifications                                           │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [✓] Thông báo đơn hàng                               ││
│ │ [✓] Thông báo cổ tức                                 ││
│ │ [ ] Thông báo giá                                      ││
│ │ [ ] Tin tức thị trường                                ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│ SMS Notifications                                           │
│ ┌─────────────────────────────────────────────────────────┐│
│ │ [ ] Thông báo OTP                                      ││
│ │ [✓] Cảnh báo bảo mật                                 ││
│ └─────────────────────────────────────────────────────────┘│
│                                                             │
│                              [Lưu thay đổi]             │
└─────────────────────────────────────────────────────────────────┘
```

## 4. Trường & control

| Mã             | Nhãn               | Kiểu   | BB | Description |
|----------------|--------------------|--------|:--:|-------------|
| emailOrder     | Thông báo đơn hàng | Toggle |    | Email       |
| emailDividend  | Thông báo cổ tức   | Toggle |    | Email       |
| emailWeekly    | Báo cáo hàng tuần  | Toggle |    | Email       |
| emailMonthly   | Báo cáo hàng tháng | Toggle |    | Email       |
| emailPromo     | Khuyến mãi         | Toggle |    | Email       |
| pushOrder      | Thông báo đơn hàng | Toggle |    | Push        |
| pushDividend   | Thông báo cổ tức   | Toggle |    | Push        |
| pushPriceAlert | Thông báo giá      | Toggle |    | Push        |
| pushNews       | Tin tức thị trường | Toggle |    | Push        |
| smsOtp         | Thông báo OTP      | Toggle |    | SMS         |
| smsSecurity    | Cảnh báo bảo mật   | Toggle |    | SMS         |

## 5. Hành động

| Nút              | Kết quả                      |
|------------------|------------------------------|
| **Lưu thay đổi** | PUT /api/users/notifications |
| **Toggle**       | Enable/disable notification  |

## 6. API / dữ liệu

| Method | Resource                 |
|--------|--------------------------|
| GET    | /api/users/notifications |
| PUT    | /api/users/notifications |

## 7. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
