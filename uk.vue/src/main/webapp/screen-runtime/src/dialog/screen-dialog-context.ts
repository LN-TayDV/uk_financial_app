/**
 * Provide/inject context cho ScreenDialog â†” VM mÃ n phá»¥.
 *
 * - params: tham sá»‘ ntsModal(path, params)
 * - close: Ä‘Ã³ng dialog vÃ  tráº£ data vá» onClosed
 * - footer host: teleport nÃºt tÃ¹y chá»‰nh vÃ o function bar
 */
import type { InjectionKey, Ref } from 'vue';

export const SCREEN_DIALOG_PARAMS_KEY: InjectionKey<unknown> = Symbol('screenDialogParams');

export const SCREEN_DIALOG_CLOSE_KEY: InjectionKey<(data?: unknown) => void> =
    Symbol('screenDialogClose');

export const SCREEN_DIALOG_FOOTER_HOST_KEY: InjectionKey<Ref<HTMLElement | null>> =
    Symbol('screenDialogFooterHost');

export const SCREEN_DIALOG_REGISTER_FOOTER_KEY: InjectionKey<() => void> =
    Symbol('screenDialogRegisterFooter');
