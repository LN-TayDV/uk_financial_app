---
name: vue-ui-components
description: >-
  Catalog toàn bộ Vue component & layout dùng chung của financial-app (vue-ui +
  screen-runtime) — dùng BẮT BUỘC trước khi viết bất kỳ .vue/.vm.ts nào, để tái sử dụng
  component có sẵn thay vì tạo mới. Kích hoạt khi code màn hình mới, thêm form/grid/dialog,
  chọn layout cho màn, hoặc khi cần biết "đã có component nào làm việc X chưa".
---

# vue-ui-components — dùng lại, không tạo mới

Bộ tài liệu đầy đủ ở [`.claude/fn-sceen/vue-ui-components/`](../../fn-sceen/vue-ui-components/README.md)
(chuyển từ `.claude/docs/vue-ui-components/` ngày 15/07/2026 khi hợp nhất toàn bộ tài liệu dự án
vào `.claude/fn-sceen/` — xem [`fn-sceen/MASTER.md`](../../fn-sceen/MASTER.md) §8).

## Luật cốt lõi

> **Trước khi viết code UI, luôn tra bộ tài liệu này trước.** Chỉ tạo component mới khi đã
> xác nhận không có gì trong danh mục đáp ứng được — và khi đó phải dừng, báo user theo luật
> "logic/pattern mới" ở `CLAUDE.md` root (áp dụng chung cho Coder phase của Screen Agent).
>
> **Riêng tầng screen layout (§ [01-screen-layouts.md](../../fn-sceen/vue-ui-components/01-screen-layouts.md))
> linh hoạt hơn tầng component:** 16 layout khung màn là điểm tham khảo, không phải khuôn cứng.
> Layout có sẵn không hợp tự nhiên với 1 màn cụ thể → cứ nghiên cứu/đề xuất layout mới, đừng ép
> nội dung vừa layout sẵn có. Component/control bên trong (`nts-*`) vẫn giữ nguyên tắc dùng lại
> nghiêm ngặt như trên.

## Cấu trúc 2 tầng cần nhớ

1. **Screen layout** (`screen-runtime`) — khung màn: `screen-layout` (shell, mọi màn) + 1 trong 16 content layout (`app-page-layout`, `app-dashboard-layout`, `app-form-layout`, `app-inquiry-layout`, ...). Chọn theo bảng "financial layout guide" ở [01-screen-layouts.md](../../fn-sceen/vue-ui-components/01-screen-layouts.md) — đây là bảng **có sẵn trong code** (`financial-layout-guide.ts`), không tự nghĩ layout mới.
2. **UI component** (`vue-ui`) — control/grid/dialog/... bên trong content layout. Đăng ký toàn cục qua `registry.ts`, dùng thẳng bằng kebab-case tag (`<nts-date-picker>`, `<nts-grid>`, ...), **không cần `import`**.

## Bản đồ tra cứu

| Cần | Đọc |
|---|---|
| **Checklist ngắn (Lane C · U0)** | [CHECKLIST-vue-edit.md](../../fn-sceen/vue-ui-components/CHECKLIST-vue-edit.md) — **đọc trước** |
| **UI Constitution U1 (Articles I–III+)** | [09-uk-fn-vue-design-constitution.md](../../fn-sceen/vue-ui-components/09-uk-fn-vue-design-constitution.md) + [`fn-uk-constitution.md`](../../fn-uk-constitution.md) — reference; `.claude/LAW.md` là SSOT |
| **Hành vi shell (on-demand)** | [00](../../fn-sceen/vue-ui-components/00-uks-fe-layout-interaction-contract.md) + `Skill(fn-screen-shell)` |
| **Playbook dialog/focus (on-demand)** | [00b](../../fn-sceen/vue-ui-components/00b-uks-fe-interaction-playbook.md) |
| **Keyboard/selection (on-demand)** | [12](../../fn-sceen/vue-ui-components/12-component-interaction-behavior.md) + `Skill(fn-component-interaction)` |
| **Archetype layout** | [13](../../fn-sceen/vue-ui-components/13-financial-layout-systems-library.md) + `Skill(fn-financial-layout)` |
| **Chọn tag component** | [15](../../fn-sceen/vue-ui-components/15-component-selection-matrix.md) + `Skill(fn-component-selection)` |
| **Fill-width** | [10](../../fn-sceen/vue-ui-components/10-fill-width-layout.md) + `fn-fill-width` |
| Chọn khung màn | [01-screen-layouts.md](../../fn-sceen/vue-ui-components/01-screen-layouts.md) |
| Input/editor/button | [02-forms-va-buttons.md](../../fn-sceen/vue-ui-components/02-forms-va-buttons.md) |
| Bảng dữ liệu/cây/danh sách | [03-grid-tree-list.md](../../fn-sceen/vue-ui-components/03-grid-tree-list.md) (+ deep-dive **15** §3) |
| Dialog/thông báo/accordion/upload/search | [04-dialog-feedback-layout.md](../../fn-sceen/vue-ui-components/04-dialog-feedback-layout.md) |
| Gọi API/i18n/validate/lỗi | [05-composables-va-services.md](../../fn-sceen/vue-ui-components/05-composables-va-services.md) |
| Màn dashboard/tổng quan — KPI card, tone màu, chọn chart | [07-financial-dashboard-visual-patterns.md](../../fn-sceen/vue-ui-components/07-financial-dashboard-visual-patterns.md) |
| Tra cực nhanh theo nhu cầu ("cần gì → dùng gì") | [README.md](../../fn-sceen/vue-ui-components/README.md) § Bảng tra cực nhanh |

## Áp dụng cho các màn `fn-*` (skill `fn-financial-screens`)

Mỗi screen key trong [fn-financial-analysis](../../fn-sceen/legacy-fn-financial-analysis/README.md) đã
có gợi ý layout tương ứng ở [01-screen-layouts.md](../../fn-sceen/vue-ui-components/01-screen-layouts.md)
§ "Áp cho các màn `fn-*`". Khi bootstrap/code một màn `fn-*`, tra bảng đó trước khi chọn layout.

## Quy tắc dùng lại (tổng hợp, chi tiết ở từng file)

- Ngày/tháng/năm → `nts-date-picker`/`nts-date-range-picker`, không parse string tay.
- Số/tiền/% → `nts-number-editor`, không tự format bằng JS.
- Dropdown → `nts-combo-box`, không `<select>` HTML.
- Bảng dữ liệu → `nts-grid`/`nts-t-grid` (+ `formatter`/`fmt*`), không `<table>` + `v-for` tay — xem **09**.
- Cây phân cấp → `nts-tree-view`/`nts-tree-grid-view`, không đệ quy tự chế.
- Dialog/confirm → `nts-dialog` + `dialog-service`/`popup-service`, không `confirm()`/overlay tự chế.
- Gọi API → `useAjax`, không `fetch` trực tiếp.
- Chữ hiển thị → `useI18nText`/`viLocale`, không nối chuỗi tay (xem thêm `uk.vue/src/main/webapp/vue-ui/CLAUDE.md` § Người Việt trước tiên).
- Validate → `constraint` prop + validator factory có sẵn, không viết if/else rải rác.

## Khi tài liệu lệch code thật

SSOT luôn là code, không phải tài liệu này:
```bash
cat uk.vue/src/main/webapp/vue-ui/src/vue/components/registry.ts
cat uk.vue/src/main/webapp/screen-runtime/src/layout/register-screen-layouts.ts
cat uk.vue/src/main/webapp/screen-runtime/src/layout/financial-layout-guide.ts
```
