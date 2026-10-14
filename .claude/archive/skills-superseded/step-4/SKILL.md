---
name: step-4
description: >-
  Review/Audit skill — audit §36A, §36B, §36D, §7, §9 trên SPEC.md cho toàn bộ 68 màn hình.
  DOMAIN TRACEABILITY là trọng tâm. Mặc định READ-ONLY.
version: 2.0
---

# /step-4 — Review All 68 Screens

> **Domain trace là P0. Không trace được = không pass.**

## MỤC TIÊU

Audit toàn bộ 68 SPEC.md:
- §36A: Mỗi screen item trace được về domain artifact (ALGO/DTO/UC)
- §36B: Canonical standard compliance
- §36D: I18N compliance
- §7: DTO definitions từ domain
- §9: State machine

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: grep thực sự trong file — không "tưởng có"
✅ PHẢI: đọc domain/design.md §10 trước khi audit §36A
✅ PHẢI: mỗi KPI trace được về ALGO output
✅ PHẢI: mỗi finding có file:line + rule reference
✅ PHẢI: mỗi finding có P0/P1/P2 classification
❌ KHÔNG: "có lỗi" mà không chỉ file/dòng
❌ KHÔNG: "PASS" khi chưa đọc hết file
❌ KHÔNG: sửa file khi user chưa nói "fix"
```

## PREREQUISITE

```
✅ step-2 DONE (domain/design.md + ALGO files + DTOs)
✅ step-3 DONE (SPEC.md 14 sections)
✅ Tất cả 68 SPEC.md có §36A table
```

## AUDIT CHECKLIST

### §36A — Domain Traceability (PRIMARY — P0 if fail)

```
[ ] §36A section present
[ ] Table rows = step-2 §6.1 Screen Item Traceability (KHÔNG yêu cầu >= 30)
[ ] Columns: Screen Item | Type | Domain Meaning | DTO Field | ALGO | Use Case | State(s)
[ ] Mỗi KPI có Domain Meaning (trả lời được "cho biết gì?")
[ ] Mỗi KPI trace được về ALGO output
[ ] Mỗi chart trace được về ALGO output
[ ] Mỗi table trace được về ALGO output
[ ] Mỗi filter trace được về ALGO input (query params)
[ ] Mỗi row có Domain Meaning đầy đủ
[ ] Không có orphan UI (item nào không trace được -> P0)
[ ] §36A table = trích dẫn từ domain/design.md §6.1 (KHÔNG tự tạo row mới)
```

### §36B — Canonical Standard

```
[ ] §36B section present
[ ] Checklist rows = step-2 §6.2 Domain Traceability Summary
[ ] All rows have PASS/FAIL status
[ ] Evidence for each FAIL
```

### §36D — I18N Compliance

```
[ ] §13 I18N keys section present
[ ] All keys use screen prefix (CTX-NNN_KEY)
[ ] No hardcoded text in wireframe
[ ] vi.json and en.json aligned
```

### §7 — DTO Definitions (từ domain)

```
[ ] TypeScript interface for every API endpoint
[ ] Every field has type annotation
[ ] Request DTO and Response DTO separated
[ ] DTOs trace về domain/design.md §7
```

### §9 — State Machine

```
[ ] State machine section present
[ ] Transitions documented
[ ] State: INITIAL / LOADING / LOADED / ERROR present
[ ] UI State / Application State / Domain State được phân biệt
```

## FINDING CLASSIFICATION

| Level | Meaning | Action |
|---|---|---|
| **P0** | Block — không thể code. Không trace được về domain. | STOP, báo user |
| **P1** | Significant gap — cần fix trước code | Ghi nhận |
| **P2** | Polish — có thể fix sau | Ghi nhận |

## AUDIT FLOW

```
1. Đọc MATRIX.md — màn chưa done uk-review
2. Với mỗi màn:
   a. Đọc SPEC.md
   b. Đọc domain/design.md §6.1 Screen Item Traceability (canonical traceability table)
   c. §36A: trace mỗi KPI/chart/table về ALGO -> FAIL = P0
      §36A table phải = trích dẫn từ domain/design.md §6.1
   d. §36B checklist -> FAIL = P1/P2
   e. §36D checklist -> FAIL = P1/P2
   f. §7 DTO checklist -> FAIL = P1
   g. §9 State Machine checklist -> FAIL = P1
3. Tạo .claude/step4_audit_report.md
4. Nếu 0 P0: Update MATRIX uk-review = PASS
   Nếu có P0: Update MATRIX uk-review = FAIL
```

## OUTPUT

- `.claude/step4_audit_report.md` — finding report
- `MATRIX.md` — uk-review column = PASS/FAIL

## STOP CONDITION

```
✅ Tất cả 68 screens audited
✅ step4_audit_report.md tạo xong
✅ MATRIX.md uk-review = PASS hoặc FAIL (với P0 list)
```

## SECOND PASS (bắt buộc)

Sau checklist, chạy second pass — tìm >= 3 vấn đề ẩn:

1. **Trace backward**: KPI → ALGO output → Domain Service method
2. **Trace forward**: DTO field → UI element → State
3. **Edge cases**: Empty state có domain meaning? Error state có operation meaning?
4. **I18N**: Hardcoded text còn lại? Key mismatch vi/en?

## STEP-4 KHÔNG TẠO MỚI

STEP-4 là **READ-ONLY audit**.

STEP-4 KHÔNG được:
```text
❌ tạo lại traceability table
❌ thêm screen item
❌ sửa SPEC.md
❌ tạo domain artifact
❌ thêm business rule / event / concept
❌ research lại Damodaran (step-1 đã mapping candidate domain)
❌ research lại business purpose / concept / rule / event / relationship
```

STEP-4 chỉ **đọc** và **so sánh**.
