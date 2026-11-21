# SYS-102 — Entity Design

**Screen:** SYS-102 — Tham số thuế mô hình
**Bounded Context:** SYS — System Configuration (shared platform)
**Spec:** `../SPEC.md` §5, §7
**Contract:** `uk.core/fixtures/api_registry/sys-tax-params.json`

---

## Value Objects

### CitLadderEntryVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| year | number | integer 2000–2100; ladder liên tục (BR-SYS102-05) | Năm tài chính | `citLadder[].year` |
| citPct | number | 0–50 (BR-SYS102-01) | Thuế suất TNDN (%) | `citLadder[].citPct` |
| sourceClass | string | `'A'` (luật) hoặc `'D'` (desk) | Phân loại nguồn | `citLadder[].sourceClass` |
| current | boolean | optional | Năm hiện hành → nguồn của `(1−T)` | `citLadder[].current` |

### VatReferenceVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| method | string | read-only | Phương pháp GTGT (deduction…) | `vatReference.method` |
| filingPeriod | string | read-only | Kỳ kê khai (Q/M) | `vatReference.filingPeriod` |
| note | string | read-only | "Reference only — not in WACC formula" | `vatReference.note` |

> ⚠ BR-SYS102-04: VAT **chỉ là tham chiếu** — không tham gia công thức WACC → hiển thị read-only.

### PolicyBaselineVO

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| sourceClass | string | — | Phân loại nguồn | `policyBaseline.sourceClass` |
| source | string | — | Mô tả nguồn | `policyBaseline.source` |
| defaultCitPct | number | 0–50 | CIT mặc định khi thêm năm mới (BR-SYS102-02) | `policyBaseline.defaultCitPct` |

### AfterTaxFactorVO (computed)

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| value | number | 0.5–1 (với CIT 0–50) | Hệ số `(1−T)` = `1 − citPct/100` | derived từ `citLadder[current]` |

---

## Entity (Aggregate Root)

### ModelTaxParams

| Field | Type | Validation | Description | Source |
|---|---|---|---|---|
| paramsId | string | PK, cố định `'default'` | Định danh singleton | system |
| policyBaseline | PolicyBaselineVO | required | Mức CIT mặc định | contract |
| citLadder | CitLadderEntryVO[] | required, ≥ 1 dòng, liên tục | Thang CIT theo năm | contract |
| vatReference | VatReferenceVO | required, read-only | Tham chiếu GTGT | contract |
| updatedAt | string | read-only | Thời điểm sửa | system (chưa có trong contract) |
| updatedBy | string | read-only | Người sửa | system (chưa có trong contract) |

**Invariants**
- Mọi `citPct` ∈ [0, 50] — BR-SYS102-01.
- Các năm trong `citLadder` **liên tục** (không lỗ hổng) — BR-SYS102-05.
- `vatReference` không ảnh hưởng `afterTaxFactor()` — BR-SYS102-04.

---

## DTOs (SPEC §7 — contract thật)

### Response DTO

| DTO | Fields | Source |
|---|---|---|
| `TaxParamsResponse` | sourceClass, source, how, policyBaseline{...}, citLadder[], vatReference{...}, links | `GET /api/v1/sys/tax` |

### Request DTO

| DTO | Fields | Usage |
|---|---|---|
| `TaxParamsUpdateRequest` | citLadder[], vatReference{...} | `PUT /api/v1/sys/tax` |

> ⚠ `PUT` là fixture passthrough (overlay in-memory, không persist, không validate) — GAP-01.

---

## Empty / Error States

| State | Copy (vi) | Domain Meaning |
|---|---|---|
| `ERROR` (load) | "Đã xảy ra lỗi. [Thử lại]" | `GET` thất bại |
| `ERROR` (save) | "Không lưu được tham số thuế." | `PUT` thất bại |
| validation dải | "Thuế suất phải nằm trong khoảng 0–50%." | BR-SYS102-01 |
| validation lỗ hổng | "Thang thuế suất không được thiếu năm." | BR-SYS102-05 |
| validation năm | "Năm không hợp lệ." | year ngoài 2000–2100 |

---

## Data Source

- **Thang CIT:** `GET /api/v1/sys/tax` → `citLadder[]`.
- **Baseline:** `policyBaseline.defaultCitPct` (20) — giá trị điền khi thêm năm mới.
- **VAT:** `vatReference{}` — read-only.
- **BC Reference:** BC-1 (Data Sources) — tham số đầu vào WACC.
- **Consumed by:** CFN-101 (tính lại WACC khi đổi CIT — BR-SYS102-03).
