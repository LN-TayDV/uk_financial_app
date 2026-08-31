---
name: fn-form-102-coder
description: >-
  Coder fn-form-102. Sau BA OK. Chạy thử công thức + log + lưu test case. KHÔNG BE.
---

# fn-form-102 — Coder (Phase 2)

**Barem:** [bareme.md](../../../../../../framework/process/bareme.md)
**Coder map:** [workflow-coder-map.md](../../workflow-coder-map.md) — **bắt buộc**
**Workflow:** [workflow.md](../../workflow.md)

## Ràng buộc màn

- **Không tạo bất kỳ file Java/ctx module BE nào.**
- 5 công thức mẫu + `compute()`/`buoc()` phải khớp `form001.a.vm.ts` cùng mã công thức.
- Giá trị biến mặc định khớp `data002.a.vm.ts PERIOD_VALUES['2026-Q2']`.
- `chonCongThuc()` phải reset đúng trạng thái chạy thử cũ (SPEC §8, BA §2.2 rule 4).
- `luuTestCase()` phải chặn khi `daChayThu = false` (BA §2.3).
- Không đăng ký `ProgramsManager`.
- **Bài học bắt buộc:** chỉ `.css`; không tự tạo `*.prod-entry.ts`; golden pattern `@Bean`/
  `defineScreenRegistration` + `class extends ScreenModel`; `npm run uk -- sync` sau khi thêm view mới.

## Sau code

- [ ] Chạy checklist test-matrix.md § OP liên quan
- [ ] `npm run uk -- sync` + `vue-tsc --noEmit` + `build-layers.cjs` PASS
- [ ] Báo Review theo skills/code-review/SKILL.md
