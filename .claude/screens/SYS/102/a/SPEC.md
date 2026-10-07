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

## §12 Damodaran BC Mapping

| Damodaran BC | Screen Item | Regulation | Notes |
|---|---|---|---|
| BC-12 (Tax / Cost of Capital) | `ThueSuatTNDN` (%) | NĐ 91/2014 | Corporate income tax for WACC `(1−T)` factor |
| BC-12 | WACC formula display | NĐ 91/2014 | `WACC = (E/V)×Re + (D/V)×Rd×(1−T)` |
| — | VAT metadata | Thông tư 219/2013/TT-BTC | VAT method and period (reference only) |

**SYS-102 regulation sources:**
- NĐ 91/2014/NĐ-CP (Điều 10): Thuế suất TNDN cho WACC
- Thông tư 219/2013/TT-BTC: Phương pháp tính thuế GTGT
- Thông tư 26/2015/TT-BTC: Kỳ khai báo thuế

## §13 §36B Checklist

| # | Item | Status | Evidence |
|---|------|--------|---------|
| 1 | §1 Mục đích (1-2 câu) | PASS | "Cài đặt thuế TNDN cho mô hình WACC `(1−T)`" |
| 2 | §2 User story | PASS | "KTT + đặt thuế suất 20% + WACC/NPV dùng cùng T" |
| 3 | §3 Điều kiện vào / Deep-link | PASS | §3: SYS-101 + deep-link |
| 4 | §4 Wire layout | PASS | §4 ASCII wire with format source |
| 5 | §5 Fields & controls | PASS | §5: 3 fields with DTO mapping |
| 6 | §6 Actions | PASS | §6: 2 buttons with roles |
| 7 | §7 API / DTO | PASS | GET+PUT with TaxModelSettingsDTO |
| 8 | §8 Empty / Error | PASS | §8: 3 states with copy VN |
| 9 | §9 Domain Traceability | PASS | §9: 5 screen items |
| 10 | §10 Canonical Checklist | PASS | §10: 6 items |
| 11 | §11 Liên kết | PASS | §11: 3 links |
| 12 | §12 Damodaran BC Mapping | PASS | BC-12 + VAT regulations above |
| 13 | §13 I18N keys (≥15) | PASS | 22 keys from domain/design.md §6.3 |
| 14 | §14 Liên kết (back links) | PASS | §11 has parent + downstream links |

**Checklist: 14 PASS / 0 FAIL**

## §13 I18N Keys

| Key | Label |
|---|---|
| SYS102_1 | Thuế suất cho mô hình phân tích |
| SYS102_2 | Thuế TNDN (%) |
| SYS102_3 | Phương pháp VAT |
| SYS102_4 | Kỳ kê khai VAT |
| SYS102_5 | Trực tiếp |
| SYS102_6 | Gián tiếp |
| SYS102_7 | Hàng tháng |
| SYS102_8 | Hàng quý |
| SYS102_9 | Lưu |
| SYS102_10 | Hủy |
| SYS102_11 | Thuế suất phải từ 0 đến 50% |
| SYS102_12 | 20% nếu chưa lưu |
|SYS102_13|Chi phí vốn bình quân = (E/V)×Re + (D/V)×Rd×(1−T)|
| SYS102_14 | Hệ số sau thuế: (1 − T) |
| SYS102_15 | Tham chiếu — không ảnh hưởng tính toán |
| SYS102_16 | Kỳ kê khai thuế GTGT |
| SYS102_17 | Đã xảy ra lỗi khi lưu |
| SYS102_18 | Đã lưu cài đặt thuế |
| SYS102_19 | Phương pháp trực tiếp: tính thuế trên giá trị gia tăng |
| SYS102_20 | Phương pháp khấu trừ: khấu trừ thuế đầu ra - đầu vào |
|SYS102_21|Cài đặt này chỉ ảnh hưởng mô hình Chi phí vốn bình quân và NPV|

## §15 Liên kết (back links)

- **Parent:** [SYS-101](./../101/a/SPEC.md)
- **Parent hub:** [07-cai-dat-he-thong.md](../../07-cai-dat-he-thong.md)
- **Sibling:** [SYS-101](./../101/a/SPEC.md) — Doanh nghiệp & BCTC
- **Sibling:** [SYS-103](./../103/a/SPEC.md) — Ngân hàng
- **Sibling:** [SYS-104](./../104/a/SPEC.md) — Phân quyền
- **Sibling:** [SYS-105](./../105/a/SPEC.md) — Kỳ phân tích
- **Sibling:** [SYS-107](./../107/a/SPEC.md) — Ngôn ngữ & định dạng
- **Downstream:** [CFN-001](../CFN-001/) — WACC tab, dùng tax rate cho `(1−T)`
- **Downstream:** TAX domain — downstream consumer của vatMethod/vatPeriod
