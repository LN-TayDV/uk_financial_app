/** tree-ko-ext / treegrid-ko-ext ? chi?u cao hang (tree DnD 30px) */
export const TREE_ROW_HEIGHT = 30;

/** treegrid-ko-ext ? chi?u cao headeritreegrid-shim thead 30px ‚Æˆê’vj */
export const TREE_GRID_HEADER_HEIGHT = 30;

/** treegrid ? ŠK‘wƒCƒ“ƒfƒ“ƒgEexpanderi•ŽZo‚Æ•\Ž¦‚Å‹¤—pj */
export const TREE_INDENT_PX = 8;
export const TREE_EXPANDER_PX = 14;
export const TREE_GRID_CELL_PAD_X = 20;

/** igTree ? ŽqŠK‘wƒCƒ“ƒfƒ“ƒg stepiTreeGrid TREE_INDENT_PX ‚Æ“¯Šúj */
export const TREE_VIEW_INDENT_STEP_PX = TREE_INDENT_PX;
export const TREE_VIEW_CELL_PAD_X = 8;

/** ƒ‹[ƒg^Žqƒm[ƒh‚Ì¶ƒIƒtƒZƒbƒgipxj? •ŽZo—p */
export const treeViewNodeIndentPx = (depth: number): number => {
    if (depth <= 0) return TREE_EXPANDER_PX;
    return TREE_EXPANDER_PX + depth * TREE_VIEW_INDENT_STEP_PX;
};

/** ƒm[ƒhƒ‰ƒxƒ‹¶—]”’ ? depth ‚²‚Æ‚É’i·‚ð•t‚¯‚é */
export const treeViewAnchorPaddingPx = (depth: number, hasChildren: boolean): number => {
    if (depth <= 0) return hasChildren ? TREE_EXPANDER_PX : 0;
    return TREE_EXPANDER_PX + depth * TREE_VIEW_INDENT_STEP_PX;
};

/** expander â‘Î”z’u‚Ì left */
export const treeViewExpanderLeftPx = (depth: number): number => depth * TREE_VIEW_INDENT_STEP_PX;

/** Tree DnD ? ‘SsƒeƒLƒXƒg¶‘µ‚¦iŠK‘wƒCƒ“ƒfƒ“ƒg‚È‚µj */
export const treeDndAnchorPaddingPx = (): number => TREE_EXPANDER_PX;
export const treeDndExpanderLeftPx = (): number => 0;

/** È—ª tooltip —p ? Ž©“®•‚ÌãŒÀi•¶Žš”j */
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
