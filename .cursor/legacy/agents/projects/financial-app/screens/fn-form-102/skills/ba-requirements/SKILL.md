---
name: fn-form-102-ba-requirements
description: >-
  BA fn-form-102 (Môi trường Kiểm thử Công thức). Barem standard-fix-process + GATE user OK.
  Chưa có backend — new-logic ngoài phạm vi.
---

# fn-form-102 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-FORM-02/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-FORM-02/SPEC.md)

## Bổ sung fn-form-102

- Chạy thử 1/5 công thức mẫu (tập con `form001.a.vm.ts`) với giá trị biến tuỳ chỉnh, log từng bước,
  PASS/FAIL theo epsilon, lưu test case (mock, local).
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data.
- Giá trị biến mặc định phải khớp `data002.a.vm.ts PERIOD_VALUES['2026-Q2']` — không bịa số khác.
- `compute()`/`buoc()` phải khớp đúng logic thật của công thức cùng mã ở `form001.a.vm.ts`.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` + `*.style.css` mock — không BE.**
