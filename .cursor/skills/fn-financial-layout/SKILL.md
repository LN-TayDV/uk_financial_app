---
name: fn-financial-layout
description: >-
  Chọn archetype layout tài chính FN (R-fin-L-*) từ SoT 13 — Bloomberg/FactSet/
  OpenBB/Stripe synthesis map sang app-*-layout + nts-*. Use when new screen,
  đại tu layout, Pulse/Blotter/Inquiry/Master-Detail, or user says financial
  layout / R-fin-L / fn-financial-layout.
---

# fn-financial-layout — Archetype → layout stack (FN)

> **SoT:** [`fn-sceen/vue-ui-components/13-financial-layout-systems-library.md`](../../fn-sceen/vue-ui-components/13-financial-layout-systems-library.md)  
> **Chrome budget:** [`14-chrome-density-budget.md`](../../fn-sceen/vue-ui-components/14-chrome-density-budget.md)  
> **FIRDE memo:** [`fn-sceen/ba-prototype/research/financial-layout-systems-firde.md`](../../fn-sceen/ba-prototype/research/financial-layout-systems-firde.md)  
> **Rule gate:** `.cursor/rules/fn-financial-layout.mdc`.  
> **Sau skill này:** `fn-screen-shell` (00) · `fn-component-selection` (09) · `fn-component-interaction` (12).

## Khi nào

- Màn mới / đại tu bố cục / “tham khảo Bloomberg/Stripe…”  
- Không rõ dùng master-detail vs tab vs dashboard vs inquiry  
- Muốn lấy pattern ngoài mà không phá shell UK  
- KPI strip / inquiry “tốn chiều cao” → densify theo **14**

## Quy trình

1. Đọc **13** §1.4 (P-fin) + §2 (R-fin-L-*) + §2.1 density + §5.4 decision tree.  
2. Đọc **14** R-chrome (≤3 KPI pack · không 2 strip · Pulse default).  
3. Chọn **đúng 1** archetype — ghi `/** R-fin-L-0x … */` đầu `index.vue`.  
4. `app-page-layout density` theo matrix · inquiry/strip `compact` khi blotter.  
5. Atom/molecule theo 09 · 07 · 12. Reference ngoài chỉ [08](../../fn-sceen/vue-ui-components/08-external-refs-gap-map.md).  
6. Gap (saved View, 3-level tabs, column drawer…) → ADR — **cấm** port chrome.

## Conflict

`00`/`01-playbook` > `12` > **13 archetype** > **14 chrome** > `09` tag > `10`/`11` > catalog names.

## Cấm

- Port Launchpad free-float / FAB / toolbar-2  
- Trộn 2 archetype không BA  
- HTML `<table>` matrix (ADR-FE-07)  
- `@keydown` homemade trong `view/` (AP-ix-07)  
- AP-chrome-01…06 (strip columns không compact · 2 strip · Pulse compact · khung grid nở đầy vùng cha)

## Checklist nhanh

- [ ] R-fin-L-* + comment  
- [ ] Anatomy §3 (actions/alert/strip/panes)  
- [ ] Density 14 + page/inquiry/strip  
- [ ] Grid `minRows: 10, maxRows: 15` — cao = row × 30, không nở theo cha (R-chrome-09)  
- [ ] R-fin-IX-* + 12  
- [ ] 08 GAP đã check  
- [ ] `npm run audit:chrome-density`