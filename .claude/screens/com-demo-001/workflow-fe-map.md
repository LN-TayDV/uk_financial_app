# workflow-fe-map — com-demo-001

## Routing catalog

```
view/demo/001/a/
├── index.vue              # shell
├── demo001.a.vm.ts        # screen VM
├── catalog/
│   ├── bootstrap/catalog-state.ts
│   └── shared/CatalogNav.vue
└── pages/
    ├── editors/           # Datepicker, Daterange, Datetime, Time
    ├── tree-grid/         # NtsGrid, TreeView
    ├── buttons/
    └── get-start/
```

## Shared FE hub

| Hub | Path |
|-----|------|
| vue-ui source | `uk.vue/src/main/webapp/vue-ui/src/` |
| Tests UI | `vue-ui/src/vue/**/test/*.test.ts` |
| Dev CLI | `uk.vue/src/main/webapp/build/cli/uk.cjs` |

## Quy ước fix

- Bug component dùng chung → sửa `vue-ui`, cập nhật catalog page nếu cần demo/snippet.
- Bug chỉ demo → sửa `pages/*CatalogPage.vue` tương ứng.
