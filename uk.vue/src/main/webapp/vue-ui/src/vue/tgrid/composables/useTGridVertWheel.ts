/**
 * tc.bindVertWheel — vertical wheel scroll tgrid.ts 3907+
 */
import type {Ref} from 'vue';

import {measureScrollbarWidth} from '../grid-layout';

const WHEEL_STEP = 50;

/** Kiểm tra đã cuộn đến đáy chưa */
function isAtScrollBottom(el: HTMLElement, scrollTop: number): boolean {
    const gutter = measureScrollbarWidth();
    return Math.abs(el.scrollHeight - scrollTop + gutter - el.clientHeight) < 2;
}

export interface TGridVertWheelDeps {
    freeBodyRef: Ref<HTMLElement | null>;
    fixedBodyRef: Ref<HTMLElement | null>;
    onEndEdit?: () => void;
}

/** Fixed pane — overflow-y:hidden → forward sang free pane */
export function handleFixedBodyWheel(e: WheelEvent, freeBody: HTMLElement | null): void {
    if (!freeBody) return;
    e.preventDefault();
    e.stopPropagation();
    const direction = e.deltaY < 0 ? -1 : 1;
    const value = freeBody.scrollTop;
    const os = WHEEL_STEP;
    if ((direction < 0 && value === 0) || (direction > 0 && isAtScrollBottom(freeBody, value))) {
        const contents = document.getElementById('contents-area');
        if (contents) contents.scrollTop += direction * os;
    }
    freeBody.scrollTop = Math.max(0, value + direction * os);
}

/** Free pane — legacy bindVertWheel($body, true) */
export function handleFreeBodyWheel(
    e: WheelEvent,
    freeBody: HTMLElement | null,
    onEndEdit?: () => void,
): void {
    if (!freeBody) return;
    e.preventDefault();
    e.stopPropagation();
    const direction = e.deltaY < 0 ? -1 : 1;
    const value = freeBody.scrollTop;
    const os = WHEEL_STEP;
    if ((direction < 0 && value === 0) || (direction > 0 && isAtScrollBottom(freeBody, value))) {
        const contents = document.getElementById('contents-area');
        if (contents) contents.scrollTop += direction * os;
    }
    freeBody.scrollTop = Math.max(0, value + direction * os);
    onEndEdit?.();
}

export const common_ui_tgrid_composables_useTGridVertWheel = {
    handleFixedBodyWheel,
    handleFreeBodyWheel,
} as const;
