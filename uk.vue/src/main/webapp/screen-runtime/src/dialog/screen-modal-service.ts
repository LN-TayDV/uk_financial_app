/**
 * API mở modal imperative — `ntsModal('ffr/001/b', param).onClosed(data => {})`.
 *
 * State reactive toàn cục — ScreenDialogHost đọc và render ScreenDialog.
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
 * [Mở] Khóa layout nền ngay khi click — trước Vue watch.
 * Tránh ResizeObserver nhảy chiều cao shell khi dialog xuất hiện.
 */
export function lockScreenModalBackdrop(): void {
    if (modalBackdropRelease) {
        return;
    }
    flushUkVueAppLayoutHeights();
    freezeUkVueAppShellPadding();
    modalBackdropRelease = acquireLayoutModalLock();
}

/** [Đóng] Nhả khóa layout — gọi sau khi dialog ẩn */
export function unlockScreenModalBackdrop(): void {
    modalBackdropRelease?.();
    modalBackdropRelease = undefined;
    releaseUkVueAppShellPadding();
    scheduleReleaseLayoutModalLock();
}

/** width/modal/error/draggable — title và overlay click lấy từ @Bean layout, mặc định overlay=false */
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

/** Màn phụ gọi khi đóng — lưu payload trả về màn cha */
export function setScreenModalCloseData(data: unknown): void {
    state.pendingCloseData = data;
}

/** [Đóng] Chạy onClosed handlers và dọn state mở lần sau */
export function finishClose(): void {
    const data = state.pendingCloseData;
    state.pendingCloseData = undefined;
    state.notifyClosed?.(data);
    state.notifyClosed = null;
    state.screen = '';
    state.params = undefined;
}

/** Đóng modal từ VM hoặc nút footer */
export function closeScreenModal(data?: unknown): void {
    state.pendingCloseData = data;
    state.open = false;
}

/**
 * Mở màn hình phụ trong modal.
 *
 * - Title: @Bean layout.screenTitle của màn phụ
 * - Overlay click: luôn false (không đóng nhầm)
 * - Kiểu params/result: path literal → UkScreenBeanPathMap (ambient.d.ts)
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

    // Validate path đã sync trong routing graph
    const routing = screenRoutingCatalog.requireByPath(screen);
    // Main screens (registerOnly: false) must navigate — never open as modal
    if (!routing.registerOnly) {
        console.warn(
            `[ntsModal] "${screen}" is a main screen — navigating instead of opening as modal`,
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
