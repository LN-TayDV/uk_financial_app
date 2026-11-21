/**
 * error-jquery-ext bindErrorStyle ? 1:1 base.web (dung chung Vue/legacy DOM)
 */
import {DATA_CLEAR_ERROR_STYLE, DATA_SET_ERROR_STYLE} from './constants';

export {DATA_CLEAR_ERROR_STYLE, DATA_SET_ERROR_STYLE};

export interface ErrorStyleElement {
    data(key: string, value?: any): any;

    addClass(className: string): ErrorStyleElement;

    removeClass(className: string): ErrorStyleElement;
}

export function setErrorStyleCallback($element: ErrorStyleElement, callback: () => void): void {
    $element.data(DATA_SET_ERROR_STYLE, callback);
}

export function clearErrorStyleCallback($element: ErrorStyleElement, callback: () => void): void {
    $element.data(DATA_CLEAR_ERROR_STYLE, callback);
}

export function useDefaultErrorClass($element: ErrorStyleElement): void {
    setErrorStyleCallback($element, () => {
        $element.addClass('error');
    });
    clearErrorStyleCallback($element, () => {
        $element.removeClass('error');
    });
}

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_errors_bind_error_style = {
    clearErrorStyleCallback,
    setErrorStyleCallback,
    useDefaultErrorClass,
    DATA_CLEAR_ERROR_STYLE,
    DATA_SET_ERROR_STYLE,
} as const;
