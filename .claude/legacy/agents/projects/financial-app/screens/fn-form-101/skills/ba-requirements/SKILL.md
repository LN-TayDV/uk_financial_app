---
name: fn-form-101-ba-requirements
description: >-
  BA fn-form-101 (Quản lý Biến số Hệ thống). Barem standard-fix-process + GATE user OK.
  Chưa có backend — new-logic ngoài phạm vi.
---

# fn-form-101 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/SET-FORM-01/SPEC.md`](../../../../../../../../skills/fn-screen/spa/SET-FORM-01/SPEC.md)

## Bổ sung fn-form-101

- CRUD 14 biến chuẩn map field flat BCTC (DATA-02) hoặc SYS (SYS-102).
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data.
- `duongDanBCTC` phải khớp field flat thật của `data002.a.vm.ts`/`sys102.a.vm.ts` — không bịa mã chỉ tiêu khác.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` + `*.style.css` mock — không BE.**
