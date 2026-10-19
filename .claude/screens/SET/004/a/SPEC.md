# SET-004A — Bảo mật (Security Settings)

## Overview

|                |                                          |
|----------------|------------------------------------------|
| **Loại**       | Setting                                  |
| **Phân hệ**    | SET (Settings)                           |
| **Parent**     | —                                        |
| **Menu**       | Hệ thống → Cài đặt → Bảo mật             |
| **Persona chính** | QTV                                   |
| **Priority**   | P1                                       |
| **Độ chín**    | C                                        |
| **Screen Type**| S1 Setting Form                          |
| **Pattern**    | FB-15 Configuration Workspace (SDL-A/T2, security form)                    |
| **Bounded Context** | Security Configuration              |

---

## §1 Mục đích

Cấu hình bảo mật hệ thống: xác thực hai yếu tố (2FA), thời gian chờ phiên, hạn sử dụng mật khẩu.

## §2 User story

> Là **QTV**, tôi muốn **cấu hình các chính sách bảo mật**, để **bảo vệ dữ liệu tài chính và truy cập hệ thống**.

## §3 Điều kiện vào / Deep-link

| Từ              | Điều kiện         | Đến tiếp           |
|-----------------|-------------------|---------------------|
| Menu            | "Hệ thống → Cài đặt → Bảo mật" | SET-004A |
| Deep-link       | `/view/set/004/a` | SET-004A            |

## §4 Bố cục (wire)

**Pattern:** FB-15 Configuration Workspace (security form).

```
FULL SCREEN
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ [💾 Lưu]                                                                     │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                              │
│ ┌─ BẢO MẬT ─────────────────────────────────────────────────────────────┐   │
│ │ Xác thực 2 yếu tố: [Bật ▼] [Tắt ▼]                                   │   │
│ │ Thời gian chờ phiên: __________ phút                                 │   │
│ │ Hạn sử dụng mật khẩu: __________ ngày                                │   │
│ └────────────────────────────────────────────────────────────────────────┘   │
│                                                                              │
└───────────────────────────────────────────────────────────────────────────────┘
```

## §5 Trường & control

| Mã                     | Label VN            | Kieu        | Nguồn / Ghi chú                          |
|------------------------|---------------------|-------------|--------------------------------------------|
| `twoFactorEnabled`     | Xác thực 2FA        | Select      | Bật / Tắt                                  |
| `sessionTimeout`       | Thời gian chờ phiên | Number      | Số phút                                    |
| `passwordExpiry`       | Hạn sử dụng mật khẩu| Number      | Số ngày                                    |

## §6 Hanh dong

| Nut / Action          | Ket qua                              | Use Case     |
|-----------------------|--------------------------------------|--------------|
| **Lưu**               | Lưu cấu hình bảo mật                 | UC-SET-004   |

## §7 State Machine

| State       | Trigger                | UI                                   |
|-------------|------------------------|--------------------------------------|
| `INITIAL`   | Screen mount           | Load settings                        |
| `LOADED`    | Data received          | Form populated                       |
| `SAVING`    | Save in-flight         | Button disabled + loading            |
| `SUCCESS`   | Save completed         | Toast success                        |
| `ERROR`     | Save failed            | Error toast                          |

## §8 I18N Keys

| Key | Vietnamese | English | Notes |
|-----|------------|---------|-------|
| SET004_TITLE | Bảo mật | Security Settings | Header |
| SET004_2FA | Xác thực 2 yếu tố | Two-Factor Authentication | Form field |
| SET004_SESSION_TIMEOUT | Thời gian chờ phiên | Session Timeout | Form field |
| SET004_PASSWORD_EXPIRY | Hạn sử dụng mật khẩu | Password Expiry | Form field |
| SET004_SAVE | Lưu | Save | Button |

**Total: 5 keys.**

## §9 Liên kết

- **Entity**: SecuritySettings (twoFactorEnabled, sessionTimeout, passwordExpiry)
