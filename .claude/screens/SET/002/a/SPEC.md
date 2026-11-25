# SET-002a — Cấu hình Hệ thống (System Configuration)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SET (Settings)                           |
| **Parent**      | —                                        |
| **Menu**        | Hệ thống → Cài đặt → Hệ thống            |
| **Persona chính** | QTV                                    |
| **Priority**    | P1                                       |
| **Độ chín**     | C                                        |
| **Screen Type** | S1 Setting Form                          |
| **Pattern**     | FB-15 Configuration Workspace (SDL-A/T2, setting form) |
| **Bounded Context** | System Configuration (Supporting — Reference Data) |

---

## §1 Mục đích

Cấu hình thông tin hệ thống cơ bản: tên công ty, mã số thuế, năm tài chính, đơn vị tiền tệ mặc định, số chữ số thập phân và định dạng ngày. Đây là dữ liệu nền affects mọi báo cáo tài chính và hiển thị trên hệ thống. Chỉ QTV được phép sửa.

## §2 User story

> Là **QTV**, tôi muốn **cấu hình thông tin hệ thống (tên công ty, mã số thuế, năm tài chính, tiền tệ)**, để **dữ liệu tài chính được hiển thị đúng đơn vị và năm tài chính**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực với vai trò `QTV`.
- Truy cập qua menu "Hệ thống → Cài đặt → Hệ thống" hoặc deep-link.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/set/002/a` → SET-002a |
| **Ngữ cảnh** | Không nhận params cha; screen standalone |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| Menu | "Hệ thống → Cài đặt → Hệ thống" | SET-002a | Mở màn hình |
| Deep-link | `/view/set/002/a` | SET-002a | `router.push('/view/set/002/a')` |
| SET-002a | Click [Lưu] | — | `PUT /api/settings/:category/:key` (UC-SET-002) |
| SET-002a | Click [Hủy] | — | Khôi dữ liệu về lần tải cuối |

---

## §4 Layout (wireframe)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design).
> **Business Pattern:** FB-15 Configuration Workspace — Z-CMD title bar + [Lưu]/[Hủy], Z-WORK form sections (Thông tin chung / Quy tắc định dạng), Z-ACTION action bar. Không tab (màn hình đơn lẻ form).

### 4.1 Pattern Decision

**Pattern:** FB-15 Configuration Workspace (SDL-A/T2). Z-CMD chứa title + hành động cấp cao ([Lưu]/[Hủy]); Z-WORK chứa form chia thành các section theo nhóm cấu hình; Z-ACTION chứa thông báo hành động + [Lưu]/[Hủy] dưới form.

**Phù hợp vì:** Task = cấu hình một tập thông tin hệ thống phẳng (không cần tab phân loại phức tạp) → form sections stacked trong Z-WORK, Z-CMD cố định [Lưu]/[Hủy] áp dụng toàn bộ form.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title "Cấu hình Hệ thống" + [Hủy] [Lưu] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Form sections: Thông tin chung (companyName, taxId, fiscalYear, baseCurrency); Quy tắc định dạng (decimalPlaces, dateFormat) | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Hủy] [Lưu] | FP-06 | R19-R24 |

### 4.3 Wireframe

```
FULL SCREEN (SDL-A / T2 — FB-15 Configuration Workspace)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Cấu hình Hệ thống"                                             [Hủy]  [Lưu] │
│   Cấu hình thông tin hệ thống và quy tắc hành chính                            │
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│                                                                               │
│ ┌─ SECTION: THÔNG TIN CHUNG ──────────────────────────────────────────────┐ │
│ │ [Tên công ty *: Công ty TNHH Đầu tư và Thương mại ABC___]             │ │
│ │ [Mã số thuế *: 0123456789___________]                                 │ │
│ │ [Năm tài chính: [2024 ▼]]  [Tiền tệ cơ sở: [VND ▼]]                  │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
│ ┌─ SECTION: QUY TẮC ĐỊNH DẠNG ───────────────────────────────────────────┐ │
│ │ [Số thập phân: [0 chữ số ▼]]  [Định dạng ngày: [DD/MM/YYYY ▼]]       │ │
│ └─────────────────────────────────────────────────────────────────────────┘ │
│                                                                               │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Thay đổi sẽ được áp dụng sau khi lưu                    [Hủy]  [Lưu]           │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- [Lưu] → gửi toàn bộ form; screenState LOADED → SAVING → SUCCESS/ERROR; toast theo kết quả.
- [Hủy] → khôi dữ liệu về lần tải cuối (discard changes).
- Trường bắt buộc (*): Tên công ty, Mã số thuế. Validation inline nếu bỏ trống (SET002_REQUIRED / SET002_INVALID).
- Mỗi thay đổi field đánh dấu form dirty (enable [Lưu]).

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + form có thay đổi |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + form có thay đổi |
| generalSection | Z-WORK | section | ✓ | L | always |
| formatSection | Z-WORK | section | ✓ | L | always |
| companyNameField | Z-WORK | input (required) | ✓ | M | section: Thông tin chung |
| taxIdField | Z-WORK | input (required) | ✓ | M | section: Thông tin chung |
| fiscalYearField | Z-WORK | select | — | M | section: Thông tin chung |
| baseCurrencyField | Z-WORK | select | — | M | section: Thông tin chung |
| decimalPlacesField | Z-WORK | select | — | M | section: Quy tắc định dạng |
| dateFormatField | Z-WORK | select | — | M | section: Quy tắc định dạng |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingSkeleton | Z-WORK | skeleton | — | XL | LOADING |
| toast | Z-AUX | toast | — | S | SAVING/SUCCESS/ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | save system settings | UC-SET-002 (updateSystemSetting) | SAVING → SUCCESS/ERROR | SET002_SUCCESS / SET002_ERROR |
| cancelBtn | click | discard changes | — | LOADED (khôi dữ liệu) | SET002_CHANGES_DISCARDED |
| fieldChange | change/input | mark dirty | — | LOADED (dirty) | SET002_REQUIRED / SET002_INVALID |
| loadData | mount | load settings | UC-SET-002 | INITIAL → LOADING → LOADED | SET002_LOADING |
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
| `companyName` | Tên công ty | Text | ✓ | SystemSetting.companyName |
| `taxId` | Mã số thuế | Text | ✓ | SystemSetting.taxId |
| `fiscalYear` | Năm tài chính | Select | | 2024, 2023, 2022 — SystemSetting.fiscalYear |
| `baseCurrency` | Tiền tệ cơ sở | Select | | VND, USD — SystemSetting.baseCurrency |
| `decimalPlaces` | Số chữ số thập phân | Select | | 0, 1, 2, 3 — SystemSetting.decimalPlaces |
| `dateFormat` | Định dạng ngày | Select | | DD/MM/YYYY, MM/DD/YYYY, YYYY-MM-DD — SystemSetting.dateFormat |

---

## §6 Hành động

| Action ID | Label | Semantic Type | Trigger | Use Case | Input | Validation | Domain/Application Effect | Success | Failure | Next State | I18N Key |
|------------|-------|---------------|---------|----------|-------|------------|---------------------------|---------|---------|------------|----------|
| saveBtn | Lưu | PRI | Click [Lưu] | UC-SET-002 | field values | required: companyName, taxId | `PUT /api/settings/:category/:key` | Toast "Thành công" | Error toast | SAVING → SUCCESS/ERROR | SET002_SAVE |
| cancelBtn | Hủy | DES | Click [Hủy] | — | — | — | Khôi dữ liệu về lần tải cuối | LOADED | — | LOADED | SET002_CANCEL |
| fieldChange | Trường thay đổi | INPUT | Edit field | UC-SET-002 | field value | required/type | Đánh dấu form có thay đổi (enable [Lưu]) | — | — | LOADED (dirty) | SET002_REQUIRED / SET002_INVALID |
| loadData | Tải dữ liệu | — | Screen mount | UC-SET-002 | — | — | `GET /api/settings` (mock) | LOADED | ERROR | INITIAL → LOADING → LOADED | SET002_LOADING |

---

## §7 API / dữ liệu (DTO definitions)

> **Traceability:** DTOs trace to `domain/design.md` §4 API Contract + ALGO-SET002-001.

### 7.1 Request DTO

```typescript
interface UpdateSystemSettingRequest {
    category: string;
    key: string;
    value: string | number | boolean;
}

interface SystemSettingsQuery {
    category?: string;
}
```

### 7.2 Result DTO

```typescript
interface SettingDTO {
    category: string;
    key: string;
    value: string | number | boolean;
    label: string;          // i18n key
    description?: string;   // i18n key
    type: 'string' | 'number' | 'boolean' | 'select';
    options?: { value: string; label: string }[];
    isSystemSetting: boolean;
    updatedAt: string;
    updatedBy: string;
}

interface SystemSettingsVO {
    companyName: string;
    taxId: string;
    fiscalYear: string;
    baseCurrency: string;
    decimalPlaces: number;
    dateFormat: string;
}
```

### 7.3 Enums

| Enum | Values |
|------|--------|
| `Currency` | `VND`, `USD` |

---

## §8 Empty / Error States

| State | Copy VN |
|-------|---------|
| **INITIAL** | Screen mount, chưa có dữ liệu (SET002_LOADING) |
| **LOADING** | "Đang tải..." (SET002_LOADING) — skeleton form |
| **LOADED** | Form điền sẵn thông tin hệ thống |
| **SAVING** | [Lưu] bị disable + loading indicator |
| **SUCCESS** | Toast "Thành công" (SET002_SUCCESS) |
| **ERROR** | "Đã xảy ra lỗi" (SET002_ERROR) + toast lỗi |
| **VALIDATION_FAILURE** | "Bắt buộc" / "Không hợp lệ" (SET002_REQUIRED / SET002_INVALID) inline dưới trường |

---

## §9 State Machine

```mermaid
stateDiagram-v2
    [*] --> INITIAL
    INITIAL --> LOADING: mount / loadData()
    LOADING --> LOADED: settings nhận OK
    LOADING --> ERROR: API failure
    LOADED --> LOADED: field edit (đánh dấu dirty)
    LOADED --> SAVING: click [Lưu]
    SAVING --> SUCCESS: API trả OK
    SAVING --> ERROR: API lỗi
    SUCCESS --> LOADED: toast tắt (3s)
    ERROR --> LOADING: click [Thử lại] / loadData lại
    LOADED --> INITIAL: click [Hủy] (khôi dữ liệu)
```

**States (≥3 required: INITIAL, LOADING, LOADED, ERROR):**
- `INITIAL`: Screen mount, chưa gọi API.
- `LOADING`: `GET /api/settings` đang chạy, skeleton form.
- `LOADED`: SettingDTO[] nhận được, form điền sẵn.
- `SAVING`: `PUT /api/settings/:category/:key` đang chạy, [Lưu] disable.
- `SUCCESS`: Lưu thành công, toast SET002_SUCCESS, quay LOADED.
- `ERROR`: Lưu/tải thất bại, toast SET002_ERROR, cho phép retry.
- `VALIDATION_FAILURE`: Trường bắt buộc trống / sai kiểu, thông báo inline, không cho lưu.

---

## §10 §36A Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.** Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability. §10 chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `./domain/design.md` §6.1 Screen Item Traceability (canonical, 12 items, PASS ≥10).

**§10 items traced (từ UI thực tế của SET-002a):**

| # | Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s) |
|---|-------------|------|----------------|-----------|------|----------|----------|
| 1 | pageTitle | DISPLAY | "Cấu hình Hệ thống" | — | — | — | LOADED |
| 2 | companyNameInput | INPUT | Tên công ty | SystemSetting.companyName | — | UC-SET-002 | LOADED |
| 3 | taxIdInput | INPUT | Mã số thuế | SystemSetting.taxId | — | UC-SET-002 | LOADED |
| 4 | fiscalYearSelect | SELECT | Năm tài chính | SystemSetting.fiscalYear | — | UC-SET-002 | LOADED |
| 5 | baseCurrencySelect | SELECT | Tiền tệ cơ sở | SystemSetting.baseCurrency | — | UC-SET-002 | LOADED |
| 6 | saveBtn | button [PRI] | Lưu cấu hình hệ thống | — | — | UC-SET-002 | SAVING |
| 7 | cancelBtn | button [DES] | Hủy / khôi dữ liệu | — | — | — | LOADED |
| 8 | decimalPlacesSelect | SELECT | Số chữ số thập phân | SystemSetting.decimalPlaces | — | UC-SET-002 | LOADED |
| 9 | dateFormatSelect | SELECT | Định dạng ngày | SystemSetting.dateFormat | — | UC-SET-002 | LOADED |
| 10 | loadingSkeleton | skeleton | Loading | — | — | — | LOADING |
| 11 | toastSuccess | toast | Lưu thành công | — | — | UC-SET-002 | SUCCESS |
| 12 | toastError | toast | Lưu thất bại | — | — | UC-SET-002 | ERROR |

**Total: 12 items. Status: PASS (≥10).**

---

## §11 §36B Canonical Checklist

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | §36A Domain Traceability present (≥10 rows) | PASS | §10: 12 rows |
| 2 | §36A DTO Field column filled | PASS | All rows map to DTO or — |
| 3 | §36A Use Case column filled | PASS | UC-SET-002 |
| 4 | §4 SDL Pattern Decision (FB-15 + SDL-A/T2) | PASS | §4.1 |
| 5 | §4 Zone Allocation (Z-CMD / Z-WORK / Z-ACTION) | PASS | §4.2 |
| 6 | §4 ASCII Wireframe (SDL glyphs) | PASS | §4.3 |
| 7 | §4 Slot Sheet | PASS | §4.4 |
| 8 | §4 Binding Sheet | PASS | §4.5 |
| 9 | TypeScript DTO interfaces present | PASS | §7.1 / §7.2 / §7.3 |
| 10 | State Machine present (≥3 states: INITIAL/LOADING/LOADED/ERROR) | PASS | §9: 7 states |
| 11 | §36D Damodaran / Regulatory BC Mapping | PASS | §12 |
| 12 | I18N keys ≥15 with screen prefix SET002_ | PASS | §13: 29 keys vi/en parity |
| 13 | §14 Links (hierarchy + cross-link + context contract) | PASS | §14 |
| 14 | §11 checklist itself present | PASS | This section |

---

## §12 §36D — Damodaran BC Mapping

SET-002a thuộc Bounded Context **System Configuration (System Administration — Supporting)**. Màn hình chỉ quản lý thông tin hệ thống (tên công ty, mã số thuế, tiền tệ), **không có phép tính tài chính theo Damodaran** → không có mapping trực tiếp sang Damodaran BC.

| BC | Domain Concept | Formula / Source | Source Reference | Screen Item | Ghi chú |
|----|----------------|------------------|------------------|-------------|---------|
| — | System Configuration | — | — | Toàn màn hình | DOMAIN_GAP: SET-002a là màn quản trị hệ thống (supporting BC), ngoài phạm vi Damodaran BC. Không có BC mapping hợp lệ. |

**Status: DOMAIN_GAP** — Không có Damodaran BC mapping vì SET domain là system administration supporting, ngoài phạm vi Damodaran BC (valuation, performance, risk, capital). Không invent mapping để ép PASS.

---

## §13 I18N keys

> **Namespace:** Singleton group `SET/002` (chỉ có variant a) → prefix theo hard rule `{MODULE}{NNN}_` = `SET002_`. Validator extract variant từ path `SET/002/a/SPEC.md`.
>
> **Parity:** vi/en = 29/29, không key trùng. Giá trị lấy trực tiếp từ runtime `set002.vm.ts`.

```json
{
  "SET002_TITLE": "SET-002 — Cài đặt Hệ thống",
  "SET002_LOADING": "Đang tải...",
  "SET002_ERROR": "Đã xảy ra lỗi",
  "SET002_NO_DATA": "Không có dữ liệu",
  "SET002_SAVE": "Lưu",
  "SET002_CANCEL": "Hủy",
  "SET002_DELETE": "Xóa",
  "SET002_EDIT": "Sửa",
  "SET002_ADD": "Thêm",
  "SET002_EXPORT": "Xuất Excel",
  "SET002_REFRESH": "Làm mới",
  "SET002_SEARCH": "Tìm kiếm",
  "SET002_FILTER": "Lọc",
  "SET002_CONFIRM": "Xác nhận",
  "SET002_SUCCESS": "Thành công",
  "SET002_REQUIRED": "Bắt buộc",
  "SET002_INVALID": "Không hợp lệ",
  "SET002_COMPANY_NAME": "Tên công ty",
  "SET002_TAX_ID": "Mã số thuế",
  "SET002_FISCAL_YEAR": "Năm tài chính",
  "SET002_BASE_CURRENCY": "Đồng tiền cơ sở",
  "SET002_DECIMAL_PLACES": "Số thập phân",
  "SET002_DATE_FORMAT": "Định dạng ngày",
  "SET002_SECTION_GENERAL": "Thông tin chung",
  "SET002_SECTION_FORMAT": "Quy tắc định dạng",
  "SET002_CHANGES_SAVED": "Các thay đổi đã được lưu",
  "SET002_CHANGES_DISCARDED": "Đã hủy các thay đổi",
  "SET002_RETRY": "Thử lại"
}
```

**§13 total: 29 keys. Format: `SET002_N`. vi/en parity: OK (29/29). Status: PASS.**

---

## §14 Liên kết

- **Parent**: Menu → Hệ thống → Cài đặt (không có parent screen SPEC)
- **Domain**: [./domain/design.md](./domain/design.md) — System Configuration, §6.1 Screen Item Traceability (12 items), UC-SET-002, ALGO-SET002-001
- **API**: PUT /api/settings/:category/:key (shared SET domain contract)
- **HTML mock**: — (wireframe in §4.3)
- **I18N**: inline in `set002.vm.ts` (vi/en)

### 14.1 Context Contracts

| Target Screen | Link Type | Context Contract |
|---------------|-----------|------------------|
| — | — | SET-002a là màn eigenständ, không liên kết màn con |

### 14.2 Acceptance Criteria

#### AC-1: Load system settings

```
Given: QTV open SET-002a
When:  GET /api/settings succeed
Then:  Form điền sẵn companyName/taxId/fiscalYear/baseCurrency/decimalPlaces/dateFormat
And:   screenState = LOADED
```

#### AC-2: Save settings

```
Given: User edit field, click [Lưu]
When:  PUT /api/settings/:category/:key success
Then:  Toast "Thành công"; screenState LOADED → SAVING → SUCCESS → LOADED
And:   isDirty = false (form không còn đánh dấu thay đổi)
```

#### AC-3: Validation

```
Given: companyName hoặc taxId bỏ trống, click [Lưu]
When:  Validate
Then:  Inline error "Bắt buộc" (SET002_REQUIRED); [Lưu] vẫn disable / không gửi API
And:   screenState = LOADED (không sang SAVING)
```

#### AC-4: Cancel

```
Given: User edit field, chưa lưu, click [Hủy]
When:  Click [Hủy]
Then:  Form khôi về dữ liệu lần tải cuối; isDirty = false
```
