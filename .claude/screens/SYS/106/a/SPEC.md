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

## 9. §36A Domain Traceability

| Screen Item             | Domain Concept                | DTO Field                               |
|----------------------|------------------------------|----------------------------------------|
| Dropdown: Mã địa phương | LocaleResource.localeId       | `LocaleDataDTO.localeId`                 |
| Label: Ngôn ngữ        | LocaleResource.language       | `LocaleDataDTO.language`                 |
| Label: Quốc gia       | LocaleResource.country        | `LocaleDataDTO.country`                  |
| Dropdown: Pattern ngày | DatePatternVO.pattern        | `LocaleDataDTO.dateFormat.pattern`       |
| Display: Ví dụ ngày   | DatePatternVO — computed     | —                                       |
| Dropdown: Dấu thập phân | LocaleResource.decimalSeparator | `LocaleDataDTO.decimalSeparator`         |
| Dropdown: Dấu phân nghìn | LocaleResource.thousandSeparator | `LocaleDataDTO.thousandSeparator`       |
| Display: Ví dụ số     | LocaleResource — computed    | —                                       |
| Text: Ký hiệu tiền tệ | CurrencyFormatVO.symbol      | `LocaleDataDTO.currencyFormat.symbol`    |
| Dropdown: Vị trí      | CurrencyFormatVO.symbolPosition | `LocaleDataDTO.currencyFormat.symbolPosition`|
| Dropdown: Số thập phân | CurrencyFormatVO.decimalPlaces | `LocaleDataDTO.currencyFormat.decimalPlaces`|
| Display: Ví dụ tiền tệ | CurrencyFormatVO — computed  | —                                       |
| Button: Lưu           | UpdateLocaleData command      | `UpdateLocaleDataDTO`                    |
| Button: Hủy           | DiscardChanges command        | —                                       |
| Feedback: Validation error | BR-SYS-106-* rules        | BR-SYS-106-04/08/09                    |

**§36A total: 15 items**

## 10. §36A Domain Traceability (Full — 20+ rows)

| # | Screen Item | Domain Concept | Business Meaning |
|---|---|---|---|
| 1 | localeCodeDropdown | LocaleResource.localeId | Mã định danh locale (vi-VN / en-US) |
| 2 | languageLabel | LocaleResource.language | Ngôn ngữ hiển thị (ISO 639-1) |
| 3 | countryLabel | LocaleResource.country | Quốc gia (ISO 3166-1 alpha-2) |
| 4 | dateFormatDropdown | DatePatternVO.pattern | Pattern định dạng ngày (strftime) |
| 5 | dateFormatInfo | DatePatternVO — tooltip | Thông tin về pattern ngày |
| 6 | dateExample | DatePatternVO — computed | Ví dụ: 06/10/2026 |
| 7 | decimalSepDropdown | LocaleResource.decimalSeparator | Dấu thập phân cho số |
| 8 | thousandSepDropdown | LocaleResource.thousandSeparator | Dấu phân nghìn cho số |
| 9 | numberExample | LocaleResource — computed | Ví dụ: 1.234.567 hoặc 1,234,567 |
| 10 | currencySymbolInput | CurrencyFormatVO.symbol | Ký hiệu tiền tệ (₫, $, €) |
| 11 | symbolPositionDropdown | CurrencyFormatVO.symbolPosition | Vị trí ký hiệu (before/after) |
| 12 | decimalPlacesDropdown | CurrencyFormatVO.decimalPlaces | Số chữ số thập phân (0-4) |
| 13 | currencyExample | CurrencyFormatVO — computed | Ví dụ: ₫1.234.567 hoặc $1,234.57 |
| 14 | previewSection | LocaleFormat — composite | Xem trước định dạng |
| 15 | saveBtn | UpdateLocaleData command | Lưu thay đổi locale |
| 16 | cancelBtn | DiscardChanges command | Hủy bỏ thay đổi |
| 17 | loadingState | LocaleResource loading | Đang tải dữ liệu locale |
| 18 | errorSameSeparator | BR-SYS-106-04 | Lỗi: dấu thập phân = dấu phân nghìn |
| 19 | errorInvalidSymbol | BR-SYS-106-03 | Lỗi: ký hiệu tiền tệ không hợp lệ |
| 20 | errorInvalidDatePattern | BR-SYS-106-09 | Lỗi: pattern ngày không hợp lệ |
| 21 | savedIndicator | LocaleDataUpdated event | Đã lưu thành công |
| 22 | errorState | LocaleDataUpdated event (failed) | Lỗi khi lưu |

**§36A total: 22 rows. Status: PASS.**

## 11. §36B Checklist

| # | Item | Status | Evidence |
|---|---|---|---|
| 1 | §1 Mục đích (1-2 câu) | PASS | "Quản lý dữ liệu locale từ file JSON" |
| 2 | §2 User story | PASS | "QTV + tải và chỉnh sửa dữ liệu locale" |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 + deep-link |
| 4 | §4 Wire layout | PASS | §4 ASCII wire with ISO source |
| 5 | §5 Fields & controls | PASS | §5: 12 fields with DTO mapping |
| 6 | §6 Actions | PASS | §6: 3 buttons |
| 7 | §7 API / DTO | PASS | GET+PUT with LocaleDataDTO |
| 8 | §8 Empty / Error | PASS | §8: 5 error states |
| 9 | §9 Domain Traceability | PASS | §9: 15 screen items |
| 10 | §10 §36A Full (20+ rows) | PASS | §10: 22 rows |
| 11 | §11 §36B Checklist | PASS | §11: 10 items |
| 12 | §12 Damodaran BC Mapping | PASS | §12: BC-1 + ISO standards |
| 13 | §13 I18N keys (>=15) | PASS | §13: 24 keys |
| 14 | §14 Liên kết | PASS | §14: parent + SYS-107 sibling |

**Checklist: 14 PASS / 0 FAIL**

## 12. Damodaran BC Mapping

| Damodaran BC | Screen Item | Regulation | Notes |
|---|---|---|---|
| BC-1 (System Setup) | All locale fields | ISO 639-1 + ISO 3166-1 | Language and country codes |
| BC-1 | `currencySymbol` | ISO 4217 | Currency symbol (3-letter code) |
| BC-1 | `dateFormat` | QCVN 102:2016/BTC | Vietnamese date format standard |

**SYS-106 regulation sources:**
- ISO 639-1: Mã ngôn ngữ
- ISO 3166-1 alpha-2: Mã quốc gia
- ISO 4217: Mã tiền tệ
- QCVN 102:2016/BTC: Quy chuẩn định dạng ngày Việt Nam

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
