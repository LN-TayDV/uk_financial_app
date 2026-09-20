/**
 * base.web nts.uk.ui.errors ? API cong khai
 */
import {DATA_CLEAR_ERROR_STYLE, DATA_HAS_ERROR, DATA_SET_ERROR_STYLE,} from './constants';
import {
    type ErrorControlRef,
    type ErrorListItemExt,
    type ErrorViewModelMemento,
    getErrors,
    type GridCellErrorExt,
    refreshErrorsI18n,
    setErrors,
    useErrors,
} from './useErrors';
import type {ErrorListItem, GridCellError} from './types';

export {DATA_HAS_ERROR, DATA_SET_ERROR_STYLE, DATA_CLEAR_ERROR_STYLE};

export type {ErrorListItem, GridCellError, ErrorListItemExt, GridCellErrorExt, ErrorControlRef, ErrorViewModelMemento};

export function errorsViewModel() {
    return getErrors();
}

export function show(): void {
    errorsViewModel().open();
}

export function hide(): void {
    errorsViewModel().hide();
}

function resolveErrorWrapper(control: ErrorControlRef): HTMLElement | null {
    if (control instanceof HTMLElement) {
        return control.closest('.ntsControl') ?? control.parentElement;
    }
    const parent = control.parentElement;
    if (parent instanceof HTMLElement) {
        return parent.closest('.ntsControl') ?? parent;
    }
    return null;
}

function setErrorStyle(control: ErrorControlRef): void {
    const setter =
        typeof (control as { data?: (k: string) => any }).data === 'function'
            ? ((control as { data: (k: string) => any }).data(DATA_SET_ERROR_STYLE) as
                | (() => void)
                | undefined)
            : undefined;
    if (typeof setter === 'function') {
        setter();
        return;
    }
    resolveErrorWrapper(control)?.classList.add('error');
}

function clearErrorStyle(control: ErrorControlRef): void {
    const clearer =
        typeof (control as { data?: (k: string) => any }).data === 'function'
            ? ((control as { data: (k: string) => any }).data(DATA_CLEAR_ERROR_STYLE) as
                | (() => void)
                | undefined)
            : undefined;
    if (typeof clearer === 'function') {
        clearer();
        return;
    }
    resolveErrorWrapper(control)?.classList.remove('error');
}

function markHasError(control: ErrorControlRef, value: boolean): void {
    if (control instanceof HTMLElement) {
        control.dataset[DATA_HAS_ERROR] = String(value);
        return;
    }
    if (typeof (control as { data?: (k: string, v?: any) => void }).data === 'function') {
        (control as { data: (k: string, v?: any) => void }).data(DATA_HAS_ERROR, value);
    }
}

export function add(error: ErrorListItem & { $control: ErrorControlRef }): void {
    errorsViewModel().addError(error as ErrorListItemExt);
    markHasError(error.$control, true);
    setErrorStyle(error.$control);
}

export function hasError(): boolean {
    return errorsViewModel().hasError();
}

export function clearAll(): void {
    errorsViewModel().clearError();
}

/** DOM ‚©‚çÁ‚¦‚½ control ‚ÌƒGƒ‰[‚ðœ‹Žicatalog ƒ^ƒuØ‘Ö‚È‚Çj */
export function pruneOrphanErrors(): void {
    errorsViewModel().pruneOrphanErrors();
}

export function removeByElement($control: ErrorControlRef): void {
    errorsViewModel().removeErrorByElement($control);
    markHasError($control, false);
    clearErrorStyle($control);
}

export function removeByCode($control: ErrorControlRef, errorCode: string): void {
    errorsViewModel().removeErrorByCode($control, errorCode);
    const remain = getErrorByElement($control);
    if (!remain.length) {
        markHasError($control, false);
        clearErrorStyle($control);
    }
}

export function removeCommonError($control: ErrorControlRef): void {
    errorsViewModel().removeKibanError($control);
    const remain = getErrorByElement($control);
    if (!remain.length) {
        markHasError($control, false);
        clearErrorStyle($control);
    }
}

export function getErrorByElement($element: ErrorControlRef): ErrorListItem[] {
    return errorsViewModel().getErrorByElement($element);
}

export function addCell(error: GridCellError & { grid: ErrorControlRef }): void {
    errorsViewModel().addCellError(error as GridCellErrorExt);
}

export function removeCell($grid: ErrorControlRef, rowId: any, columnKey: string): void {
    errorsViewModel().removeCellError($grid, rowId, columnKey);
}

export function gridHasError(): boolean {
    return errorsViewModel().gridHasError();
}

export function clearAllGridErrors(): void {
    errorsViewModel().clearGridErrors();
}

export function getErrorList() {
    return errorsViewModel().displayErrors.value;
}

export function stashMemento(): ErrorViewModelMemento {
    return errorsViewModel().stashMemento();
}

export function restoreFrom(memento: ErrorViewModelMemento): void {
    errorsViewModel().restoreFrom(memento);
}

export {getErrors, setErrors, useErrors, refreshErrorsI18n};

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_errors_error_service = {
    DATA_CLEAR_ERROR_STYLE,
    DATA_HAS_ERROR,
    DATA_SET_ERROR_STYLE,
    add,
    addCell,
    clearAll,
    clearAllGridErrors,
    errorsViewModel,
    getErrorByElement,
    getErrorList,
    getErrors,
    gridHasError,
    hasError,
    hide,
    pruneOrphanErrors,
    removeByCode,
    removeByElement,
    removeCell,
    removeCommonError,
    restoreFrom,
    refreshErrorsI18n,
    setErrors,
    show,
    stashMemento,
    useErrors,
} as const;
