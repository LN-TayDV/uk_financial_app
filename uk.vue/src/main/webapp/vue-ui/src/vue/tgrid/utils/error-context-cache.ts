import type {TGridCellError} from '../types';
import {cloneDeep} from '../composables/utils';

/** tgrid.ts _mafollicle[page][sheet] ? error keys */
export function errorContextKey(page: any, sheet: string): string {
    return `${String(page)}|${sheet}`;
}

/**
 * tgrid.ts errors(allPages) ? current context + other page/sheet merge caches
 * current page|sheet without duplicates
 */
export function mergeAllPageErrors(
    currentErrors: TGridCellError[],
    cache: Readonly<Record<string, TGridCellError[]>>,
    currentKey: string,
): TGridCellError[] {
    const res = cloneDeep(currentErrors);
    for (const [key, errs] of Object.entries(cache)) {
        if (key === currentKey || !errs?.length) continue;
        for (const e of errs) {
            res.push(cloneDeep(e));
        }
    }
    return res;
}

export const common_ui_tgrid_composables_error_context_cache = {
    errorContextKey,
    mergeAllPageErrors,
} as const;
