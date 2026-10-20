# SYS-107 — Ngôn ngữ & định dạng (Locale & Formatting)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (Settings)                           |
| **Parent**      | SYS-101                                  |
| **Menu**        | Cài đặt → Ngôn ngữ & định dạng           |
| **Persona chính** | Quản trị viên (QTV)                   |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, MVP-locked fields + currency dropdown) |
| **Bounded Context** | Settings (Supporting — Generic)      |
| **Damodaran BC** | BC-1 (System Setup)                    |

---

## §1 Mục đích

Locale VN cố định: tiếng Việt, ngày `dd/MM/yyyy`, tiền `#.### ₫`. MVP lock EN/other locales. Affect tất cả display + PDF export + SYS-101 DN name. Chỉ `defaultCurrency` (VND/USD)Editable trong MVP.

## §2 User story

> Là **QTV**, tôi muốn **xác nhận định dạng tiền và ngày chuẩn VN**, để **mọi báo cáo nhất quán**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập) với quyền QTV.
- Truy cập từ SYS-101 (Menu → Ngôn ngữ & format) hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/settings/locale` → SYS-107 |
| **Ngữ cảnh** | Parent = SYS-101 (Settings Hub); GLOBAL — ảnh hưởng toàn màn hình |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Menu → Ngôn ngữ & format | SYS-107 | `router.push('/settings/locale')` |
| Deep-link | `/settings/locale` | SYS-107 | `router.push('/settings/locale')` |
| SYS-107 | Click [Lưu] | — | `PUT /settings/sys/locale` + broadcast (UC-SYS107-002) |
| SYS-107 | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD ([Lưu]/[Hủy]), Z-WORK (section 1: định dạng cố định MVP-locked readonly + lock icon; section 2: đơn vị tiền mặc định dropdown VND/USD), Z-ACTION (hint + [Lưu]/[Hủy]).

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa [Lưu]/[Hủy]; Z-WORK chứa 2 section (định dạng cố định readonly với lock icon; đơn vị tiền mặc định dropdown); Z-ACTION chứa hint + [Lưu]/[Hủy].

**Phù hợp vì:** Task = xác nhận định dạng VN (readonly, locked) + chọn đơn vị tiền mặc định (editable) → form 2 section trong Z-WORK, Z-CMD cố định [Lưu]/[Hủy] áp dụng toàn bộ form. Thay đổi currency broadcast toàn màn hình (GLOBAL).

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Section 1: định dạng cố định (ngôn ngữ Tiếng Việt, ngày dd/MM/yyyy, tiền #.### ₫ — readonly + lock icon); Section 2: đơn vị tiền mặc định dropdown (VND/USD) | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Ngôn ngữ & định dạng"                                               [Lưu]  [Hủy] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ ĐỊNH DẠNG CỐ ĐỊNH (MVP lock) ──────────────────────────────────────────┐ │
│ │ Ngôn ngữ:       Tiếng Việt 🔒 (readonly — BR-SYS107-01)                │ │
│ │ Định dạng ngày: dd/MM/yyyy 🔒 (readonly — BR-SYS107-02)               │ │
│ │ Định dạng tiền: #.### ₫ 🔒 (readonly — BR-SYS107-03)                  │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ ĐƠN VỊ TIỀN MẶC ĐỊNH ─────────────────────────────────────────────────┐ │
│ │ Đơn vị tiền mặc định: [VND ▼]   (₫ Việt Nam Đồng · $ Đô la Mỹ)        │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Thay đổi đơn vị tiền áp dụng toàn màn hình + PDF export + SYS-101 DN name   │
│                                                       [Lưu]  [Hủy]             │
│                          ✓ Đã lưu cài đặt ngôn ngữ — đã đồng bộ toàn màn hình (SAVED) │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
*🔒 = MVP lock indicator (BR-SYS107-01/02/03)*
```

**Behavior annotations:**
- Ngôn ngữ/ngày/tiền định dạng là readonly, MVP-locked (BR-SYS107-01/02/03), không thể chỉnh sửa.
- Chỉ `defaultCurrency` dropdown (VND/USD) editable; thay đổi đánh dấu form dirty → enable [Lưu].
- [Lưu] → `PUT /settings/sys/locale { defaultCurrency }` + broadcast GlobalLocaleChanged đến tất cả màn hình; screenState LOADED → SAVING → SAVED/ERROR.
- [Hủy] → khôi dữ liệu về lần tải cuối.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + form có thay đổi |
| fixedFormatSection | Z-WORK | section | ✓ | L | always |
| languageValue | Z-WORK | display | ✓ | S | readonly (MVP locked) |
| dateFormatValue | Z-WORK | display | ✓ | S | readonly (MVP locked) |
| currencyFormatValue | Z-WORK | display | ✓ | S | readonly (MVP locked) |
| lockIcon | Z-WORK | status | ✓ | S | MVP lock indicator |
| currencySection | Z-WORK | section | ✓ | L | always |
| defaultCurrencyDropdown | Z-WORK | select | ✓ | M | section: Đơn vị tiền mặc định |
| currencyVNDIcon | Z-WORK | display | — | S | khi defaultCurrency='VND' |
| currencyUSDLabel | Z-WORK | display | — | S | khi defaultCurrency='USD' |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedIndicator | Z-AUX | feedback | — | S | SAVED |
| broadcastIndicator | Z-AUX | feedback | — | S | SAVED (đã broadcast) |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save locale settings | UC-SYS107-002 (saveLocaleSettings) | SAVING → SAVED/ERROR | SYS107_SAVED / SYS107_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | SYS107_CHANGES_DISCARDED |
| defaultCurrencyDropdown | change | mark dirty | UC-SYS107-002 | LOADED (dirty) | — |
| loadData | mount | load locale settings | UC-SYS107-001 | INITIAL → LOADING → LOADED | SYS107_LOADING |
| broadcast | after save | GlobalLocaleChanged to all screens | UC-SYS107-005 | SAVED | SYS107_BROADCAST |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `languageValue` | Ngôn ngữ | Display (readonly) | | LocaleSettingsDTO.language='vi-VN' (MVP locked) |
| `dateFormatValue` | Định dạng ngày | Display (readonly) | | LocaleSettingsDTO.dateFormat='dd/MM/yyyy' (MVP locked) |
| `currencyFormatValue` | Định dạng tiền | Display (readonly) | | LocaleSettingsDTO.currencyFormat='#.### ₫' (MVP locked) |
| `defaultCurrencyDropdown` | Đơn vị tiền mặc định | Select | | LocaleSettingsDTO.defaultCurrency (VND/USD) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SYS107-002 | defaultCurrency | BR-SYS107-04 (chỉ defaultCurrency editable) | `PUT /settings/sys/locale` + broadcast GlobalLocaleChanged | Toast "Đã lưu" | Error toast | SAVING → SAVED/ERROR | SYS107_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SYS107_CANCEL |
| dropdownChange | Chọn đơn vị tiền | INPUT | Change dropdown | UC-SYS107-002 | currency | BR-SYS107-04 | Đánh dấu form dirty (enable [Lưu]) | — | — | LOADED (dirty) | SYS107_DEFAULT_CURRENCY |
| loadData | Tải dữ liệu | — | Screen mount | UC-SYS107-001 | — | — | `GET /settings/sys/locale` (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SYS107_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §3/§4/§5 VOs + LocaleSettings AR + §8 Domain Service + ALGO-SYS107-001/002.

### 7.1 Request DTO

```typescript
interface UpdateLocaleSettingsRequest {
    defaultCurrency: 'VND' | 'USD';
}

interface LocaleSettingsQuery {}
```

### 7.2 Result DTO

```typescript
interface LocaleSettingsDTO {
    configId: string;
    language: 'vi-VN';
    dateFormat: 'dd/MM/yyyy';
    currencyFormat: '#.### ₫';
    defaultCurrency: 'VND' | 'USD';
    updatedAt: string;
    updatedBy: string;
}

interface LocaleSettingsVO {
    language: 'vi-VN';
    dateFormat: 'dd/MM/yyyy';
    currencyFormat: '#.### ₫';
    defaultCurrency: 'VND' | 'USD';
    updatedAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `CurrencyVO` | `VND`, `USD` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Trang tải, cài đặt chưa được fetch |
| **LOADING** | "Đang tải..." — đang lấy locale settings |
| **LOADED** | Form hiển thị định dạng cố định (readonly) + dropdown đơn vị tiền |
| **DIRTY** | User thay đổi đơn vị tiền, [Lưu] enable |
| **SAVING** | [Lưu] disable + loading indicator |
| **SAVED** | "Đã lưu cài đặt ngôn ngữ — đã đồng bộ toàn màn hình" (SYS107_SAVED), quay LOADED |
| **ERROR** | "Đã xảy ra lỗi khi lưu — [Thử lại]" (SYS107_ERROR_RETRY) |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: locale settings nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: dropdown thay đổi (đánh dấu dirty)
    LOADED --> DIRTY: dropdown thay đổi
    DIRTY --> SAVING: click [Lưu]
    SAVING --> SAVED: API trả OK + broadcast gửi
    SAVING --> ERROR: API lỗi
    SAVED --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    DIRTY --> LOADED: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page loaded, settings not yet fetched.
- `LOADING`: GET settings in-flight.
- `LOADED`: Form displayed (MVP: mostly read-only).
- `DIRTY`: User changed currency, save available.
- `SAVING`: PUT settings in-flight.
- `SAVED`: Save confirmed + broadcast sent.
- `ERROR`: Save or load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 19 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SYS-107a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | DISPLAY | Page title - Ngôn ngữ & Định dạng | — | — | Static | LOADED |
| 2 | languageLabel | DISPLAY | Ngôn ngữ | LocaleSettingsDTO.language | — | LOADED | — (MVP locked) |
| 3 | languageValue | DISPLAY | "Tiếng Việt" | LocaleSettingsDTO.language='vi-VN' | — | LOADED | — (MVP readonly) |
| 4 | languageLock | STATUS | MVP lock indicator | — | — | LOADED | — (lock icon) |
| 5 | dateFormatLabel | DISPLAY | Định dạng ngày | LocaleSettingsDTO.dateFormat | — | LOADED | — (MVP locked) |
| 6 | dateFormatValue | DISPLAY | "dd/MM/yyyy" | LocaleSettingsDTO.dateFormat='dd/MM/yyyy' | — | LOADED | — (MVP readonly) |
| 7 | dateFormatLock | STATUS | MVP lock indicator | — | — | LOADED | — (lock icon) |
| 8 | currencyFormatLabel | DISPLAY | Định dạng tiền | LocaleSettingsDTO.currencyFormat | — | LOADED | — (MVP locked) |
| 9 | currencyFormatValue | DISPLAY | "#.### ₫" | LocaleSettingsDTO.currencyFormat='#.### ₫' | — | LOADED | — (MVP readonly) |
| 10 | currencyFormatLock | STATUS | MVP lock indicator | — | — | LOADED | — (lock icon) |
| 11 | defaultCurrencyDropdown | SELECT | Đơn vị tiền mặc định | LocaleSettingsDTO.defaultCurrency | UC-SYS107-002 | LOADED | Change → dirty |
| 12 | currencyVNDIcon | DISPLAY | ₫ indicator | defaultCurrency='VND' | UC-SYS107-002 | LOADED | — |
| 13 | currencyUSDLabel | DISPLAY | $ indicator | defaultCurrency='USD' | UC-SYS107-002 | LOADED | — |
| 14 | saveBtn | COMMAND | SaveLocaleSettings command — lưu | — | UC-SYS107-002 | DIRTY | Click → save + broadcast |
| 15 | cancelBtn | COMMAND | DiscardChanges command — hủy | — | UC-SYS107-002 | DIRTY | Click → discard |
| 16 | loadingState | FEEDBACK | Loading skeleton | — | UC-SYS107-001 | LOADING | — |
| 17 | savedIndicator | FEEDBACK | Saved confirmation | — | UC-SYS107-002 | SAVED | — |
| 18 | broadcastIndicator | FEEDBACK | Đã gửi đến tất cả màn | — | UC-SYS107-002 | SAVED | — |
| 19 | errorState | FEEDBACK | Lỗi lưu/tải | — | UC-SYS107-002 | ERROR | — + retry |

**Total: 19 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 19 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SYS107-001/002 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SYS107_ | PASS | §13: 18 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SYS-107 thuộc Bounded Context **Settings (Supporting — Generic)**, sub-domain **Locale & Formatting Configuration**, mapping **BC-1 (System Setup)**.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-1 (System Setup) | Language (vi-VN MVP lock) | — | domain/design.md §3, §6.1 | languageValue (#3), languageLock (#4) | Ngôn ngữ hiển thị, MVP locked |
| BC-1 (System Setup) | Date format (dd/MM/yyyy MVP lock) | — | domain/design.md §3, §6.1 | dateFormatValue (#6), dateFormatLock (#7) | Định dạng ngày, MVP locked |
| BC-1 (System Setup) | Currency format (#.### ₫ MVP lock) | — | domain/design.md §3, §6.1 | currencyFormatValue (#9), currencyFormatLock (#10) | Định dạng tiền, MVP locked |
| Internal policy | Default currency editable (VND/USD) | BR-SYS107-04 | domain/design.md §6 | defaultCurrencyDropdown (#11) | Chỉ defaultCurrency editable trong MVP |
| Internal policy | Locale change broadcast | BR-SYS107-05/06/07 | domain/design.md §6 | saveBtn (#14) | Thay đổi locale → broadcast toàn màn hình + PDF export + SYS-101 DN name |

**Status: PASS** — BC-1 (System Setup) mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Singleton group `SYS/107` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SYS107_`. Validator extract variant từ path `SYS/107/a/SPEC.md`.
>
> **Parity:** vi/en = 18/18, không key trùng.

```json
{
  "SYS107_TITLE": "SYS-107 — Ngôn ngữ & định dạng",
  "SYS107_LOADING": "Đang tải...",
  "SYS107_ERROR": "Đã xảy ra lỗi",
  "SYS107_NO_DATA": "Không có dữ liệu",
  "SYS107_SAVE": "Lưu",
  "SYS107_CANCEL": "Hủy",
  "SYS107_LANGUAGE": "Ngôn ngữ",
  "SYS107_DATE_FORMAT": "Định dạng ngày",
  "SYS107_CURRENCY_FORMAT": "Định dạng tiền",
  "SYS107_DEFAULT_CURRENCY": "Đơn vị tiền mặc định",
  "SYS107_CURRENCY_VND": "VND — Việt Nam Đồng",
  "SYS107_CURRENCY_USD": "USD — Đô la Mỹ",
  "SYS107_MVP_LOCK": "MVP khóa — không thể chỉnh sửa",
  "SYS107_SAVED": "Đã lưu cài đặt ngôn ngữ — đã đồng bộ toàn màn hình",
  "SYS107_ERROR_RETRY": "Đã xảy ra lỗi khi lưu. [Thử lại]",
  "SYS107_BROADCAST": "Đã đồng bộ định dạng locale đến tất cả màn hình",
  "SYS107_CHANGES_SAVED": "Các thay đổi đã được lưu",
  "SYS107_CHANGES_DISCARDED": "Đã hủy các thay đổi",
  "SYS107_RETRY": "Thử lại"
}
```

**§13 total: 18 keys. Format: `SYS107_N`. vi/en parity: OK (18/18). Status: PASS.**

---

## §14 Liên kết

- **Parent**: [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings**: [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền màn hình · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-106](../106/a/SPEC.md) — Locale Settings Data
- **Domain**: [./domain/design.md](./domain/design.md) — Settings BC, §6.1 Screen Item Traceability (19 items), UC-SYS107-001/002, ALGO-SYS107-001..005
- **Entity**: [./entity/design.md](./entity/design.md)
- **API**: GET /settings/sys/locale, PUT /settings/sys/locale
- **Consumer**: Tất cả màn hình (display + PDF export + SYS-101 DN name) — dùng `defaultCurrency` và định dạng locale. **Link pending:** các màn insight chưa có SPEC canonical.

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| All screens | Downstream consumer | Locale + currency format áp dụng toàn bộ display + PDF export + SYS-101 DN name |

### 14.2 Acceptance Criteria

#### AC-1: Load locale settings

```
Given: QTV open SYS-107
When:  GET /settings/sys/locale succeed
Then:  Form hiển thị Tiếng Việt / dd/MM/yyyy / #.### ₫ (readonly, lock); dropdown đơn vị tiền điền sẵn
And:   screenState = LOADED
```

#### AC-2: Save default currency + broadcast

```
Given: User đổi đơn vị tiền, click [Lưu]
When:  PUT /settings/sys/locale success
Then:  Toast "Đã lưu cài đặt ngôn ngữ — đã đồng bộ toàn màn hình"; broadcast GlobalLocaleChanged gửi đến tất cả màn hình
And:   screenState LOADED → SAVING → SAVED → LOADED; isDirty = false
```

#### AC-3: MVP lock (read-only fields)

```
Given: Ngôn ngữ / định dạng ngày / định dạng tiền
When:  User cố chỉnh sửa
Then:  Trường readonly, không cho edit (BR-SYS107-01/02/03)
```
