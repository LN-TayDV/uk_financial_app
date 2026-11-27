# ACC-101 — Entity Design

> **Bounded Context**: Account Management
> **Screen Type**: S2 — Account Settings
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 AccountSettings (Entity)

| Attribute       | Type       | Mô tả                  |
|-----------------|------------|------------------------|
| `settingsId`    | Identifier | Mã cài đặt (PK)        |
| `accountId`     | Identifier | Mã tài khoản (FK)      |
| `dailyDepositLimit` | Money   | Giới hạn nạp tiền/ngày |
| `dailyWithdrawLimit`| Money | Giới hạn rút tiền/ngày |
| `emailAlerts`   | Boolean    | Bật email thông báo?   |
| `smsAlerts`     | Boolean    | Bật SMS thông báo?     |
| `updatedAt`     | DateTime   | Thời gian cập nhật     |

**Lifecycle**: Draft → Active → Archived

> ACC-101: Cấu hình hạn mức và thông báo cho từng tài khoản.

### 1.2 DailyLimit (Entity)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `limitId`   | Identifier | Mã hạn mức (PK)    |
| `accountId` | Identifier | Mã tài khoản (FK)  |
| `limitType` | Enum       | LOẠI (NAP/RUT)     |
| `amount`    | Money      | Số tiền hạn mức    |
| `period`    | String     | Kỳ hạn (NGAY/THANG)|

> ACC-101: Hạn mức nạp/rút tiền hàng ngày.

---

## 2. Value Objects

### 2.1 AccountSettingsVO (VO)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `accountId` | Identifier | Mã tài khoản       |
| `limits`    | DailyLimit[] | Danh sách hạn mức |
| `notifications` | NotificationPrefs | Tùy chọn thông báo |
| `currency`  | Currency   | Đơn vị tiền tệ     |

> ACC-101: VO tổng hợp cài đặt tài khoản.

### 2.2 NotificationPrefs (VO)

| Attribute | Type    | Mô tả          |
|-----------|---------|----------------|
| `email`   | Boolean | Bật email?     |
| `sms`     | Boolean | Bật SMS?       |

> ACC-101: Tùy chọn thông báo qua email/SMS.

---

## 3. Enums

| ID   | Enum        | Values              | Mô tả             |
|------|-------------|---------------------|-------------------|
| E-01 | `LimitType` | `DEPOSIT`, `WITHDRAW` | Loại hạn mức    |

---

## 4. Relationships

```text
AccountSettings (1)
  │→ references Account (n:1) — cài đặt của 1 tài khoản

DailyLimit (*)
  │→ references AccountSettings (n:1) — nhiều hạn mức trên 1 cài đặt
```

### 4.1 Relationship → UI

```text
AccountSettings
  ├─(dailyDepositLimit) → Hạn mức nạp/ngày
  ├─(dailyWithdrawLimit) → Hạn mức rút/ngày
  ├─(emailAlerts) → Toggle thông báo email
  └─(smsAlerts) → Toggle thông báo SMS
```

---

## 5. Entity → Screen Item mapping

| Entity          | Screen Item             | DTO Field           | Use Case   |
|-----------------|-------------------------|---------------------|------------|
| AccountSettings | Hạn mức nạp/ngày        | settings.dailyDepositLimit | UC-ACC-101 |
| AccountSettings | Hạn mức rút/ngày        | settings.dailyWithdrawLimit | UC-ACC-101 |
| NotificationPrefs | Toggle email          | settings.notifications.email | UC-ACC-101 |
| NotificationPrefs | Toggle SMS            | settings.notifications.sms | UC-ACC-101 |

---

## 6. Entity lifecycle relevant to ACC-101

### 6.1 AccountSettings lifecycle

```text
Draft (chưa lưu)
  ↓ (click [Lưu])
Active (đã áp dụng cho tài khoản)
```

---

## 7. Domain Service

### 7.1 AccountSettingsService

| Method                              | Input                    | Output       | Domain Rule |
|-------------------------------------|--------------------------|--------------|-------------|
| `updateAccountSettings(accountId, settings)` | accountId, settings | `AccountSettingsVO` | QTV role required |
| `getAccountSettings(accountId)`     | accountId                | `AccountSettingsVO` | Read-only |

### 7.2 Application Service

| Service                                | Methods                                                                 |
|----------------------------------------|-------------------------------------------------------------------------|
| `AccountSettingsApplicationService`    | `updateAccountSettings(request: SettingsRequest): SettingsResponse`     |

Flow: Request DTO → Application Service → AccountSettingsService (domain logic) → Result DTO → Screen VM

---

## 8. Domain events visible on screen

| Event                 | Screen effect                  |
|-----------------------|--------------------------------|
| `AccountSettingsUpdated` | Toast success sau khi lưu   |
| `DailyLimitChanged`   | Cập nhật hiển thị hạn mức   |
