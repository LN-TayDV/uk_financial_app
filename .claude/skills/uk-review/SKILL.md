---
name: uk-review
description: >-
  Review/Audit skill — chạy checklist §36A, §36B, §36D trên SPEC.md.
  Mặc định READ-ONLY. Chỉ sửa khi user yêu cầu. Lệnh: /step-4 — chạy cho toàn bộ 68 màn hình.
version: 1.0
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

## 4. `/step-4` COMMAND

Gõ `/step-4` → chạy audit cho **tất cả 68 màn hình**.

**Logic:**
1. Đọc MATRIX.md — lấy danh sách màn hình chưa done uk-review
2. Với mỗi màn: đọc SPEC.md, chạy checklist
3. Xuất report: PASS/FAIL, P0/P1/P2 findings
4. Update MATRIX.md

**ANTI-FABRICATION STEP-4 RULES:**
```
✅ PHẢI: grep thực sự trong file — không "tưởng có"
✅ PHẢI: đọc file trước khi claim missing
✅ PHẢI: mỗi finding có file:line
✅ PHẢI: mỗi finding có rule reference
❌ KHÔNG: "có lỗi" mà không chỉ file/dòng
❌ KHÔNG: "PASS" khi chưa đọc hết file
❌ KHÔNG: sửa file khi user chưa nói "fix"
```
