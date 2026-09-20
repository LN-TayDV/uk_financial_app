/**
 * API má»Ÿ modal imperative â€” `ntsModal('ffr/001/b', param).onClosed(data => {})`.
 *
 * State reactive toÃ n cá»¥c â€” ScreenDialogHost Ä‘á»c vÃ  render ScreenDialog.
 */

/// <reference path="../../types/ambient.d.ts" />
import { reactive } from 'vue';
import type { ScreenModalParamsOf, ScreenModalResultOf } from '../mvvm/view-model/screen-modal';
import {
    acquireLayoutModalLock,
    scheduleReleaseLayoutModalLock,
} from '../../../vue-ui/src/vue/layout/layout-modal-lock';
import {flushUkVueAppLayoutHeights, freezeUkVueAppShellPadding, releaseUkVueAppShellPadding} from '../../../vue-ui/src/vue/layout/useContentsAreaHeight';
import { screenRoutingCatalog } from '../url/screen-routing-catalog';
import { dispatchNavigateToViewPath } from '../navigation/view-path-navigate';

let modalBackdropRelease: (() => void) | undefined;

/**
 * [Má»Ÿ] KhÃ³a layout ná»n ngay khi click â€” trÆ°á»›c Vue watch.
 * TrÃ¡nh ResizeObserver nháº£y chiá»u cao shell khi dialog xuáº¥t hiá»‡n.
 */
export function lockScreenModalBackdrop(): void {
    if (modalBackdropRelease) {
        return;
    }
    flushUkVueAppLayoutHeights();
    freezeUkVueAppShellPadding();
    modalBackdropRelease = acquireLayoutModalLock();
}

/** [ÄÃ³ng] Nháº£ khÃ³a layout â€” gá»i sau khi dialog áº©n */
export function unlockScreenModalBackdrop(): void {
    modalBackdropRelease?.();
    modalBackdropRelease = undefined;
    releaseUkVueAppShellPadding();
    scheduleReleaseLayoutModalLock();
}

/** width/modal/error/draggable â€” title vÃ  overlay click láº¥y tá»« @Bean layout, máº·c Ä‘á»‹nh overlay=false */
export type ScreenModalOpenOptions = {
    width?: number | string;
    modal?: boolean;
    error?: boolean;
    draggable?: boolean;
};

export type ScreenModalClosedHandler<T = unknown> = (data: T) => void;

export type ScreenModalHandle<TClose = unknown> = {
    onClosed(handler: ScreenModalClosedHandler<TClose>): ScreenModalHandle<TClose>;
};

type ScreenModalRuntimeState = {
    open: boolean;
    screen: string;
    params: unknown;
    width: number | string;
    modal: boolean;
    error: boolean;
    draggable: boolean;
    pendingCloseData: unknown;
    notifyClosed: ((data: unknown) => void) | null;
};

const state = reactive<ScreenModalRuntimeState>({
    open: false,
    screen: '',
    params: undefined,
    width: 520,
    modal: true,
    error: false,
    draggable: true,
    pendingCloseData: undefined,
    notifyClosed: null,
});

export function useScreenModalState(): ScreenModalRuntimeState {
    return state;
}

/** MÃ n phá»¥ gá»i khi Ä‘Ã³ng â€” lÆ°u payload tráº£ vá» mÃ n cha */
export function setScreenModalCloseData(data: unknown): void {
    state.pendingCloseData = data;
}

/** [ÄÃ³ng] Cháº¡y onClosed handlers vÃ  dá»n state má»Ÿ láº§n sau */
export function finishClose(): void {
    const data = state.pendingCloseData;
    state.pendingCloseData = undefined;
    state.notifyClosed?.(data);
    state.notifyClosed = null;
    state.screen = '';
    state.params = undefined;
}

/** ÄÃ³ng modal tá»« VM hoáº·c nÃºt footer */
export function closeScreenModal(data?: unknown): void {
    state.pendingCloseData = data;
    state.open = false;
}

/**
 * Má»Ÿ mÃ n hÃ¬nh phá»¥ trong modal.
 *
 * - Title: @Bean layout.screenTitle cá»§a mÃ n phá»¥
 * - Overlay click: luÃ´n false (khÃ´ng Ä‘Ã³ng nháº§m)
 * - Kiá»ƒu params/result: path literal â†’ UkScreenBeanPathMap (ambient.d.ts)
 *
 * @example ntsModal('ffr/001/b', { name }).onClosed((data) => { ... })
 */
export function ntsModal<TPath extends keyof UkScreenBeanPathMap>(
    screen: TPath,
    param?: ScreenModalParamsOf<UkScreenBeanPathMap[TPath]>,
    options?: ScreenModalOpenOptions,
): ScreenModalHandle<ScreenModalResultOf<UkScreenBeanPathMap[TPath]>>;
export function ntsModal(
    screen: string,
    param?: unknown,
    options?: ScreenModalOpenOptions,
): ScreenModalHandle<unknown>;
export function ntsModal(
    screen: string,
    param?: unknown,
    options?: ScreenModalOpenOptions,
): ScreenModalHandle<unknown> {
    let closed = false;
    let closedData: unknown;
    const handlers: ScreenModalClosedHandler<unknown>[] = [];

    const handle: ScreenModalHandle<unknown> = {
        onClosed(callback) {
            if (closed) {
                callback(closedData);
            } else {
                handlers.push(callback);
            }
            return handle;
        },
    };

    state.notifyClosed = (data: unknown) => {
        closed = true;
        closedData = data;
        for (const callback of handlers) {
            callback(closedData);
        }
        handlers.length = 0;
    };

    // Validate path Ä‘Ã£ sync trong routing graph
    const routing = screenRoutingCatalog.requireByPath(screen);
    // Main screens (registerOnly: false) must navigate â€” never open as modal
    if (!routing.registerOnly) {
        console.warn(
            `[ntsModal] "${screen}" is a main screen â€” navigating instead of opening as modal`,
        );
        dispatchNavigateToViewPath(routing.path);
        return handle;
    }

    state.screen = screen;
    state.params = param;
    state.width = options?.width ?? 520;
    state.modal = options?.modal ?? true;
    state.error = options?.error ?? false;
    state.draggable = options?.draggable ?? true;
    state.pendingCloseData = undefined;
    lockScreenModalBackdrop();
    state.open = true;

    return handle;
}
