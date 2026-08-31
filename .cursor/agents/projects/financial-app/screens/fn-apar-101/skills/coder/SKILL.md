---
name: fn-apar-101-coder
description: >-
  Coder fn-apar-101. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
---

# fn-apar-101 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / master 9 đối tác | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-master-9-đối-tác) |
| CRUD/tab switch (BA §2.5) | § Method-01 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — APAR là `new-logic`, ngoài phạm vi.
- Tên đối tác trong VM phải khớp `data004.a.vm.ts` — dùng `<input list>` + `<datalist>`.
- 2 tab tách panel riêng — không lặp bug "Tier 0" (2 panel hiện cùng lúc).
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới nếu catalog đã có.
- Không đăng ký `ProgramsManager`.
- **3 bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern CRUD theo `view/cf/101/a/`.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] Báo Review theo skills/code-review/SKILL.md
