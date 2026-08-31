# Grid, Tree, List (`vue-ui/src/vue/grid`, `tgrid`, `controls/tree`, `controls/lists`, `controls/layout/NtsFixedTable.vue`)

> Base path: `uk.vue/src/main/webapp/vue-ui/src/vue/`. Đây là nhóm component **phức tạp nhất** —
> luôn ưu tiên `nts-grid` cho bảng dữ liệu, không tự dựng `<table>`/`v-for` tay.

## Grid — chọn đúng cấp độ

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `nts-grid` | `NtsGrid` | **Mặc định cho mọi bảng dữ liệu** — tự chọn chế độ passthrough (`NtsGridList`, đơn giản) hay full igGrid (`NtsTGrid`, đủ tính năng) dựa trên `options.ntsControls` | `options: NtsGridOptions` (bắt buộc) → emit `selectionChange` |
| `nts-grid-list` | `NtsGridList` | Danh sách/bảng nhẹ, không cần filter/sort/summary nâng cao | `id, dataSource, columns: GridColumn[], primaryKey, optionsValue, multiple, modelValue, height, width, rows, showHeader, enable, itemDraggable, enableTooltip` |
| `nts-t-grid` / `nts-tgrid` | `NtsTGrid` | Grid đầy đủ tính năng: paging, edit inline, filter, sort, summary, merge cell, virtual scroll | `options: TGridOptions` (bắt buộc — object cấu hình lớn: columns, features, paging, editing, filtering, summaries...) |
| `nts-fixed-table` | `NtsFixedTable` | Bảng có header dính (sticky) — không cần tính năng grid nâng cao | `height, width, rows, autoResize, selectable, modelValue, enableTooltip` |

**Quy tắc chọn:** mặc định dùng `nts-grid` (nó tự route sang GridList/TGrid). Chỉ dùng thẳng `nts-t-grid` khi biết chắc cần tính năng nâng cao (filter popup, edit cell, summary row, merge). Dùng `nts-fixed-table` chỉ khi là bảng tĩnh có sticky header, không cần chọn dòng/sort.

### Cell renderer trong TGrid (dùng qua `options.columns[].cellType`/tương đương, xem `TGridOptions`)

| Component | File | Vai trò |
|---|---|---|
| `TGridCell` | `tgrid/TGridCell.vue` | Renderer cell mặc định |
| `TGridImageCell` | `tgrid/TGridImageCell.vue` | Cell ảnh, emit `click` |
| `TGridLinkLabel` | `tgrid/TGridLinkLabel.vue` | Cell dạng link, emit `click` |
| `TGridMButton` | `tgrid/TGridMButton.vue` | Cell nút bấm |
| `TGridMCombo` | `tgrid/TGridMCombo.vue` | Cell combo editor |
| `TGridRamassEditor` | `tgrid/TGridRamassEditor.vue` | Cell editor ngày kiểu "ramass" |
| `TGridReferCell` | `tgrid/TGridReferCell.vue` | Cell tham chiếu có nút "..." |
| `TGridSwitchButtons` | `tgrid/TGridSwitchButtons.vue` | Cell switch-button inline |
| `TGridSummaryPane` | `tgrid/TGridSummaryPane.vue` | Dòng tổng cuối bảng |
| `TGridFilterPopup` / `TGridFilterDetailDialog` / `TGridDateFilterTree` | `tgrid/*.vue` | Popup lọc cột (đơn giản/chi tiết/theo cây ngày) |
| `TGridPane` / `TGridResizeAgency` | `tgrid/*.vue` | Nội bộ engine — không dùng trực tiếp trong page |

### Composable/engine TGrid (không phải component — dùng khi cần API thấp hơn options)

`useTGrid(optionsRef, hostRef)` là engine tổng; các composable con (`useTGridColumns`, `useTGridPaging`, `useTGridSelection`, `useTGridEditing`, `useTGridFiltering`, `useTGridSorting`, `useTGridSummaries`, `useTGridValidation`, v.v. — 30+ cái trong `tgrid/composables/`) — **hầu như không cần import trực tiếp**, `options` prop trên `<nts-t-grid>` đã đủ khai báo hành vi. Chỉ đọc code các composable này khi debug sâu, không copy logic ra màn.

Public API type: `TGridApi` / `TGridTemplateApi` / `NtsTGridExpose` (`tgrid/api/tGridApi.ts`, `tgrid/index.ts`).

**Legacy bridge:** `adapter/to-tgrid-options.ts` (`toTGridOptions`) — chuyển options igGrid cũ sang `TGridOptions`. Dùng khi migrate màn cũ, không dùng cho màn mới.

## Tree

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `nts-tree-view` | `NtsTreeView` | Cây chọn/hiển thị đơn giản | `dataSource, options, primaryKey, optionsValue, primaryText, optionsText, childDataKey, modelValue, selectedValues, multiple, height, width, rows, initialExpandDepth, draggable, enableTooltip` |
| `nts-tree-drag-drop` | `NtsTreeDragDrop` | Cây kéo-thả sắp xếp | `dataSource, primaryKey, optionsText, primaryText, childDataKey, modelValue, enable, height, width, rows, initialExpandDepth` |
| `nts-tree-grid-view` | `NtsTreeGridView` | Cây hiển thị dạng bảng nhiều cột | `dataSource, columns: TreeGridColumn[], primaryKey, childDataKey, modelValue, height` |

`NtsTreeNode` (`controls/tree/NtsTreeNode.vue`) là node renderer nội bộ — không dùng trực tiếp.

## List

| Tag | Component | Khi dùng | Props chính |
|---|---|---|---|
| `nts-list-box` | `NtsListBox` | Danh sách chọn có cột (dựa trên grid) | `options/dataSource, optionsValue, optionsText, primaryKey, modelValue, multiple, columns: GridColumn[], rows, height` |
| `nts-listbox-hiring` | `NtsListboxHiring` | Biến thể listbox có icon cột (màn tuyển dụng gốc, vẫn dùng được nơi khác cần icon cột) | `options, modelValue, optionsValue, optionsText, columns, rows, width, enable, enableTooltip, isShowColumnIcon` |
| `nts-swap-list` | `NtsSwapList` | 2 listbox trái/phải hoán đổi phần tử | `id (bắt buộc), dataSource, modelValue, primaryKey, optionsValue, leftColumns, rightColumns, columns, width, height, rows` |

## Overflow tooltip (dùng chung cho cell grid/tree bị tràn chữ)

`OverflowTooltipHost` (`vue-ui/src/vue/shared/OverflowTooltipHost.vue`) + composable `useOverflowTooltip(rootSource, options)` — tự động hiện tooltip khi text cell tràn. Grid/Tree đã tích hợp sẵn qua `enableTooltip` prop — chỉ dùng trực tiếp `OverflowTooltipHost` khi tự viết cell renderer custom.

## Quy tắc dùng lại (bắt buộc)

1. **Không tự viết `<table>` + `v-for`** cho bảng dữ liệu nghiệp vụ — luôn `nts-grid`/`nts-t-grid`.
2. **Không tự viết cây đệ quy bằng `v-for` + component tự chế** — dùng `nts-tree-view`/`nts-tree-grid-view`.
3. Cell hiển thị ảnh/link/button/combo trong grid → dùng đúng `TGridImageCell`/`TGridLinkLabel`/`TGridMButton`/`TGridMCombo` qua cấu hình `options.columns`, không tự viết slot cell từ đầu.
4. Chỉ sửa `ntsgrid/style/*.scss` (design token) khi task yêu cầu đổi theme — không thêm file `.ts` mới vào `ntsgrid/` (folder này chỉ còn SCSS, phần TS đã bị xoá — xem `uk.vue/src/main/webapp/vue-ui/CLAUDE.md`).
5. `gtt-shell-size.ts` (`vue-ui/src/vue/grid/gtt-shell-size.ts`) là SSOT tính chiều cao shell grid — không viết lại công thức này ở nơi khác.
