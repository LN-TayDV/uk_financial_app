import {ref} from 'vue';

import {normalizeDateKey} from '../filter-options';
import type {TGridColumn} from '../types';
import type {TGridCoreApi} from './useTGridCore';

function isBlankValue(v: unknown): boolean {
    return v === null || v === undefined || (typeof v === 'string' && v.trim() === '');
}

function findColumnDataType(columns: TGridColumn[], key: string): string | undefined {
    for (const col of columns) {
        if (col.group?.length) {
            const nested = findColumnDataType(col.group, key);
            if (nested) return nested;
        } else if (col.key === key) {
            return col.dataType;
        }
    }
    return undefined;
}

/** client-side sortFiltering when disabled */
export function useTGridSorting(core: TGridCoreApi) {
    const sortKey = ref<string | null>(null);
    const sortAsc = ref(true);

    function toggleSort(key: string) {
        if (sortKey.value === key) sortAsc.value = !sortAsc.value;
        else {
            sortKey.value = key;
            sortAsc.value = true;
        }
    }

    function applySort(data: Record<string, any>[]): Record<string, any>[] {
        if (!sortKey.value || core.filteringFeature.value) return data;
        const k = sortKey.value;
        const type = findColumnDataType(core.options.value.columns, k);
        const indexed = data.map((row, i) => ({row, i}));

        indexed.sort((a, b) => {
            const av = a.row[k];
            const bv = b.row[k];
            const aBlank = isBlankValue(av) ? 1 : 0;
            const bBlank = isBlankValue(bv) ? 1 : 0;
            if (aBlank !== bBlank) return aBlank - bBlank;

            let cmp = 0;
            if (type === 'number') {
                const an = parseFloat(String(av));
                const bn = parseFloat(String(bv));
                cmp = (Number.isNaN(an) ? 0 : an) - (Number.isNaN(bn) ? 0 : bn);
            } else if (type === 'date') {
                const ak = normalizeDateKey(av) ?? '';
                const bk = normalizeDateKey(bv) ?? '';
                cmp = ak.localeCompare(bk, 'vi');
            } else {
                cmp = String(av ?? '').localeCompare(String(bv ?? ''), 'vi');
            }
            if (cmp !== 0) return sortAsc.value ? cmp : -cmp;
            return a.i - b.i;
        });

        return indexed.map(({row}) => row);
    }

    function sortIconClass(key: string): string {
        if (sortKey.value !== key) return '';
        return sortAsc.value ? 'view-facon-asc' : 'view-facon-desc';
    }

    return {
        sortKey,
        sortAsc,
        toggleSort,
        applySort,
        sortIconClass,
    };
}

export type TGridSortingApi = ReturnType<typeof useTGridSorting>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridSorting = {
    useTGridSorting,
} as const;
