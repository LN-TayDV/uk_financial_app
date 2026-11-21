---
name: uk-domain
description: >-
  ~~Domain design skill — SUPERSEDED 2026-10-14 by `uk-business`.~~
  Functionality merged into `uk-business/SKILL.md`. This skill is
  preserved for historical reference only. Do not invoke.
  See `uk-business` for the canonical domain design pipeline.
version: 2.0
domain: SHARED
status: SUPERSEDED
superseded_by: uk-business
---

# uk-domain — Domain Design SoT

## ANTI-FABRICATION RULES (STRICT)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. TUYỆT ĐỐI KHÔNG TỰ TẠO ENTITY/DTO.**

```
1. MỌI entity phải có nguồn từ SPEC.md hoặc research output
2. MỌI DTO field phải trace được về SPEC.md §5/§6 (screen item)
3. MỌI business rule phải có rule ID (BR-{CTX}-NNN)
4. MỌI formula phải reference fn-formula.md hoặc CONCEPT_CATALOG
5. KHÔNG BAO GIỜ: "tạo entity X vì UI cần" — UI không định nghĩa entity
6. KHÔNG BAO GIỜ: "thêm field Y" mà không có trong SPEC.md
7. KHI SPEC.md không có field → quay lại SPEC.md, không tự thêm
```

---

## 1. PURPOSE

Domain design cho mỗi màn hình. Mục tiêu: **mỗi screen item trace được về entity,
mỗi action trace được về use case, mỗi DTO field có nguồn.**

---

## 2. PIPELINE

```
1. Đọc SPEC.md (toàn bộ)
2. Đọc CONCEPT_CATALOG (tra cứu metric đã research)
3. Tra cứu fn-formula.md + ACCOUNTING BRIDGE (công thức + INPUT chain)
4. Thiết kế bounded context + entity
5. Viết entity/design.md
6. Viết usecase/UC-*.md
7. Viết rule/BR-*.md
8. Viết DTO definition (trong SPEC.md §7)
9. Update MATRIX.md
```

## 2B. ACCOUNTING → FINANCIAL ANALYSIS BRIDGE

> **Bắt buộc cho mọi financial metric.** Không trace được → metric = NOT READY.

```
Financial Statement (Accounting)
    ↓
Adjustment Items
    ↓
Adjusted Input
    ↓
Formula Chain (fn-formula.md)
    ↓
Output Metric
```

**Accounting → metric trace:**

| Accounting Item | Financial Metric | Adjustment |
|---|---|---|
| EBIT | NOPAT | ×(1−TaxRate) |
| D&A | FCFF component | +D&A (non-cash add-back) |
| CapEx | FCFF / FCFE | −CapEx |
| ΔNWC | FCFF | −ΔNWC |
| Interest Expense | MV_Debt | → PV(Interest, Maturity, Kd) |
| Operating Lease | MV_Debt adj. | → PV(Lease Commitments, Kd) |
| Total Debt | WACC weights | → Market Value conversion |
| Revenue | DSO, Growth | Period-based |
| COGS | DIO | Period-based |
| Accounts Payable | DPO | Period-based |
| Book Debt | Kd | → Synthetic Rating → Spread |

**Every ALGO file MUST contain:**
- Input source (accounting origin)
- Adjustment steps (if any)
- Intermediate calculations
- Output
- Provenance (Damodaran cell / VAS article / user interview)

**Example ALGO trace:**
```
ALGO: calculate_WACC
  INPUT: InterestExpense (Income Statement) → SyntheticRating → DefaultSpread → Kd
  INPUT: β_U (Industry Beta table) → Hamada → β_L
  INPUT: Rf + ERP (Market Data)
  WEIGHT: MV_Debt (PV calc) + MV_Equity (Market)
  OUTPUT: WACC
  PROVENANCE: wacccalc.xls "Synthetic rating" · wacccalc.xls R54 · wacccalc.xls R12
  STATUS: ⚠️ G-01..G-06 MISSING — MV_Debt, SyntheticRating, Kd not in FormulaCatalog
```

**APA domain ALGO must specify AR basis:**
- DSO uses `averageAR = (beginningAR + endingAR) / 2`
- ⚠️ **CRITICAL**: Is `averageAR` gross AR or net of provision? SPEC.md does not define.
- Damodaran convention: uses ending balance (not average), typically net of provision
- Until SPEC.md clarifies: DSO formula is INCOMPLETE (needs AR basis decision)

---

## 3. BOUNDED CONTEXT MAPPING

| Context | Screens | BC Code |
|---|---|---|
| Cash & Liquidity | ACC-001/002/005 | BC-7 |
| Portfolio Management | PFL-001/002 series | BC-14 |
| Analytics Intelligence | ANL-001/002, UID-001 | BC-6 |
| Market Data | SEC-001/002/003 | BC-6 |
| Order Management | ORD-001/002 | BC-14 |
| Tax Management | TAX-001/002 | BC-14 |
| Governance | GOV-001 | N/A |
| Period Management | DAT-001..006 | N/A |
| Formula Management | FRM-001/002 | N/A |
| Settings | SET-001, SYS-101..107 | N/A |
| Receivables | APA-001/002/003/101 | BC-14 |
| Transactions | TSX-001/002/003/101/102 | BC-14 |
| Consolidation | CFN-001..004/101/102 | BC-3/4/5 |
| CAS | CAS-001/002/003/101/102 | BC-7 |
| HOM | HOM-001 | BC-15 |

---

## 4. ENTITY DESIGN

Entity được tạo khi:

```
✅ Có trong SPEC.md §4 Layout như "Entity"
✅ Có trong API endpoint như resource
✅ Có trong research output
❌ KHÔNG: UI field đơn thuần
❌ KHÔNG: computed value
❌ KHÔNG: DTO field mà không có domain meaning
```

---

## 5. DTO DESIGN

DTO được tạo khi:

```
✅ Có API endpoint trong SPEC.md §7
✅ Có screen item cần fetch/persist
❌ KHÔNG: tạo DTO "cho đầy đủ" mà không có trong spec
```

---

## 6. `/step-2` COMMAND

Gõ `/step-2` → chạy domain design cho **tất cả 68 màn hình**.

**Logic:**
1. Đọc MATRIX.md — lấy danh sách màn hình chưa done uk-domain
2. Với mỗi màn: đọc SPEC.md → xác định entity + DTO cần thiết
3. Với mỗi entity: kiểm tra domain/{CTX}/entity/design.md đã có chưa
4. Nếu chưa có: tạo entity/design.md (chỉ khi CÓ source trong SPEC.md)
5. Update SPEC.md §7 với DTO definitions
6. Update MATRIX.md

**ANTI-FABRICATION STEP-2 RULES:**
```
✅ PHẢI: đọc SPEC.md §4/§7 trước khi tạo entity/DTO
✅ PHẢI: grep domain/{CTX}/entity/design.md trước khi tạo mới
✅ PHẢI: nếu field không có trong SPEC.md → STOP, báo user
❌ KHÔNG: tạo entity không có trong SPEC.md
❌ KHÔNG: thêm DTO field không có trong spec
❌ KHÔNG: "theo kinh nghiệm" cho rule/threshold
```
