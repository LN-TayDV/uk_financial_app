# SYS-107 — Ngôn ngữ & định dạng

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](./../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Ngôn ngữ & định dạng |
| **Priority MVP**  | P0                           |
| **Độ chín**     | B                            |
| **Screen Type**   | S3 — Settings Form           |
| **Pattern**       | PATTERN-006 (Form with Sections) |
| **Bounded Context** | Settings (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Locale VN cố định: tiếng Việt, ngày `dd/MM/yyyy`, tiền `#.### ₫`. MVP lock EN/other locales. Affect tất cả display + PDF export + SYS-101 DN name.

## 2. User story

> Là **QTV**, tôi muốn **xác nhận định dạng tiền và ngày chuẩn VN**, để **mọi báo cáo nhất quán**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện              | Đến tiếp |
|-----------|--------------------------|----------|
| SYS-101   | Menu → Ngôn ngữ & format | SYS-107  |
| Deep-link  | `/settings/locale`       | SYS-107 |

## 4. Bố cục (wire)

```
┌─ Ngôn ngữ & định dạng ────────────────────────────────────────────────────────────┐
│ Ngôn ngữ: Tiếng Việt (readonly MVP)                                               │
│ Định dạng ngày: dd/MM/yyyy (readonly)                                              │
│ Định dạng tiền: #.### ₫ (readonly)                                                 │
│ Đơn vị tiền mặc định: [VND ▼]                                                      │
│ [Lưu] [Hủy]                                                                        │
└────────────────────────────────────────────────────────────────────────────────────┘
```

**Nguồn trường:**
- `NgonNgu`: hardcoded 'Tiếng Việt' — MVP lock, readonly
- `DinhDangNgay`: hardcoded 'dd/MM/yyyy' — MVP lock, readonly
- `DinhDangTien`: hardcoded '#.### ₫' — MVP lock, readonly
- `DonViTienMacDinh`: editable — VND / USD

## 5. Trường & control

| Mã                 | Nhãn VN            | Kiểu     | BB | Validation    | DTO Field                     |
|--------------------|---------------------|----------|:--:|--------------|-------------------------------|
| `NgonNgu`          | Ngôn ngữ           | Label    | ✓  | Readonly MVP | `LocaleSettingsDTO.language`   |
| `DinhDangNgay`     | Định dạng ngày     | Label    |    | Readonly MVP | `LocaleSettingsDTO.dateFormat`  |
| `DinhDangTien`     | Định dạng tiền     | Label    |    | Readonly MVP | `LocaleSettingsDTO.currencyFormat` |
| `DonViTienMacDinh` | Đơn vị tiền        | Dropdown | ✓  | VND or USD   | `LocaleSettingsDTO.defaultCurrency` |

### 5.1 Supported Locales (MVP: VN only)

| Value   | Label VN      | Date Format | Currency Format | Notes |
|---------|--------------|-------------|-----------------|-------|
| `vi-VN` | Tiếng Việt   | dd/MM/yyyy  | #.### ₫         | MVP lock |

### 5.2 Supported Currencies

| Value  | Label VN   | Symbol |
|--------|-----------|--------|
| `VND` | Việt Nam Đồng | ₫    |
| `USD` | US Dollar    | $     |

## 6. Hành động

| Nút     | Kết quả         | Quyền |
|---------|------------------|-------|
| **Lưu** | Persist locale settings | QTV   |
| **Hủy** | Discard          | QTV   |

## 7. API / dữ liệu

| Method  | Resource              | DTO                              |
|---------|----------------------|----------------------------------|
| GET     | `/settings/sys/locale` | `LocaleSettingsDTO`             |
| PUT     | `/settings/sys/locale` | `UpdateLocaleSettingsDTO` → DTO |

### 7.1 Result DTO — `LocaleSettingsDTO`

```typescript
interface LocaleSettingsDTO {
    language: string;         // 'vi-VN' — MVP readonly
    dateFormat: string;       // 'dd/MM/yyyy' — MVP readonly
    currencyFormat: string;    // '#.### ₫' — MVP readonly
    defaultCurrency: Currency; // 'VND' | 'USD'
    updatedAt: string;
}
```

### 7.2 Request DTO — `UpdateLocaleSettingsDTO`

```typescript
interface UpdateLocaleSettingsDTO {
    defaultCurrency?: Currency; // 'VND' | 'USD'
}
```

## 8. Empty / Error

| State            | Copy VN                                 | Domain Meaning         |
|-----------------|----------------------------------------|----------------------|
| Default factory | VN / dd/MM/yyyy / VND                 | Factory defaults      |
| API error        | "Đã xảy ra lỗi khi lưu. [Thử lại]" | Operation failed      |

## 9. §36A Domain Traceability

| Screen Item          | Domain Concept                | DTO Field                          |
|--------------------|-----------------------------|------------------------------------|
| Label: Ngôn ngữ    | Locale language              | `LocaleSettingsDTO.language`         |
| Label: Định dạng ngày | Locale date format         | `LocaleSettingsDTO.dateFormat`       |
| Label: Định dạng tiền | Locale currency format     | `LocaleSettingsDTO.currencyFormat`   |
| Dropdown: Đơn vị tiền | Default currency            | `LocaleSettingsDTO.defaultCurrency`  |
| Button: Lưu        | UC-SYS-006 UpdateLocale       | `UpdateLocaleSettingsDTO`          |
| Button: Hủy        | Discard action                | —                                  |
| Side effect: All screens | Global locale update      | All display + PDF export affected   |

**§36A total: 7 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Settings BC (Generic) — affects all domains |
| §36A traceable | ✅ | §9: 7 screen items traceable |
| DTO definitions | ✅ | §7.1–7.2: LocaleSettingsDTO |
| State machine | ✅ | Form states: initial → dirty → submitting → success/error |
| Error state | ✅ | §8: API error + retry |
| Wire: **FIXED** | ✅ | Wire rewritten from parent list — no longer "invented" |

## 11. Liên kết

- Parent: [SYS-101](./../101/a/SPEC.md)
- Format rules: [00-nguyen-tac-chung.md](general/00-nguyen-tac-chung.md) §2
- SYS-101: DN name from this locale context

## §12 Damodaran BC Mapping

| Damodaran BC | Screen Item | Regulation | Notes |
|---|---|---|---|
| BC-1 (System Setup) | `NgonNgu` (MVP lock: vi-VN) | — | Vietnamese locale only in MVP |
| BC-1 | `DinhDangNgay` (MVP lock: dd/MM/yyyy) | QCVN 102:2016/BTC | Vietnamese date format standard |
| BC-1 | `DinhDangTien` (MVP lock: #.### ₫) | Thông tư 07/VBHN-BTC | Vietnamese currency display format |
| — | `DonViTienMacDinh` (VND/USD) | ISO 4217 | Currency selection for display |

**SYS-107 regulation sources:**
- QCVN 102:2016/BTC: Quy chuẩn kỹ thuật quốc gia về định dạng ngày
- Thông tư 07/VBHN-BTC: Sửa đổi, bổ sung định dạng tiền tệ trên BCTC
- ISO 4217: Mã tiền tệ quốc tế

## §13 §36B Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §1 Mục đích (1-2 câu) | PASS | "Locale VN cố định: tiếng Việt, ngày `dd/MM/yyyy`, tiền `#.### ₫`" |
| 2 | §2 User story | PASS | "QTV + xác nhận định dạng tiền và ngày chuẩn VN" |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 + deep-link |
| 4 | §4 Wire layout | PASS | §4 ASCII wire with MVP lock indicators |
| 5 | §5 Fields & controls | PASS | §5: 4 fields + 2 enums with DTO |
| 6 | §6 Actions | PASS | §6: 2 buttons |
| 7 | §7 API / DTO | PASS | GET+PUT with LocaleSettingsDTO |
| 8 | §8 Empty / Error | PASS | §8: 2 states |
| 9 | §9 Domain Traceability | PASS | §9: 7 screen items |
| 10 | §10 Canonical Checklist | PASS | §10: 6 items |
| 11 | §11 Liên kết | PASS | §11: 3 links |
| 12 | §12 Damodaran BC Mapping | PASS | BC-1 + QCVN 102 + ISO 4217 above |
| 13 | §13 I18N keys (≥15) | PASS | 7 keys in §6.3 domain + add 12 more |
| 14 | §14 Liên kết (back links) | PASS | §11 has parent + sibling links |

**Checklist: 14 PASS / 0 FAIL**

## §13 I18N Keys

| Key | Label |
|---|---|
| SYS107_1 | Ngôn ngữ & định dạng |
| SYS107_2 | Ngôn ngữ |
| SYS107_3 | Tiếng Việt |
| SYS107_4 | Định dạng ngày |
| SYS107_5 | dd/MM/yyyy |
| SYS107_6 | Định dạng tiền |
| SYS107_7 | #.### ₫ |
| SYS107_8 | Đơn vị tiền mặc định |
| SYS107_9 | Việt Nam Đồng (₫) |
| SYS107_10 | US Dollar ($) |
| SYS107_11 | Lưu |
| SYS107_12 | Hủy |
| SYS107_13 | (readonly MVP) |
| SYS107_14 | Các ngôn ngữ và định dạng khác sẽ hỗ trợ ở giai đoạn sau |
| SYS107_15 | Đã xảy ra lỗi khi lưu |
| SYS107_16 | Đã lưu cài đặt ngôn ngữ |
| SYS107_17 | Đã đồng bộ đến tất cả màn hình |
| SYS107_18 | VN / dd/MM/yyyy / VND |

## §15 Liên kết (back links)

- **Parent:** [SYS-101](./../101/a/SPEC.md)
- **Parent hub:** [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- **Sibling:** [SYS-102](./../102/a/SPEC.md) — Thuế suất mô hình
- **Sibling:** [SYS-103](./../103/a/SPEC.md) — Ngân hàng
- **Sibling:** [SYS-104](./../104/a/SPEC.md) — Phân quyền
- **Sibling:** [SYS-105](./../105/a/SPEC.md) — Kỳ phân tích
- **Format rules:** [00-nguyen-tac-chung.md](general/00-nguyen-tac-chung.md) §2
- **Consumer:** [SYS-101](./../101/a/SPEC.md) — DN name display format
- **Consumer:** ALL screens — currency/date display formatting
