/**
 * ErrorsViewModel ï¿½ b?n Vue reactive (port base.web)
 */
import {computed, ref, toRaw, watch} from 'vue';
import {viLocale} from '@/locale/vi';
import {DATA_HAS_ERROR} from './constants';
import type {ErrorListItem, GridCellError} from './types';
import {isResourceMessageId} from '../../resource/message-id';
import {resolveErrorMessageText} from './resolve-error-i18n';

export interface ErrorDialogOption {
    show: boolean;
    forGrid?: boolean;
}

/** Tham chi?u control t??ng thï¿½ch jQuery */
export type ErrorControlRef =
    | HTMLElement
    | {
    contains?(node: Node): boolean;
    is?(other: any): boolean;
    parentElement?: HTMLElement | null;
    dataset?: DOMStringMap;
    length?: number;
    eq?(index: number): ErrorControlRef;
    attr?(name: string): string | undefined;
    data?(key: string, value?: any): any;
};

export interface ErrorListItemExt extends ErrorListItem {
    $control?: ErrorControlRef;
}

export interface GridCellErrorExt extends GridCellError {
    grid?: ErrorControlRef;
}

export interface ErrorViewModelMemento {
    errors: ErrorListItemExt[];
    gridErrors: GridCellErrorExt[];
}

/** jQuery collection / wrapper ? HTMLElement th?t */
function resolveControlElement(
    control: ErrorControlRef | undefined,
    depth = 0,
): HTMLElement | null {
    const raw = toRaw(control) as ErrorControlRef | undefined;
    if (!raw || depth > 4) return null;
    if (raw instanceof HTMLElement) return raw;
    if (raw.parentElement instanceof HTMLElement) return raw.parentElement;
    const length = (raw as { length?: number }).length;
    const eq = (raw as { eq?: (index: number) => ErrorControlRef }).eq;
    if (typeof length === 'number' && length > 0 && typeof eq === 'function') {
        const first = eq.call(raw, 0);
        if (first && first !== raw) {
            return resolveControlElement(first, depth + 1);
        }
    }
    return null;
}

function controlInDocument(control: ErrorControlRef | undefined): boolean {
    const el = resolveControlElement(control);
    if (!el) return false;
    return document.body.contains(el);
}

function sameControl(a: ErrorControlRef | undefined, b: ErrorControlRef | undefined): boolean {
    const rawA = toRaw(a) as ErrorControlRef | undefined;
    const rawB = toRaw(b) as ErrorControlRef | undefined;
    if (!rawA || !rawB) return false;
    if (rawA === rawB) return true;
    if (typeof (rawA as { is?: (o: any) => boolean }).is === 'function') {
        return (rawA as { is: (o: any) => boolean }).is(rawB);
    }
    return rawA instanceof HTMLElement && rawB instanceof HTMLElement && rawA === rawB;
}

/** L?i c-error ï¿½ ch? khi control cï¿½n trong DOM */
function isLiveFieldError(error: ErrorListItemExt | undefined): boolean {
    if (!error) return false;
    if (!error.$control) return false;
    return controlInDocument(error.$control);
}

function isLiveGridError(error: GridCellErrorExt | undefined): boolean {
    if (!error) return false;
    if (!error.grid) return false;
    return controlInDocument(error.grid);
}

function liveFieldErrors(list: readonly ErrorListItemExt[]): ErrorListItemExt[] {
    return list.filter(isLiveFieldError);
}

function liveGridErrors(list: readonly GridCellErrorExt[]): GridCellErrorExt[] {
    return list.filter(isLiveGridError);
}

function normalizeMessage(error: ErrorListItemExt): void {
    if (!error) {
        return;
    }
    error.messageText = resolveErrorMessageText(error);
    if (!error.errorCode) {
        const msg = error.message;
        if (typeof msg === 'object' && msg != null && 'messageId' in msg && msg.messageId) {
            error.errorCode = msg.messageId;
        } else if (typeof msg === 'string' && isResourceMessageId(msg)) {
            error.errorCode = msg;
        }
    }
}

/** Memento cï¿½n l?i live ï¿½ dï¿½ng cho parent c-error khi m? modal con */
export function mementoHasLiveErrors(memento: ErrorViewModelMemento): boolean {
    return liveFieldErrors(memento.errors).length > 0 || liveGridErrors(memento.gridErrors).length > 0;
}

export function useErrors(dialogOptions?: { forGrid?: boolean }) {
    const title = ref(viLocale.errors.dialogTitle);
    const errors = ref<ErrorListItemExt[]>([]);
    const gridErrors = ref<GridCellErrorExt[]>([]);
    const forGrid = ref(dialogOptions?.forGrid ?? false);
    const showDialog = ref(false);

    const occurs = computed(
        () =>
            liveFieldErrors(errors.value).length > 0 ||
            liveGridErrors(gridErrors.value).length > 0,
    );

    /** init.ts errors.isEmpty ï¿½ ch?a phï¿½t sinh l?i hi?n th? */
    const isEmpty = computed(() => !occurs.value);

    const displayErrors = computed(() => {
        if (forGrid.value) {
            return liveGridErrors(gridErrors.value);
        }
        return liveFieldErrors(errors.value);
    });

    watch(errors, (list) => {
        if (list.length === 0) showDialog.value = false;
    });

    watch(gridErrors, (list) => {
        if (list.length === 0 && forGrid.value) showDialog.value = false;
    });

    function open() {
        showDialog.value = true;
    }

    function hide() {
        showDialog.value = false;
    }

    function addError(error: ErrorListItemExt) {
        const duplicate = errors.value.filter(
            (e) =>
                e &&
                sameControl(e.$control, error.$control) &&
                (e.errorCode === error.errorCode ||
                    (typeof error.message === 'string'
                        ? e.messageText === error.message
                        : e.messageText === error.messageText)),
        );
        if (duplicate.length > 0) return;

        normalizeMessage(error);

        if (!error.$control || controlInDocument(error.$control)) {
            errors.value = [...errors.value, error];
        }

        setTimeout(() => {
            errors.value = errors.value.filter((e) => controlInDocument(e.$control));
        }, 100);
    }

    function hasError() {
        return errors.value.length > 0;
    }

    function pruneOrphanErrors(): void {
        const before = errors.value.length;
        errors.value = liveFieldErrors(errors.value);
        gridErrors.value = liveGridErrors(gridErrors.value);
        if (!occurs.value && before > 0) {
            showDialog.value = false;
        }
    }

    function clearError() {
        document.querySelectorAll('.error').forEach((el) => {
            el.classList.remove('error');
            el.querySelectorAll('[data-has-error]').forEach((child) => {
                (child as HTMLElement).dataset.hasError = 'false';
            });
        });
        errors.value = [];
    }

    function removeErrorByElement(control: ErrorControlRef) {
        errors.value = errors.value.filter((e) => !sameControl(e.$control, control));
    }

    function removeErrorByCode(control: ErrorControlRef, errorCode: string) {
        errors.value = errors.value.filter(
            (e) => !(sameControl(e.$control, control) && e.errorCode === errorCode),
        );
    }

    function removeKibanError(control: ErrorControlRef) {
        errors.value = errors.value.filter(
            (e) => !(sameControl(e.$control, control) && e.businessError === false),
        );
    }

    function getErrorByElement(control: ErrorControlRef): ErrorListItemExt[] {
        return errors.value.filter((e) => sameControl(e.$control, control));
    }

    function sameCells(one: GridCellErrorExt, other: GridCellErrorExt) {
        if (!one.grid || !other.grid) return false;
        if (!sameControl(one.grid, other.grid)) return false;
        if (one.rowId !== other.rowId) return false;
        if (one.columnKey !== other.columnKey) return false;
        return true;
    }

    function addCellError(error: GridCellErrorExt) {
        if (gridErrors.value.some((err) => sameCells(error, err))) return;
        gridErrors.value = [...gridErrors.value, error];
    }

    function removeCellError(grid: ErrorControlRef, rowId: any, columnKey: string) {
        gridErrors.value = gridErrors.value.filter(
            (err) =>
                !(
                    sameControl(err.grid, grid) &&
                    err.rowId === rowId &&
                    err.columnKey === columnKey
                ),
        );
    }

    function gridHasError() {
        return gridErrors.value.length > 0;
    }

    function clearGridErrors() {
        gridErrors.value = [];
    }

    function stashMemento(): ErrorViewModelMemento {
        const memento: ErrorViewModelMemento = {
            errors: errors.value.map((e) => ({...e})),
            gridErrors: gridErrors.value.map((e) => ({...e})),
        };
        clearError();
        clearGridErrors();
        forGrid.value = false;
        return memento;
    }

    function restoreFrom(memento: ErrorViewModelMemento) {
        errors.value = memento.errors.map((e) => ({...e}));
        gridErrors.value = memento.gridErrors.map((e) => ({...e}));
        errors.value.forEach((e) => {
            if (e.$control) {
                if (e.$control instanceof HTMLElement) {
                    e.$control.dataset[DATA_HAS_ERROR] = 'true';
                    e.$control.closest('.ntsControl')?.classList.add('error');
                }
            }
        });
    }

    return {
        title,
        errors,
        gridErrors,
        forGrid,
        showDialog,
        occurs,
        isEmpty,
        displayErrors,
        open,
        hide,
        addError,
        hasError,
        pruneOrphanErrors,
        clearError,
        removeErrorByElement,
        removeErrorByCode,
        removeKibanError,
        getErrorByElement,
        addCellError,
        removeCellError,
        gridHasError,
        clearGridErrors,
        stashMemento,
        restoreFrom,
    };
}

/** Singleton error VM dï¿½ng chung mï¿½n hï¿½nh */
let sharedVm: ReturnType<typeof useErrors> | null = null;

export function refreshErrorsI18n(): void {
    if (!sharedVm) {
        return;
    }
    sharedVm.title.value = viLocale.errors.dialogTitle;
    sharedVm.errors.value.forEach((e) => normalizeMessage(e));
}

export function getErrors(): ReturnType<typeof useErrors> {
    if (!sharedVm) sharedVm = useErrors();
    return sharedVm;
}

export function setErrors(vm: ReturnType<typeof useErrors>): void {
    sharedVm = vm;
}

/** M?t global cï¿½ng khai (window.nts.uk ï¿½ registerNtsUkGlobals tham chi?u; khï¿½ng xï¿½a) */
export const common_ui_errors_useErrors = {
    getErrors,
    setErrors,
    useErrors,
    refreshErrorsI18n,
} as const;
