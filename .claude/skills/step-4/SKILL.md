---
name: step-4
description: >-
  Review/Audit skill — audit §36A, §36B, §36D trên SPEC.md cho toàn bộ 68 màn hình.
  Mặc định READ-ONLY. Chỉ sửa khi user yêu cầu.
version: 1.0
---

# /step-4 — Review All 68 Screens

## ANTI-FABRICATION RULES (STRICT)

```
✅ PHẢI: grep thực sự trong file — không "tưởng có"
✅ PHẢI: đọc file trước khi claim missing
✅ PHẢI: mỗi finding có file:line + rule reference
✅ PHẢI: mỗi finding có P0/P1/P2 classification
❌ KHÔNG: "có lỗi" mà không chỉ file/dòng
❌ KHÔNG: "PASS" khi chưa đọc hết file
❌ KHÔNG: sửa file khi user chưa nói "fix"
```

## PREREQUISITE

```
✅ step-3 DONE (uk-design = DONE)
✅ Tất cả 68 SPEC.md có 14 sections
```

## AUDIT CHECKLIST

### §36A — Domain Traceability

```
[ ] §36A section present
[ ] Table has ≥10 rows
[ ] Columns: Screen Item | Type | Domain Source | DTO Field | Use Case | State(s)
[ ] Every row has Domain Source filled
[ ] Every row has DTO Field filled
```

### §36B — Canonical Standard

```
[ ] §36B section present
[ ] ≥13 checklist rows
[ ] All rows have PASS/FAIL status
[ ] Evidence for each FAIL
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
```

## FINDING CLASSIFICATION

| Level | Meaning | Action |
|---|---|---|
| **P0** | Block — không thể code | STOP, báo user |
| **P1** | Significant gap — cần fix trước code | Ghi nhận |
| **P2** | Polish — có thể fix sau | Ghi nhận |

## PIPELINE

```
1. Đọc MATRIX.md — màn chưa done uk-review
2. Với mỗi màn:
   a. Đọc SPEC.md
   b. Chạy §36A checklist → FAIL → ghi P0/P1
   c. Chạy §36B checklist → FAIL → ghi P0/P1
   d. Chạy §36D checklist → FAIL → ghi P1/P2
   e. Chạy §7 DTO checklist
   f. Chạy §9 State Machine checklist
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
