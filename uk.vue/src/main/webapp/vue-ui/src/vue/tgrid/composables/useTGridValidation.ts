import type {Ref} from 'vue';
import {ref} from 'vue';

import type {TGridCellError, TGridColumn, TGridOptions, TGridRowId} from '../types';
import {createColumnFieldValidator} from '../useTGridColumnValidator';
import {errorContextKey, mergeAllPageErrors} from './error-context-cache';
import {cloneDeep} from './utils';

export interface TGridValidationSkip {
    isColumnHidden?: (columnKey: string) => boolean;
    isCellLocked?: (rowId: TGridRowId, columnKey: string) => boolean;
    isCellDisabled?: (rowId: TGridRowId, columnKey: string) => boolean;
}

export interface TGridValidationContext {
    getErrorContext?: () => { page: string | number; sheet: string };
}

/** khl — validation error display, ColumnFieldValidator equivalent */
export function useTGridValidation(
    optionsRef: Ref<TGridOptions>,
    getCellValue: (row: Record<string, unknown>, col: TGridColumn) => unknown,
    skip?: TGridValidationSkip,
    context?: TGridValidationContext,
) {
    const errors = ref<TGridCellError[]>([]);
    /** tgrid.ts _mafollicle[*][*].errors */
    const errorCache: Record<string, TGridCellError[]> = {};

    function resolveContextKey(): string | null {
        if (!context?.getErrorContext) return null;
        const {page, sheet} = context.getErrorContext();
        return errorContextKey(page, sheet);
    }

    function persistCurrentErrors(errs: TGridCellError[]): void {
        const next = cloneDeep(errs);
        errors.value = next;
        const key = resolveContextKey();
        if (key) errorCache[key] = cloneDeep(next);
    }

    /** page / sheeton switch ? restore _errors from cache */
    function restoreContextErrors(): void {
        const key = resolveContextKey();
        if (!key) return;
        errors.value = cloneDeep(errorCache[key] ?? []);
    }

    function getErrors(allPages = false): TGridCellError[] {
        if (!allPages) return cloneDeep(errors.value);
        const key = resolveContextKey();
        if (!key) return cloneDeep(errors.value);
        return mergeAllPageErrors(errors.value, errorCache, key);
    }

    function setErrors(errs: TGridCellError[]) {
        persistCurrentErrors(errs);
        if (errs.length) optionsRef.value.errorOccurred?.();
        else optionsRef.value.errorResolved?.();
    }

    function clearErrors() {
        persistCurrentErrors([]);
        optionsRef.value.errorResolved?.();
    }

    function validateCell(row: Record<string, unknown>, col: TGridColumn): TGridCellError | null {
        const pk = optionsRef.value.primaryKey;
        const validator = createColumnFieldValidator(col);
        if (!validator) return null;
        const raw = getCellValue(row, col);
        const text = raw == null ? '' : String(raw);
        const result = validator.validate(text);
        if (result.isValid) return null;
        return {
            id: row[pk] as TGridRowId,
            columnKey: col.key,
            message: result.errorMessage,
            messageId: result.errorCode,
        };
    }

    function validate(
        rows: Record<string, unknown>[],
        columns: TGridColumn[],
        allPages = false,
    ): TGridCellError[] {
        const next: TGridCellError[] = [];
        const pk = optionsRef.value.primaryKey;
        const errorCols = optionsRef.value.errorColumns;
        const cols = errorCols?.length
            ? columns.filter((c) => errorCols.includes(c.key))
            : columns;

        for (const row of rows) {
            const rowId = row[pk];
            for (const col of cols) {
                if (skip?.isColumnHidden?.(col.key)) continue;
                if (skip?.isCellLocked?.(rowId as TGridRowId, col.key) || skip?.isCellDisabled?.(rowId as TGridRowId, col.key)) {
                    continue;
                }
                const err = validateCell(row, col);
                if (err) next.push(err);
            }
        }
        persistCurrentErrors(next);
        if (next.length) optionsRef.value.errorOccurred?.();
        else optionsRef.value.errorResolved?.();
        return next;
    }

    return {
        errors,
        getErrors,
        setErrors,
        clearErrors,
        validate,
        validateCell,
        restoreContextErrors,
    };
}

export type TGridValidationApi = ReturnType<typeof useTGridValidation>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridValidation = {
    useTGridValidation,
} as const;
