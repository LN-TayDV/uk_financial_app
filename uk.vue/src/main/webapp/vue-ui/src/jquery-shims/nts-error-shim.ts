/**
 * error-jquery-ext — shim global $.fn.ntsError
 */
import * as errorsApi from '@/vue/errors/error-service';
import {DATA_GET_ERROR, DATA_HAS_ERROR} from '@/vue/errors/constants';

type JQueryLike = {
    fn: Record<string, any>;
    each: (fn: (this: HTMLElement) => void) => JQueryLike;
};

function resolveControl(el: HTMLElement): HTMLElement {
    return (el.closest('.ntsControl') as HTMLElement | null) ?? el;
}

function elementHasError(el: HTMLElement): boolean {
    return el.dataset[DATA_HAS_ERROR] === 'true' || errorsApi.getErrorByElement(el).length > 0;
}

function processErrorOnItem(
    el: HTMLElement,
    message: any,
    action: string,
    errorCode?: string,
    businessError?: boolean,
): HTMLElement {
    const control = resolveControl(el);
    switch (action) {
        case 'check':
            control.dispatchEvent(new CustomEvent('validate'));
            return control;
        case 'set':
            errorsApi.add({
                location: control.dataset.name ?? '',
                message: message as string,
                errorCode: errorCode ?? '',
                $control: control,
                businessError: businessError ?? false,
            });
            return control;
        case 'clear':
            errorsApi.removeByElement(control);
            return control;
        case 'clearByCode':
            errorsApi.removeByCode(control, String(message));
            return control;
        case 'clearKibanError':
            errorsApi.removeCommonError(control);
            return control;
        default:
            return control;
    }
}

export function installNtsErrorShim(): void {
    const w = window as any as Window & { $?: JQueryLike; jQuery?: JQueryLike };
    const $ = w.$ ?? w.jQuery;
    if (!$?.fn) return;
    if ($.fn.ntsError) return;

    $.fn.ntsError = function ntsErrorShim(
        action: string,
        message?: any,
        errorCode?: string,
        businessError?: boolean,
    ): any {
        if (action === DATA_HAS_ERROR) {
            let found = false;
            (this as any as {
                each: (fn: (this: HTMLElement) => void) => void
            }).each(function eachHas(this: HTMLElement) {
                if (elementHasError(resolveControl(this))) found = true;
                this.querySelectorAll('*').forEach((child) => {
                    if (elementHasError(child as HTMLElement)) found = true;
                });
            });
            return found;
        }
        if (action === DATA_GET_ERROR) {
            const first = (this as any as { get?: (i: number) => HTMLElement }).get?.(0);
            return first ? errorsApi.getErrorByElement(resolveControl(first)) : undefined;
        }
        return (this as any as { each: (fn: (this: HTMLElement) => void) => any }).each(function eachAction(
            this: HTMLElement,
        ) {
            processErrorOnItem(this, message, action, errorCode, businessError);
        });
    };
}

export const common_jquery_shims_nts_error_shim = {
    installNtsErrorShim,
} as const;
