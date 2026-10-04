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

## 9. §36A Domain Traceability

| Screen Item              | Domain Concept           | DTO Field                              |
|------------------------|------------------------|---------------------------------------|
| Section: Email          | Email channel preferences | `NotificationPreferencesDTO`           |
| Section: Push          | Push channel preferences | `NotificationPreferencesDTO`           |
| Section: SMS           | SMS channel preferences | `NotificationPreferencesDTO`           |
| Toggle: emailOrder     | User preference         | `NotificationPreferencesDTO.emailOrder` |
| Toggle: emailDividend  | User preference         | `NotificationPreferencesDTO.emailDividend` |
| Toggle: emailWeekly    | User preference         | `NotificationPreferencesDTO.emailWeekly` |
| Toggle: emailMonthly   | User preference         | `NotificationPreferencesDTO.emailMonthly` |
| Toggle: emailPromo    | User preference         | `NotificationPreferencesDTO.emailPromo` |
| Toggle: pushOrder     | User preference         | `NotificationPreferencesDTO.pushOrder` |
| Toggle: pushDividend  | User preference         | `NotificationPreferencesDTO.pushDividend` |
| Toggle: pushPriceAlert | User preference         | `NotificationPreferencesDTO.pushPriceAlert` |
| Toggle: pushNews     | User preference         | `NotificationPreferencesDTO.pushNews` |
| Toggle: smsOtp       | User preference         | `NotificationPreferencesDTO.smsOtp` |
| Toggle: smsSecurity   | User preference         | `NotificationPreferencesDTO.smsSecurity` |
| Button: Lưu          | UC-SET-003 UpdateNotifications | `UpdateNotificationPreferencesDTO` |

**§36A total: 15 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | User Management BC (Generic) |
| §36A traceable | ✅ | §9: 15 screen items traceable |
| DTO definitions | ✅ | §7.1–7.2: full NotificationPreferencesDTO |
| State machine | ✅ | Form states: initial → dirty → submitting → success/error |
| Error state | ✅ | §8: API error + retry |
| A11Y | ✅ | Toggle controls, tab structure |

## 11. Liên kết

- Parent: [SET-001a](../a/SPEC.md)
- Domain: [SET-001a/domain/design.md](../a/domain/design.md)
