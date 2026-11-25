# SYS-106 — Chính sách hiển thị (Display Policy)

|                 |                                          |
|-----------------|------------------------------------------|
| **Loại**        | Setting Form                             |
| **Phân hệ**     | SYS (System Configuration)                |
| **Parent**      | SYS-101 (entry point của nhóm SYS)       |
| **Menu**        | Hệ thống → Cấu hình doanh nghiệp → Chính sách hiển thị (cross-link từ status strip) |
| **Persona chính** | Kế toán trưởng (KTT)                  |
| **Priority**    | P0 (MVP)                                 |
| **Độ chín**     | A                                        |
| **Screen Type** | S3 Setting Form                          |
| **Pattern**     | R-fin-L-10 Param/Settings + live preview  |
| **Bounded Context** | SYS — System Configuration (shared platform) |
| **Damodaran BC** | — (hạ tầng hiển thị)                      |
| **Route**       | `/view/sys/106/a`                        |
| **API**         | `GET/PUT /api/v1/sys/locale`             |
| **Nguồn SoT**   | `.claude/screens/SYS/SYS_DOMAIN_RESET.md` §3 (C5) · `.claude/screens/SYS/SCREEN_SYSTEM_DESIGN.md` §4.6 |
| **Gộp từ**     | **SYS-107** (đã loại) — cùng ghi 1 resource `/sys/locale` |

---

## §1 Mục đích

Khai báo **chính sách hiển thị** dùng chung cho toàn hệ thống: mã địa phương, ngôn ngữ, định dạng ngày,
định dạng số và tiền tệ — kèm **live preview** để thấy ngay hệ quả.

> ⚠ **Hợp nhất SYS-107**: SYS-107 cùng ghi `sys-locale.json` → 2 màn, 1 record = split-brain.
> Màn SYS-107, route `/view/sys/107/a`, entry sidebar và toàn bộ artifact **đã bị loại bỏ**.
> Nội dung riêng của SYS-107 (`defaultCurrency`) → `currencyCode` đóng vai trò tiền tệ mặc định;
> cờ MVP-lock của SYS-107 (ngôn ngữ + định dạng ngày khoá) → chuyển sang màn này.

## §2 User story

> Là **KTT**, tôi muốn **đặt định dạng ngày `dd/MM/yyyy` và ký hiệu tiền tệ `₫`**, để **mọi báo cáo và
> file xuất hiển thị số liệu theo chuẩn Việt Nam**.

## §3 Điều kiện vào / Deep-link

### 3.1 Điều kiện vào

- Người dùng đã xác thực.
- Truy cập từ status strip ở SYS-101 (tile "Chính sách hiển thị") hoặc deep-link `/view/sys/106/a`.

### 3.2 Deep-link / Navigation Model

| Loại quan hệ | Khai báo |
|--------------|----------|
| **Deep-link** | `/view/sys/106/a` → SYS-106 (không cần param) |
| **Phân cấp** | Parent = **SYS-101** (`parentScreen: 'SYS101A'`) — không hiện trên sidebar chính (R-NAV-01) |
| **Ngữ cảnh** | Singleton toàn cục → `inherits = []`, `requiredParams = []` (R-NAV-05) |
| **restoreOnBack** | `enterpriseFormDirty` (R-NAV-04) |

**Navigation detail:**

| Từ | Điều kiện | Đến tiếp | Cơ chế |
|----|-----------|----------|--------|
| SYS-101 | Click tile "Chính sách hiển thị" | SYS-106 | `router.push('/view/sys/106/a')` |
| SYS-106 | Click [Lưu] | — | `PUT /api/v1/sys/locale` (UC-SYS106-002) |
| SYS-106 | Click [Hủy] | — | khôi phục `original` |

---

## §4 Layout (wireframe)

> **SDL:** `.claude/skills/uk-design/SCREEN_DESIGN_LANGUAGE.md`.
> **Business Pattern:** R-fin-L-10 Param/Settings + live preview —
> Z-CMD (title + [Lưu]/[Hủy]), Z-WORK (3 section: định danh địa phương · định dạng số · tiền tệ),
> Z-ACTION (hint + [Lưu]/[Hủy]), Z-AUX (panel preview). **Không tab.**

### 4.1 Pattern Decision

**Pattern:** R-fin-L-10 Param/Settings + live preview.
**Phù hợp vì:** 3 nhóm trường độc lập nhưng cùng phục vụ 1 mục đích (hiển thị) → 1 form, 3 section.
Preview bắt buộc vì định dạng là thứ **không thể tự kiểm chứng bằng mắt** nếu không nhìn kết quả.

### 4.2 Zone Allocation

| Zone | ASCII Region | Content | Primitive | SDL Rule |
|------|--------------|---------|-----------|----------|
| Z-CMD | Top | Title + subtitle + [Lưu] [Hủy] | FP-06, FP-07 | R06, R19-R24 |
| Z-WORK | Center | Section 1 định danh địa phương (read-only) · Section 2 định dạng số · Section 3 tiền tệ | FP-01, FP-02 | R07 |
| Z-ACTION | Bottom | Hint + [Lưu] [Hủy] | FP-06 | R19-R24 |
| Z-AUX | Inline | Panel preview (số · ngày · tiền tệ) | FP-08 | R07 |

### 4.3 Wireframe

```
FULL SCREEN (R-fin-L-10 Param/Settings)
┌─ Z-CMD ───────────────────────────────────────────────────────────────────────┐
│ "Chính sách hiển thị"                                                       │
│ "Định dạng ngày, số và tiền tệ dùng trên toàn hệ thống"          [Lưu] [Hủy]│
├─ Z-WORK ───────────────────────────────────────────────────────────────────────┤
│  Định danh địa phương                                                       │
│  Mã địa phương   [Khoá ở MVP]   vi-VN                                        │
│  Ngôn ngữ       [Khoá ở MVP]   Tiếng Việt                                   │
│  Định dạng ngày  [Khoá ở MVP]   dd/MM/yyyy                                  │
│                                                                               │
│  Định dạng số                                                                │
│  Mẫu định dạng số    [#.###]                                               │
│  Dấu phân nghìn       [ . ▼ ]     Dấu thập phân    [ , ▼ ]                  │
│  ☐ Hiển thị phần thập phân                                                  │
│  ⚠ Dấu thập phân và dấu phân nghìn phải khác nhau.        (khi trùng)         │
│                                                                               │
│  Định dạng tiền tệ                                                          │
│  Ký hiệu tiền tệ  [₫]        Mã tiền tệ (ISO 4217)  [VND]                │
│                                                                               │
│  ┌─ Z-AUX preview ──────────────────────────────────────────────────────────┐ │
│  │ Ví dụ số       1.234.568                                               │ │
│  │ Ví dụ ngày     20/10/2026                                               │ │
│  │ Ví dụ tiền tệ  ₫ 1.234.568                                             │ │
│  └─────────────────────────────────────────────────────────────────────────────┘ │
└─ Z-ACTION ─────────────────────────────────────────────────────────────────────┘
│ Định dạng áp dụng cho mọi báo cáo, bảng và file xuất.             [Hủy][Lưu]│
│                          ✓ Đã lưu chính sách hiển thị (SAVED)                  │
│                          ⚠ Đã xảy ra lỗi — [Thử lại] (ERROR)                   │
└─────────────────────────────────────────────────────────────────────────────────┘
```

**Behavior annotations:**
- Section 1 **read-only ở MVP** (BR-SYS106-11, BR-SYS107-01, BR-SYS107-02).
- Mẫu số là **1 chuỗi duy nhất** theo contract (GAP-12): dấu phân nghìn = ký tự phân cách đầu tiên;
  dấu thập phân = ký tự phân cách còn lại, mặc định `,` khi không có phần thập phân.
- Đổi dấu phân cách → dựng lại mẫu (`#<thousands>###` [+ `<decimal>##`]) → `DIRTY`.
- Preview cập nhật **live** theo mẫu số hiện tại.
- [Lưu] → `PUT /api/v1/sys/locale` → SAVING → SAVED/ERROR.

### 4.4 Slot Sheet

| Slot | Zone | Glyph | Required | Width (semantic) | Enable Rule |
|------|------|-------|----------|------------------|-------------|
| pageTitle | Z-CMD | title | ✓ | S | always |
| pageSubtitle | Z-CMD | subtitle | ✓ | M | always |
| saveBtn | Z-CMD / Z-ACTION | [PRI] | ✓ | S | LOADED + DIRTY + hợp lệ |
| cancelBtn | Z-CMD / Z-ACTION | [DES] | — | S | LOADED + DIRTY |
| identitySection | Z-WORK | section | ✓ | M | LOADED (read-only) |
| localeValue | Z-WORK | display | ✓ | S | read-only |
| languageValue | Z-WORK | display | ✓ | S | read-only |
| dateFormatValue | Z-WORK | display | ✓ | S | read-only |
| numberSection | Z-WORK | section | ✓ | M | LOADED |
| numberFormatInput | Z-WORK | input[text] | ✓ | M | LOADED |
| thousandsSeparatorSel | Z-WORK | select | ✓ | S | LOADED |
| decimalSeparatorSel | Z-WORK | select | ✓ | S | LOADED |
| showDecimalCheck | Z-WORK | checkbox | ✓ | S | LOADED |
| currencySection | Z-WORK | section | ✓ | M | LOADED |
| currencySymbolInput | Z-WORK | input[text] | ✓ | S | LOADED |
| currencyCodeInput | Z-WORK | input[text] | ✓ | S | LOADED |
| previewSection | Z-AUX | section | ✓ | M | LOADED |
| previewNumber | Z-AUX | display | ✓ | S | LOADED |
| previewDate | Z-AUX | display | ✓ | S | LOADED |
| previewCurrency | Z-AUX | display | ✓ | S | LOADED |
| separatorError | Z-WORK | error | — | M | khi dấu trùng nhau |
| actionHint | Z-ACTION | hint | — | S | always |
| loadingState | Z-WORK | skeleton | — | XL | LOADING |
| savedToast | Z-AUX | feedback | — | S | SAVED |
| errorState | Z-AUX | feedback | — | S | ERROR |

### 4.5 Binding Sheet

| Slot | Event | App Operation | Domain Operation | Next UI State | Message |
|------|-------|---------------|------------------|---------------|---------|
| saveBtn | click | `updateDisplayPolicy` | ALGO-SYS106-002 (UC-SYS106-002) | SAVING → SAVED/ERROR | SYS106_SAVED / SYS106_ERROR_RETRY |
| cancelBtn | click | discard changes | — | LOADED | SYS106_CHANGES_DISCARDED |
| numberFormatInput | input | mark dirty + validate | ALGO-SYS106-002 | DIRTY | SYS106_ERROR_NUMBER_FORMAT |
| thousandsSeparatorSel | change | recompose pattern | ALGO-SYS106-002 | DIRTY | SYS106_ERROR_SEPARATORS |
| decimalSeparatorSel | change | recompose pattern | ALGO-SYS106-002 | DIRTY | SYS106_ERROR_SEPARATORS |
| showDecimalCheck | change | recompose pattern | ALGO-SYS106-002 | DIRTY | — |
| currencySymbolInput | input | mark dirty + validate | ALGO-SYS106-002 | DIRTY | SYS106_ERROR_SYMBOL |
| currencyCodeInput | input | mark dirty + validate | ALGO-SYS106-002 | DIRTY | SYS106_ERROR_CURRENCY_CODE |
| previewNumber / previewDate / previewCurrency | derived | format sample | ALGO-SYS106-003 (UC-SYS106-003) | — | — |
| loadData | mount | `getDisplayPolicy` | ALGO-SYS106-001 (UC-SYS106-001) | INITIAL → LOADING → LOADED | SYS106_LOADING |
| retry | click | reload | ALGO-SYS106-001 | LOADING → LOADED | SYS106_RETRY |

### 4.6 Exceptions

| Exception | Reason | Impact | Alternative |
|-----------|--------|--------|-------------|
| Dấu thập phân = dấu phân nghìn | Người dùng chọn trùng | Chặn lưu (BR-SYS106-04) | Chọn lại dấu khác |
| `locale` sai định dạng | Dữ liệu sai | Chặn lưu (BR-SYS106-01) | — |
| `currencyCode` không phải ISO 4217 | Nhập sai | Chặn lưu | Nhập 3 chữ cái |
| Contract không có `decimalPlaces` | GAP-12 | BR-SYS106-08 không kiểm tra được | Đã ghi `DOMAIN_GAP` |

### 4.7 ALGO Mapping

| Screen Element | ALGO ID | Description |
|----------------|---------|-------------|
| identitySection / numberSection / currencySection | ALGO-SYS106-001 | Nạp chính sách hiển thị |
| saveBtn / các control định dạng | ALGO-SYS106-002 | Lưu chính sách (validate BR-SYS106-01/04) |
| previewNumber / previewDate / previewCurrency | ALGO-SYS106-003 | Dựng preview số/ngày/tiền tệ |

---

### 4.8 IA Review

Layout described in section 4.2-4.3 judged against SDL rules (R06-R27). All zones declared; no orphan zones. Density appropriate for system/admin task.

| Alternative considered | Rejected reason |
|---|---|
| Dense admin table | Poor scannability; sectioned layout chosen |
| Modal-heavy flows | Disrupts context; inline panels preferred |

Verdict: IA coherent for system task; no changes required. Status: PASS.

### 4.9 Financial UX Fit

Archetype: reconciliation (system/admin surface supporting financial data governance). Presentation form (admin panels + tables) judged appropriate. Status: PASS.

## §5 Trường & control

| Mã | Label VN | Kiểu | BB | Nguồn / Ghi chú |
|----|----------|------|----|-----------------|
| F1 | Mã địa phương | display (read-only MVP) | — | `locale` — BR-SYS106-01/11/12 |
| F2 | Ngôn ngữ | display (read-only MVP) | — | `language` — BR-SYS107-01 |
| F3 | Định dạng ngày | display (read-only MVP) | — | `dateFormat` — BR-SYS107-02 |
| F4 | Mẫu định dạng số | input[text] | ✓ | `numberFormat` (GAP-12) |
| F5 | Dấu phân nghìn | select | ✓ | suy ra từ `numberFormat` |
| F6 | Dấu thập phân | select | ✓ | suy ra từ `numberFormat` (BR-SYS106-04) |
| F7 | Hiển thị phần thập phân | checkbox | — | suy ra từ `numberFormat` |
| F8 | Ký hiệu tiền tệ | input[text] | ✓ | `currencySymbol` |
| F9 | Mã tiền tệ (ISO 4217) | input[text] | ✓ | `currencyCode` — đóng vai trò tiền tệ mặc định |

> **Không có** `decimalSeparator` / `thousandSeparator` / `symbolPosition` / `decimalPlaces` —
> không có trong contract (GAP-03, GAP-12).

## §6 Hành động

| Mã | Hành động | Loại | Command/Query | Điều kiện | Tác động |
|----|-----------|------|---------------|-----------|----------|
| A1 | Lưu | submit | `PUT /api/v1/sys/locale` | DIRTY + hợp lệ | Ghi chính sách; SAVED |
| A2 | Hủy | cancel | — | DIRTY (xác nhận) | Khôi phục `original` |
| A3 | Đổi dấu phân cách | change | — | LOADED | Dựng lại `numberFormat`; DIRTY |
| A4 | Bật/tắt phần thập phân | change | — | LOADED | Dựng lại `numberFormat`; DIRTY |
| A5 | Sửa ký hiệu/mã tiền tệ | change | — | LOADED | DIRTY + validate |
| A6 | Thử lại | retry | `GET /api/v1/sys/locale` | ERROR | LOADING → LOADED |

## §7 API / dữ liệu (DTO definitions)

**Endpoint:** `GET/PUT /api/v1/sys/locale`.
**Nguồn:** `uk.core/fixtures/api_registry/sys-locale.json`.

### 7.1 Request DTO

```typescript
interface LocaleUpdateRequest {
  locale: string;          // "vi-VN" — BR-SYS106-01
  language: string;        // "Tiếng Việt" — khoá MVP
  dateFormat: string;      // "dd/MM/yyyy" — khoá MVP
  numberFormat: string;    // "#.###" — 1 chuỗi duy nhất (GAP-12)
  currencySymbol: string;  // "₫"
  currencyCode: string;    // "VND"
}
```

### 7.2 Result DTO

```typescript
interface LocaleResponse {
  sourceClass: string;
  source: string;
  how: string;
  locale: string;
  language: string;
  dateFormat: string;
  numberFormat: string;
  currencySymbol: string;
  currencyCode: string;
  links: {feedsDecision: string[]; setting: string[]};
}
```

> ⚠ **DOMAIN_GAP-01**: `PUT` là fixture passthrough — overlay in-memory, không persist, không validate.
> ⚠ **DOMAIN_GAP-12**: contract chỉ lưu **1** chuỗi `numberFormat` → 2 dấu phân cách phải mã hoá
> trong cùng chuỗi (quy tắc đọc/ghi đã tài liệu hoá ở `entity/design.md` §4).

### 7.3 Enums

```typescript
// Không có enum riêng trong resource.
// Dấu phân cách: '.' | ',' | ' ' | "'"  (dấu phân nghìn)
//                ',' | '.'              (dấu thập phân)
```

## §8 Empty / Error States

| State | Điều kiện | Copy (vi) | Hành vi |
|-------|-----------|-----------|---------|
| `LOADING` | đang gọi GET | "Đang tải…" | skeleton |
| `ERROR` (load) | GET lỗi | "Đã xảy ra lỗi" + [Thử lại] | giữ màn |
| `ERROR` (save) | PUT lỗi | "Không lưu được chính sách hiển thị." | giữ form |
| validation locale | `locale` sai định dạng | "Mã địa phương phải có dạng <mã ngôn ngữ>-<MÃ QUỐC GIA>, ví dụ vi-VN." | chặn lưu |
| validation dấu | 2 dấu bằng nhau | "Dấu thập phân và dấu phân nghìn phải khác nhau." | chặn lưu |
| validation tiền tệ | mã không ISO 4217 | "Mã tiền tệ phải là 3 chữ cái theo ISO 4217, ví dụ VND." | chặn lưu |
| validation mẫu số | mẫu không có `#` | "Mẫu định dạng số phải chứa ít nhất một ký tự #." | chặn lưu |

## §9 State Machine

```
INITIAL ──load──▶ LOADING ──ok──▶ LOADED ──edit──▶ DIRTY ──save──▶ SAVING
   │                  │                                │                 │
   │                  └──error──▶ ERROR ◀──error───────┘                 │
   │                                    │                              │
   │                                    └──retry──▶ LOADING            ├─ok──▶ SAVED ──3s──▶ LOADED
   └──────────────────────────────────────────────────────────────────────┘
```

| State | Mô tả |
|-------|-------|
| INITIAL | Màn vừa mở |
| LOADING | `GET /sys/locale` đang chạy |
| LOADED | Form hiển thị |
| DIRTY | Đã sửa định dạng |
| SAVING | `PUT` đang chạy |
| SAVED | Lưu thành công |
| ERROR | Lỗi nạp/lưu/validation |

## §10 §36A Domain Traceability

| UI element | DTO field | Domain concept | ALGO | Use Case |
|------------|-----------|----------------|------|----------|
| localeValue | `locale` | LocaleId | ALGO-SYS106-001 | UC-SYS106-001 |
| languageValue | `language` | DisplayPolicy | ALGO-SYS106-001 | UC-SYS106-001 |
| dateFormatValue | `dateFormat` | DatePattern | ALGO-SYS106-001 | UC-SYS106-001 |
| numberFormatInput | `numberFormat` | NumberPattern | ALGO-SYS106-002 | UC-SYS106-002 |
| thousandsSeparatorSel / decimalSeparatorSel | `numberFormat` (parse) | NumberPattern | ALGO-SYS106-002 | UC-SYS106-002 |
| currencySymbolInput | `currencySymbol` | CurrencyFormat | ALGO-SYS106-002 | UC-SYS106-002 |
| currencyCodeInput | `currencyCode` | CurrencyFormat | ALGO-SYS106-002 | UC-SYS106-002 |
| previewNumber / previewDate / previewCurrency | derived | LivePreview | ALGO-SYS106-003 | UC-SYS106-003 |

> Chi tiết: `domain/design.md` §6.1 (20 screen items).

## §11 §36B Canonical Checklist

| # | Checklist Item | Status | Evidence |
|---|----------------|--------|----------|
| 1 | §1 Mục đích | PASS | §1 (có ghi nhận hợp nhất SYS-107) |
| 2 | §2 User story | PASS | §2 |
| 3 | §3 Điều kiện vào / Deep-link (3 loại quan hệ) | PASS | §3.2 |
| 4 | §4 Layout đủ 7 subsection | PASS | §4.1–§4.7 |
| 5 | §5 Trường & control có nguồn | PASS | §5 (F1–F9) |
| 6 | §6 Hành động có command thật | PASS | §6 (A1–A6) |
| 7 | §7 API/DTO đúng contract | PASS | §7 (`sys-locale.json`) |
| 8 | §8 Empty/Error states | PASS | §8 |
| 9 | §9 State machine | PASS | §9 (7 states) |
| 10 | §10 §36A Domain Traceability | PASS | §10 |
| 11 | §11 Checklist | PASS | This section |
| 12 | §12 Damodaran BC Mapping | PASS | §12 (N/A có giải trình) |
| 13 | §13 I18N keys (JSON) | PASS | §13 |
| 14 | §14 Liên kết (parent/cross-link/context) | PASS | §14 |
| 15 | Không có nút giả / tab giả | PASS | §6 |
| 16 | TNCN / portfolio metrics | N/A | SYS — TAX-001 / CFN xử lý |

**Checklist Result: 15 PASS / 1 N/A / 0 FAIL**

## §12 §36D — Damodaran BC Mapping

| BC | Vai trò với màn | Bằng chứng |
|----|------------------|------------|
| — (không thuộc BC) | Chính sách hiển thị là **hạ tầng trình bày**, không phải tham số đầu vào của bài toán Damodaran | `sys-locale.json` (`sourceClass: "D"`, `source: "Display policy desk · VN formatting"`) |

## §13 I18N keys

> Nguồn chuẩn: `.claude/screens/SYS/106/a/i18n/vi.json` + `en.json` (khớp 1–1 với
> `src/views/sys/106/a/sys106.vm.ts`).

```json
{
  "SYS106_TITLE": "Chính sách hiển thị",
  "SYS106_SUBTITLE": "Định dạng ngày, số và tiền tệ dùng trên toàn hệ thống",
  "SYS106_LOADING": "Đang tải…",
  "SYS106_ERROR": "Đã xảy ra lỗi",
  "SYS106_SAVE": "Lưu",
  "SYS106_CANCEL": "Hủy",
  "SYS106_SECTION_IDENTITY": "Định danh địa phương",
  "SYS106_LOCALE": "Mã địa phương",
  "SYS106_LANGUAGE": "Ngôn ngữ",
  "SYS106_DATE_FORMAT": "Định dạng ngày",
  "SYS106_SECTION_NUMBER": "Định dạng số",
  "SYS106_NUMBER_FORMAT": "Mẫu định dạng số",
  "SYS106_THOUSANDS": "Dấu phân nghìn",
  "SYS106_DECIMAL": "Dấu thập phân",
  "SYS106_SHOW_DECIMAL": "Hiển thị phần thập phân",
  "SYS106_SECTION_CURRENCY": "Định dạng tiền tệ",
  "SYS106_CURRENCY_SYMBOL": "Ký hiệu tiền tệ",
  "SYS106_CURRENCY_CODE": "Mã tiền tệ (ISO 4217)",
  "SYS106_SECTION_PREVIEW": "Xem trước",
  "SYS106_PREVIEW_NUMBER": "Ví dụ số",
  "SYS106_PREVIEW_DATE": "Ví dụ ngày",
  "SYS106_PREVIEW_CURRENCY": "Ví dụ tiền tệ",
  "SYS106_LOCKED": "Khoá ở MVP",
  "SYS106_SAVED": "Đã lưu chính sách hiển thị",
  "SYS106_BROADCAST": "Các màn hình khác sẽ áp dụng định dạng mới.",
  "SYS106_ERROR_RETRY": "Không lưu được chính sách hiển thị.",
  "SYS106_CHANGES_DISCARDED": "Bạn có thay đổi chưa lưu. Hủy bỏ?",
  "SYS106_RETRY": "Thử lại",
  "SYS106_HINT": "Định dạng áp dụng cho mọi báo cáo, bảng và file xuất.",
  "SYS106_ERROR_LOCALE": "Mã địa phương phải có dạng <mã ngôn ngữ>-<MÃ QUỐC GIA>, ví dụ vi-VN.",
  "SYS106_ERROR_SEPARATORS": "Dấu thập phân và dấu phân nghìn phải khác nhau.",
  "SYS106_ERROR_CURRENCY_CODE": "Mã tiền tệ phải là 3 chữ cái theo ISO 4217, ví dụ VND.",
  "SYS106_ERROR_SYMBOL": "Ký hiệu tiền tệ không được để trống.",
  "SYS106_ERROR_NUMBER_FORMAT": "Mẫu định dạng số phải chứa ít nhất một ký tự #.",
  "SYS106_MOCK_NOTICE": "Dữ liệu mô phỏng theo contract backend (fixture)."
}
```

## §14 Liên kết

### 14.1 Liên kết

| Màn | Loại quan hệ | Nội dung | Cơ chế |
|-----|--------------|-----------|--------|
| SYS-101 | **parent (hierarchy)** | Entry point của nhóm SYS; status strip có tile dẫn tới màn này | `parentScreen: 'SYS101A'` |
| SYS-107 | **đã loại** | Cùng ghi resource `/sys/locale` → hợp nhất vào SYS-106, màn + route + artifact đã xoá | — |
| Tất cả màn hình + file xuất | **consumer** | Đọc `locale`, `dateFormat`, `numberFormat`, `currencySymbol` | `links.feedsDecision` |

### 14.2 Context Contracts

| Screen | inherits | requiredParams | restoreOnBack | Bằng chứng |
|--------|----------|----------------|---------------|-----------|
| SYS106A | `[]` | `[]` | `['enterpriseFormDirty']` | R-NAV-04/05 |

### 14.3 Acceptance Criteria

#### AC-1: Nạp chính sách

- **Given** người dùng mở `/view/sys/106/a`
- **When** `GET /api/v1/sys/locale` trả về
- **Then** section định danh hiển thị `vi-VN` / `Tiếng Việt` / `dd/MM/yyyy` (read-only, badge "Khoá ở MVP");
  mẫu số = `#.###`; preview = `1.234.568` / `20/10/2026` / `₫ 1.234.568`.

#### AC-2: Đổi dấu phân nghìn

- **Given** đang chọn dấu phân nghìn `.` và dấu thập phân `,` (mẫu `#.###`)
- **When** đổi dấu phân nghìn sang `,`, dấu thập phân sang `.` và bật phần thập phân
- **Then** mẫu số được dựng lại thành `#,###.##` và preview cập nhật tương ứng
  (`1,234,567.89` → `1,234,567.89`, tiền tệ `₫ 1,234,567.89`).

#### AC-3: Dấu trùng nhau

- **Given** dấu thập phân = dấu phân nghìn
- **When** bấm [Lưu]
- **Then** hiện "Dấu thập phân và dấu phân nghìn phải khác nhau." và **không** gọi PUT.

#### AC-4: Mã tiền tệ sai

- **Given** `currencyCode` = "VN"
- **When** bấm [Lưu]
- **Then** hiện "Mã tiền tệ phải là 3 chữ cái theo ISO 4217, ví dụ VND." và **không** gọi PUT.
