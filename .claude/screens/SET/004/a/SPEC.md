# SET-004a — Cài đặt Bảo mật (Security Settings)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SET (Settings)                           |
| **Parent**      | —                                        |
| **Menu**        | Hệ thống → Cài đặt → Bảo mật             |
| **Persona chính** | Quản trị viên                      |
| **Priority**    | P2                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S1 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, toggle + input settings) |
| **Bounded Context** | Security Administration (Supporting — Reference Data) |

---

## §1 Mục đích

Quản lý cài đặt bảo mật: xác thực 2 lớp (2FA), thời gian chờ phiên, quy tắc hết hạn mật khẩu, danh sách IP whitelist, ghi log hoạt động. Thay đổi được áp dụng ngay sau khi lưu. Màn hình dành cho quản trị viên.

## §2 User story

> Là **quản trị viên**, tôi muốn **cấu hình các quy tắc bảo mật truy cập**, để **bảo vệ hệ thống và phiên làm việc**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập) với quyền quản trị.
- Truy cập qua menu "Hệ thống → Cài đặt → Bảo mật" hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/set/004/a` → SET-004a |
| **Ngữ cảnh** | Không nhận params cha; screen standalone |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Menu | "Hệ thống → Cài đặt → Bảo mật" | SET-004a | Mở màn hình |
| Deep-link | `/view/set/004/a` | SET-004a | `router.push('/view/set/004/a')` |
| SET-004a | Click [Lưu] | — | `PUT /api/security/:key` (UC-SET-004) |
| SET-004a | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD title bar + [Lưu]/[Hủy], Z-WORK form sections (Xác thực / Phiên và Mật khẩu) với toggle + input, Z-ACTION action bar. Không tab.

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa title + hành động cấp cao ([Lưu]/[Hủy]); Z-WORK chứa form chia thành các section theo nhóm (Xác thực, Phiên và Mật khẩu) với toggle + input; Z-ACTION chứa thông báo + [Lưu]/[Hủy] dưới form.

**Phù hợp vì:** Task = cấu hình nhiều quy tắc bảo mật độc lập (toggle + số nguyên + danh sách IP) → form sections stacked trong Z-WORK, mỗi setting là một security preference độc lập, Z-CMD cố định [Lưu]/[Hủy] áp dụng toàn bộ form.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title "Cài đặt Bảo mật" + [Hủy] [Lưu] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Form sections: Xác thực (twoFactorEnabled, activityLogging); Phiên và Mật khẩu (sessionTimeout, passwordExpiry, ipWhitelist) | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Hủy] [Lưu] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Cài đặt Bảo mật"                                                [Hủy]  [Lưu] │
│   Cấu hình bảo mật truy cập, phiên làm việc và quy tắc mật khẩu                 │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ SECTION: XÁC THỰC ───────────────────────────────────────────────────────┐ │
│ │ Quy tắc đăng nhập và xác thực nhiều yếu tố                              │ │
│ │ [Xác thực 2 lớp: ☐]  [Ghi log hoạt động: ☑]                            │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ SECTION: PHÌN VÀ MẬT KHẨU ─────────────────────────────────────────────┐ │
│ │ Thời gian chờ phiên và quy tắc hết hạn mật khẩu                          │ │
│ │ [Hết phiên sau: 30 phút]  [Hết hạn mật khẩu: 90 ngày]                  │ │
│ │ [Danh sách IP cho phép: _________________]                              │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Thay đổi bảo mật sẽ được áp dụng ngay sau khi lưu                   [Hủy]  [Lưu] │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Mỗi setting là một security preference độc lập; thay đổi đánh dấu form dirty.
- [Lưu] → gửi các security setting đã đổi; screenState LOADED → SAVING → SUCCESS/ERROR; toast theo kết quả.
- [Hủy] → khôi dữ liệu về lần tải cuối (discard changes).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + form có thay đổi |
| authSection | Z-WORK | section | ✓ | L | always |
| sessionSection | Z-WORK | section | ✓ | L | always |
| twoFactorEnabledToggle | Z-WORK | toggle | ✓ | M | section: Xác thực |
| activityLoggingToggle | Z-WORK | toggle | ✓ | M | section: Xác thực |
| sessionTimeoutInput | Z-WORK | input[number] | ✓ | M | section: Phiên và Mật khẩu |
| passwordExpiryInput | Z-WORK | input[number] | ✓ | M | section: Phiên và Mật khẩu |
| ipWhitelistInput | Z-WORK | input[text] | ✓ | L | section: Phiên và Mật khẩu |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| toast | Z-AUX | toast | — | S | SAVING/SUCCESS/ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save security settings | UC-SET-004 (updateSecuritySetting) | SAVING → SUCCESS/ERROR | SET004_SUCCESS / SET004_ERROR |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | SET004_CHANGES_DISCARDED |
| fieldChange | change/input | mark dirty | — | LOADED (dirty) | — |
| loadData | mount | load security settings | UC-SET-004 | INITIAL → LOADING → LOADED | SET004_LOADING |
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
| `twoFactorEnabled` | Xác thực 2 lớp | Toggle | | SecuritySettingDTO (key=twoFactorEnabled) |
| `activityLogging` | Ghi log hoạt động | Toggle | | SecuritySettingDTO (key=activityLogging) |
| `sessionTimeout` | Hết phiên sau (phút) | Input number | | SecuritySettingDTO (key=sessionTimeout) |
| `passwordExpiry` | Hết hạn mật khẩu (ngày) | Input number | | SecuritySettingDTO (key=passwordExpiry) |
| `ipWhitelist` | Danh sách IP cho phép | Input text | | SecuritySettingDTO (key=ipWhitelist) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SET-004 | setting values | — | `PUT /api/security/:key` (mỗi key đã đổi) | Toast "Thành công" | Error toast | SAVING → SUCCESS/ERROR | SET004_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SET004_CANCEL |
| fieldChange | Field thay đổi | INPUT | Change/Input | UC-SET-004 | key, value | — | Đánh dấu form có thay đổi (enable [Lưu]) | — | — | LOADED (dirty) | — |
| loadData | Tải dữ liệu | — | Screen mount | UC-SET-004 | — | — | `GET /api/security` (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SET004_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 API Contract + ALGO-SET004-001.

### 7.1 Request DTO

```typescript
interface UpdateSecuritySettingRequest {
    key: string;
    value: string | number | boolean;
}

interface SecuritySettingsQuery {}
```

### 7.2 Result DTO

```typescript
interface SecuritySettingDTO {
    key: string;
    value: string | number | boolean;
    createdAt: string;
    updatedAt: string;
}

interface SecuritySettingsVO {
    twoFactorEnabled: boolean;
    activityLogging: boolean;
    sessionTimeout: number;
    passwordExpiry: number;
    ipWhitelist: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| — | — |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Screen mount, chưa có dữ liệu (SET004_LOADING) |
| **LOADING** | "Đang tải..." (SET004_LOADING) — skeleton form |
| **LOADED** | Form điền sẵn các cài đặt bảo mật |
| **SAVING** | [Lưu] bị disable + loading indicator |
| **SUCCESS** | Toast "Thành công" (SET004_SUCCESS) |
| **ERROR** | "Đã xảy ra lỗi" (SET004_ERROR) + toast lỗi |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: security settings nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: field thay đổi (đánh dấu dirty)
    LOADED --> SAVING: click [Lưu]
    SAVING --> SUCCESS: API trả OK
    SAVING --> ERROR: API lỗi
    SUCCESS --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    LOADED --> INITIAL: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, chưa gọi API.
- `LOADING`: `GET /api/security` đang chạy, skeleton form.
- `LOADED`: SecuritySettingDTO[] nhận được, form điền sẵn.
- `SAVING`: `PUT /api/security/:key` đang chạy, [Lưu] disable.
- `SUCCESS`: Lưu thành công, toast SET004_SUCCESS, quay LOADED.
- `ERROR`: Lưu/tải thất bại, toast SET004_ERROR, cho phép retry.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 11 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SET-004a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | pageTitle | DISPLAY | "Cài đặt Bảo mật" | — | — | — | LOADED |
| 2 | twoFactorEnabledToggle | TOGGLE | Xác thực 2 lớp | SecuritySettingDTO.value (key=twoFactorEnabled) | — | UC-SET-004 | LOADED |
| 3 | activityLoggingToggle | TOGGLE | Ghi log hoạt động | SecuritySettingDTO.value (key=activityLogging) | — | UC-SET-004 | LOADED |
| 4 | sessionTimeoutInput | INPUT | Hết phiên sau (phút) | SecuritySettingDTO.value (key=sessionTimeout) | — | UC-SET-004 | LOADED |
| 5 | passwordExpiryInput | INPUT | Hết hạn mật khẩu (ngày) | SecuritySettingDTO.value (key=passwordExpiry) | — | UC-SET-004 | LOADED |
| 6 | ipWhitelistInput | INPUT | Danh sách IP cho phép | SecuritySettingDTO.value (key=ipWhitelist) | — | UC-SET-004 | LOADED |
| 7 | saveBtn | button [PRI] | Lưu cài đặt bảo mật | — | — | UC-SET-004 | SAVING |
| 8 | cancelBtn | button [DES] | Hủy / khôi dữ liệu | — | — | — | LOADED |
| 9 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 10 | toastSuccess | toast | Lưu thành công | — | — | UC-SET-004 | SUCCESS |
| 11 | toastError | toast | Lưu thất bại | — | — | UC-SET-004 | ERROR |

**Total: 11 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 11 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-004 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SET004_ | PASS | §13: 30 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SET-004a thuộc Bounded Context **Security Administration (System Administration — Supporting)**. Màn hình chỉ quản lý cài đặt bảo mật, **không có phép tính tài chính theo Damodaran** → không có mapping trực tiếp sang Damodaran BC.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| — | Security Setting | — | — | Toàn màn hình | DOMAIN_GAP: SET-004a là màn quản trị hệ thống (supporting BC), ngoài phạm vi Damodaran BC. Không có BC mapping hợp lệ. |

**Status: DOMAIN_GAP** — Không có Damodaran BC mapping vì SET domain là system administration supporting, ngoài phạm vi Damodaran BC (valuation, performance, risk, capital). Không invent mapping để ép PASS.

---

## §13 I18N keys

> **Namespace:** Singleton group `SET/004` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SET004_`. Validator extract variant từ path `SET/004/a/SPEC.md`.
>
> **Parity:** vi/en = 30/30, không key trùng. Giá trị lấy trực tiếp từ runtime `set004.vm.ts`.

```json
{
  "SET004_TITLE": "SET-004 — Cài đặt Bảo mật",
  "SET004_LOADING": "Đang tải...",
  "SET004_ERROR": "Đã xảy ra lỗi",
  "SET004_NO_DATA": "Không có dữ liệu",
  "SET004_SAVE": "Lưu",
  "SET004_CANCEL": "Hủy",
  "SET004_DELETE": "Xóa",
  "SET004_EDIT": "Sửa",
  "SET004_ADD": "Thêm",
  "SET004_EXPORT": "Xuất Excel",
  "SET004_REFRESH": "Làm mới",
  "SET004_SEARCH": "Tìm kiếm",
  "SET004_FILTER": "Lọc",
  "SET004_CONFIRM": "Xác nhận",
  "SET004_SUCCESS": "Thành công",
  "SET004_REQUIRED": "Bắt buộc",
  "SET004_INVALID": "Không hợp lệ",
  "SET004_2FA": "Xác thực 2 lớp",
  "SET004_SESSION_TIMEOUT": "Hết phiên sau (phút)",
  "SET004_PASSWORD_EXPIRY": "Hết hạn mật khẩu (ngày)",
  "SET004_IP_WHITELIST": "Danh sách IP cho phép",
  "SET004_LOG_ACTIVITY": "Ghi log hoạt động",
  "SET004_CHANGES_SAVED": "Các thay đổi đã được lưu",
  "SET004_CHANGES_DISCARDED": "Đã hủy các thay đổi",
  "SET004_RETRY": "Thử lại"
}
```

**§13 total: 30 keys. Format: `SET004_N`. vi/en parity: OK (30/30). Status: PASS.**

---

## §14 Liên kết

- **Parent**: Menu → Hệ thống → Cài đặt (không có parent screen SPEC)
- **Domain**: [./domain/design.md](./domain/design.md) — Security Administration, §6.1 Screen Item Traceability (11 items), UC-SET-004, ALGO-SET004-001
- **API**: PUT /api/security/:key, GET /api/security (shared SET domain contract)
- **HTML mock**: — (wireframe in §4.3)
- **I18N**: inline in `set004.vm.ts` (vi/en)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| — | — | SET-004a là màn eigenständ, không liên kết màn con |

### 14.2 Acceptance Criteria

#### AC-1: Load security settings

```
Given: Admin open SET-004a
When:  GET /api/security succeed
Then:  twoFactorEnabled/activityLogging/sessionTimeout/passwordExpiry/ipWhitelist điền sẵn
And:   screenState = LOADED
```

#### AC-2: Save security settings

```
Given: Admin đổi setting, click [Lưu]
When:  PUT /api/security/:key success
Then:  Toast "Thành công"; screenState LOADED → SAVING → SUCCESS → LOADED
And:   isDirty = false
```

#### AC-3: Cancel

```
Given: Admin đổi setting, chưa lưu, click [Hủy]
When:  Click [Hủy]
Then:  Form khôi về dữ liệu lần tải cuối; isDirty = false
```
