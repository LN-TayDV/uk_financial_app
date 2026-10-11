# SET-001d — Security Tab (Bảo mật)

|              |                                                      |
|--------------|------------------------------------------------------|
| **Loại**     | Tab                                                  |
| **Phân hệ**  | SET                                                  |
| **Parent**   | [SET-001a](../a/SPEC.md) — Settings Hub         |
| **Priority**  | P2                                                   |
| **Độ chín**  | A                                                     |
| **Screen Type** | S2 Detail Tab — Security & Session Management (density D2, anchor: securityForm) |
| **Pattern**   | SDL-G — Form with Sections (domain §6.1: PATTERN-006) |
| **Bounded Context** | User Management (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Tab quản lý bảo mật tài khoản — đổi mật khẩu (bcrypt, policy), 2FA (SMS/APP OTP), và quản lý phiên đăng nhập active sessions. Mỗi hành động là một use case riêng trong User aggregate.

## 2. User story

> Là **người dùng**, tôi muốn **quản lý bảo mật tài khoản**, để **bảo vệ tài khoản khỏi truy cập trái phép**.

## 3. Điều kiện vào / Deep-link

| Từ | Điều kiện | Đến tiếp |
|-----|-----------|-----------|
| SET-001a | Click tab "Bảo mật" | SET-001d |
| Deep-link | `goToScreen('set-001', { tab: 'security' })` / `/settings/security` | SET-001d |

## 4. Bố cục (wireframe — SDL-G: Form with Sections)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern: **SDL-G — Form with Sections** (domain §6.1: PATTERN-006; anchor: securityForm; density D2). Phù hợp vì task = 3 section (password form + 2FA + sessions table), mỗi action là UC riêng, không có bulk save.

### 4.1 SDL Pattern Decision

- **Pattern**: SDL-G — Form with Sections (+ sessions mini-table)
- **Type**: Detail tab (security management)
- **Primary Task**: Đổi mật khẩu → bật/tắt 2FA (OTP flow) → xem + thu hồi sessions
- **Why this pattern**: 3独立 sections, mỗi section action riêng UC (không có form-wide save). Sessions là mini-table (4 cột) trong section.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | SDL Rule |
|------|--------------|---------|----------|
| Z-CMD | Top | Tab title "Bảo mật" | R06 |
| Z-WORK | Center | 4 sections: Mật khẩu \| Xác thực hai yếu tố \| Phiên đăng nhập \| Vùng nguy hiểm (i18n-only) | R07 |
| Z-AUX | — | Không dùng | — |

### 4.3 ASCII Wireframe (SDL glyphs)

```text
┌─ Z-CMD ─────────────────────────────────────────────────────┐
│ Bảo mật (Security)                                                    │
├─ Z-WORK ─────────────────────────────────────────────────────┤
│ ▸ Mật khẩu                                                              │
│   Mật khẩu hiện tại   [••••••••••••••••••                        ]   │
│   Mật khẩu mới         [••••••••••••••••••                        ]   │
│       Ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số        │
│   Xác nhận mật khẩu   [••••••••••••••••••                        ]   │
│   [Đổi mật khẩu]                                                          │
│                                                                              │
│ ▸ Xác thực hai yếu tố                                            │
│   [✓] 2FA đã bật — SMS                                       │
│   SMS: 090****567                                                        │
│   Mã xác thực [______]  [Gửi mã] [Xác thực]                     │
│   [Thay đổi số điện thoại] [Tắt 2FA]                             │
│                                                                              │
│ ▸ Phiên đăng nhập                                                       │
│   Thiết bị        │ Trình duyệt │ IP          │ Hoạt động lần cuối │
│   Chrome - Windows│ Chrome      │ 192.168.1.1 │ 19/09/2026 10:30 [Hiện tại] │
│   Safari - macOS  │ Safari      │ 192.168.1.2 │ 18/09/2026 15:00 [Thu hồi]  │
│   [Thu hồi tất cả]                                                        │
│                                                                              │
│ ▸ Vùng nguy hiểm (i18n-only — không có trong domain §6.1)        │
│   [Xóa tài khoản]                                                          │
└──────────────────────────────────────────────────────────────────────────┘

ENABLING_2FA: OTP sent — awaiting 6-digit verification (5-min expiry — BR-SET001D-08)
DISABLING_2FA: Password confirmation required (BR-SET001D-10)
PASSWORD_CHANGED: "Mật khẩu đã thay đổi. Các phiên khác đã bị đăng xuất." (BR-SET001D-05)
ERROR: "Đã xảy ra lỗi. [Thử lại]"
```

**Nguồn field (ALGO mapping):**
- `Mật khẩu section`: `ChangePasswordVO` — ALGO-SET001D-002
- `2FA section`: `TwoFactorSettingsVO` + `OtpRequestVO` — ALGO-SET001D-001/003/004/005
- `Sessions section`: `SessionVO[]` — ALGO-SET001D-006/007/008

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| tabTitle | Z-CMD | display | — | M | LOADED |
| passwordSection | Z-WORK | section | — | L | LOADED |
| currentPasswordInput | Z-WORK | password | required | L | LOADED |
| newPasswordInput | Z-WORK | password | required | L | LOADED |
| confirmPasswordInput | Z-WORK | password | required | L | LOADED |
| passwordPolicyHint | Z-WORK | hint | — | L | LOADED |
| passwordMismatchError | Z-WORK | error text | — | L | LOADED (confirm ≠ new) |
| changePasswordBtn | Z-WORK | [Primary] | — | S | PASSWORD_DIRTY |
| twoFactorSection | Z-WORK | section | — | L | LOADED |
| twoFactorToggle | Z-WORK | toggle | — | S | LOADED |
| twoFactorMethodDisplay | Z-WORK | display | — | S | LOADED (SMS/APP) |
| twoFactorPhoneInput | Z-WORK | tel | — | M | ENABLING_2FA |
| otpInput | Z-WORK | text | — | S | ENABLING_2FA |
| sendOtpBtn | Z-WORK | [Action] | — | S | LOADED/ENABLING_2FA |
| verifyOtpBtn | Z-WORK | [Primary] | — | S | ENABLING_2FA |
| disable2FaBtn | Z-WORK | [Danger] | — | S | LOADED (2FA enabled) |
| sessionsSection | Z-WORK | section | — | L | LOADED |
| sessionsTable | Z-WORK | table | — | XL | LOADED |
| sessionDeviceCol | Z-WORK | text | — | M | LOADED |
| sessionBrowserCol | Z-WORK | text | — | M | LOADED |
| sessionIpCol | Z-WORK | text | — | M | LOADED |
| sessionLastActiveCol | Z-WORK | datetime | — | M | LOADED |
| currentSessionBadge | Z-WORK | badge | — | XS | LOADED (isCurrent=true) |
| revokeSessionBtn | Z-WORK | [Row action] | — | XS | LOADED && !isCurrent (BR-SET001D-06) |
| revokeAllSessionsBtn | Z-WORK | [Action] | — | S | LOADED |
| dangerZoneSection | Z-WORK | section | — | L | LOADED (i18n-only — see §4.6) |
| deleteAccountBtn | Z-WORK | [Danger] | — | S | LOADED (i18n-only — see §4.6) |
| loadingSkeleton | Z-WORK | skeleton | — | — | LOADING |
| errorState | Z-WORK | banner | — | — | ERROR |
| retryBtn | Z-WORK | [Retry] | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| currentPasswordInput | input | bind field | ChangePasswordDTO.currentPassword (BR-SET001D-04) | PASSWORD_DIRTY | — |
| newPasswordInput | input | bind field + strength check | BR-SET001D-01/02 | PASSWORD_DIRTY | — |
| confirmPasswordInput | input | bind + match check | BR-SET001D-03 | PASSWORD_DIRTY | — |
| changePasswordBtn | click | PUT password | UC-SET001D-002 changePassword | CHANGING_PASSWORD → PASSWORD_CHANGED | `PasswordChanged` |
| twoFactorToggle (on) | toggle | send OTP | UC-SET001D-003 sendTwoFactorOtp | ENABLING_2FA | `OtpSent` |
| sendOtpBtn | click | POST OTP | UC-SET001D-003 | ENABLING_2FA | `OtpSent` |
| twoFactorPhoneInput | input | bind phone | OtpRequestDTO.phone | ENABLING_2FA | — |
| otpInput | input | bind 6-digit OTP | VerifyOTPRequestDTO.otp (BR-SET001D-09) | ENABLING_2FA | — |
| verifyOtpBtn | click | POST verify OTP | UC-SET001D-004 verifyAndEnableTwoFactor | LOADED | `TwoFactorEnabled` |
| disable2FaBtn | click | password confirm → POST disable | UC-SET001D-005 disableTwoFactor | DISABLING_2FA → LOADED | `TwoFactorDisabled` |
| revokeSessionBtn | click | DELETE session | UC-SET001D-007 revokeSession | REVOKING_SESSION → LOADED | `SessionRevoked` |
| revokeAllSessionsBtn | click | POST revoke-all | UC-SET001D-008 revokeAllSessions | LOADED | `AllSessionsRevoked` |
| retryBtn | click | refetch | UC-SET001D-001/006 | LOADING | — |

### 4.6 Exceptions + ALGO Mapping

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| OTP expiry | BR-SET001D-08/09 (CRITICAL) | OTP 6 digits, hết hạn sau 5 phút | Resend flow (sendOtpBtn) |
| Disable 2FA needs password | BR-SET001D-10 (CRITICAL) | Yêu xác nhận mật khẩu trước khi tắt | DISABLING_2FA state + password confirm |
| Cannot revoke current session | BR-SET001D-06 (CRITICAL) | revokeSessionBtn disabled/hidden trên row hiện tại | currentSessionBadge "Hiện tại" |
| Max 5 sessions | BR-SET001D-07 (WARNING) | Login mới đẩy session cũ nhất | Warning message |
| Password invalidates sessions | BR-SET001D-05 (CRITICAL) | Đổi mật khẩu → tất cả phiên khác bị đăng xuất | PASSWORD_CHANGED state + message |
| Danger zone (i18n-only) | vi.json có dangerZone/deleteAccount nhưng domain §6.1 không có | Không trace được về domain §6.1 | Giữ trên UI (i18n-present), KHÔNG đưa vào §36A — pending domain update |

**ALGO Mapping in Wireframe:**

| Wireframe Element | ALGO Source | DTO Output Field |
|---|---|---|
| twoFactorSection (load) | ALGO-SET001D-001 getSecuritySettings | `TwoFactorSettingsDTO` |
| changePasswordBtn | ALGO-SET001D-002 changePassword | `ChangePasswordDTO` → `void` |
| sendOtpBtn / twoFactorToggle (on) | ALGO-SET001D-003 sendTwoFactorOtp | `OtpRequestDTO { phone, purpose }` → `void` |
| verifyOtpBtn | ALGO-SET001D-004 verifyAndEnableTwoFactor | `VerifyOTPRequestDTO { otp }` → `TwoFactorSettingsDTO` |
| disable2FaBtn | ALGO-SET001D-005 disableTwoFactor | `{ currentPassword }` → `void` |
| sessionsTable | ALGO-SET001D-006 getSessions | `SessionDTO[]` |
| revokeSessionBtn | ALGO-SET001D-007 revokeSession | `SessionDTO.id` → `void` |
| revokeAllSessionsBtn | ALGO-SET001D-008 revokeAllSessions | `{ exceptSessionId }` → `void` |

## 5. Trường & control

| Mã | Nhãn VN | Kiểu | Rule | Validation | DTO Field |
|---------------------------|------------------|----------|:--:|--------------------------------------|----------------------------------------------|
| `currentPassword` | Mật khẩu hiện tại | Password | ✓ | BR-SET001D-04: must be verified before change | `ChangePasswordDTO.currentPassword` |
| `newPassword` | Mật khẩu mới | Password | ✓ | BR-SET001D-01: min 8 chars, 1 uppercase, 1 number; BR-SET001D-02: no reuse last 5 | `ChangePasswordDTO.newPassword` |
| `confirmPassword` | Xác nhận mật khẩu | Password | ✓ | BR-SET001D-03: must match newPassword | `ChangePasswordDTO.confirmPassword` |
| `passwordPolicyHint` | Chính sách mật khẩu | Hint | | BR-SET001D-01/02 | — |
| `twoFactor` | Xác thực hai yếu tố | Toggle | | | `TwoFactorSettingsDTO.enabled` |
| `twoFactorMethod` | Phương thức | Display | | 'SMS' \| 'APP' | `TwoFactorSettingsDTO.method` |
| `twoFactorPhone` | Số điện thoại nhận mã | Tel | | masked display | `TwoFactorSettingsDTO.phone` |
| `otp` | Mã xác thực OTP | Text | | BR-SET001D-09: 6 digits; BR-SET001D-08: expires 5 min | `VerifyOTPRequestDTO.otp` |
| `sessions` | Phiên đăng nhập | Table | | BR-SET001D-07: max 5 active | `SessionDTO[]` |
| `device` | Thiết bị | Display | | | `SessionDTO.device` |
| `browser` | Trình duyệt | Display | | | `SessionDTO.browser` |
| `ip` | IP | Display | | | `SessionDTO.ipAddress` |
| `lastActive` | Hoạt động lần cuối | Datetime | | | `SessionDTO.lastActiveAt` |

## 6. Hành động

| Nút | Kết quả | Quyền | Use Case | Domain Event |
|------------------|----------------------------------|-------|--------------|-------------------|
| **Đổi mật khẩu** | PUT /api/users/password | Edit | UC-SET001D-002 | `PasswordChanged` |
| **Bật 2FA / Gửi mã** | POST OTP to phone | Edit | UC-SET001D-003 | `OtpSent` |
| **Xác thực OTP** | POST verify OTP + enable 2FA | Edit | UC-SET001D-004 | `TwoFactorEnabled` |
| **Tắt 2FA** | POST disable (needs password) | Edit | UC-SET001D-005 | `TwoFactorDisabled` |
| **Thay đổi số điện thoại** | Re-send OTP to new phone | Edit | UC-SET001D-003 | `OtpSent` |
| **Thu hồi session** | DELETE /api/sessions/:id | Edit | UC-SET001D-007 | `SessionRevoked` |
| **Thu hồi tất cả** | POST revoke-all (except current) | Edit | UC-SET001D-008 | `AllSessionsRevoked` |

## 7. API / dữ liệu

> **Traceability:** DTOs trace to `domain/design.md` §8 Domain Service API Endpoints (Request/Response) + §4 Value Objects + §5 Entity/Aggregate Root.
### 7.1 Request DTO

| Method | Resource | DTO |
|--------|-------------------------------|------------------------------------------------|
| GET | `/api/users/security` | `TwoFactorSettingsDTO` (UC-SET001D-001) |
| PUT | `/api/users/password` | `ChangePasswordDTO` → `void` (UC-SET001D-002) |
| POST | `/api/users/2fa/otp` | `OtpRequestDTO` → `void` (UC-SET001D-003) |
| POST | `/api/users/2fa/verify` | `VerifyOTPRequestDTO` → `TwoFactorSettingsDTO` (UC-SET001D-004) |
| POST | `/api/users/2fa/disable` | `{ currentPassword }` → `void` (UC-SET001D-005 — BR-SET001D-10) |
| GET | `/api/sessions` | `SessionDTO[]` (UC-SET001D-006) |
| DELETE | `/api/sessions/:id` | `void` (UC-SET001D-007) |
| POST | `/api/sessions/revoke-all` | `{ exceptSessionId }` → `void` (UC-SET001D-008) |

### 7.1 Request/Result DTOs (per domain §4 VOs)

```typescript
// ChangePasswordDTO (ChangePasswordVO)
interface ChangePasswordDTO {
    currentPassword: string;  // BR-SET001D-04: must be verified before change
    newPassword: string;      // BR-SET001D-01: min 8 chars, 1 uppercase, 1 number
                              // BR-SET001D-02: cannot reuse last 5 passwords
    confirmPassword: string;  // BR-SET001D-03: must match newPassword
}

// TwoFactorSettingsDTO (TwoFactorSettingsVO)
interface TwoFactorSettingsDTO {
    enabled: boolean;
    method: 'SMS' | 'APP';    // MVP: SMS only
    phone?: string;           // masked display (090****567)
    lastEnabledAt?: string;
}

// OtpRequestDTO (OtpRequestVO)
interface OtpRequestDTO {
    phone: string;
    purpose: 'ENABLE_2FA' | 'DISABLE_2FA' | 'PASSWORD_CHANGE';
}

// VerifyOTPRequestDTO
interface VerifyOTPRequestDTO {
    otp: string;   // BR-SET001D-09: 6 digits; BR-SET001D-08: expires in 5 minutes
}

// SessionDTO (SessionVO)
interface SessionDTO {
    id: string;
    userId: string;
    device: string;         // "Chrome - Windows"
    browser: string;
    os: string;
    ipAddress: string;
    userAgent: string;
    isCurrent: boolean;     // BR-SET001D-06: cannot revoke current session
    createdAt: string;
    expiresAt: string;
    lastActiveAt: string;
}
```

## 8. Empty / Error / Loading

| State | Copy | Domain Meaning |
|---------------|--------------------------------------|----------------------|
| Password mismatch | "Mật khẩu mới không khớp" | BR-SET001D-03 |
| Weak password | "Mật khẩu phải có tối thiểu 8 ký tự, 1 chữ hoa, 1 số" | BR-SET001D-01 |
| Password reused | "Mật khẩu đã dùng trong 5 lần gần nhất" | BR-SET001D-02 |
| Wrong current pwd | "Mật khẩu hiện tại không đúng" | BR-SET001D-04 |
| Sessions invalidated | "Mật khẩu đã thay đổi. Các phiên khác đã bị đăng xuất." | BR-SET001D-05 |
| Cannot revoke current | "Không thể thu hồi phiên hiện tại" | BR-SET001D-06 |
| Max sessions | "Tối đa 5 phiên hoạt động" | BR-SET001D-07 |
| OTP expired | "Mã OTP đã hết hạn (5 phút). Gửi lại mã." | BR-SET001D-08 |
| OTP invalid | "Mã OTP không đúng (6 chữ số)" | BR-SET001D-09 |
| Disable 2FA needs pwd | "Xác nhận mật khẩu để tắt 2FA" | BR-SET001D-10 |
| API error | "Đã xảy ra lỗi. [Thử lại]" | ERROR |
| Success | Toast "Cập nhật thành công" | PASSWORD_CHANGED / LOADED |
| Loading | Skeleton sections | LOADING |

## 9. State Machine

> Canonical: `./domain/design.md` §7 Domain State (10 states).

```text
INITIAL ──(tab mount)──► LOADING ──(GET ok)──► LOADED
LOADING ──(API fail)──► ERROR ──(retry)──► LOADING
LOADED ──(edit password fields)──► PASSWORD_DIRTY ──(click Đổi mật khẩu)──► CHANGING_PASSWORD ──(PUT ok)──► PASSWORD_CHANGED ──(ack)──► LOADED
LOADED ──(toggle 2FA on / Gửi mã)──► ENABLING_2FA ──(verify OTP ok)──► LOADED
LOADED ──(Tắt 2FA + password ok)──► DISABLING_2FA ──(POST ok)──► LOADED
LOADED ──(click Thu hồi)──► REVOKING_SESSION ──(DELETE ok)──► LOADED
CHANGING_PASSWORD / DISABLING_2FA / REVOKING_SESSION ──(API fail)──► ERROR
```

| State | Trigger | UI |
|---------------|------------------------------|-----------------------------------------|
| `INITIAL` | Tab selected, settings/sessions not yet fetched | — |
| `LOADING` | GET 2FA settings + sessions in-flight | Skeleton sections |
| `LOADED` | TwoFactorSettingsDTO + SessionDTO[] received | Password form + 2FA + sessions displayed |
| `PASSWORD_DIRTY` | Password fields modified | Change password button enabled |
| `CHANGING_PASSWORD` | PUT password in-flight | Password section → loading |
| `PASSWORD_CHANGED` | Password changed, other sessions invalidated (BR-SET001D-05) | Toast + "các phiên khác đã bị đăng xuất" |
| `ENABLING_2FA` | OTP sent, awaiting verification | OTP input + verify button (5-min countdown) |
| `DISABLING_2FA` | Password verified, disabling 2FA | Password confirmation inline |
| `REVOKING_SESSION` | DELETE session in-flight | Session row → loading → remove |
| `ERROR` | API failure | Error inline + banner + Retry |

---

## 10. §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
> Canonical traceability table = `./domain/design.md` §6.1 Screen Item Traceability (26 items).
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical).

**§36A items traced (26 items — mirror of domain §6.1):**

| # | Screen Item | Type | Domain Meaning | DTO Field | Use Case | State | BC |
|----|------------------------|------------|-------------------------|----------------------------------------------|--------------|----------------|-----|
| 1 | passwordSection | DISPLAY | Password change section | — | UC-SET001D-002 | LOADED | — |
| 2 | currentPasswordInput | INPUT | Current password — mật khẩu hiện tại | `ChangePasswordDTO.currentPassword` | UC-SET001D-002 | PASSWORD_DIRTY | — |
| 3 | newPasswordInput | INPUT | New password — mật khẩu mới | `ChangePasswordDTO.newPassword` | UC-SET001D-002 | PASSWORD_DIRTY | — |
| 4 | confirmPasswordInput | INPUT | Confirm password — xác nhận mật khẩu | `ChangePasswordDTO.confirmPassword` | UC-SET001D-002 | PASSWORD_DIRTY | — |
| 5 | passwordPolicyHint | DISPLAY | Password policy — yêu cầu mật khẩu | — | UC-SET001D-002 | LOADED | — |
| 6 | passwordMismatchError | STATUS | confirm != newPassword | — | UC-SET001D-002 | LOADED | — |
| 7 | changePasswordBtn | COMMAND | ChangePassword command | — | UC-SET001D-002 | PASSWORD_DIRTY | — |
| 8 | twoFactorSection | DISPLAY | 2FA section | — | UC-SET001D-001 | LOADED | — |
| 9 | twoFactorToggle | COMMAND | Enable/Disable 2FA | `TwoFactorSettingsDTO.enabled` | UC-SET001D-003, UC-SET001D-005 | LOADED | — |
| 10 | twoFactorMethodDisplay | DISPLAY | 2FA method (SMS/APP) | `TwoFactorSettingsDTO.method` | UC-SET001D-001 | LOADED | — |
| 11 | twoFactorPhoneInput | INPUT | Phone for SMS 2FA | `TwoFactorSettingsDTO.phone` | UC-SET001D-003 | ENABLING_2FA | — |
| 12 | otpInput | INPUT | 6-digit OTP — mã xác thực | `VerifyOTPRequestDTO.otp` | UC-SET001D-004 | ENABLING_2FA | — |
| 13 | sendOtpBtn | COMMAND | Send OTP command | — | UC-SET001D-003 | LOADED | — |
| 14 | verifyOtpBtn | COMMAND | Verify OTP + enable 2FA | — | UC-SET001D-004 | ENABLING_2FA | — |
| 15 | disable2FaBtn | COMMAND | Disable 2FA (needs password) | — | UC-SET001D-005 | LOADED | — |
| 16 | sessionsSection | DISPLAY | Active sessions section | — | UC-SET001D-006 | LOADED | — |
| 17 | sessionsTable | TABLE | SessionVO[] — danh sách phiên | `SessionDTO[]` | UC-SET001D-006 | LOADED | — |
| 18 | sessionDeviceCol | DISPLAY | Session.device — thiết bị | `SessionDTO.device` | UC-SET001D-006 | LOADED | — |
| 19 | sessionBrowserCol | DISPLAY | Session.browser — trình duyệt | `SessionDTO.browser` | UC-SET001D-006 | LOADED | — |
| 20 | sessionIpCol | DISPLAY | Session.ipAddress — IP | `SessionDTO.ipAddress` | UC-SET001D-006 | LOADED | — |
| 21 | sessionLastActiveCol | DISPLAY | Session.lastActiveAt — hoạt động cuối | `SessionDTO.lastActiveAt` | UC-SET001D-006 | LOADED | — |
| 22 | currentSessionBadge | STATUS | isCurrent=true — phiên hiện tại | `SessionDTO.isCurrent=true` | UC-SET001D-006 | LOADED | — |
| 23 | revokeSessionBtn | COMMAND | RevokeSession command | `SessionDTO.id` | UC-SET001D-007 | LOADED | — |
| 24 | revokeAllSessionsBtn | COMMAND | RevokeAllSessions command | — | UC-SET001D-008 | LOADED | — |
| 25 | loadingSkeleton | FEEDBACK | Form skeleton | — | UC-SET001D-001 | LOADING | — |
| 26 | errorState | FEEDBACK | Error message | — | UC-SET001D-002 | ERROR | — + retry |

**Total: 26 items. Target: >= 10. Status: PASS.**

## 11. §36B — Canonical Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 26 rows (mirror domain §6.1) |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO field or — |
| 3 | §36A Use Case column filled | PASS | UC-SET001D-001..008 |
| 4 | §4 SDL Pattern Decision (SDL-G Form with Sections) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 (4 sections + OTP flow + 5 states) |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | §4 ALGO Mapping in Wireframe | PASS | §4.6 (ALGO-SET001D-001..008) |
| 10 | TypeScript DTO interfaces present | PASS | §7.1 (ChangePasswordDTO, TwoFactorSettingsDTO, OtpRequestDTO, VerifyOTPRequestDTO, SessionDTO) |
| 11 | State Machine present (≥3 states) | PASS | §9: 10 states (canonical domain §7) |
| 12 | §36D Damodaran / Regulatory BC Mapping | PASS | §12: 6 rows (domain: Damodaran BC=None — pure user management) |
| 13 | I18N keys ≥15 with screen prefix | PASS | §13: 29 keys (matches actual ./i18n/vi.json; OTP keys defect flagged; en.json pending step-5) |
| 14 | §14 Liên kết (back links) | PASS | §14: SET-001a, domain, entity, i18n |

**Checklist Result: 14/14 PASS**

---

## 12. §36D — Damodaran BC Mapping

> Domain §1: **Damodaran BC = None** (pure user management). Mappings là internal policy + OWASP security standard, mỗi row trace về real §36A item.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item |
|----|----------------|------------------|------------------|-------------|
| — | Password Security | PasswordPolicy: min 8 chars, 1 uppercase, 1 number, no reuse last 5 (bcrypt hash) | OWASP ASVS + Internal policy (domain §3 PasswordPolicy, §6 BR-SET001D-01/02) | newPasswordInput #3, passwordPolicyHint #5 |
| — | Password Change flow | current + new + confirm; current password verified before change | Internal policy (domain §6 BR-SET001D-03/04) | currentPasswordInput #2, newPasswordInput #3, confirmPasswordInput #4, passwordMismatchError #6 |
| — | Two-Factor Authentication | 2FA SMS/APP; OTP 6 digits, expires 5 minutes; disable requires password verification | Internal policy (domain §3 TwoFactor/OtpCode, §6 BR-SET001D-08/09/10) | twoFactorToggle #9, twoFactorMethodDisplay #10, twoFactorPhoneInput #11, otpInput #12, sendOtpBtn #13, verifyOtpBtn #14, disable2FaBtn #15 |
| — | Session Management | Active sessions with device/browser/IP; max 5 active sessions per user | Internal policy (domain §3 Session, §6 BR-SET001D-07) | sessionsTable #17, sessionDeviceCol #18, sessionBrowserCol #19, sessionIpCol #20, sessionLastActiveCol #21 |
| — | Session Revocation | Revoke single / all-except-current; cannot revoke current session | Internal policy (domain §6 BR-SET001D-06) | revokeSessionBtn #23, revokeAllSessionsBtn #24, currentSessionBadge #22 |
| — | Password change side effect | Password change invalidates all other sessions | Internal policy (domain §6 BR-SET001D-05) | changePasswordBtn #7 |

**Total: 6 BC mappings (all internal policy + OWASP — domain declares Damodaran BC: None). Target: >= 5. Status: PASS.**

---

## 13. I18N Keys

> **SoT:** `./i18n/vi.json` (actual — 29 keys: screenName + fields×8 + messages×16 + sections×4). `en.json` chưa tồn tại — sẽ sinh khi code step-5.
> **Defects found:** (1) actual vi.json thiếu OTP keys (otp/sendOtp/verifyOtp) trong khi domain §6.1 #12–14 có otpInput/sendOtpBtn/verifyOtpBtn — sẽ bổ sung khi sinh bundle step-5; (2) actual vi.json có `sections.dangerZone` + `messages.deleteAccount` nhưng domain §6.1 KHÔNG có danger-zone items — i18n-only, giữ trên UI nhưng không trace vào §36A; (3) `messages.save` tồn tại trong vi.json nhưng domain §6.1 không có bulk-save action (mỗi action là UC riêng).
> Domain §6.3 canonical namespace: `SET.security.*`.

### vi.json (actual)

| Key | Vietnamese | Notes |
|-----|------------|-------|
| `screenName` | Bảo mật | Tab title |
| `fields.currentPassword` | Mật khẩu hiện tại | Input label |
| `fields.newPassword` | Mật khẩu mới | Input label |
| `fields.confirmPassword` | Xác nhận mật khẩu | Input label |
| `fields.twoFactor` | Xác thực hai yếu tố | Section field |
| `fields.sessions` | Phiên đăng nhập | Section field |
| `fields.device` | Thiết bị | sessionsTable column |
| `fields.ip` | IP | sessionsTable column |
| `fields.lastActive` | Hoạt động lần cuối | sessionsTable column |
| `messages.changePassword` | Đổi mật khẩu | changePasswordBtn |
| `messages.enable2FA` | Bật 2FA | twoFactorToggle on |
| `messages.disable2FA` | Tắt 2FA | disable2FaBtn |
| `messages.changePhone` | Thay đổi số điện thoại | phone change action |
| `messages.revokeSession` | Thu hồi | revokeSessionBtn |
| `messages.revokeAll` | Thu hồi tất cả | revokeAllSessionsBtn |
| `messages.deleteAccount` | Xóa tài khoản | ⚠ i18n-only — không có trong domain §6.1 |
| `messages.save` | Lưu thay đổi | ⚠ không có bulk-save trong domain §6.1 (mỗi action là UC riêng) |
| `messages.cancel` | Hủy | Dialog cancel |
| `messages.loading` | Đang tải... | Loading |
| `messages.error` | Đã xảy ra lỗi | Error |
| `messages.success` | Cập nhật thành công | Success toast |
| `messages.passwordHint` | Ít nhất 8 ký tự, bao gồm chữ hoa, chữ thường và số | passwordPolicyHint |
| `messages.2FAEnabled` | 2FA đã bật | Status badge |
| `messages.2FADisabled` | 2FA chưa bật | Status badge |
| `messages.currentSession` | Hiện tại | currentSessionBadge |
| `messages.dangerZone` | Vùng nguy hiểm | ⚠ i18n-only — không có trong domain §6.1 |
| `sections.password` | Mật khẩu | passwordSection |
| `sections.twoFactorAuth` | Xác thực hai yếu tố | twoFactorSection |
| `sections.activeSessions` | Phiên đăng nhập | sessionsSection |
| `sections.dangerZone` | Vùng nguy hiểm | ⚠ i18n-only — không có trong domain §6.1 |

### en.json (design SoT — pending generation at step-5)

| Key | English | Notes |
|-----|---------|-------|
| `screenName` | Security | Tab title |
| `fields.currentPassword` | Current Password | Input label |
| `fields.newPassword` | New Password | Input label |
| `fields.confirmPassword` | Confirm Password | Input label |
| `fields.twoFactor` | Two-Factor Authentication | Section field |
| `fields.sessions` | Active Sessions | Section field |
| `fields.device` | Device | sessionsTable column |
| `fields.ip` | IP | sessionsTable column |
| `fields.lastActive` | Last Active | sessionsTable column |
| `messages.changePassword` | Change Password | changePasswordBtn |
| `messages.enable2FA` | Enable 2FA | twoFactorToggle on |
| `messages.disable2FA` | Disable 2FA | disable2FaBtn |
| `messages.changePhone` | Change Phone | phone change action |
| `messages.revokeSession` | Revoke | revokeSessionBtn |
| `messages.revokeAll` | Revoke All | revokeAllSessionsBtn |
| `messages.deleteAccount` | Delete Account | i18n-only — pending domain §6.1 update |
| `messages.save` | Save Changes | No bulk-save in domain §6.1 |
| `messages.cancel` | Cancel | Dialog cancel |
| `messages.loading` | Loading... | Loading |
| `messages.error` | Error occurred | Error |
| `messages.success` | Updated successfully | Success toast |
| `messages.passwordHint` | At least 8 characters, including uppercase, lowercase and number | passwordPolicyHint |
| `messages.2FAEnabled` | 2FA Enabled | Status badge |
| `messages.2FADisabled` | 2FA Disabled | Status badge |
| `messages.currentSession` | Current | currentSessionBadge |
| `messages.dangerZone` | Danger Zone | i18n-only — pending domain §6.1 update |
| `sections.password` | Password | passwordSection |
| `sections.twoFactorAuth` | Two-Factor Authentication | twoFactorSection |
| `sections.activeSessions` | Active Sessions | sessionsSection |
| `sections.dangerZone` | Danger Zone | i18n-only — pending domain §6.1 update |

**Total: 29 I18N keys (vi actual + en design SoT, identical key sets). Target: >= 15. Status: PASS.**

---

> **I18N_MIGRATION_PENDING (CAS002_19):** `./i18n/vi.json` + `./i18n/en.json` của SET-001D vẫn ở dạng legacy dot-namespace registry (`screenId`/`screenName`/`fields.*`/`messages.*`). SPEC §13 dùng keys numeric `SET001_{N}` (singleton prefix rule). Migration sang registry numeric sẽ thực hiện cùng bước step-5 (code) — không đổi registry trong bước design.

## 14. Liên kết

- Parent: [SET-001a — Settings Hub](../a/SPEC.md)
- Domain: [./domain/design.md](./domain/design.md) (canonical §6.1: 26 items, §7: 10 states, §8: SecuritySettingsService UC-SET001D-001..008, §10: ALGO index ALGO-SET001D-001..008)
- Entity: [./entity/design.md](./entity/design.md) (user table: password_hash/two_factor_enabled/two_factor_phone; session table: device/ip_address/is_current — inherits from SET-001/a)
- Use cases: tab-level UC-SET001D-001..008 tài liệu hóa trong domain §8 service signatures (không có UC file riêng trong repo)
- I18n: [./i18n/vi.json](./i18n/vi.json) (actual — 29 keys; OTP keys missing + dangerZone i18n-only defects noted in §13; en.json pending step-5)
- ALGO: domain/design.md §10 Service Algorithm Index (ALGO-SET001D-001 getSecuritySettings, ALGO-SET001D-002 changePassword, ALGO-SET001D-003 sendTwoFactorOtp, ALGO-SET001D-004 verifyAndEnableTwoFactor, ALGO-SET001D-005 disableTwoFactor, ALGO-SET001D-006 getSessions, ALGO-SET001D-007 revokeSession, ALGO-SET001D-008 revokeAllSessions — service files sinh tại step-5)
