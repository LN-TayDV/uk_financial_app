# SET-003 — Entity Design

> **Bounded Context**: System Administration (Supporting — Reference Data)
> **Screen Type**: S1 — Setting Form
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 NotificationPreference (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `preferenceId`| Identifier | Mã cài đặt (PK)        |
| `userId`      | Identifier | Mã người dùng (FK)     |
| `key`         | String     | Khóa cài đặt (emailAlerts, smsAlerts, ...) |
| `value`       | Boolean    | Giá trị bật/tắt        |
| `updatedAt`   | DateTime   | Thời gian cập nhật     |

**Lifecycle**: Default → Customized

> SET-003: Cài đặt thông báo riêng của user (bật/tắt kênh Email, SMS, Push; báo cáo, chốt kỳ, đối soát).

### 1.2 NotificationChannel (Entity)

| Attribute   | Type       | Mô tả                  |
|-------------|------------|------------------------|
| `channelId` | Identifier | Mã kênh (PK)           |
| `name`      | String     | Tên kênh (Email, SMS, Push) |
| `isActive`  | Boolean    | Kênh có sẵn?           |

> SET-003: Kênh thông báo hỗ trợ.

### 1.3 NotificationType (Entity)

| Attribute   | Type       | Mô tả                  |
|-------------|------------|------------------------|
| `typeId`    | Identifier | Mã loại (PK)           |
| `name`      | String     | Tên loại (Báo cáo, Chốt kỳ, Đối soát) |
| `isEnabled` | Boolean    | Loại có bật?           |

> SET-003: Loại sự kiện thông báo.

---

## 2. Value Objects

### 2.1 UserPreference (VO)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `key`       | String     | Khóa cài đặt       |
| `value`     | Boolean    | Giá trị bật/tắt    |
| `label`     | String     | Nhãn hiển thị      |
| `channel`   | String     | Kênh liên kết      |

> SET-003: DTO chuyển đổi giữa UI toggle và API preference.

---

## 3. Enums

| ID   | Enum                | Values                          | Mô tả             |
|------|---------------------|---------------------------------|-------------------|
| E-01 | `NotificationChannel`| `EMAIL`, `SMS`, `PUSH`         | Kênh thông báo    |
| E-02 | `NotificationType`  | `REPORT`, `PERIOD_LOCK`, `RECONCILIATION` | Loại sự kiện |

---

## 4. Relationships

```text
NotificationPreference (1)
  │→ references user (n:1) — 1 user có nhiều preference

NotificationChannel (1)
  │→ owned by system (*) — kênh hệ thống

NotificationType (1)
  │→ owned by system (*) — loại sự kiện hệ thống
```

### 4.1 Relationship → UI

```text
NotificationPreference
  ├─(emailAlerts) → Toggle "Email thông báo"
  ├─(smsAlerts) → Toggle "SMS thông báo"
  ├─(pushAlerts) → Toggle "Push thông báo"
  ├─(reportAlert) → Toggle "Cảnh báo báo cáo"
  ├─(periodLockReminder) → Toggle "Nhắc chốt kỳ"
  └─(reconciliationReminder) → Toggle "Nhắc đối soát"
```

---

## 5. Entity → Screen Item mapping

| Entity               | Screen Item              | DTO Field                 | Use Case   |
|----------------------|--------------------------|---------------------------|------------|
| NotificationPreference| Toggle Email            | UserPreferenceDTO.email   | UC-SET-003 |
| NotificationPreference| Toggle SMS              | UserPreferenceDTO.sms     | UC-SET-003 |
| NotificationPreference| Toggle Push             | UserPreferenceDTO.push    | UC-SET-003 |
| NotificationPreference| Toggle Báo cáo          | UserPreferenceDTO.report  | UC-SET-003 |
| NotificationPreference| Toggle Nhắc chốt kỳ     | UserPreferenceDTO.period  | UC-SET-003 |
| NotificationPreference| Toggle Nhắc đối soát    | UserPreferenceDTO.recon   | UC-SET-003 |

---

## 6. Entity lifecycle relevant to SET-003

### 6.1 NotificationPreference lifecycle

```text
Default (giá trị hệ thống)
  ↓ (user bật/tắt toggle)
Customized (đã lưu tùy chọn)
  ↓ (toggle lại)
Default (khôi về mặc định)
```

---

## 7. Domain Service

### 7.1 NotificationPreferenceService

| Method                              | Input                    | Output                   | Domain Rule |
|-------------------------------------|--------------------------|--------------------------|-------------|
| `updateNotificationPreference(key, value)` | key, value | `UserPreferenceDTO` | Any user allowed |
| `getNotificationPreferences(userId)` | userId | `UserPreferenceDTO[]` | Read-only |

### 7.2 Application Service

| Service                                | Methods                                                                 |
|----------------------------------------|-------------------------------------------------------------------------|
| `NotificationPreferenceApplicationService`| `updateNotificationPreference(request: PreferenceRequest): PreferenceResponse` |

Flow: Request DTO → Application Service → NotificationPreferenceService (domain logic) → Result DTO → Screen VM

---

## 8. Domain events visible on screen

| Event              | Screen effect                  |
|--------------------|--------------------------------|
| `PreferenceUpdated`| Cài đặt áp dụng ngay, toast    |
