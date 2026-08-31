/**
 * popup-jquery-ext — shim global $.fn.ntsPopup (1:1 base.web)
 */
import {
    destroyPopupPanel,
    hidePopupPanel,
    mountPopupPanel,
    showPopupPanel,
    togglePopupPanel,
} from '@/vue/dialog/popup-engine';
import type {PopupSetting} from '@/vue/dialog/popup-types';

type JQueryCollection = {
    each: (fn: (this: HTMLElement) => void) => JQueryCollection;
    data: (key: string, value?: unknown) => unknown;
};

type JQueryLike = {
    fn: Record<string, any>;
    (el: HTMLElement): JQueryCollection;
};

export function installNtsPopupShim(): void {
    const w = window as Window & { $?: JQueryLike; jQuery?: JQueryLike };
    const $ = w.$ ?? w.jQuery;
    if (!$?.fn) return;
    if ($.fn.ntsPopup) return;

    $.fn.ntsPopup = function ntsPopup(
        action?: string | PopupSetting,
        option?: PopupSetting,
    ): JQueryCollection {
        const collection = this as any as JQueryCollection;
        return collection.each(function eachPopup(this: HTMLElement) {
            if (typeof action !== 'string') {
                const destroy = mountPopupPanel(this, action);
                $(this).data('nts-popup-destroy', destroy);
                return;
            }

            switch (action) {
                case 'init': {
                    const destroy = mountPopupPanel(this, option);
                    $(this).data('nts-popup-destroy', destroy);
                    break;
                }
                case 'show':
                    showPopupPanel(this);
                    break;
                case 'hide':
                    hidePopupPanel(this);
                    break;
                case 'toggle':
                    togglePopupPanel(this);
                    break;
                case 'destroy':
                    destroyPopupPanel(this);
                    $(this).data('nts-popup-destroy', null);
                    break;
                default:
                    break;
            }
        });
    };
}

export const common_jquery_shims_nts_popup_shim = {
    installNtsPopupShim,
} as const;
