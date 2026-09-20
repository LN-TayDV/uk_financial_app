/**
 * chÃ­nh sÃ¡ch overflow â€Eshell mÃ n auto, TGrid free pane theo legacy tgrid.ts
 */

/** scroll dá»c/ngang â€Echá»Ehiá»‡n khi cáº§n (chuáº©n) */
export const HR_OVERFLOW_AUTO = 'auto' as const;

/** tgrid.ts bodyPart.overflow â€Efree pane (luÃ´n tÃ­nh chiá»u rá»™ng scrollbar vÃ o layout) */
export const HR_OVERFLOW_SCROLL = 'scroll' as const;

export const HR_OVERFLOW_HIDDEN = 'hidden' as const;

export const HR_OVERFLOW_VISIBLE = 'visible' as const;

/**
 * chá»EÄ‘o chiá»u rá»™ng scrollbar overflow:scroll (DOM ngoÃ i mÃ n Â· tá»©c thá»i)
 * @see grid-layout.ts measureScrollbarWidth
 */
export const HR_OVERFLOW_SCROLLBAR_MEASURE = 'scroll' as const;

/** L3/L4 host Ã¡p overflow-y:auto!important (Ä‘á»“ng bá»Estyle-stack) */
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
 * L4 â€Escrollbar sÃ¡t mÃ©p: má»—i shim má»™t nhÃ³m selector riÃªng (khÃ´ng selector chung)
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

/** Gá»™p pháº³ng â€Echá»EdÃ¹ng khi build L4, khÃ´ng style chung L1 */
export const HR_SCROLL_INSET_EDGE_HOSTS = Object.values(HR_SCROLL_INSET_EDGE_HOSTS_BY_SHIM).flat();
