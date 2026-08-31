---
name: fn-component-selection
description: >-
  Choose FN Vue tags from Component Selection Matrix (tGrid/grid/forms/dialog/shell).
  Use when coding uk.fn view tables, forms, buttons, dialogs, or replacing HTML table;
  triggers: nts-grid, tGrid, bảng, table, formatter, fmtMoney, chọn component.
---

# fn-component-selection — chọn đúng component (không tự chế)

> **SoT chọn component:** [`fn-sceen/vue-ui-components/15-component-selection-matrix.md`](../../fn-sceen/vue-ui-components/15-component-selection-matrix.md)  
> **Fill-width:** [`10-fill-width-layout.md`](../../fn-sceen/vue-ui-components/10-fill-width-layout.md) — trigger *bảng hẹp / khoảng trắng phải* · R-fill-*  
> **Shell hành vi:** `Skill(fn-screen-shell)` + `00` + playbook  
> **Interaction trong control:** `Skill(fn-component-interaction)` + [`12`](../../fn-sceen/vue-ui-components/12-component-interaction-behavior.md)  
> **Archetype layout:** `Skill(fn-financial-layout)` + [`13`](../../fn-sceen/vue-ui-components/13-financial-layout-systems-library.md) — chọn loại màn trước tag  
> **Catalog props:** `Skill(vue-ui-components)` (`01`–`05`, `07`)  
> **SSOT code:** `vue-ui/.../registry.ts` · `NtsGrid.vue` · `tgrid/**` · `fmt.ts`

## Bắt buộc trước khi viết / sửa UI trong `uk.fn/**/view/**`

1. Đọc **15** §1 flowchart + §2 hàng khớp nhu cầu.  
2. Grid/số → **15** §3 (passthrough vs TGrid · `formatter`→`fmt*` · `ensureGridColumnFormats`).  
3. Shell chỗ đặt → **15** §4 + `fn-screen-shell` (`#actions` / `#alert` / dialog).  
4. Không có tag phù hợp → **dừng, hỏi user** — không invent component trong `view/`.

## Hard rules (hay tái phát)

| ID | Tóm tắt |
|----|---------|
| R-comp-01 | Bảng nghiệp vụ = `nts-grid` / `nts-t-grid` — **cấm** `<table>`+`v-for` |
| R-comp-02 | Giữ `<table>` chỉ có **ADR** + vẫn `fmt*` |
| R-comp-20 | Lưu/Xuất/proceed màn ∈ `#actions` |
| R-comp-21 | Không `nts-button-link` khổng lồ cho Lưu — dùng `nts-button` primary |
| R-fmt | Số hiển thị = `fmtNum/fmtMoney/fmtPct/fmtRatio` (cấm Number thô phình chữ) |
| R-fill-01/02 | Grid màn: max-width 2400 + `width="100%"` — xem **10** |

## Grid one-liner

```
nts-grid (mặc định)
  ├─ không ntsControls → GridList passthrough
  └─ có ntsControls    → TGrid
Matrix kỳ CFO: ưu tiên nts-t-grid + formatter fmt*  (thay cfo/002 table khi có ticket)
```

## Cấm trong skill này

- Migrate hàng loạt màn “cho đẹp matrix” — chỉ khi user/ticket.  
- Port ADR-FE-01…03.  
- Mở lại pipeline layout 1→8 research.

## Orchestration

`Skill(screen-agent)` / coder: đụng `view/**/*.{vue,ts}` → **fn-screen-shell** rồi **fn-component-selection** rồi `vue-ui-components` chi tiết props.
