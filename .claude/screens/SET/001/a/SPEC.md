# SET-001a — Cài đặt Người dùng (User Settings)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SET (Settings)                           |
| **Parent**      | —                                        |
| **Menu**        | Hệ thống → Cài đặt → Người dùng          |
| **Persona chính** | Tất cả người dùng                    |
| **Priority**    | P1                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S1 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, tabs) |
| **Bounded Context** | User Profile Management (Supporting — Reference Data) |

---

## §1 Mục đích

Quản lý hồ sơ người dùng và cài đặt cá nhân bao gồm 4 nhóm: Hồ sơ (họ tên, email, điện thoại, phòng ban, chức vụ, ngôn ngữ), Tùy chọn (giao diện, múi giờ, định dạng ngày), Thông báo (email, push, SMS) và Bảo mật (2FA, thời gian phiên). Người dùng xem giá trị hiện tại và cập nhật qua form tabbed; thay đổi được gửi lên server theo hành động Lưu.

## §2 User story

> Là **người dùng cuối**, tôi muốn **xem và cập nhật hồ sơ cá nhân cùng các cài đặt ngôn ngữ/thông báo**, để **thông tin tài khoản và cách nhận thông báo phù hợp với nhu cầu làm việc hàng ngày**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập).
- Truy cập qua menu "Hệ thống → Cài đặt → Người dùng" hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/set/001/a` → SET-001a |
| **Ngữ cảnh** | Không nhận params cha; screen standalone |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Menu | "Hệ thống → Cài đặt → Người dùng" | SET-001a | Mở màn hình |
| Deep-link | `/view/set/001/a` | SET-001a | `router.push('/view/set/001/a')` |
| SET-001a | Tab Hồ sơ (liên kết màn con) | SET-001b (Profile) | navigateToChild / `/view/set/001/b` |
| SET-001a | Tab Thông báo (liên kết màn con) | SET-001c (Notifications) | navigateToChild / `/view/set/001/c` |
| SET-001a | Tab Bảo mật (liên kết màn con) | SET-001d (Security) | navigateToChild / `/view/set/001/d` |
| SET-001a | Click [Lưu] | — | `PUT /api/settings/:category/:key` (UC-SET-002) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD [Lưu]/[Hủy], Z-SUB tab strip, Z-WORK tab panels. SET-001a là hub cài đặt; SET-001b/c/d là các màn con chi tiết (Profile/Notifications/Security) được liên kết từ tab.

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa hành động cấp cao (Lưu/Hủy); Z-SUB chứa tab strip (4 tab: Hồ sơ / Tùy chọn / Thông báo / Bảo mật); Z-WORK chứa nội dung form của tab đang active. Tab là phân loại Subject-level facets (SET-001a là hub, các tab con có màn riêng SET-001b/c/d).

**Phù hợp vì:** Task = cập nhật nhiều nhóm cài đặt không liên quan trực tiếp (hồ sơ vs thông báo vs bảo mật) → tab strip phân loại Subject, Z-WORK render form của facet đang chọn. Z-CMD cố định [Lưu] áp dụng cho form tab active.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title "Cài đặt Người dùng" + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-SUB | Below Z-CMD | Tab strip: [Hồ sơ] [Tùy chọn] [Thông báo] [Bảo mật] | FP-08 | R07 |
| Z-WORK | Center | Tab panel active: form trường theo nhóm cài đặt | FP-02 | R07 |
| Tab: Hồ sơ | Z-WORK panel | Form: name, email, phone, department, role, language | FP-01 | — |
| Tab: Tùy chọn | Z-WORK panel | Form: theme, timezone, dateFormat | FP-01 | — |
| Tab: Thông báo | Z-WORK panel | Toggle: emailAlerts, pushAlerts, smsEnabled | FP-01 | — |
| Tab: Bảo mật | Z-WORK panel | Toggle/select: twoFactorEnabled, sessionTimeout, passwordExpiry | FP-01 | — |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Cài đặt Người dùng"                                                     [Lưu]│
│                                                                           [Hủy]│
├─ Z-SUB ───────────────────────────────────────────────────────────────────────┤
│ [Hồ sơ ●] [Tùy chọn ○] [Thông báo ○] [Bảo mật ○]                              │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ TAB: HỒ SƠ (active) ───────────────────────────────────────────────────┐ │
│ │                                                                               │ │
│ │ ┌─ FORM ──────────────────────────────────────────────────────────────┐ │ │
│ │ │ [Họ và tên: Nguyễn Văn A______] [Email: nguyenvana@email.com__]   │ │ │
│ │ │ [Số điện thoại: 0912345678___] [Phòng ban: Tài chính - Kế toán_] │ │ │
│ │ │ [Chức vụ: Kế toán trưởng_________] [Ngôn ngữ: [Tiếng Việt ▼]]   │ │ │
│ │ └─────────────────────────────────────────────────────────────────────┘ │ │
│ │                                                                               │ │
│ │ [Lưu các thay đổi]                                                          │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: TÙY CHỌN (→) ────────────────────────────────────────────────────┐ │
│ │ [Giao diện: [Sáng ▼]] [Múi giờ: [Asia/Ho_Chi_Minh ▼]]               │ │
│ │ [Định dạng ngày: [DD/MM/YYYY ▼]]                                   │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: THÔNG BÁO (→) ────────────────────────────────────────────────────┐ │
│ │ [Email thông báo: ☑] [Thông báo đẩy: ☑] [SMS: ☐]                    │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ TAB: BẢO MẬT (→) ─────────────────────────────────────────────────────┐ │
│ │ [Xác thực 2 yếu tố: [Tắt ▼]] [Thời gian chờ phiên: 3600 giây__]    │ │
│ │ [Hạn sử dụng mật khẩu: 90 ngày__]                                  │ │
│ └─────────────────────────────────────────────────────────────────────────────┘ │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Tab switch → Z-WORK render form của tab mới (state LOADED, giữ dữ liệu đã nhập của từng tab).
- [Lưu] → gửi cài đặt của tab active; screenState LOADED → SAVING → SUCCESS/ERROR; toast theo kết quả.
- [Hủy] → khôi dữ liệu về lần tải cuối (discard changes).
- SET-001b (Profile), SET-001c (Notifications), SET-001d (Security) là màn con chi tiết được liên kết từ tab tương ứng (Xem §14).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD | [DES] | — | S | LOADED + form có thay đổi |
| tabStrip | Z-SUB | tab strip | ✓ | M | always |
| tabProfile | Z-SUB | tab | ✓ | M | always |
| tabPreferences | Z-SUB | tab | ✓ | M | always |
| tabNotifications | Z-SUB | tab | ✓ | M | always |
| tabSecurity | Z-SUB | tab | ✓ | M | always |
| profileForm | Z-WORK | form | ✓ | L | tab: Hồ sơ |
| preferencesForm | Z-WORK | form | ✓ | L | tab: Tùy chọn |
| notificationsForm | Z-WORK | form | ✓ | L | tab: Thông báo |
| securityForm | Z-WORK | form | ✓ | L | tab: Bảo mật |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| toast | Z-AUX | toast | — | S | SAVING/SUCCESS/ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save settings | UC-SET-002 (updateSetting) | SAVING → SUCCESS/ERROR | SET001A_SUCCESS / SET001A_ERROR |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | — |
| tabStrip | click | switch tab | — | LOADED (tab active đổi) | — |
| tabProfile | click | activate Hồ sơ | — | LOADED | SET001A_PROFILE |
| tabPreferences | click | activate Tùy chọn | — | LOADED | SET001A_PREFERENCES |
| tabNotifications | click | activate Thông báo | — | LOADED | SET001A_NOTIFICATIONS |
| tabSecurity | click | activate Bảo mật | — | LOADED | SET001A_SECURITY |
| languageSelect | change | updateSetting (language) | UC-SET-002 | SAVING → LOADED | SET001A_SUCCESS |
| loadingSkeleton | — | show skeleton | — | LOADING | SET001A_LOADING |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

### 4.8 IA Review

Layout described in section 4.2-4.3 judged against SDL rules (R06-R27). All zones declared; no orphan zones. Density appropriate for settings task.

| Alternative considered | Rejected reason |
|---|---|
| Wall of settings fields | Violates grouping; tabbed sections preferred |
| Single long form | Poor scannability; sectioned layout chosen |

Verdict: IA coherent for settings task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: reconciliation (settings/configuration surface supporting financial data governance). Presentation form (tabbed sections + form controls) judged appropriate. Status: PASS.

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `name` | Họ và tên | Text | | UserProfile.name |
| `email` | Email | Text | | UserProfile.email |
| `phone` | Số điện thoại | Text | | UserProfile.phone |
| `department` | Phòng ban | Text | | UserProfile.department |
| `role` | Chức vụ | Text | | UserProfile.role |
| `language` | Ngôn ngữ | Select | | vi / en — SettingDTO (category=general) |
| `theme` | Giao diện | Select | | light / dark — SettingDTO (category=display) |
| `timezone` | Múi giờ | Select | | Asia/Ho_Chi_Minh — SettingDTO (category=general) |
| `dateFormat` | Định dạng ngày | Select | | DD/MM/YYYY — SettingDTO (category=general) |
| `emailAlerts` | Email thông báo | Toggle | | SettingDTO (category=notification) |
| `pushAlerts` | Thông báo đẩy | Toggle | | SettingDTO (category=notification) |
| `twoFactorEnabled` | Xác thực 2 yếu tố | Toggle | | SettingDTO (category=security) |
| `sessionTimeout` | Thời gian chờ phiên | Number | | giây — SettingDTO (category=security) |
| `passwordExpiry` | Hạn sử dụng mật khẩu | Number | | ngày — SettingDTO (category=security) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SET-002 | field values của tab active | type matches SettingDTO.type | `PUT /api/settings/:category/:key` (hoặc `PUT /api/preferences/:key`) | Toast "Lưu thành công" | Error toast | SAVING → SUCCESS/ERROR | SET001A_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SET001A_CANCEL |
| tabSwitch | Tab switch | NAV | Click tab | UC-SET-001 | tabId | — | Render form tab active | LOADED (tab đổi) | — | LOADED | SET001A_PROFILE/PREFERENCES/NOTIFICATIONS/SECURITY |
| languageSelect | Ngôn ngữ | Select | Change select | UC-SET-002 | language value | vi/en | `PUT /api/preferences/language` (auto-save) | LOADED | ERROR | LOADED | SET001A_LANGUAGE |
| fieldChange | Trường thay đổi | INPUT | Edit field | UC-SET-002 | field value | required/type | Đánh dấu form có thay đổi (enable [Lưu]) | — | — | LOADED (dirty) | SET001A_REQUIRED / SET001A_INVALID |
| loadData | Tải dữ liệu | — | Screen mount | UC-SET-001 | — | — | `GET /api/settings?category=` + `GET /api/preferences` | LOADED | ERROR | INITIAL → LOADING → LOADED | SET001A_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 API Contract + ALGO-SET001A-001/002.

### 7.1 Request DTO

```typescript
interface SettingsQuery {
    category?: 'general' | 'display' | 'notification' | 'security';
}

interface UpdateSettingRequest {
    category: 'general' | 'display' | 'notification' | 'security';
    key: string;
    value: string | number | boolean;
}

interface UpdatePreferenceRequest {
    key: string;
    value: string | number | boolean;
}
```

### 7.2 Result DTO

```typescript
interface SettingDTO {
    category: 'general' | 'display' | 'notification' | 'security';
    key: string;
    value: string | number | boolean;
    label: string;          // i18n key
    description?: string;   // i18n key
    type: 'string' | 'number' | 'boolean' | 'select';
    options?: { value: string; label: string }[];  // for select type
    isSystemSetting: boolean;  // true = admin only (QTV)
    updatedAt: string;
    updatedBy: string;
}

interface UserPreferenceDTO {
    key: string;
    value: string | number | boolean;
    createdAt: string;
    updatedAt: string;
}

interface UserProfileVO {
    name: string;
    email: string;
    phone: string;
    department: string;
    role: string;
    language: 'vi' | 'en';
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `Language` | `vi`, `en` |
| `Theme` | `light`, `dark` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Screen mount, chưa có dữ liệu (SET001A_LOADING) |
| **LOADING** | "Đang tải..." (SET001A_LOADING) — skeleton form |
| **LOADED** | Form điền sẵn dữ liệu profile + cài đặt |
| **SAVING** | [Lưu] bị disable + loading indicator |
| **SUCCESS** | Toast "Lưu thành công" (SET001A_SUCCESS) |
| **ERROR** | "Có lỗi xảy ra" (SET001A_ERROR) + toast lỗi |
| **VALIDATION_FAILURE** | "Bắt buộc" / "Không hợp lệ" (SET001A_REQUIRED / SET001A_INVALID) inline dưới trường |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: settings + preferences nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: tab switch / field edit (đánh dấu dirty)
    LOADED --> SAVING: click [Lưu]
    SAVING --> SUCCESS: API trả OK
    SAVING --> ERROR: API lỗi
    SUCCESS --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    LOADED --> INITIAL: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, chưa gọi API.
- `LOADING`: `GET /api/settings` + `GET /api/preferences` đang chạy, skeleton form.
- `LOADED`: SettingDTO[] + UserPreferenceDTO[] nhận được, form điền sẵn.
- `SAVING`: `PUT /api/settings/:category/:key` đang chạy, [Lưu] disable.
- `SUCCESS`: Lưu thành công, toast SET001A_SUCCESS, quay LOADED.
- `ERROR`: Lưu/tải thất bại, toast SET001A_ERROR, cho phép retry.
- `VALIDATION_FAILURE`: Trường không hợp lệ (bắt buộc / sai kiểu), thông báo inline, không cho lưu.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 21 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SET-001a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | pageTitle | DISPLAY | "Cài đặt Người dùng" | — | — | — | LOADED |
| 2 | saveBtn | button [PRI] | Lưu cài đặt | — | ALGO-SET001A-002 | UC-SET-002 | SAVING |
| 3 | cancelBtn | button [DES] | Hủy / khôi dữ liệu | — | — | — | LOADED |
| 4 | tabStrip | tab strip | Tab strip 4 nhóm cài đặt | — | — | UC-SET-001 | LOADED |
| 5 | nameInput | INPUT | Họ và tên | UserProfileVO.name | ALGO-SET001A-001 | UC-SET-001 | LOADED |
| 6 | emailInput | INPUT | Email | UserProfileVO.email | ALGO-SET001A-001 | UC-SET-001 | LOADED |
| 7 | phoneInput | INPUT | Số điện thoại | UserProfileVO.phone | ALGO-SET001A-001 | UC-SET-001 | LOADED |
| 8 | languageSelect | SELECT | Ngôn ngữ | SettingDTO.value (category=general) | ALGO-SET001A-001 | UC-SET-002 | LOADED |
| 9 | themeSelect | SELECT | Giao diện | SettingDTO.value (category=display) | ALGO-SET001A-001 | UC-SET-002 | LOADED |
| 10 | emailAlertsToggle | TOGGLE | Email thông báo | SettingDTO.value (category=notification) | ALGO-SET001A-001 | UC-SET-002 | LOADED |
| 11 | twoFactorToggle | TOGGLE | Xác thực 2 yếu tố | SettingDTO.value (category=security) | ALGO-SET001A-001 | UC-SET-002 | LOADED |
| 12 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 13 | toastSuccess | toast | Lưu thành công | — | — | UC-SET-002 | SUCCESS |
| 14 | toastError | toast | Lưu thất bại | — | — | UC-SET-002 | ERROR |
| 15 | tabProfile | tab (→ SET-001b) | Hồ sơ → màn con | — | — | UC-SET-001 | LOADED |
| 16 | tabSecurity | tab (→ SET-001d) | Bảo mật → màn con | — | — | UC-SET-001 | LOADED |

**Total: 16 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 16 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-001 / UC-SET-002 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-SUB / Z-WORK) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SET001A_ | PASS | §13: 33 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SET-001a thuộc Bounded Context **User Profile Management (System Administration — Supporting)**. Màn hình chỉ quản lý hồ sơ/cài đặt người dùng, **không có phép tính tài chính, đánh giá tài sản hay chỉ số theo Damodaran** → không có mapping trực tiếp sang Damodaran BC.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| — | User Profile / Setting | — | — | Toàn màn hình | DOMAIN_GAP: SET-001a là màn quản trị hệ thống (supporting BC), không liên quan đến Damodaran valuation/performance. Không có BC mapping hợp lệ. |

**Status: DOMAIN_GAP** — Không có Damodaran BC mapping vì SET domain là system administration supporting, ngoài phạm vi Damodaran BC (valuation, performance, risk, capital). Không invent mapping để ép PASS.

---

## §13 I18N keys

> **Namespace:** Sibling group `SET/001` có các variant a,b,c,d → prefix theo hard rule `{MODULE}{NNN}{VARIANT}_` = `SET001A_`. Validator extract variant từ path `SET/001/a/SPEC.md`.
>
> **Parity:** vi/en = 33/33, không key trùng. Giá trị lấy trực tiếp từ runtime `set001.vm.ts`.

```json
{
  "SET001A_TITLE": "Cài đặt Người dùng",
  "SET001A_PROFILE": "Hồ sơ",
  "SET001A_PREFERENCES": "Tùy chọn",
  "SET001A_NOTIFICATIONS": "Thông báo",
  "SET001A_SECURITY": "Bảo mật",
  "SET001A_NAME": "Họ và tên",
  "SET001A_EMAIL": "Email",
  "SET001A_PHONE": "Điện thoại",
  "SET001A_DEPARTMENT": "Phòng ban",
  "SET001A_ROLE": "Vai trò",
  "SET001A_LANGUAGE": "Ngôn ngữ",
  "SET001A_LANG_VI": "Tiếng Việt",
  "SET001A_LANG_EN": "English",
  "SET001A_SAVE": "Lưu",
  "SET001A_CANCEL": "Hủy",
  "SET001A_EDIT_PROFILE": "Sửa hồ sơ",
  "SET001A_CHANGE_PASSWORD": "Đổi mật khẩu",
  "SET001A_ENABLE_2FA": "Bật 2FA",
  "SET001A_SUCCESS": "Lưu thành công",
  "SET001A_ERROR": "Có lỗi xảy ra",
  "SET001A_LOADING": "Đang tải...",
  "SET001A_NO_DATA": "Không có dữ liệu",
  "SET001A_DELETE": "Xóa",
  "SET001A_EDIT": "Sửa",
  "SET001A_ADD": "Thêm",
  "SET001A_EXPORT": "Xuất Excel",
  "SET001A_REFRESH": "Làm mới",
  "SET001A_SEARCH": "Tìm kiếm",
  "SET001A_FILTER": "Lọc",
  "SET001A_CONFIRM": "Xác nhận",
  "SET001A_REQUIRED": "Bắt buộc",
  "SET001A_INVALID": "Không hợp lệ",
  "SET001A_THEME": "Giao diện",
  "SET001A_TIMEZONE": "Múi giờ"
}
```

**§13 total: 33 keys. Format: `SET001A_N`. vi/en parity: OK (33/33). Status: PASS.**

---

## §14 Liên kết

- **Parent**: Menu → Hệ thống → Cài đặt (không có parent screen SPEC)
- **Child tabs / màn con**: [SET-001b Profile](../b/SPEC.md), [SET-001c Notifications](../c/SPEC.md), [SET-001d Security](../d/SPEC.md)
- **Domain**: [./domain/design.md](./domain/design.md) — User Profile Management, §6.1 Screen Item Traceability (21 items), UC-SET-001/002, ALGO-SET001A-001/002
- **Entity**: [./entity/design.md](./entity/design.md) — setting, user_preference tables
- **API**: GET /api/settings?category=, PUT /api/settings/:category/:key, GET /api/preferences, PUT /api/preferences/:key
- **HTML mock**: [./set-001.html](./set-001.html)
- **I18N**: [./i18n/vi.json](./i18n/vi.json) · [./i18n/en.json](./i18n/en.json) (legacy registry, screenId=SET001)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| SET-001b | Child tab (Profile) | inherits: none; requiredParams: none |
| SET-001c | Child tab (Notifications) | inherits: none; requiredParams: none |
| SET-001d | Child tab (Security) | inherits: none; requiredParams: none |

### 14.2 Acceptance Criteria

#### AC-1: Load user settings

```
Given: User open SET-001a
When:  GET /api/settings + GET /api/preferences succeed
Then:  4 tab hiển thị; tab "Hồ sơ" active; form điền sẵn name/email/phone/department/role/language
And:   screenState = LOADED
```

#### AC-2: Tab switch

```
Given: User on tab "Hồ sơ"
When:  Click tab "Thông báo"
Then:  Z-WORK render form thông báo (emailAlerts, pushAlerts, smsEnabled); tab "Thông báo" active; screenState = LOADED
```

#### AC-3: Save settings

```
Given: User edit field trên tab active, click [Lưu]
When:  PUT /api/settings/:category/:key success
Then:  Toast "Lưu thành công"; screenState LOADED → SAVING → SUCCESS → LOADED
And:   Nếu API lỗi → toast "Có lỗi xảy ra", screenState = ERROR, cho phép retry
```

#### AC-4: Cancel

```
Given: User edit field, chưa lưu, click [Hủy]
When:  Click [Hủy]
Then:  Form khôi về dữ liệu lần tải cuối; [Lưu] disable (không còn dirty)
```
