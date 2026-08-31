---
name: uk-viewport-upgrade
description: >-
  Upgrade one FN Vue screen to match its per-screen UK viewport review
  (uk-viewport-review.md) and Kinjiro/UniversalK anatomy. Use when user says
  uk-viewport, giống UK, refactor theo review, nâng cấp viewport, or touches
  uk.fn view/** after reviews exist.
---

# uk-viewport-upgrade — Per-screen UK twin gate

> **Global archetype SoT:** [`16-uk-classic-viewport.md`](../../fn-sceen/vue-ui-components/16-uk-classic-viewport.md)  
> **Per-screen SoT (thắng chi tiết màn):** `.cursor/agents/projects/financial-app/screens/fn-{id}/uk-viewport-review.md`  
> **Fleet index / prompt:** [`fn-sceen/uk-viewport-reviews/`](../../fn-sceen/uk-viewport-reviews/README.md)  
> **Shell / Area:** `Skill(fn-screen-shell)` + `00` / CHECKLIST

## Khi nào bắt buộc

- User bảo refactor / nâng cấp / “giống UK” / “theo review” một hoặc nhiều màn FN.
- Diff `uk.fn/**/view/{cfo,cf,data,apar,gov,form,sys,home}/**`.

## Quy trình (không bỏ bước)

1. **Xác định Screen ID** (`fn-cf-101`, `fn-cfo-001`, …).
2. **Đọc** `screens/{id}/uk-viewport-review.md`.
   - Không có file → **dừng**: tạo review (Status DRAFT) trước, không sửa Vue.
   - Status `PASS` và user không yêu cầu rework → hỏi trước khi đụng.
3. **Đọc** ảnh UK twin trong §0 (nếu có path) + archetype trong `16`.
4. **Chỉ sửa gap P0 → P1** trong bảng §3 của review; không lan màn khác; không “cleanup SoT” ngoài gap.
5. Giữ BA/mock số liệu; không port header xanh Kinjiro branding.
6. Xong: tick checklist §5; cập nhật Status `READY`→`PASS` hoặc ghi gap còn lại + severity.

## Cấm

- Batch >3 màn trong một turn trừ khi user dán **REFACTOR-ALL-PROMPT** và chỉ định wave.
- Đổi tag sang `nts-t-grid` mà bỏ anatomy (filter 絞り込み, (必須), `#actions`, nested grid…).
- Port logo / global header Kinjiro.
- Mở ADR-FE-01…03; giữ ADR-FE-07 `<table>` trừ khi review ghi “convert ticket”.

## Definition of done (một màn)

- [ ] Anatomy §1 khớp UK twin (zones / scroll owner)
- [ ] Gap P0 = 0 trong review
- [ ] `#actions` order: Thêm → Lưu primary → Xóa danger → phụ
- [ ] Business grid = `nts-t-grid` + `createTGridOptions` (`fillParent`/`stretch`) trong `.uk-app-grid-host`
- [ ] Master: `selectionMode:'row'` + `selectedRowId` + `@row-click`
- [ ] Checklist §5 đã tick; Status cập nhật

## Orchestration

- Trước coder Vue: đọc skill này **và** `fn-screen-shell`.
- Fleet: làm theo wave trong `fn-sceen/uk-viewport-reviews/REFACTOR-ALL-PROMPT.md`.
