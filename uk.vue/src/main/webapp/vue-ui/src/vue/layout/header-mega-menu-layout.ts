/**
 * Logic thuáº§n UiHeaderMegaMenu â€” bá»‘ cá»¥c sheet, khÃ´ng phá»¥ thuá»™c DOM
 */

export const MEGA_MENU_SHEET_BRIDGE_HEIGHT_PX = 8;
export const MEGA_MENU_SHEET_HEADER_OVERLAP_PX = 0;
export const MEGA_MENU_SHEET_PADDING_PX = 10;
export const MEGA_MENU_SHEET_BORDER_PX = 2;
export const MEGA_MENU_SUB_GROUP_COLUMN_WIDTH_PX = 200;
export const MEGA_MENU_SUB_GROUP_COLUMN_GAP_PX = 10;
export const MEGA_MENU_LINKS_PER_SUB_GROUP = 20;
export const MEGA_MENU_MIN_LEFT_PX = 12;
export const MEGA_MENU_VIEWPORT_MARGIN_PX = 24;

export function resolveMegaMenuSheetWidthPx(
    subGroupCount: number,
    viewportWidth?: number,
): number {
    const count = Math.max(1, subGroupCount);
    // Gap chá»‰ giá»¯a cá»™t (nâˆ’1), khÃ´ng cá»™ng thÃªm á»Ÿ mÃ©p pháº£i sheet
    const raw =
        count * MEGA_MENU_SUB_GROUP_COLUMN_WIDTH_PX +
        Math.max(0, count - 1) * MEGA_MENU_SUB_GROUP_COLUMN_GAP_PX +
        MEGA_MENU_SHEET_BORDER_PX +
        MEGA_MENU_SHEET_PADDING_PX;
    if (viewportWidth == null) {
        return raw;
    }
    return Math.min(raw, viewportWidth - MEGA_MENU_VIEWPORT_MARGIN_PX);
}

export function clampMegaMenuSheetLeftPx(
    preferredLeft: number,
    sheetWidthPx: number,
    viewportWidth: number,
): number {
    const maxLeft = Math.max(
        MEGA_MENU_MIN_LEFT_PX,
        viewportWidth - sheetWidthPx - MEGA_MENU_MIN_LEFT_PX,
    );
    return Math.max(MEGA_MENU_MIN_LEFT_PX, Math.min(Math.ceil(preferredLeft), maxLeft));
}

export function resolveMegaMenuBridgeHeightPx(
    sheetTopPx: number,
    bridgeTopPx: number,
): number {
    return Math.max(MEGA_MENU_SHEET_BRIDGE_HEIGHT_PX, sheetTopPx - bridgeTopPx + 2);
}

export function subGroupNeedsScroll(linkCount: number): boolean {
    return linkCount > MEGA_MENU_LINKS_PER_SUB_GROUP;
}
