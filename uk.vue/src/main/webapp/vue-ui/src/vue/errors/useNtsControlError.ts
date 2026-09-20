/**
 * T??ng ???ng error-jquery-ext $.fn.ntsError (cho Vue editor)
 */
import {computed, type Ref} from 'vue';
import * as errorsApi from './error-service';
import {DATA_HAS_ERROR} from './constants';
import {getErrors as getSharedErrorsVm} from './useErrors';
import type {ErrorListItem} from './types';

function errorWrapper(input: HTMLElement | null): HTMLElement | null {
    if (!input) return null;
    return input.closest('.ntsControl') ?? input.parentElement;
}

function createNtsErrorApi(elementRef: Ref<any>) {
    const errorVm = getSharedErrorsVm();

    /** Reactive ? tracks shared errors VM so wrapper :class updates after validate() */
    const fieldHasError = computed(() => {
        const el = elementRef.value;
        if (!el) return false;
        void errorVm.errors.value;
        return el.dataset[DATA_HAS_ERROR] === 'true' || errorVm.getErrorByElement(el).length > 0;
    });

    /** Láº¥y thÃ´ng bÃ¡o lá»—i Ä‘áº§u tiÃªn cho ARIA */
    const errorMessage = computed(() => {
        const el = elementRef.value;
        if (!el) return '';
        const errors = errorsApi.getErrorByElement(el);
        if (errors.length === 0) return '';
        return errors[0].messageText || errors[0].message || '';
    });

    const syncErrorStyle = (): void => {
        const wrap = errorWrapper(elementRef.value);
        if (!wrap) return;
        wrap.classList.toggle('error', fieldHasError.value);
    };

    const setError = (
        message: string,
        errorCode: string,
        businessError = false,
        messageParams?: unknown[],
    ) => {
        const el = elementRef.value;
        if (!el) return;

        const existing = errorsApi.getErrorByElement(el);
        const dup = existing.some(
            (e: ErrorListItem) =>
                (typeof e.message === 'string' ? e.messageText === message : e.messageText === message)
                || e.errorCode === errorCode,
        );
        if (!dup) {
            errorsApi.add({
                message,
                errorCode,
                messageParams,
                $control: el,
                businessError,
            });
        }
        syncErrorStyle();
    };

    const clearErrors = () => {
        const el = elementRef.value;
        if (!el) return;
        errorsApi.removeByElement(el);
        syncErrorStyle();
    };

    const clearKibanError = () => {
        const el = elementRef.value;
        if (!el) return;
        errorsApi.removeCommonError(el);
        syncErrorStyle();
    };

    const clearByCode = (errorCode: string) => {
        const el = elementRef.value;
        if (!el) return;
        errorsApi.removeByCode(el, errorCode);
        syncErrorStyle();
    };

    const check = () => {
        const el = elementRef.value;
        if (!el) return;
        el.dispatchEvent(new CustomEvent('validate'));
    };

    const getErrors = (): ErrorListItem[] => {
        const el = elementRef.value;
        if (!el) return [];
        return errorsApi.getErrorByElement(el);
    };

    const hasError = (): boolean => fieldHasError.value;

    const setErrorClass = (on: boolean) => {
        const wrap = errorWrapper(elementRef.value);
        if (!wrap) return;
        wrap.classList.toggle('error', on);
    };

    return {
        setError,
        clearErrors,
        clearKibanError,
        clearByCode,
        check,
        getErrors,
        hasError,
        fieldHasError,
        syncErrorStyle,
        setErrorClass,
        errorMessage,
    };
}

export function useNtsControlError(inputRef: Ref<any>) {
    return createNtsErrorApi(inputRef as Ref<any>);
}

/** Label kho?ng th?i gian v.v. ? cho element ntsControl khong ph?i input */
export function useNtsElementError(elementRef: Ref<any>) {
    return createNtsErrorApi(elementRef);
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_errors_useNtsControlError = {
    useNtsControlError,
    useNtsElementError,
} as const;
