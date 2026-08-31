import {computed, ref} from 'vue';

import {flattenColumns, partitionFixedColumns, synthesizeHeaderLevels} from '../synthesize-headers';
import {getDefaultBodyRowHeight} from '../theme-defaults';
import type {TGridColumn} from '../types';
import type {TGridCoreApi} from './useTGridCore';
import type {TGridSheetApi} from './useTGridSheet';

/** ColumnFixing + columndisplay */
function applyHeaderOverrides(cols: import('../types').TGridColumn[], overrides: Record<string, string>): import('../types').TGridColumn[] {
    return cols.map((c) => {
        const next = {...c};
        if (overrides[c.key]) next.headerText = overrides[c.key];
        if (c.group?.length) next.group = applyHeaderOverrides(c.group, overrides);
        return next;
    });
}

export function useTGridColumns(core: TGridCoreApi, sheet: TGridSheetApi) {
    const hiddenColumnKeys = ref<Set<string>>(new Set());
    const headerTextOverrides = ref<Record<string, string>>({});
    const groupHeaderOverrides = ref<Record<string, string>>({});
    /** ColumnMoving ? reorder free columns */
    const freeColumnOrder = ref<string[] | null>(null);

    function applyColumnOrder(cols: TGridColumn[]): TGridColumn[] {
        const order = freeColumnOrder.value;
        if (!order?.length || cols.some((c) => c.group?.length)) return cols;
        const map = new Map(cols.map((c) => [c.key, c]));
        const next: TGridColumn[] = [];
        for (const k of order) {
            const c = map.get(k);
            if (c) next.push(c);
        }
        for (const c of cols) {
            if (!order.includes(c.key)) next.push(c);
        }
        return next;
    }

    const fixedKeys = computed(() => {
        const set = new Set<string>();
        core.fixFeature.value?.columnSettings?.forEach((s) => {
            if (s.isFixed) set.add(s.columnKey);
        });
        return set;
    });

    const activeFlatColumns = computed(() => {
        let cols =
            sheet.sheetColumns.value[sheet.currentSheet.value]
            ?? sheet.sheetColumns.value.default
            ?? flattenColumns(core.options.value.columns);
        cols = applyHeaderOverrides(cols, headerTextOverrides.value);
        if (Object.keys(groupHeaderOverrides.value).length) {
            cols = cols.map((c) => {
                const label = groupHeaderOverrides.value[c.headerText ?? c.key];
                if (label && c.group?.length) return {...c, headerText: label};
                return c;
            });
        }
        return cols.filter((c) => !hiddenColumnKeys.value.has(c.key));
    });

    const fixedColumns = computed(
        () => partitionFixedColumns(activeFlatColumns.value, fixedKeys.value)[0],
    );

    const freeColumns = computed(() =>
        applyColumnOrder(partitionFixedColumns(activeFlatColumns.value, fixedKeys.value)[1]),
    );

    const hasFixed = computed(() => fixedColumns.value.length > 0);

    const headerLevelsFixed = computed(() =>
        hasFixed.value ? synthesizeHeaderLevels(fixedColumns.value) : {},
    );

    const headerLevelsFree = computed(() =>
        synthesizeHeaderLevels(hasFixed.value ? freeColumns.value : activeFlatColumns.value),
    );

    const rowHeightPx = computed(() => core.options.value.rowHeight ?? getDefaultBodyRowHeight());

    function showColumn(key: string, ufx?: boolean | 'fixed' | 'free') {
        if (ufx === 'fixed' || ufx === true) {
            if (!fixedKeys.value.has(key)) return;
        } else if (ufx === 'free' || ufx === false) {
            if (fixedKeys.value.has(key)) return;
        }
        hiddenColumnKeys.value.delete(key);
        hiddenColumnKeys.value = new Set(hiddenColumnKeys.value);
    }

    function hideColumn(key: string, ufx?: boolean | 'fixed' | 'free') {
        if (ufx === 'fixed' || ufx === true) {
            if (!fixedKeys.value.has(key)) return;
        } else if (ufx === 'free' || ufx === false) {
            if (fixedKeys.value.has(key)) return;
        }
        hiddenColumnKeys.value.add(key);
        hiddenColumnKeys.value = new Set(hiddenColumnKeys.value);
    }

    /** columnOrder ? legacy _vessel().desc fixed+free columnkey order */
    function columnOrder(): string[] {
        const fixed = fixedColumns.value.map((c) => c.key);
        const free = flattenColumns(freeColumns.value).map((c) => c.key);
        return [...fixed, ...free];
    }

    function reorderColumns(keys: string[]): void {
        freeColumnOrder.value = keys;
    }

    function flatFreeColumnKeys(): string[] {
        return flattenColumns(freeColumns.value).map((c) => c.key);
    }

    /** ntsAction headerText */
    function setHeaderText(key: string, text: string, group?: string): void {
        if (group) {
            groupHeaderOverrides.value = {...groupHeaderOverrides.value, [key]: text};
        } else {
            headerTextOverrides.value = {...headerTextOverrides.value, [key]: text};
        }
    }

    return {
        hiddenColumnKeys,
        fixedKeys,
        activeFlatColumns,
        fixedColumns,
        freeColumns,
        hasFixed,
        headerLevelsFixed,
        headerLevelsFree,
        rowHeightPx,
        showColumn,
        hideColumn,
        columnOrder,
        setHeaderText,
        headerTextOverrides,
        reorderColumns,
        flatFreeColumnKeys,
        freeColumnOrder,
    };
}

export type TGridColumnsApi = ReturnType<typeof useTGridColumns>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridColumns = {
    useTGridColumns,
} as const;
