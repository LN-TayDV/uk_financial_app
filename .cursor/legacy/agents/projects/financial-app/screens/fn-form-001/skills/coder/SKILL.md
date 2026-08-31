---
name: fn-form-001-coder
description: >-
  Coder fn-form-001. Sau BA OK. Đọc workflow-coder-map. Chỉ Vue hoá UI với mock data — KHÔNG BE.
---

# fn-form-001 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Quét theo method

| Method | Coder map |
|--------|-----------|
| `mount()` / catalog mock | [§ Method-01](../../workflow-coder-map.md#method-01--mount--load-catalog-mock) |
| `tinhThu()`/`nhanBan()`/`toggleDongBang()` | § Method-01 |

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào** — FORM là `new-logic`.
- Catalog công thức chỉ lấy từ `formulas-map.md` — không bịa thêm công thức.
- Số liệu Tính thử phải khớp `data002.a.vm.ts`/`sys102.a.vm.ts` — không tự bịa số khác.
- Component/layout: tra `vue-ui-components/README.md` trước, không tạo component mới (kể cả graph phụ thuộc).
- Không đăng ký `ProgramsManager` trừ khi user xác nhận riêng.
- **Bài học bắt buộc:** chỉ `.css` (không `.scss`); không tự tạo `*.prod-entry.ts`; golden pattern
  `@Bean`/`defineScreenRegistration` + `class extends ScreenModel` theo `view/cf/101/a/` hoặc `view/gov/001/a/`;
  chạy `npm run uk -- sync` sau khi thêm view mới.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] `npm run uk -- sync` + `vue-tsc --noEmit` + `build-layers.cjs` PASS
- [ ] Báo Review theo skills/code-review/SKILL.md
