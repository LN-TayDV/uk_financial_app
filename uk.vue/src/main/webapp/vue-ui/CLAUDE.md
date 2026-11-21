# CLAUDE.md — vue-ui hygiene

Shared UK components (`uk.vue/.../vue-ui`). **Ưu tiên #1: người dùng Việt đọc UI thuận mắt.**

**Trước khi thêm/sửa component ở đây:** tra skill [`uk-design`](../../../../../.claude/skills/uk-design/SKILL.md)
→ [`implementation/ui-stack.md`](../../../../../.claude/skills/uk-design/implementation/ui-stack.md) ·
[`implementation/patterns.md`](../../../../../.claude/skills/uk-design/implementation/patterns.md) ·
[`implementation/interaction.md`](../../../../../.claude/skills/uk-design/implementation/interaction.md),
rồi catalog đầy đủ những gì đã có ở
[`.claude/archive/fn-screen/vue-ui-components/README.md`](../../../../../.claude/archive/fn-screen/vue-ui-components/README.md)
(+ `15-component-selection-matrix.md` cho chọn layout archetype).
Thêm component trùng chức năng với cái đã liệt kê ở đó là vi phạm mục "Hàm/API trùng" bên dưới.

## Người Việt trước tiên

1. **Chữ user thấy** → `src/locale/vi.ts` (`viLocale`) hoặc i18n BE (`useI18nText` /
   `resolveI18nKey`); không hard-code EN/JA trong template.
2. **Comment trong code** → tiếng Việt ngắn, giải thích *tại sao*, không mô tả cú pháp.
3. **Datepicker / lọc / lỗi** → tái sử dụng `datepicker-vi-labels.ts`, `viLocale.common.*`
   trước khi thêm chuỗi mới.

## Cấm / xóa khi gặp

- **Shim `@deprecated` re-export** (vd. `vue/composables/useAjax`, `tree-shell-size`,
  `ntsgrid/*.ts` TS shim) — migrate caller rồi xóa file.
- **`.js` cạnh `.ts` trong `src/`** — artifact tsc cũ; source chỉ `.ts`/`.vue`.
- **Hàm/API trùng** — giữ một SSOT (`request/composables/useAjax`, `tgrid/adapter`,
  `grid/gtt-shell-size`).
- **Props trùng KO** — gom `placeholder`/`placeHolder` qua `useAttrs`, không khai báo hai prop.
- **`Record<string, any>`** trên component mới — dùng type cụ thể hoặc `unknown`.

## Component (trừ `vue/tgrid/**`)

| Pattern tốt | Tránh |
|---|---|
| Logic → composable (`useNtsDatepicker`, `helpbutton-position.ts`) | 500+ dòng + DOM thủ công trong `.vue` |
| `defineOptions({ name })` + props typed | `ref<any>`, `querySelector` toàn app |
| `viLocale` + i18n BE | Chuỗi JA/EN lẫn trong template |

`vue/tgrid/**`: chỉ sửa khi bug trong scope; không refactor kiến trúc grid trong task
vue-ui chung.

## Sau khi sửa

```powershell
cd uk.vue/src/main/webapp
node build/cli/run-ui-tests.cjs
```
