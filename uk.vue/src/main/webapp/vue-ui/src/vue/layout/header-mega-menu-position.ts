/**
 * Vá»‹ trÃ­ sheet mega menu tá»« rect DOM â€” logic thuáº§n (test khÃ´ng cáº§n document)
 */
import {
    clampMegaMenuSheetLeftPx,
    MEGA_MENU_MIN_LEFT_PX,
    MEGA_MENU_SHEET_BRIDGE_HEIGHT_PX,
    MEGA_MENU_SHEET_HEADER_OVERLAP_PX,
    resolveMegaMenuBridgeHeightPx,
} from './header-mega-menu-layout';

export interface MegaMenuDomRects {
    navbarBottom?: number;
    activeTabBottom?: number;
    activeTabLeft?: number;
    menuSetLeft?: number;
}

export interface MegaMenuSheetLayout {
    sheetTopPx: number;
    sheetLeftPx: number;
    bridgeTopPx: number;
    bridgeHeightPx: number;
}

/** TÃ­nh top/left sheet vÃ  bridge tá»« rect navbar / tab / menu-set */
export function computeMegaMenuSheetLayout(
    rects: MegaMenuDomRects,
    sheetWidthPx: number,
    viewportWidth: number,
): MegaMenuSheetLayout {
    let sheetTopPx = 64;
    if (rects.navbarBottom != null) {
        sheetTopPx = Math.floor(rects.navbarBottom) - MEGA_MENU_SHEET_HEADER_OVERLAP_PX;
    } else if (rects.activeTabBottom != null) {
        sheetTopPx = Math.floor(rects.activeTabBottom) - MEGA_MENU_SHEET_HEADER_OVERLAP_PX;
    }

    let bridgeTopPx = 0;
    let bridgeHeightPx = MEGA_MENU_SHEET_BRIDGE_HEIGHT_PX;

    if (rects.activeTabBottom != null) {
        bridgeTopPx = Math.floor(rects.activeTabBottom) - 1;
        bridgeHeightPx = resolveMegaMenuBridgeHeightPx(sheetTopPx, bridgeTopPx);
    } else if (rects.navbarBottom != null) {
        bridgeTopPx = Math.max(0, sheetTopPx - MEGA_MENU_SHEET_BRIDGE_HEIGHT_PX);
        bridgeHeightPx = MEGA_MENU_SHEET_BRIDGE_HEIGHT_PX;
    }

    let left = rects.menuSetLeft ?? MEGA_MENU_MIN_LEFT_PX;
    if (rects.activeTabLeft != null) {
        left = rects.activeTabLeft;
    }

    const sheetLeftPx = clampMegaMenuSheetLeftPx(left, sheetWidthPx, viewportWidth);

    return {sheetTopPx, sheetLeftPx, bridgeTopPx, bridgeHeightPx};
}

/** Event.target â†’ Element (text node â†’ parentElement) */
export function eventDomElement(target: EventTarget | null | undefined): Element | null {
    if (target == null) {
        return null;
    }
    if (typeof (target as Element).closest === 'function') {
        return target as Element;
    }
    const node = target as Node;
    if (node.nodeType === 3 || node.nodeType === 8) {
        return (node as ChildNode).parentElement;
    }
    return null;
}

/** Táº¡o bá»™ háº¹n giá» Ä‘Ã³ng panel (debounce mouseleave) */
export function createHoverCloseScheduler(delayMs: number, onClose: () => void) {
    let timer: ReturnType<typeof setTimeout> | null = null;

    const cancel = (): void => {
        if (timer) {
            clearTimeout(timer);
            timer = null;
        }
    };

    const schedule = (): void => {
        cancel();
        timer = setTimeout(() => {
            onClose();
            timer = null;
        }, delayMs);
    };

    return {cancel, schedule};
}

export const common_ui_layout_header_mega_menu_position = {
    computeMegaMenuSheetLayout,
    eventDomElement,
    createHoverCloseScheduler,
} as const;
