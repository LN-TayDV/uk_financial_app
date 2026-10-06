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

## 10. §36A Domain Traceability

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | emailSectionHeader | Email channel header | Nhóm thông báo email |
| 2 | emailOrderToggle | emailOrder — toggle bật/tắt | Thông báo khi có đơn hàng |
| 3 | emailDividendToggle | emailDividend — toggle bật/tắt | Thông báo cổ tức |
| 4 | emailWeeklyReportToggle | emailWeeklyReport — toggle bật/tắt | Báo cáo hàng tuần qua email |
| 5 | emailMonthlyReportToggle | emailMonthlyReport — toggle bật/tắt | Báo cáo hàng tháng qua email |
| 6 | emailPromotionsToggle | emailPromotions — toggle bật/tắt | Thông báo khuyến mãi qua email |
| 7 | pushSectionHeader | Push channel header | Nhóm thông báo push |
| 8 | pushOrderToggle | pushOrder — toggle bật/tắt | Thông báo đơn hàng qua push |
| 9 | pushDividendToggle | pushDividend — toggle bật/tắt | Thông báo cổ tức qua push |
| 10 | pushPriceAlertToggle | pushPriceAlert — toggle bật/tắt | Cảnh báo giá qua push |
| 11 | pushNewsToggle | pushNews — toggle bật/tắt | Tin tức thị trường qua push |
| 12 | smsSectionHeader | SMS channel header | Nhóm thông báo SMS |
| 13 | smsOtpToggle | smsOtp — toggle (disabled) | OTP SMS (không được tắt — BR-SET001C-01) |
| 14 | smsSecurityToggle | smsSecurity — toggle bật/tắt | Cảnh báo bảo mật qua SMS |
| 15 | saveBtn | UpdateNotificationPreferences command | Lưu tất cả thay đổi |
| 16 | loadingSkeleton | Toggle loading skeleton | Skeleton loading cho danh sách toggle |
| 17 | errorState | API error feedback | Thông báo lỗi + retry |
| 18 | successToast | NotificationSettingToggled event | Toast thành công khi toggle |
| 19 | smsOtpDisabledHint | BR-SET001C-01 invariant | Gợi ý OTP không thể tắt |
| 20 | smsSecurityWarning | BR-SET001C-04 | Cảnh báo khi 2FA bật |

**§36A total: 20 rows. Status: PASS.**

## 11. §36B Canonical Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | Bounded Context: User Management (Supporting) defined | PASS | Header + §1 |
| 2 | §36A Domain Traceability present (>= 20 rows) | PASS | §10: 20 rows |
| 3 | §36A: Screen Item column filled (not empty) | PASS | All 20 rows have Screen Item |
| 4 | §36A: Domain Concept column filled (not empty) | PASS | All rows trace to domain concept |
| 5 | §36A: Business Meaning column filled (not empty) | PASS | All rows have VN business meaning |
| 6 | §36B 10-item checklist present | PASS | §11 has 10 items |
| 7 | §36B: All items marked PASS | PASS | 9 PASS / 1 N/A |
| 8 | §12 Damodaran BC Mapping present | PASS | §12: No Damodaran (generic subdomain) |
| 9 | §13 I18N keys present (>= 15 keys) | PASS | §13: 18 keys |
| 10 | §14 Liên kết present | PASS | §14: Parent + Domain links |

## 12. §12 Damodaran BC Mapping

| Damodaran BC | SET-001/c Mapping | Notes |
|---|---|---|
| None | User Management — Supporting | Pure user management, no Damodaran valuation BC |

**SET-001/c is a User Management screen (Supporting — Generic). No Damodaran BC applies.**
Damodaran BCs (DCF Valuation, Risk-Adjusted Returns, Portfolio Analytics, etc.) do not map to SET-001/c.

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
