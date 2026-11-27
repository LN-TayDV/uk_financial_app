# SET-004 — Entity Design

> **Bounded Context**: Security Administration (Supporting — Reference Data)
> **Screen Type**: S1 — Setting Form
>
> Template: investment-architecture SKILL.md §40.

---

## CẤN BẰNG (Entity không được sinh từ screen / database / calculation)

Entity được định nghĩa từ **business concept** → **entity research** → **entity model**.
Không sinh từ UI display, schema DB, hay metric tính toán.

---

## 1. Entity Model

### 1.1 SecuritySetting (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `settingId`   | Identifier | Mã cấu hình (PK)       |
| `key`         | String     | Khóa cài đặt (twoFactorEnabled, activityLogging, ...) |
| `value`       | String     | Giá trị cài đặt        |
| `dataType`    | Enum       | Kiểu dữ liệu           |
| `isEditable`  | Boolean    | Có thể chỉnh sửa?      |
| `updatedBy`   | Identifier | Người cập nhật cuối    |
| `updatedAt`   | DateTime   | Thời gian cập nhật     |

**Lifecycle**: Draft → Active → Archived

> SET-004: Cài đặt bảo mật hệ thống (2FA, phiên, mật khẩu, IP whitelist).

### 1.2 TwoFactorAuthentication (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `tfaId`       | Identifier | Mã cài đặt 2FA (PK)    |
| `isEnabled`   | Boolean    | Bắt buộc OTP?          |
| `method`      | Enum       | Phương pháp (OTP, Email, ...) |
| `enforcedAt`  | DateTime   | Thời gian áp dụng      |

> SET-004: Xác thực 2 lớp khi đăng nhập.

### 1.3 SessionTimeout (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `timeoutId`   | Identifier | Mã cài đặt (PK)        |
| `timeoutMinutes`| Number   | Thời gian không hoạt động (phút) |
| `warningMinutes`| Number  | Thời gian cảnh báo trước (phút) |

> SET-004: Thời gian không hoạt động trước khi tự động đăng xuất.

### 1.4 PasswordExpiry (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `expiryId`    | Identifier | Mã cài đặt (PK)        |
| `expiryDays`  | Number     | Số ngày hết hạn        |
| `warnDays`    | Number     | Cảnh báo trước (ngày)  |

> SET-004: Số ngày sau khi mật khẩu phải thay đổi.

### 1.5 IPWhitelist (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `whitelistId` | Identifier | Mã danh sách (PK)      |
| `ipAddress`   | String     | Địa chỉ IP             |
| `description` | String     | Mô tả                  |
| `isActive`    | Boolean    | Đang hiệu lực?         |

> SET-004: Danh sách IP được phép truy cập.

### 1.6 ActivityLogging (Entity)

| Attribute     | Type       | Mô tả                  |
|---------------|------------|------------------------|
| `logId`       | Identifier | Mã nhật ký (PK)        |
| `isEnabled`   | Boolean    | Ghi log?               |
| `retentionDays`| Number   | Số ngày lưu trữ        |

> SET-004: Ghi lại hoạt động người dùng vào nhật ký.

---

## 2. Value Objects

### 2.1 SecuritySettingVO (VO)

| Attribute   | Type       | Mô tả              |
|-------------|------------|--------------------|
| `key`       | String     | Khóa cài đặt       |
| `value`     | String     | Giá trị            |
| `label`     | String     | Nhãn hiển thị      |
| `inputType` | String     | Kiểu input (toggle, number, text) |

> SET-004: DTO chuyển đổi giữa UI và API security setting.

---

## 3. Enums

| ID   | Enum               | Values                          | Mô tả             |
|------|--------------------|---------------------------------|-------------------|
| E-01 | `SettingDataType`  | `STRING`, `NUMBER`, `BOOLEAN`   | Kiểu dữ liệu      |
| E-02 | `TfaMethod`        | `OTP`, `EMAIL`, `PUSH`         | Phương pháp 2FA   |

---

## 4. Relationships

```text
SecuritySetting (1)
  │→ owns TwoFactorAuthentication (1:1)
  │→ owns SessionTimeout (1:1)
  │→ owns PasswordExpiry (1:1)
  │→ owns IPWhitelist (*)
  │→ owns ActivityLogging (1:1)
```

### 4.1 Relationship → UI

```text
SecuritySetting
  ├─(twoFactorEnabled) → Toggle "Xác thực 2 lớp"
  ├─(activityLogging) → Toggle "Ghi log hoạt động"
  ├─(sessionTimeout) → Input "Hết phiên sau (phút)"
  ├─(passwordExpiry) → Input "Hết hạn mật khẩu (ngày)"
  └─(ipWhitelist) → Input "Danh sách IP cho phép"
```

---

## 5. Entity → Screen Item mapping

| Entity              | Screen Item              | DTO Field                 | Use Case   |
|---------------------|--------------------------|---------------------------|------------|
| SecuritySetting     | Toggle 2FA               | SecuritySettingDTO.twoFactor | UC-SET-004 |
| SecuritySetting     | Toggle Activity Log      | SecuritySettingDTO.activityLogging | UC-SET-004 |
| SessionTimeout      | Input timeout minutes    | SecuritySettingDTO.sessionTimeout | UC-SET-004 |
| PasswordExpiry      | Input expiry days        | SecuritySettingDTO.passwordExpiry | UC-SET-004 |
| IPWhitelist         | Input IP whitelist       | SecuritySettingDTO.ipWhitelist | UC-SET-004 |

---

## 6. Entity lifecycle relevant to SET-004

### 6.1 SecuritySetting lifecycle

```text
Draft (chưa lưu)
  ↓ (click [Lưu])
Active (đã lưu vào hệ thống)
  ↓ (click [Hủy] trước khi lưu)
Draft (khôi về lần tải cuối)
```

---

## 7. Domain Service

### 7.1 SecuritySettingService

| Method                        | Input                    | Output                   | Domain Rule |
|-------------------------------|--------------------------|--------------------------|-------------|
| `updateSecuritySetting(key, value)` | key, value | `SecuritySettingDTO` | Administrator only |
| `getSecuritySetting(key)`     | key                      | `SecuritySettingDTO` | Read-only |

### 7.2 Application Service

| Service                                | Methods                                                                 |
|----------------------------------------|-------------------------------------------------------------------------|
| `SecuritySettingApplicationService`    | `updateSecuritySetting(request: SecurityRequest): SecurityResponse`     |

Flow: Request DTO → Application Service → SecuritySettingService (domain logic) → Result DTO → Screen VM

---

## 8. Domain events visible on screen

| Event                  | Screen effect                  |
|------------------------|--------------------------------|
| `SecuritySettingUpdated`| Toast success/error sau khi lưu|
