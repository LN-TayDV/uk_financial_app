/**
 * Provide/inject context cho ScreenDialog ↔ VM màn phụ.
 *
 * - params: tham số ntsModal(path, params)
 * - close: đóng dialog và trả data về onClosed
 * - footer host: teleport nút tùy chỉnh vào function bar
 */
import type { InjectionKey, Ref } from 'vue';

export const SCREEN_DIALOG_PARAMS_KEY: InjectionKey<unknown> = Symbol('screenDialogParams');

export const SCREEN_DIALOG_CLOSE_KEY: InjectionKey<(data?: unknown) => void> =
    Symbol('screenDialogClose');

export const SCREEN_DIALOG_FOOTER_HOST_KEY: InjectionKey<Ref<HTMLElement | null>> =
    Symbol('screenDialogFooterHost');

export const SCREEN_DIALOG_REGISTER_FOOTER_KEY: InjectionKey<() => void> =
    Symbol('screenDialogRegisterFooter');
