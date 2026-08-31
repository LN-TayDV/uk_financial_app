---
name: fn-form-002-ba-requirements
description: >-
  BA fn-form-002 (Soạn thảo Công thức). Barem standard-fix-process + GATE user OK.
  SPEC đánh dấu THIN/DEFER P2 — MVP chỉ nhân bản + đổi nhãn. Chưa có backend — new-logic.
---

# fn-form-002 — BA (Phase 1)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md) | [standard-fix-process.md](../../../../../../framework/process/standard-fix-process.md)
**Workflow:** [workflow.md](../../workflow.md)
**SPEC nguồn:** [`fn-screen/spa/MAIN-FORM-02/SPEC.md`](../../../../../../../../skills/fn-screen/spa/MAIN-FORM-02/SPEC.md)

## Bổ sung fn-form-002

- MVP THIN/DEFER — không dựng editor kéo-thả đầy đủ, chỉ nhân bản + đổi nhãn công thức có sẵn.
- **Chưa có backend thật** — BA chỉ phạm vi FE mock data.
- Danh mục biến hợp lệ phải khớp SET-FORM-01 (`fn-form-101`) — không tự thêm biến khác.

## Output

Template 9 section + **⛔ Xác nhận** — dùng cấu trúc [business-analysis.md](../../business-analysis.md).

## GATE

User OK → mới Coder. **Coder chỉ được viết `index.vue` + `*.vm.ts` + `*.style.css` mock — không BE.**
