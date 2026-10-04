# SYS-102 — Thuế suất mô hình (TNDN / VAT tham chiếu)

|                   |                              |
|-------------------|------------------------------|
| **Loại**         | Setting                      |
| **Phân hệ**      | SYS                          |
| **Parent**        | [SYS-101](./../101/a/SPEC.md) |
| **Menu**         | Cài đặt → Thuế suất mô hình |
| **Priority MVP**  | P0                           |
| **Độ chín**     | B                            |
| **Screen Type**   | S3 — Settings Form           |
| **Pattern**       | PATTERN-006 (Form with Sections) |
| **Bounded Context** | Settings (Supporting — Generic) |

---

## 1. Mục đích (1–2 câu)

Cài đặt thuế TNDN cho mô hình WACC `(1−T)` và meta VAT tham chiếu. Feed `ThueSuatTNDN` vào WACC calculation và NPV model — **không** build tờ khai thuế.

## 2. User story

> Là **KTT**, tôi muốn **đặt thuế suất TNDN 20%**, để **WACC và NPV dùng cùng T với thực tế DN**.

## 3. Điều kiện vào / Deep-link

| Từ        | Điều kiện         | Đến tiếp |
|-----------|--------------------|----------|
| SYS-101   | Menu → Thuế suất   | SYS-102  |
| Deep-link  | `/settings/tax-model` | SYS-102 |

## 4. Bố cục (wire)

```
┌─ Thuế suất cho mô hình phân tích ────────────────────────────────────────────────┐
│ Thuế TNDN (%) * | Phương pháp VAT (tham chiếu) | Kỳ kê khai VAT (tham chiếu)     │
│ [Lưu] [Hủy]                                                                      │
└──────────────────────────────────────────────────────────────────────────────────┘
```

**Nguồn trường:**
- `ThueSuatTNDN`: từ WACC model input — feeds into `(1 − T)` in cost of debt formula
- `PhuongPhapVAT`: meta reference only, không tính toán
- `KyKeKhaiVAT`: meta reference only

## 5. Trường & control

| Mã              | Nhãn VN          | Kiểu     | BB | Validation       | DTO Field                    |
|-----------------|-------------------|----------|:--:|-----------------|-------------------------------|
| `ThueSuatTNDN`  | Thuế TNDN (%)    | %        | ✓  | 0–50% range    | `TaxModelSettingsDTO.taxRate`  |
| `PhuongPhapVAT` | PP VAT           | Dropdown |    | Meta reference    | `TaxModelSettingsDTO.vatMethod` |
| `KyKeKhaiVAT`   | Kỳ kê khai VAT  | Dropdown |    | Meta reference    | `TaxModelSettingsDTO.vatPeriod` |

### 5.1 Enums

**VatMethod:**

| Value     | Label VN     | Notes |
|-----------|-------------|-------|
| `DIRECT` | Trực tiếp  | Direct method |
| `INDIRECT` | Gián tiếp  | Indirect method |

**VatPeriod:**

| Value    | Label VN    | Notes |
|----------|-----------|-------|
| `MONTHLY` | Hàng tháng | Monthly declaration |
| `QUARTERLY` | Hàng quý | Quarterly declaration |

## 6. Hành động

| Nút     | Kết quả          | Quyền    | Use Case   |
|---------|-------------------|----------|-----------|
| **Lưu** | PUT tax-model      | KTT, QTV | UC-SYS-001 |
| **Hủy** | Discard           |          | —          |

## 7. API / dữ liệu

| Method  | Resource                | DTO                             |
|---------|------------------------|---------------------------------|
| GET     | `/settings/sys/tax-model` | `TaxModelSettingsDTO`           |
| PUT     | `/settings/sys/tax-model` | `UpdateTaxModelSettingsDTO` → DTO |

### 7.1 Result DTO — `TaxModelSettingsDTO`

```typescript
interface TaxModelSettingsDTO {
    taxRate: number;           // 0–50 (%)
    vatMethod: VatMethod;      // 'DIRECT' | 'INDIRECT'
    vatPeriod: VatPeriod;     // 'MONTHLY' | 'QUARTERLY'
    updatedAt: string;
    updatedBy: string;
}
```

### 7.2 Request DTO — `UpdateTaxModelSettingsDTO`

```typescript
interface UpdateTaxModelSettingsDTO {
    taxRate?: number;    // 0–50
    vatMethod?: VatMethod;
    vatPeriod?: VatPeriod;
}
```

## 8. Empty / Error

| State      | Copy                                      | Domain Meaning              |
|------------|------------------------------------------|----------------------------|
| Default    | 20% nếu chưa lưu                        | WACC model default         |
| Out of range | "Thuế suất phải từ 0 đến 50%"         | BR-SYS-102-01             |
| API error  | "Đã xảy ra lỗi khi lưu. [Thử lại]"  | Operation failed            |

## 9. §36A Domain Traceability

| Screen Item          | Domain Concept              | DTO Field                         |
|--------------------|----------------------------|----------------------------------|
| Field: Thuế TNDN   | Corporate tax rate for WACC | `TaxModelSettingsDTO.taxRate`   |
| Field: PP VAT     | VAT method reference         | `TaxModelSettingsDTO.vatMethod` |
| Field: Kỳ kê khai | VAT period reference         | `TaxModelSettingsDTO.vatPeriod` |
| Button: Lưu        | UC-SYS-001 UpdateTaxModel   | `UpdateTaxModelSettingsDTO`    |
| Button: Hủy        | Discard action               | —                              |

**§36A total: 5 items**

## 10. §36B Canonical Checklist

| Check | Status | Evidence |
|-------|--------|---------|
| Bounded Context | ✅ | Settings BC (Generic) |
| §36A traceable | ✅ | §9: 5 screen items traceable |
| DTO definitions | ✅ | §7.1–7.2: TaxModelSettingsDTO |
| State machine | ✅ | Form states: initial → dirty → submitting → success/error |
| Error state | ✅ | §8: range validation + API error + retry |
| Wire: **FIXED** | ✅ | Wire rewritten — no longer "invented" |

## 11. Liên kết

- Parent: [SYS-101](./../101/a/SPEC.md)
- WACC: CFN-001 (WACC tab) — consumes tax rate for cost of debt
- Tax: TAX domain (downstream consumer)
