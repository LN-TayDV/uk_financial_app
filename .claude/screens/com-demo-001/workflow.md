# workflow — com-demo-001 (UI Component Catalog)

## Phần 1 — Tổng quan

Màn **demo catalog** liệt kê và thử nghiệm component Vue UI (datepicker, grid, buttons, layout, …). Không có nghiệp vụ backend phức tạp; hầu hết logic nằm ở `uk.vue/vue-ui` và các trang catalog dưới `pages/`.

| Mục | Chi tiết |
|-----|----------|
| Entry view | `view/demo/001/a/index.vue` |
| Catalog nav | `catalog/shared/CatalogNav.vue` |
| State | `catalog/bootstrap/catalog-state.ts` |
| Editors demo | `pages/editors/*CatalogPage.vue` |

## Phần 2 — API / Backend

Catalog demo **không gọi WS nghiệp vụ** cho hầu hết component. Bug thường là FE thuần (format, validation, HMR, proxy).

| Loại fix | Vị trí |
|----------|--------|
| Component shared | `uk.vue/.../vue-ui/src/vue/**` |
| Demo page / snippet | `view/demo/001/a/pages/**` |
| Dev gateway / HMR | `uk.vue/.../build/cli/dev-proxy.cjs` |

## §1.6 API inventory

_Không áp dụng — màn catalog UI; không có API inventory bắt buộc._
