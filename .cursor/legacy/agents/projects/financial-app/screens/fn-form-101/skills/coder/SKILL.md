---
name: fn-form-101-coder
description: >-
  Coder fn-form-101. Sau BA OK. CRUD list+form (pattern cf101.a). KHÔNG BE.
---

# fn-form-101 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào.**
- 14 biến seed phải khớp field flat `data002.a.vm.ts`/`sys102.a.vm.ts`.
- `deleteVariable()` phải chặn theo `dungBoiCongThuc` (SPEC §8 rule 3).
- Không đăng ký `ProgramsManager`.
- **Bài học bắt buộc:** chỉ `.css`; không tự tạo `*.prod-entry.ts`; golden pattern CRUD `view/cf/101/a/`;
  `npm run uk -- sync` sau khi thêm view mới.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] `npm run uk -- sync` + `vue-tsc --noEmit` + `build-layers.cjs` PASS
- [ ] Báo Review theo skills/code-review/SKILL.md
