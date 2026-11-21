/** tree-ko-ext / treegrid-ko-ext ? chi?u cao hang (tree DnD 30px) */
export const TREE_ROW_HEIGHT = 30;

/** treegrid-ko-ext ? chi?u cao header（treegrid-shim thead 30px と一致） */
export const TREE_GRID_HEADER_HEIGHT = 30;

/** treegrid ? 階層インデント・expander（幅算出と表示で共用） */
export const TREE_INDENT_PX = 8;
export const TREE_EXPANDER_PX = 14;
export const TREE_GRID_CELL_PAD_X = 20;

/** igTree ? 子階層インデント step（TreeGrid TREE_INDENT_PX と同期） */
export const TREE_VIEW_INDENT_STEP_PX = TREE_INDENT_PX;
export const TREE_VIEW_CELL_PAD_X = 8;

/** ルート／子ノードの左オフセット（px）? 幅算出用 */
export const treeViewNodeIndentPx = (depth: number): number => {
    if (depth <= 0) return TREE_EXPANDER_PX;
    return TREE_EXPANDER_PX + depth * TREE_VIEW_INDENT_STEP_PX;
};

/** ノードラベル左余白 ? depth ごとに段差を付ける */
export const treeViewAnchorPaddingPx = (depth: number, hasChildren: boolean): number => {
    if (depth <= 0) return hasChildren ? TREE_EXPANDER_PX : 0;
    return TREE_EXPANDER_PX + depth * TREE_VIEW_INDENT_STEP_PX;
};

/** expander 絶対配置の left */
export const treeViewExpanderLeftPx = (depth: number): number => depth * TREE_VIEW_INDENT_STEP_PX;

/** Tree DnD ? 全行テキスト左揃え（階層インデントなし） */
export const treeDndAnchorPaddingPx = (): number => TREE_EXPANDER_PX;
export const treeDndExpanderLeftPx = (): number => 0;

/** 省略 tooltip 用 ? 自動幅の上限（文字数） */
export const TREE_DEFAULT_TEXT_LENGTH = 14;

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_controls_tree_tree_constants = {
    TREE_GRID_HEADER_HEIGHT,
    TREE_GRID_CELL_PAD_X,
    TREE_EXPANDER_PX,
    TREE_INDENT_PX,
    TREE_ROW_HEIGHT,
    TREE_VIEW_CELL_PAD_X,
    TREE_VIEW_INDENT_STEP_PX,
    treeViewAnchorPaddingPx,
    treeViewExpanderLeftPx,
    treeDndAnchorPaddingPx,
    treeDndExpanderLeftPx,
    treeViewNodeIndentPx,
    TREE_DEFAULT_TEXT_LENGTH,
} as const;
