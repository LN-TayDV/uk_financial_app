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
