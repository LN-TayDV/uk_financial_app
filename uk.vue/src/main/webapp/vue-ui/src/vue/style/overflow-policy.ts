/**
 * chính sách overflow  Eshell màn auto, TGrid free pane theo legacy tgrid.ts
 */

/** scroll dọc/ngang  EchềEhiện khi cần (chuẩn) */
export const HR_OVERFLOW_AUTO = 'auto' as const;

/** tgrid.ts bodyPart.overflow  Efree pane (luôn tính chiều rộng scrollbar vào layout) */
export const HR_OVERFLOW_SCROLL = 'scroll' as const;

export const HR_OVERFLOW_HIDDEN = 'hidden' as const;

export const HR_OVERFLOW_VISIBLE = 'visible' as const;

/**
 * chềEđo chiều rộng scrollbar overflow:scroll (DOM ngoài màn · tức thời)
 * @see grid-layout.ts measureScrollbarWidth
 */
export const HR_OVERFLOW_SCROLLBAR_MEASURE = 'scroll' as const;

/** L3/L4 host áp overflow-y:auto!important (đồng bềEstyle-stack) */
export const HR_OVERFLOW_Y_AUTO_HOSTS = [
    '.ui-iggrid-scrolldiv',
    '.ui-igtree-scrollbody',
    '[id$="_grid_scrollContainer"]',
    '.widget-container.has-scroll > .widget-content > div:not(.ui-resizable-s)',
    '#contents-area',
    '.contents-area',
    '.demo-main',
    '.nts-fixed-body-container',
    '.uk-scrollable',
] as const;

/**
 * L4  Escrollbar sát mép: mỗi shim một nhóm selector riêng (không selector chung)
 * @see post-base-inline-css.ts buildScrollbarInsetEdgeCss
 */
export const HR_SCROLL_INSET_EDGE_HOSTS_BY_SHIM = {
    gridlist: ['.nts-gridlist.ui-iggrid > .ui-iggrid-scrolldiv'],
    listbox: ['.listbox-wrapper .nts-gridlist.ui-iggrid > .ui-iggrid-scrolldiv'],
    listboxHiring: ['.listbox-hiring-wrapper .nts-gridlist.ui-iggrid > .ui-iggrid-scrolldiv'],
    swaplist: ['.ntsSwapList .ntsSwapGridArea > .ui-iggrid.nts-gridlist > .ui-iggrid-scrolldiv'],
    tree: [
        '.ig-tree-background.nts-tree-view > .ui-igtree-scrollbody',
        '.ig-tree-background.nts-tree-dnd > .ui-igtree-scrollbody',
    ],
    treegrid: ['.nts-treegridview.nts-tree-grid-view > .ui-iggrid-scrolldiv'],
    fixedTable: ['.nts-fixed-table > .nts-fixed-body-container'],
} as const;

export type HrScrollInsetEdgeShim = keyof typeof HR_SCROLL_INSET_EDGE_HOSTS_BY_SHIM;

/** Gộp phẳng  EchềEdùng khi build L4, không style chung L1 */
export const HR_SCROLL_INSET_EDGE_HOSTS = Object.values(HR_SCROLL_INSET_EDGE_HOSTS_BY_SHIM).flat();
