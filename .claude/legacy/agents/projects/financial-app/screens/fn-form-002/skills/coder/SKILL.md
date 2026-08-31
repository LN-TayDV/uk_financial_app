---
name: fn-form-002-coder
description: >-
  Coder fn-form-002. Sau BA OK. MVP THIN/DEFER — chỉ nhân bản + đổi nhãn. KHÔNG BE, KHÔNG editor đầy đủ.
---

# fn-form-002 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào.**
- **Không dựng editor kéo-thả đầy đủ** — SPEC đánh dấu THIN/DEFER P2, vượt scope MVP.
- Danh mục biến (`KNOWN_VARIABLES`) phải khớp `view/form/101/a/form101.a.vm.ts`.
- Không đăng ký `ProgramsManager`.
- **Bài học bắt buộc:** chỉ `.css`; không tự tạo `*.prod-entry.ts`; golden pattern `view/cf/101/a/`;
  `npm run uk -- sync` sau khi thêm view mới.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] `npm run uk -- sync` + `vue-tsc --noEmit` + `build-layers.cjs` PASS
- [ ] Báo Review theo skills/code-review/SKILL.md
