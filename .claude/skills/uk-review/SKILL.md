---
name: uk-review
description: >-
  Review/Audit skill — chạy checklist §36A, §36B, §36D trên SPEC.md.
  Mặc định READ-ONLY. Chỉ sửa khi user yêu cầu. Lệnh: /fn-review (hoặc /uk-review) — chạy cho toàn bộ 68 màn hình.
  (Lệnh /step-4 đã được archive 2026-10-14; functionality tích hợp vào uk-review.)
version: 1.0
domain: SHARED
status: ACTIVE
inputs: [SPEC.md, Domain SoT, HTML mock]
outputs: [audit report (checklist §36A, §36B, §36D), domain traceability matrix]
depends_on: [uk-business, uk-domain, uk-design]
---

# uk-review — Reviewer/Auditor SoT

## ANTI-FABRICATION RULES (STRICT)

> **ĐÂY LÀ BƯỚC DỄ BỊA NHẤT. TUYỆT ĐỐI KHÔNG SỬA KHI CHƯA CÓ EVIDENCE.**

```
1. MỌI finding phải có file:line cụ thể — không "có vấn đề"
2. MỌI P0/P1 phải có rule reference (§36A-1, §36B-3, etc.)
3. MỌI fix phải chỉ rõ file nào sửa, dòng nào
4. KHÔNG BAO GIỜ: claim "section missing" khi chưa đọc file
5. KHÔNG BAO GIỜ: "đọc qua" — phải đọc thực sự bằng grep/read
6. KHÔNG BAO GIỜ: sửa file khi user chưa nói "fix"
7. KHI SPEC.md có §36A nhưng empty → vẫn FAIL
```

---

## 1. PURPOSE

Gate cuối cùng trước code. Bắt lỗi trước user.

---

## 2. AUDIT CHECKLIST

### §36A — Domain Traceability

```
[ ] §36A section present (search: "§36A" or "Domain Traceability")
[ ] Table has ≥10 rows
[ ] Table has columns: Screen Item | Type | Domain Source | DTO Field | Use Case | State(s)
[ ] Every row has Domain Source filled
[ ] Every row has DTO Field filled
[ ] Every row has Use Case reference
[ ] Every row has State(s) reference
```

### §36B — Canonical Standard

```
[ ] §36B section present
[ ] ≥13 checklist rows
[ ] All rows have PASS/FAIL status
[ ] Evidence provided for each FAIL
```

### §36D — I18N Compliance

```
[ ] §13 I18N keys section present
[ ] All keys use screen prefix (CTX-NNN_KEY)
[ ] No hardcoded text in wireframe
```

### §7 — DTO Definitions

```
[ ] TypeScript interface for every API endpoint
[ ] Every field has type annotation
[ ] Request DTO and Response DTO separated
```

### §9 — State Machine

```
[ ] State machine section present
[ ] ≥3 states defined
[ ] Transitions documented
[ ] Trigger events per transition
```

---

## 3. FINDING CLASSIFICATION

| Level | Meaning | Action |
|---|---|---|
| **P0** | Block — không thể code | STOP, báo user ngay |
| **P1** | Significant gap — cần fix trước code | Ghi nhận, fix nếu user yêu cầu |
| **P2** | Polish — có thể fix sau | Ghi nhận |

---

## 4. `/fn-review` (hoặc `/uk-review`) COMMAND

> Lệnh `/step-4` đã được archive 2026-10-14. Functionality giờ tích
> hợp vào `uk-review` — gõ `/fn-review` hoặc `/uk-review` thay thế.

Gõ `/fn-review` → chạy audit cho **tất cả 68 màn hình**.

**Logic:**
1. Đọc MATRIX.md — lấy danh sách màn hình chưa done uk-review
2. Với mỗi màn: đọc SPEC.md, chạy checklist
3. Xuất report: PASS/FAIL, P0/P1/P2 findings
4. Update MATRIX.md

**ANTI-FABRICATION RULES (from archived step-4):**
```
✅ PHẢI: grep thực sự trong file — không "tưởng có"
✅ PHẢI: đọc file trước khi claim missing
✅ PHẢI: mỗi finding có file:line
✅ PHẢI: mỗi finding có rule reference
❌ KHÔNG: "có lỗi" mà không chỉ file/dòng
❌ KHÔNG: "PASS" khi chưa đọc hết file
❌ KHÔNG: sửa file khi user chưa nói "fix"

---

## §EXCEL — Financial Calculation Verification (Damodaran)

> **Applies when:** auditing financial calculation code, formula implementation, or domain service
> **Source:** Damodaran workbooks (capstru.xlsx, fcffginzu.xlsx, wacccalc.xls)

### §EXCEL-01: Formula traceability to Damodaran cell

| | |
|---|---|
| **Check** | Every financial metric has source: file!cell reference |
| **Test** | grep cell reference in source code matches EXTRACTION_MATRIX |
| **Evidence** | `ICR → capstru.xlsx D7`, `d1 → fcffginzu.xlsx B20` |
| **P0 if** | Formula implemented but no Damodaran cell reference found |

### §EXCEL-02: WACC invariant — Kd_AT ≤ WACC ≤ Ke

| | |
|---|---|
| **Check** | Computed WACC satisfies: after-tax cost of debt ≤ WACC ≤ cost of equity |
| **Test** | `assert kd_at <= wacc <= ke` |
| **Evidence** | `capstru.xlsx C19 = C15*C18+C16*C17` → 0.0488 ≤ 0.0923 ≤ 0.111 |
| **P0 if** | WACC outside [Kd_AT, Ke] range |

### §EXCEL-03: Hamada — β_L ≥ β_U

| | |
|---|---|
| **Check** | Levered beta ≥ unlevered beta for positive D/E and positive tax |
| **Test** | `hamada_unlever(1.4, 0.4, 0.2) = 1.061; assert 1.4 >= 1.061` |
| **Evidence** | `capstru.xlsx B50 = B39/(1+B47/(1-B47)*(1-B46))` |
| **P0 if** | β_L < β_U (wrong formula direction — likely multiplication instead of division) |

### §EXCEL-04: Terminal Value — WACC > g

| | |
|---|---|
| **Check** | WACC must exceed terminal growth rate for Gordon Growth convergence |
| **Test** | `assert wacc > growth_rate` |
| **Evidence** | `fcffsimple.xlsx C19 = C11*(1+C18)/(C18-$C$16)` |
| **P0 if** | WACC ≤ growth rate (division by zero or negative TV) |

### §EXCEL-05: Country ERP lookup

| | |
|---|---|
| **Check** | Vietnam → 12.5%, US → 5.5% |
| **Test** | `assert country_erp("Vietnam") == 0.125; assert country_erp("US") == 0.055` |
| **Evidence** | `wacccalc.xls` Country ERP sheet (158 rows, 144 countries + 11 regional) |
| **P0 if** | Lookup returns wrong value or raises error for known country |

### §EXCEL-06: Tax rate lookup

| | |
|---|---|
| **Check** | Vietnam → 20%, US → 21% |
| **Test** | `assert tax_rate("Vietnam") == 0.20; assert tax_rate("US") == 0.21` |
| **Evidence** | `wacccalc.xls` Tax Rates sheet (175 rows, 161 countries) |
| **P0 if** | Lookup returns wrong value |

### §EXCEL-07: Synthetic rating — correct ICR band mapping

| | |
|---|---|
| **Check** | ICR 5.0 → Baa2/BBB, spread 1.6% (Large Mfg); ICR 3.5 → Ba1/BB+, spread 2.4% |
| **Test** | `grade, spread = synthetic_rating(5.0, "LARGE_MFG"); assert grade == "Baa2/BBB"` |
| **Evidence** | `capstru.xlsx D8 = VLOOKUP(D7,A15:D29,3)` |
| **P0 if** | Wrong grade or spread for given ICR |

### §EXCEL-08: Black-Scholes — d2 = d1 − σ×√T

| | |
|---|---|
| **Check** | d2 = d1 − volatility × sqrt(time) |
| **Test** | `assert abs(d2 - (d1 - sigma * sqrt(T))) < epsilon` |
| **Evidence** | `fcffginzu.xlsx B23 = B20-B13*SQRT(C17)` |
| **P0 if** | d2 ≠ d1 − σ√T |

### §EXCEL-09: Merton — C ≥ 0 (limited liability)

| | |
|---|---|
| **Check** | Call option value is non-negative for all valid inputs |
| **Test** | `assert merton_call(100, 80, 0.045, 0.03, 0.25, 3.0) >= 0` |
| **Evidence** | `fcffginzu.xlsx C26 = C17*EXP(...)*B21-C16*EXP(...)*B24` |
| **P0 if** | Call value < 0 (limited liability violation) |

### §EXCEL-10: Hamada round-trip identity

| | |
|---|---|
| **Check** | β_L → β_U → β_L returns original value |
| **Test** | `beta_u = hamada_unlever(1.4, 0.4, 0.2); beta_l = hamada_relever(beta_u, 0.4, 0.2); assert abs(beta_l - 1.4) < 1e-10` |
| **Evidence** | Round-trip must hold for any β_L, D/E, t |
| **P0 if** | Round-trip produces different β_L |

### §EXCEL-11: ICR — zero interest convention

| | |
|---|---|
| **Check** | Interest = 0 → ICR = 10,000,000 (Damodaran convention) |
| **Test** | `assert interest_coverage_ratio(100, 0) == 10_000_000.0` |
| **Evidence** | `capstru.xlsx D7 = IF(F4>0,F3/F4,10000000)` |
| **P0 if** | Returns different value or raises error |

### §EXCEL-12: Kd floor — 0.5% minimum

| | |
|---|---|
| **Check** | Pre-tax cost of debt has 0.5% floor |
| **Test** | `assert pre_tax_cost_of_debt(0.001, 0.004, 0) >= 0.005` |
| **Evidence** | Damodaran convention — pre-tax Kd never below 0.5% |
| **P1 if** | Kd < 0.5% without user override |
```
