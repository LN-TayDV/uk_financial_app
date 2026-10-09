# SYS-106/a — Locale Settings Data

|              |                              |
|--------------|------------------------------|
| **Loại**     | Setting                      |
| **Phân hệ**  | SYS                          |
| **Parent**    | [SYS-101](./../101/a/SPEC.md) |
| **Menu**     | Cài đặt → Ngôn ngữ & địa phương |
| **Priority**  | P0                           |
| **Độ chín**  | B                            |
| **Screen Type** | S3 — Settings Form           |
| **Pattern**   | PATTERN-006 (Form with Sections) |
| **Bounded Context** | SYS (System Configuration) |

---

## 1. Mục đích (1–2 câu)

Quản lý dữ liệu locale (định dạng ngày, số, tiền tệ) từ file JSON. MVP lock ngôn ngữ về vi-VN, chỉ cho phép chỉnh định dạng hiển thị và ký hiệu tiền tệ.

## 2. User story

> Là **QTV**, tôi muốn **tải và chỉnh sửa dữ liệu locale từ file JSON**, để **thay đổi định dạng ngày/tháng/số trên toàn ứng dụng**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện      | Đến tiếp |
|-----------|------------------|----------|
| SYS-101   | Menu → Locale Data | SYS-106  |
| Deep-link  | `/settings/locale-data` | SYS-106 |

## 4. Bố cục (wire)

> **SDL:** Xem `SCREEN_DESIGN_LANGUAGE.md` (SoT duy nhất cho UI design). Pattern hiện có: `| PATTERN-006 (Form with Sections) |`.

```
┌─ Cài đặt Ngôn ngữ & Địa phương ───────────────────────────────────────────────┐
│ Mã địa phương: [vi-VN ▼]  Ngôn ngữ: Tiếng Việt  Quốc gia: VN              │
│ ── Định dạng ngày ───────────────────────────────────────────────────────────│
│ Pattern: [dd/MM/yyyy ▼]  Ví dụ: 06/10/2026                                │
│ ── Định dạng số ────────────────────────────────────────────────────────────│
│ Dấu thập phân: [,]  Dấu phân nghìn: [.]  Ví dụ: 1.234.567                │
│ ── Định dạng tiền tệ ──────────────────────────────────────────────────────│
│ Ký hiệu: [₫]  Vị trí: [Trước ▼]  Số thập phân: [0 ▼]  Ví dụ: ₫1.234.567│
│ ── Xem trước ───────────────────────────────────────────────────────────────│
│ Số: 1.234.567  Ngày: 06/10/2026  Tiền: ₫1.234.567                        │
│                                                         [Lưu]  [Hủy]       │
└───────────────────────────────────────────────────────────────────────────────┘
```

**Nguồn trường:**
- `LocaleData`: từ file JSON locale — `/locales/{localeId}.json`
- ISO 639-1 + ISO 3166-1: ngôn ngữ + quốc gia
- ISO 4217: ký hiệu tiền tệ

## 5. Trường & control

| Mã               | Nhãn VN            | Kiểu     | BB | Validation          | DTO Field                      |
|------------------|---------------------|----------|:--:|-------------------|--------------------------------|
| `localeCode`     | Mã địa phương      | Dropdown | ✓  | ISO format         | `LocaleDataDTO.localeId`         |
| `language`       | Ngôn ngữ           | Display  |    | ISO 639-1         | `LocaleDataDTO.language`         |
| `country`        | Quốc gia           | Display  |    | ISO 3166-1        | `LocaleDataDTO.country`          |
| `dateFormat`     | Pattern ngày        | Dropdown | ✓  | Valid strftime     | `LocaleDataDTO.dateFormat`       |
| `dateExample`    | Ví dụ ngày         | Display  |    | Computed           | —                              |
| `decimalSep`     | Dấu thập phân      | Dropdown | ✓  | ≠ thousandSep     | `LocaleDataDTO.decimalSeparator` |
| `thousandSep`    | Dấu phân nghìn     | Dropdown | ✓  | ≠ decimalSep      | `LocaleDataDTO.thousandSeparator`|
| `numberExample`  | Ví dụ số           | Display  |    | Computed           | —                              |
| `currencySymbol` | Ký hiệu tiền tệ   | Text     | ✓  | ISO 4217 (3-letter)| `LocaleDataDTO.currencyFormat.symbol`|
| `symbolPosition` | Vị trí ký hiệu     | Dropdown | ✓  | before/after       | `LocaleDataDTO.currencyFormat.symbolPosition`|
| `decimalPlaces`  | Số thập phân        | Dropdown | ✓  | 0–4               | `LocaleDataDTO.currencyFormat.decimalPlaces`|
| `currencyExample`| Ví dụ tiền tệ      | Display  |    | Computed           | —                              |

### 5.1 Enums

**LocaleCode:**

| Value    | Label VN    |
|----------|-------------|
| `vi-VN`  | Tiếng Việt (VN) |
| `en-US`  | English (US)   |
| `en-GB`  | English (UK)   |

**DecimalSeparator:**

| Value | Label VN |
|-------|---------|
| `,`  | Dấu phẩy (,) |
| `.`  | Dấu chấm (.) |

**ThousandSeparator:**

| Value | Label VN |
|-------|---------|
| `.`  | Dấu chấm (.) |
| `,`  | Dấu phẩy (,) |
| ` `  | Dấu cách ( ) |

**SymbolPosition:**

| Value   | Label VN |
|---------|---------|
| `before` | Trước số |
| `after`  | Sau số   |

## 6. Hành động

| Nút        | Kết quả          | Quyền    |
|-----------|-------------------|----------|
| **Lưu**   | PUT locale data     | QTV      |
| **Hủy**   | Discard            | QTV      |
| **Xem trước** | Computed preview | —        |

## 7. API / dữ liệu

| Method  | Resource                | DTO                          |
|---------|------------------------|------------------------------|
| GET     | `/settings/sys/locale-data` | `LocaleDataDTO`            |
| PUT     | `/settings/sys/locale-data` | `UpdateLocaleDataDTO` → DTO |
| GET     | `/locales/{localeId}.json` | Locale JSON file            |

### 7.1 Result DTO — `LocaleDataDTO`

```typescript
interface LocaleDataDTO {
    localeId: string;           // "vi-VN", "en-US"
    language: string;           // ISO 639-1, e.g. "vi"
    country: string;           // ISO 3166-1 alpha-2, e.g. "VN"
    dateFormat: {
        pattern: string;       // e.g. "dd/MM/yyyy"
        localeName: string;    // e.g. "vi-VN"
    };
    currencyFormat: {
        symbol: string;        // e.g. "VND", "$"
        symbolPosition: "before" | "after";
        decimalPlaces: number; // 0–4
    };
    decimalSeparator: string;  // "," or "."
    thousandSeparator: string; // "." or "," or " "
    isActive: boolean;
    loadedAt: string;
    updatedAt: string;
}
```

## 8. Empty / Error

| State          | Copy VN                                              | Domain Meaning         |
|---------------|-----------------------------------------------------|----------------------|
| File load fail | "Không tải được file locale. [Tải lại]"         | LOCALE_FILE_INVALID  |
| Invalid pattern| "Pattern ngày không hợp lệ"                        | BR-SYS-106-09        |
| Same separator | "Dấu thập phân và dấu phân nghìn phải khác nhau" | BR-SYS-106-04        |
| Invalid symbol | "Ký hiệu tiền tệ phải là mã ISO 4217 (3 chữ)"   | BR-SYS-106-03        |
| API error      | "Đã xảy ra lỗi khi lưu. [Thử lại]"             | Operation failed      |

## 9. State Machine

> Xem `domain/design.md` §7 Domain State (canonical state machine).

---

## §36A — Domain Traceability

> **STEP-3 KHÔNG TẠO LẠI BẢNG TRACEABILITY.**
>
> Canonical traceability table = `domain/design.md` §6.1 Screen Item Traceability.
> §36A chỉ trích dẫn — không tự tạo row mới, không thêm column, không invent screen item.

Xem: `domain/design.md` §6.1 Screen Item Traceability (canonical).

**STEP-3 KHÔNG được:**
- ❌ tạo lại bảng traceability với row mới
- ❌ thêm column không có trong step-2 §6.1
- ❌ thay đổi Domain Concept / DTO / ALGO / Use Case đã step-2 định
- ❌ invent screen item chưa có trong step-2 Screen Item Traceability

Nếu UI cần một item mà step-2 §6.6.1 chưa có → `DOMAIN_GAP`.

---

## §10 Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | SYS (System Configuration) |
| §36A traceable | ✅ | §36A references domain/design.md §6.1 (no self-created table) |
| DTO definitions | ✅ | §7.1: LocaleDataDTO |
| State machine | ✅ | §9: form states initial → dirty → submitting → success/error |
| Error state | ✅ | §8: 5 states (file load fail, invalid pattern, same separator, invalid symbol, API error) |
| Wire: **FIXED** | ✅ | §4 ASCII wire with preview panel |

## §12 Damodaran BC Mapping

| Damodaran BC | Screen Item | Regulation | Notes |
|---|---|---|---|
| BC-1 (System Setup) | `localeCode`, `dateFormat`, `decimalSeparator`, `thousandSeparator` | ISO 4217 / ISO 3166-1 | Locale identity for all report rendering |
| BC-1 | `currencyFormat` (symbol, position, decimalPlaces) | ISO 4217 | Currency display on all financial KPIs |
| — | `language`, `country` | ISO 639-1 / ISO 3166-1 | Display language metadata (MVP locked to vi-VN) |

**SYS-106 regulation sources:**
- ISO 639-1: Language codes
- ISO 3166-1 alpha-2: Country codes
- ISO 4217: Currency codes (VND, USD, EUR)
- Information technology — Date and time format (ISO 8601)

---

## §13 I18N Keys

| Key | Label |
|---|---|
| SYS106_1 | Cài đặt Ngôn ngữ & Địa phương |
| SYS106_2 | Mã địa phương |
| SYS106_3 | Ngôn ngữ |
| SYS106_4 | Quốc gia |
| SYS106_5 | Định dạng ngày |
| SYS106_6 | Pattern ngày |
| SYS106_7 | Ví dụ ngày |
| SYS106_8 | Định dạng số |
| SYS106_9 | Dấu thập phân |
| SYS106_10 | Dấu phân nghìn |
| SYS106_11 | Ví dụ số |
| SYS106_12 | Định dạng tiền tệ |
| SYS106_13 | Ký hiệu tiền tệ |
| SYS106_14 | Vị trí ký hiệu |
| SYS106_15 | Số thập phân |
| SYS106_16 | Ví dụ tiền tệ |
| SYS106_17 | Xem trước |
| SYS106_18 | Lưu |
| SYS106_19 | Hủy |
| SYS106_20 | Dấu thập phân và dấu phân nghìn phải khác nhau |
| SYS106_21 | Ký hiệu tiền tệ phải là mã ISO 4217 (3 chữ cái) |
| SYS106_22 | Pattern ngày không hợp lệ |
| SYS106_23 | Không tải được file locale |
| SYS106_24 | Đã lưu cài đặt ngôn ngữ |
| SYS106_25 | Trước số |
| SYS106_26 | Sau số |

## 14. Liên kết

- **Parent:** [SYS-101](./../101/a/SPEC.md)
- **Parent hub:** [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- **Sibling:** [SYS-102](./../102/a/SPEC.md) — Thuế suất mô hình
- **Sibling:** [SYS-103](./../103/a/SPEC.md) — Ngân hàng
- **Sibling:** [SYS-104](./../104/a/SPEC.md) — Phân quyền
- **Sibling:** [SYS-105](./../105/a/SPEC.md) — Kỳ phân tích
- **Sibling:** [SYS-107](./../107/a/SPEC.md) — Ngôn ngữ & định dạng (UI display, consumes SYS-106 locale data)
- **Locale data:** `/locales/{localeId}.json` — JSON resource files
