/** Dung chung gridlist/listbox (base.web ROW_HEIGHT v.v.) */
export const GRID_ROW_HEIGHT = 30;
export const GRID_HEADER_HEIGHT = 30;
export const GRID_SCROLL_WIDTH = 17;
export const GRID_MAX_WIDTH_CHAR = 15;

/** �c�X�N���[���o�[�� ? CSS �ϐ��Ǝ�����D�� */
export function resolveGridScrollGutterPx(): number {
    if (typeof document !== 'undefined') {
        const raw = getComputedStyle(document.documentElement)
            .getPropertyValue('--hr-scrollbar-size')
            .trim();
        const parsed = parseInt(raw, 10);
        if (Number.isFinite(parsed) && parsed > 0) {
            return parsed;
        }
    }
    return GRID_SCROLL_WIDTH;
}

export function columnWidthFromLength(length: number, addScroll = false): number {
    let w = length * GRID_MAX_WIDTH_CHAR + 20;
    if (addScroll) w += resolveGridScrollGutterPx();
    return w;
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_grid_gridConstants = {
    GRID_HEADER_HEIGHT,
    GRID_MAX_WIDTH_CHAR,
    GRID_ROW_HEIGHT,
    GRID_SCROLL_WIDTH,
    columnWidthFromLength,
    resolveGridScrollGutterPx,
} as const;
