# SET-001c — Notifications Tab

|              |                              |
|--------------|------------------------------|
| **Loại**     | Tab                          |
| **Phân hệ**  | SET                          |
| **Parent**   | [SET-001a](../a/SPEC.md) |
| **Priority** | P2                           |
| **Độ chín**  | A                            |
| **Screen Type** | Tab — Settings Form       |
| **Pattern**   | PATTERN-006 (Form with Sections) |
| **Bounded Context** | User Management (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Tab quản lý cài đặt thông báo của người dùng hiện tại — email, push, SMS. Mỗi toggle là một preference trong User aggregate.

## 2. User story

> Là **người dùng**, tôi muốn **bật/tắt thông báo theo kênh**, để **nhận thông tin quan trọng mà không bị spam**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện               | Đến tiếp |
|-----------|--------------------------|----------|
| SET-001a  | Click tab Notifications   | SET-001c |
| Deep-link  | `/settings/notifications` | SET-001c |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-006 (Form with Sections) |`.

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

## 5. Trường & control

| Mã             | Nhãn VN           | Kiểu   | BB | Validation | DTO Field                    |
|----------------|--------------------|--------|:--:|------------|-------------------------------|
| `emailOrder`   | Thông báo đơn hàng | Toggle |    |            | `NotificationPreferencesDTO.emailOrder` |
| `emailDividend`| Thông báo cổ tức   | Toggle |    |            | `NotificationPreferencesDTO.emailDividend` |
| `emailWeekly`  | Báo cáo hàng tuần  | Toggle |    |            | `NotificationPreferencesDTO.emailWeekly` |
| `emailMonthly` | Báo cáo hàng tháng | Toggle |    |            | `NotificationPreferencesDTO.emailMonthly` |
| `emailPromo`  | Khuyến mãi         | Toggle |    |            | `NotificationPreferencesDTO.emailPromo` |
| `pushOrder`   | Thông báo đơn hàng | Toggle |    |            | `NotificationPreferencesDTO.pushOrder` |
| `pushDividend`| Thông báo cổ tức   | Toggle |    |            | `NotificationPreferencesDTO.pushDividend` |
| `pushPriceAlert` | Thông báo giá      | Toggle |    |            | `NotificationPreferencesDTO.pushPriceAlert` |
| `pushNews`    | Tin tức thị trường | Toggle |    |            | `NotificationPreferencesDTO.pushNews` |
| `smsOtp`      | Thông báo OTP      | Toggle |    |            | `NotificationPreferencesDTO.smsOtp` |
| `smsSecurity` | Cảnh báo bảo mật   | Toggle |    |            | `NotificationPreferencesDTO.smsSecurity` |

## 6. Hành động

| Nút              | Kết quả                      | Quyền | Use Case  |
|------------------|------------------------------|-------|-----------|
| **Lưu thay đổi** | PUT /api/users/notifications | Edit  | UC-SET-003 |
| **Toggle**        | Toggle preference             | Edit  | UC-SET-003 |

## 7. API / dữ liệu

| Method | Resource                 | DTO                                    |
|--------|-------------------------|----------------------------------------|
| GET    | `/api/users/notifications` | `NotificationPreferencesDTO`           |
| PUT    | `/api/users/notifications` | `UpdateNotificationPreferencesDTO` → DTO |

### 7.1 Result DTO — `NotificationPreferencesDTO`

```typescript
interface NotificationPreferencesDTO {
    userId: string;
    emailOrder: boolean;
    emailDividend: boolean;
    emailWeekly: boolean;
    emailMonthly: boolean;
    emailPromo: boolean;
    pushOrder: boolean;
    pushDividend: boolean;
    pushPriceAlert: boolean;
    pushNews: boolean;
    smsOtp: boolean;
    smsSecurity: boolean;
    updatedAt: string;
}
```

### 7.2 Request DTO — `UpdateNotificationPreferencesDTO`

```typescript
interface UpdateNotificationPreferencesDTO {
    emailOrder?: boolean;
    emailDividend?: boolean;
    emailWeekly?: boolean;
    emailMonthly?: boolean;
    emailPromo?: boolean;
    pushOrder?: boolean;
    pushDividend?: boolean;
    pushPriceAlert?: boolean;
    pushNews?: boolean;
    smsOtp?: boolean;
    smsSecurity?: boolean;
}
```

## 8. Empty / Error

| State     | Copy                                    | Domain Meaning       |
|----------|----------------------------------------|---------------------|
| API error | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Operation failed     |
| Success   | Toast thành công                        | Preferences updated  |

## 9. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

---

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
| SET001C_1 | Cài đặt thông báo |
| SET001C_2 | Thông báo Email |
| SET001C_3 | Thông báo Push |
| SET001C_4 | Thông báo SMS |
| SET001C_5 | Thông báo đơn hàng |
| SET001C_6 | Thông báo cổ tức |
| SET001C_7 | Báo cáo hàng tuần |
| SET001C_8 | Báo cáo hàng tháng |
| SET001C_9 | Khuyến mãi |
| SET001C_10 | Cảnh báo giá |
| SET001C_11 | Tin tức thị trường |
| SET001C_12 | Thông báo OTP |
| SET001C_13 | Cảnh báo bảo mật |
| SET001C_14 | Lưu thay đổi |
| SET001C_15 | OTP không thể tắt vì lý do bảo mật |
| SET001C_16 | Cập nhật thành công |
| SET001C_17 | Đã xảy ra lỗi khi lưu |
| SET001C_18 | Thử lại |

## 14. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
- Domain: [SET-001a/domain/design.md](../a/domain/design.md)
