# SYS-106 — Cài đặt Ngôn ngữ & Địa phương (Locale Settings)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (Settings)                           |
| **Parent**      | SYS-101                                  |
| **Menu**        | Cài đặt → Ngôn ngữ & địa phương          |
| **Persona chính** | Quản trị viên (QTV)                   |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, 4 sections + live preview) |
| **Bounded Context** | SYS (System Configuration — Locale Data) |
| **Damodaran BC** | BC-1 (System Setup)                    |

---

## §1 Mục đích

Quản lý dữ liệu locale (định dạng ngày, số, tiền tệ) từ file JSON. MVP lock ngôn ngữ về vi-VN, chỉ cho phép chỉnh định dạng hiển thị và ký hiệu tiền tệ. Thay đổi locale broadcast cache invalidation đến tất cả session.

## §2 User story

> Là **QTV**, tôi muốn **tải và chỉnh sửa dữ liệu locale từ file JSON**, để **thay đổi định dạng ngày/tháng/số trên toàn ứng dụng**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực (đã đăng nhập) với quyền QTV.
- Truy cập từ SYS-101 (Menu → Locale Data) hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/settings/locale-data` → SYS-106 |
| **Ngữ cảnh** | Parent = SYS-101 (Settings Hub) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Menu → Locale Data | SYS-106 | `router.push('/settings/locale-data')` |
| Deep-link | `/settings/locale-data` | SYS-106 | `router.push('/settings/locale-data')` |
| SYS-106 | Click [Lưu] | — | `PUT /settings/sys/locale-data` + cache invalidation (UC-SYS-106-002) |
| SYS-106 | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |
| SYS-106 | Toggle [Kích hoạt/Vô hiệu hóa] | — | `setActiveLocale(localeId)` (UC-SYS-106-005) |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD ([Lưu]/[Hủy]), Z-WORK (4 sections: Locale identity / Date format / Number format / Currency format + live preview panel), Z-ACTION (hint + [Lưu]/[Hủy]).

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa [Lưu]/[Hủy]; Z-WORK chứa 4 section (locale identity, date format, number format, currency format) + preview panel live-computed; Z-ACTION chứa hint + [Lưu]/[Hủy].

**Phù hợp vì:** Task = chỉnh sửa locale định dạng qua 4 section có preview trực tiếp → sections stacked trong Z-WORK, preview panel live-computed, Z-CMD cố định [Lưu]/[Hủy].

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Section 1: locale identity (code dropdown + language/country readonly + active toggle); Section 2: date format (pattern + example); Section 3: number format (decimal/thousand separators + example); Section 4: currency format (symbol, position, decimal places + example); Preview panel (live) | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Cài đặt Ngôn ngữ & Địa phương"                                    [Lưu]  [Hủy] │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ LOCALE IDENTITY ─────────────────────────────────────────────────────────┐ │
│ │ Mã địa phương: [vi-VN ▼]   [⟷ Kích hoạt] toggle                         │ │
│ │ vi-VN = active locale (dùng bởi ứng dụng). Ngôn ngữ: vi · Quốc gia: VN   │ │
│ │ [Tải từ file] → Load locale JSON từ /locales/{localeId}.json            │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ ĐỊNH DẠNG NGÀY ──────────────────────────────────────────────────────────┐ │
│ │ Pattern: [dd/MM/yyyy ▼]         Ví dụ: 06/10/2026                      │ │
│ │   Các pattern hợp lệ: dd/MM/yyyy, MM/dd/yyyy, yyyy-MM-dd                │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ ĐỊNH DẠNG SỐ ────────────────────────────────────────────────────────────┐ │
│ │ Dấu thập phân: [,] ▼      Dấu phân nghìn: [.] ▼                        │ │
│ │ Ví dụ: 1.234.567                                                       │ │
│ │ ⚠ Dấu thập phân và dấu phân nghìn phải khác nhau                      │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ ĐỊNH DẠNG TIỀN TỆ ───────────────────────────────────────────────────────┐ │
│ │ Ký hiệu: [₫____] (ISO 4217: VND/USD/EUR)   Vị trí: [Trước ▼]            │ │
│ │ Số thập phân: [0 ▼]                                                    │ │
│ │ Ví dụ tiền tệ: ₫1.234.567                                              │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ XEM TRƯỚC (live) ────────────────────────────────────────────────────────┐ │
│ │ Số:      1.234.567                                                       │ │
│ │ Ngày:    06/10/2026                                                      │ │
│ │ Tiền:    ₫1.234.567                                                      │ │
│ │ Preview cập nhật trực tiếp khi trường nào thay đổi                       │ │
│ └───────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Dữ liệu locale áp dụng toàn ứng dụng; lưu sẽ invalidate cache toàn session   │
│                                                     [Lưu]  [Hủy]               │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Mã địa phương dropdown thay đổi → tải locale JSON mới từ `/locales/{localeId}.json` (ALGO-SYS-106-001).
- Toggle kích hoạt/vô hiệu hóa locale (BR-SYS-106-05/11; vi-VN default không thể vô hiệu hóa).
- Thay đổi định dạng đánh dấu form dirty → enable [Lưu].
- [Lưu] → validate (ALGO-SYS-106-002) → `PUT /settings/sys/locale-data` → refreshLocaleCache (cache invalidation tất cả session); screenState EDITING → SAVED → LOADED.
- [Hủy] → discard → LOADED.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + form có thay đổi |
| localeIdentitySection | Z-WORK | section | ✓ | L | always |
| localeCodeDropdown | Z-WORK | select | ✓ | M | section: Locale identity |
| languageDisplay | Z-WORK | display | ✓ | S | readonly |
| countryDisplay | Z-WORK | display | ✓ | S | readonly |
| activeToggle | Z-WORK | toggle | ✓ | S | kích hoạt/vô hiệu hóa |
| dateFormatSection | Z-WORK | section | ✓ | L | always |
| dateFormatDropdown | Z-WORK | select | ✓ | M | section: Date format |
| dateExampleDisplay | Z-WORK | display | ✓ | S | computed |
| numberFormatSection | Z-WORK | section | ✓ | L | always |
| decimalSepDropdown | Z-WORK | select | ✓ | M | section: Number format |
| thousandSepDropdown | Z-WORK | select | ✓ | M | section: Number format |
| numberExampleDisplay | Z-WORK | display | ✓ | S | computed |
| currencyFormatSection | Z-WORK | section | ✓ | L | always |
| currencySymbolInput | Z-WORK | input | ✓ | M | section: Currency format |
| symbolPositionDropdown | Z-WORK | select | ✓ | M | section: Currency format |
| decimalPlacesDropdown | Z-WORK | select | ✓ | M | section: Currency format |
| currencyExampleDisplay | Z-WORK | display | ✓ | S | computed |
| previewPanel | Z-WORK | panel | ✓ | L | live computed |
| actionHint | Z-ACTION | hint | — | S | always |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save locale config | UC-SYS-106-002 (saveLocaleData) | EDITING → SAVED → LOADED | SYS106_SAVED / SYS106_ERROR |
| cancelBtn | click | discard changes | — | EDITING → LOADED | SYS106_CHANGES_DISCARDED |
| localeCodeDropdown | change | reload locale JSON | ALGO-SYS-106-001 | LOADED | — |
| activeToggle | click | set active locale | UC-SYS-106-005 (setActiveLocale) | LOADED | — |
| dateFormatDropdown / decimalSepDropdown / ... | change | mark dirty + recompute preview | ALGO-SYS-106-002 | LOADED (dirty) | — |
| loadData | mount | load locale data | UC-SYS-106-001 (loadLocaleData) | INITIAL → LOADING → LOADED | SYS106_LOADING |
| preview recompute | field change | previewLocaleOutput() | domain §8 (pure function) | LOADED | — |
| toast → dismiss | timeout | hide toast | — | LOADED | — |

---

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|:--:|-----------------|
| `localeCodeDropdown` | Mã địa phương | Select | | LocaleDataDTO.localeId (ISO 639-1 + ISO 3166-1) |
| `languageDisplay` | Ngôn ngữ | Display (readonly) | | LocaleDataDTO.language |
| `countryDisplay` | Quốc gia | Display (readonly) | | LocaleDataDTO.country |
| `activeToggle` | Kích hoạt | Toggle | | LocaleSetting.isActive |
| `dateFormatDropdown` | Định dạng ngày | Select | | LocaleDataDTO.dateFormat.pattern |
| `dateExampleDisplay` | Ví dụ ngày | Display | | computed via previewLocaleOutput |
| `decimalSepDropdown` | Dấu thập phân | Select | | LocaleDataDTO.decimalSeparator |
| `thousandSepDropdown` | Dấu phân nghìn | Select | | LocaleDataDTO.thousandSeparator |
| `numberExampleDisplay` | Ví dụ số | Display | | computed via previewLocaleOutput |
| `currencySymbolInput` | Ký hiệu tiền tệ | Input | | LocaleDataDTO.currencyFormat.symbol |
| `symbolPositionDropdown` | Vị trí ký hiệu | Select | | LocaleDataDTO.currencyFormat.symbolPosition |
| `decimalPlacesDropdown` | Số thập phân | Select | | LocaleDataDTO.currencyFormat.decimalPlaces |
| `currencyExampleDisplay` | Ví dụ tiền tệ | Display | | computed via previewLocaleOutput |
| `previewPanel` | Xem trước | Panel | | previewLocaleOutput(locale, sampleNumber, sampleDate) |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SYS-106-002 | locale config | ALGO-SYS-106-002 (validate) + BR-SYS-106-01/02/03/04/07/08/09/14 | `PUT /settings/sys/locale-data` + refreshLocaleCache | Toast "Đã lưu" | Error toast | EDITING → SAVED → LOADED | SYS106_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | DiscardChanges → LOADED | LOADED | — | LOADED | SYS106_CANCEL |
| activeToggle | Kích hoạt/Vô hiệu hóa | TOGGLE | Click toggle | UC-SYS-106-005 | localeId | BR-SYS-106-05/11 (ít nhất 1 active; vi-VN default không tắt) | setActiveLocale(localeId) | LOADED | — | LOADED | SYS106_ACTIVE |
| localeCodeDropdown | Chọn locale | INPUT | Change dropdown | UC-SYS-106-001 | localeId | BR-SYS-106-01 (ISO code format) | loadLocaleData(localeId) → reload JSON | LOADED | ERROR | LOADING → LOADED/ERROR | SYS106_LOCALE_CODE |
| loadData | Tải dữ liệu | — | Screen mount | UC-SYS-106-001 | — | — | `GET /settings/sys/locale-data` (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SYS106_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §3/§4/§5 VOs + LocaleSetting AR + §8 TypeScript signatures + ALGO-SYS-106-001/002.

### 7.1 Request DTO

```typescript
interface UpdateLocaleDataRequest {
    localeId: string;
    dateFormat: { pattern: string };
    decimalSeparator: string;
    thousandSeparator: string;
    currencyFormat: {
        symbol: string;
        symbolPosition: 'before' | 'after';
        decimalPlaces: number;
    };
    isActive?: boolean;
}

interface LocaleDataQuery {}
```

### 7.2 Result DTO

```typescript
interface LocaleDataDTO {
    localeId: string;
    localeName: string;
    language: string;      // ISO 639-1
    country: string;       // ISO 3166-1 alpha-2
    dateFormat: { pattern: string; locale: string };
    decimalSeparator: string;
    thousandSeparator: string;
    currencyFormat: {
        symbol: string;
        symbolPosition: 'before' | 'after';
        decimalPlaces: number;
    };
    isActive: boolean;
    updatedAt: string;
}

interface LocaleSetting {
    localeId: string;
    localeName: string;
    language: string;
    country: string;
    dateFormat: any;
    currencyFormat: any;
    decimalSeparator: string;
    thousandSeparator: string;
    isActive: boolean;
    loadedAt: string;
    updatedAt: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `SymbolPosition` | `before`, `after` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Trang tải, locale data chưa được fetch |
| **LOADING** | "Đang tải..." — đang load locale JSON |
| **LOADED** | Form hiển thị locale identity + 4 section định dạng + preview |
| **EDITING** | User thay đổi ít nhất 1 trường, [Lưu] enable |
| **SAVED** | "Đã lưu cài đặt ngôn ngữ" (SYS106_SAVED), cache invalidated, quay LOADED |
| **ERROR** | "Không tải được file locale / lỗi validate" (SYS106_ERROR) + retry |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: locale data nhận OK
    LOADING --> ERROR: API / file load failure
    LOADED --> LOADED: field thay đổi (đánh dấu dirty)
    LOADED --> EDITING: field thay đổi
    EDITING --> SAVING: click [Lưu]
    SAVING --> SAVED: validate OK + lưu thành công
    SAVING --> ERROR: validate fail / API lỗi
    SAVED --> LOADED: toast tắt (3s) + cache invalidated
    ERROR --> LOADING: click [Thử lại] / loadData lại
    EDITING --> LOADED: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Page loaded, locale data not yet fetched.
- `LOADING`: Load locale JSON in-flight.
- `LOADED`: Locale data displayed.
- `EDITING`: User modified at least one field, save available.
- `SAVING`: Validate + save in-flight.
- `SAVED`: Save confirmed + cache invalidated.
- `ERROR`: Validation failed or file load error.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 17 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SYS-106a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | headerTitle | DISPLAY | Page title - Cài đặt Ngôn ngữ & Địa phương | — | — | Static | LOADED |
| 2 | localeCodeDropdown | SELECT | Mã địa phương | LocaleDataDTO.localeId | ALGO-SYS-106-001 | UC-SYS-106-002 | LOADED/EDITING |
| 3 | languageDisplay | DISPLAY | Ngôn ngữ (readonly) | LocaleDataDTO.language | — | UC-SYS-106-001 | LOADED |
| 4 | countryDisplay | DISPLAY | Quốc gia (readonly) | LocaleDataDTO.country | — | UC-SYS-106-001 | LOADED |
| 5 | dateFormatDropdown | SELECT | Định dạng ngày | LocaleDataDTO.dateFormat.pattern | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 6 | dateExampleDisplay | DISPLAY | Ví dụ ngày (computed) | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 7 | decimalSepDropdown | SELECT | Dấu thập phân | LocaleDataDTO.decimalSeparator | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 8 | thousandSepDropdown | SELECT | Dấu phân nghìn | LocaleDataDTO.thousandSeparator | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 9 | numberExampleDisplay | DISPLAY | Ví dụ số (computed) | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 10 | currencySymbolInput | INPUT | Ký hiệu tiền tệ | LocaleDataDTO.currencyFormat.symbol | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 11 | symbolPositionDropdown | SELECT | Vị trí ký hiệu | LocaleDataDTO.currencyFormat.symbolPosition | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 12 | decimalPlacesDropdown | SELECT | Số thập phân | LocaleDataDTO.currencyFormat.decimalPlaces | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 13 | currencyExampleDisplay | DISPLAY | Ví dụ tiền tệ (computed) | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 14 | previewPanel | DISPLAY | Xem trước (live computed) | — | ALGO-SYS-106-002 | UC-SYS-106-002 | LOADED/EDITING |
| 15 | saveBtn | COMMAND | Lưu cài đặt locale | UpdateLocaleDataDTO | ALGO-SYS-106-001/002 | UC-SYS-106-002 | EDITING |
| 16 | cancelBtn | COMMAND | Hủy / khôi dữ liệu | — | — | — | EDITING |
| 17 | errorState | FEEDBACK | Lỗi validate / load file | — | ALGO-SYS-106-001 | UC-SYS-106-001/002 | ERROR |

**Total: 17 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 17 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SYS-106-001/002/005 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SYS106_ | PASS | §13: 22 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SYS-106 thuộc Bounded Context **SYS (System Configuration — Locale Data)**, mapping **BC-1 (System Setup)** — locale identity + định dạng hiển thị áp dụng toàn bộ report rendering.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| BC-1 (System Setup) | Locale identity (language/country) | ISO 639-1 + ISO 3166-1 | domain/design.md §3, §6.1 | localeCodeDropdown (#2), languageDisplay (#3), countryDisplay (#4) | Locale identity cho toàn bộ report rendering |
| BC-1 (System Setup) | Date format pattern | ISO 8601 | domain/design.md §3, §6.1 | dateFormatDropdown (#5), dateExampleDisplay (#6) | Date pattern registry + computed example |
| BC-1 (System Setup) | Currency symbol | ISO 4217 (VND/USD/EUR) | domain/design.md §3, §6.1 | currencySymbolInput (#10), symbolPositionDropdown (#11), decimalPlacesDropdown (#12) | Currency display trên tất cả financial KPIs |
| Internal policy | Decimal ≠ thousand separator | BR-SYS-106-04/07 | domain/design.md §6 | decimalSepDropdown (#7), thousandSepDropdown (#8) | Phải khác nhau (MUST) |
| Internal policy | Cache invalidation on locale change | BR-SYS-106-10 | domain/design.md §6 | saveBtn (#15) | Locale update → invalidate cache tất cả session |

**Status: PASS** — BC-1 (System Setup) mapping hợp lệ, không invent.

---

## §13 I18N keys

> **Namespace:** Singleton group `SYS/106` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SYS106_`. Validator extract variant từ path `SYS/106/a/SPEC.md`.
>
> **Parity:** vi/en = 22/22, không key trùng. Nguồn: domain §6.3 (`sys_106_*` scheme) + SPEC §5 fields + §8 error messages.

```json
{
  "SYS106_TITLE": "SYS-106 — Cài đặt Ngôn ngữ & Địa phương",
  "SYS106_LOADING": "Đang tải...",
  "SYS106_ERROR": "Đã xảy ra lỗi",
  "SYS106_NO_DATA": "Không có dữ liệu",
  "SYS106_SAVE": "Lưu",
  "SYS106_CANCEL": "Hủy",
  "SYS106_LOCALE_CODE": "Mã địa phương",
  "SYS106_LANGUAGE": "Ngôn ngữ",
  "SYS106_COUNTRY": "Quốc gia",
  "SYS106_ACTIVE": "Kích hoạt",
  "SYS106_DATE_FORMAT": "Định dạng ngày",
  "SYS106_DATE_EXAMPLE": "Ví dụ ngày",
  "SYS106_DECIMAL_SEPARATOR": "Dấu thập phân",
  "SYS106_THOUSAND_SEPARATOR": "Dấu phân nghìn",
  "SYS106_NUMBER_EXAMPLE": "Ví dụ số",
  "SYS106_CURRENCY_SYMBOL": "Ký hiệu tiền tệ",
  "SYS106_SYMBOL_POSITION": "Vị trí ký hiệu",
  "SYS106_DECIMAL_PLACES": "Số thập phân",
  "SYS106_CURRENCY_EXAMPLE": "Ví dụ tiền tệ",
  "SYS106_PREVIEW": "Xem trước",
  "SYS106_SAVED": "Đã lưu cài đặt ngôn ngữ",
  "SYS106_ERROR_RETRY": "Không tải được file locale. [Tải lại]"
}
```

**§13 total: 22 keys. Format: `SYS106_N`. vi/en parity: OK (22/22). Status: PASS.**

---

## §14 Liên kết

- **Parent**: [SYS-101](../101/a/SPEC.md) — Settings Hub
- **Siblings**: [SYS-102](../102/a/SPEC.md) — Thuế suất mô hình · [SYS-103](../103/a/SPEC.md) — Ngân hàng · [SYS-104](../104/a/SPEC.md) — Phân quyền màn hình · [SYS-105](../105/a/SPEC.md) — Kỳ phân tích · [SYS-107](../107/a/SPEC.md) — Ngôn ngữ & định dạng (UI display, consumes SYS-106 locale data)
- **Domain**: [./domain/design.md](./domain/design.md) — SYS BC, §6.1 Screen Item Traceability (17 items), UC-SYS-106-001/002/005, ALGO-SYS-106-001/002
- **Entity**: — (no entity/ folder for this screen — pending step-2 backfill)
- **API**: GET /settings/sys/locale-data, PUT /settings/sys/locale-data
- **Locale data source**: `/locales/{localeId}.json` — JSON resource files (ALGO-SYS-106-001)
- **Data flow (domain §6.2)**: Produces locale data cho tất cả BCs (upstream supplier) — không consume từ BC nào.

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| All screens | Downstream consumer | Locale data consumed by all BCs; affects PDF export formatting + date/number/currency display |

### 14.2 Acceptance Criteria

#### AC-1: Load locale data

```
Given: QTV open SYS-106
When:  GET /settings/sys/locale-data succeed
Then:  Form hiển thị locale identity + 4 section định dạng + preview panel
And:   screenState = LOADED
```

#### AC-2: Save locale config + cache invalidation

```
Given: User thay đổi định dạng, click [Lưu]
When:  ALGO-SYS-106-002 validate OK + PUT /settings/sys/locale-data success
Then:  Toast "Đã lưu cài đặt ngôn ngữ"; refreshLocaleCache invalidate toàn session dùng locale đó
And:   screenState EDITING → SAVED → LOADED; isDirty = false
```

#### AC-3: Validation error

```
Given: Dấu thập phân = dấu phân nghìn (vi phạm BR-SYS-106-04/07)
When:  Click [Lưu]
Then:  ALGO-SYS-106-002 trả ValidationResult[]; hiển thị errorState; không cho lưu
```
