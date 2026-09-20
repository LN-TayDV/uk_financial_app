/**
 * Logic thuáº§n NtsFunctionPanel â€” danh sÃ¡ch má»¥c, Ä‘Ã³ng khi rá»i chuá»™t
 */
import {isNodeInsideHeaderHamburger} from '../../layout/header-hamburger';

export interface FunctionPanelItem {
    text: string;
    icon?: string;
    action?: () => void;
    enable?: boolean;
}

export function resolveFunctionPanelItems(
    dataSource: FunctionPanelItem[] | undefined,
    items: FunctionPanelItem[] | undefined,
): FunctionPanelItem[] {
    const src = dataSource?.length ? dataSource : items;
    return src ?? [];
}

export function formatFunctionPanelWidth(width: number | string | undefined): string {
    return typeof width === 'number' ? `${width}px` : String(width ?? '100px');
}

/** Controlled mode: Ä‘Ã³ng panel khi chuá»™t rá»i (trá»« khi vÃ o hamburger hoáº·c cÃ²n trong panel) */
export function shouldCloseFunctionPanelOnLeave(
    isControlled: boolean,
    relatedTarget: EventTarget | null,
    panelElement: HTMLElement,
): boolean {
    if (!isControlled) {
        return false;
    }
    if (!(relatedTarget instanceof Node)) {
        return true;
    }
    if (isNodeInsideHeaderHamburger(relatedTarget) || panelElement.contains(relatedTarget)) {
        return false;
    }
    return true;
}

export const common_ui_controls_function_panel_logic = {
    resolveFunctionPanelItems,
    formatFunctionPanelWidth,
    shouldCloseFunctionPanelOnLeave,
} as const;
