import {computed, ref, watch} from 'vue';

import type {TGridColumn, TGridNtsControl} from '../types';
import {
    type AdvancedFilterState,
    applyAdvancedFilter,
    type FilterTarget,
    normalizeDateKey,
    resolveFilterTarget,
} from '../filter-options';
import {advancedToApplyParams} from '../filter-advanced';
import type {TGridCoreApi} from './useTGridCore';
import type {TGridControlsApi} from './useTGridControls';
import {TGRID_I18N} from '../tgrid-i18n';
import {isColumnFilterExcluded} from '../control-types';

export type ColumnFilterState = {
    values?: unknown[];
    sortOrder?: 'asc' | 'desc' | null;
    advancedFilter?: AdvancedFilterState;
};

const BLANK = '__BLANK__';

/** YYYYMMDD / Date ? filter-options uses same logic as */
function normalizeDate(v: unknown): string | null {
    return normalizeDateKey(v);
}

function isBlankValue(v: unknown): boolean {
    if (v === null || v === undefined) return true;
    if (v === '') return true;
    if (typeof v === 'string' && v.trim() === '') return true;
    return false;
}

function applyFilter(
    data: Record<string, unknown>[],
    columnKey: string,
    filterState: ColumnFilterState | undefined,
    dataType?: string,
): Record<string, unknown>[] {
    if (!filterState) return data;
    const advEnabled = !!filterState.advancedFilter?.enabled;
    const values = filterState.values;

    if ((!values || values.length === 0) && !advEnabled) return data;
    if (advEnabled && (!values || values.length === 0)) return [];

    if (dataType === 'date') {
        const wantsBlank = (values ?? []).some((v) => normalizeDate(v) === null);
        const normalizedFilters = (values ?? []).map(normalizeDate).filter((x): x is string => !!x);
        if (normalizedFilters.length === 0) {
            if (wantsBlank) return data.filter((row) => normalizeDate(row[columnKey]) === null);
            return advEnabled ? [] : data;
        }
        const filterSet = new Set(normalizedFilters);
        return data.filter((row) => {
            const n = normalizeDate(row[columnKey]);
            if (n) return filterSet.has(n);
            return wantsBlank;
        });
    }

    const filterSet = new Set(values);
    return data.filter((row) => filterSet.has(row[columnKey]));
}

function hasFilterState(st: ColumnFilterState | undefined): boolean {
    return !!st?.advancedFilter?.enabled || (Array.isArray(st?.values) && st!.values!.length > 0);
}

/** flt ? filter and sortheader popup */
export function useTGridFiltering(
    core: TGridCoreApi,
    columns: { activeFlatColumns: { value: TGridColumn[] } },
    mergedData: { value: Record<string, unknown>[] },
    controls?: Pick<TGridControlsApi, 'getControlDef'>,
) {
    const columnFilterStates = ref<Record<string, ColumnFilterState>>({});
    const filterStack = ref<string[]>([]);
    const filterBackupSource = ref<Record<string, unknown>[]>([]);
    const filterableCols = ref<Set<string>>(new Set());

    const activeFilterColumn = ref<string | null>(null);
    const filterPopupAnchor = ref<unknown>(null);
    const activeDetailColumn = ref<string | null>(null);

    function getFilterTarget(columnKey: string): FilterTarget {
        const ft = core.filteringFeature.value;
        const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey);
        const colSet = ft?.columnSettings?.find((s) => (s.key ?? s.columnKey) === columnKey);
        return resolveFilterTarget(col?.dataType, colSet?.dataType);
    }

    function initFilterMaster() {
        filterBackupSource.value = mergedData.value.slice();
        columnFilterStates.value = {};
        filterStack.value = [];
        filterableCols.value = new Set();
        const ft = core.filteringFeature.value;
        if (!ft) return;
        const settings = ft.columnSettings ?? [];
        const useWhitelist = settings.length > 0;
        for (const col of columns.activeFlatColumns.value) {
            const colSet = settings.find((s) => (s.key ?? s.columnKey) === col.key);
            if (useWhitelist) {
                if (!colSet || colSet.allowFiltering === false) continue;
            } else if (colSet?.allowFiltering === false) {
                continue;
            }
            if (controls && isColumnFilterExcluded(col, controls.getControlDef)) continue;
            filterableCols.value.add(col.key);
        }
        filterableCols.value = new Set(filterableCols.value);
    }

    watch(
        () => core.options.value.dataSource,
        () => initFilterMaster(),
        {deep: true},
    );

    function applyFiltersInOrder(source?: Record<string, unknown>[]): Record<string, unknown>[] {
        let filtered = (source ?? filterBackupSource.value).slice();
        for (const columnKey of filterStack.value) {
            const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey);
            filtered = applyFilter(filtered, columnKey, columnFilterStates.value[columnKey], col?.dataType);
        }
        return filtered;
    }

    function getSourceForColumn(columnKey: string): Record<string, unknown>[] {
        const columnIndex = filterStack.value.indexOf(columnKey);
        if (columnIndex === -1) return applyFiltersInOrder();
        let filtered = filterBackupSource.value.slice();
        for (let i = 0; i < columnIndex; i++) {
            const prevKey = filterStack.value[i];
            const col = columns.activeFlatColumns.value.find((c) => c.key === prevKey);
            filtered = applyFilter(filtered, prevKey, columnFilterStates.value[prevKey], col?.dataType);
        }
        return filtered;
    }

    const filteredData = computed(() => {
        if (!core.filteringFeature.value) return mergedData.value;
        if (filterBackupSource.value.length === 0) {
            filterBackupSource.value = mergedData.value.slice();
        }
        return applyFiltersInOrder(mergedData.value);
    });

    function getHeaderFilterIconClass(columnKey: string): string {
        const st = columnFilterStates.value[columnKey];
        const order = st?.sortOrder;
        const hasSort = order === 'asc' || order === 'desc';
        const hasFilter = hasFilterState(st);
        if (hasSort && hasFilter) return order === 'asc' ? 'flt-sort-filter-asc' : 'flt-sort-filter-desc';
        if (hasSort) return order === 'asc' ? 'flt-sort-asc' : 'flt-sort-desc';
        if (hasFilter) return 'flt-filter';
        return 'flt-normal';
    }

    function isFilterable(columnKey: string): boolean {
        return filterableCols.value.has(columnKey);
    }

    function clearOtherSort(exceptColumnKey: string) {
        for (const k of Object.keys(columnFilterStates.value)) {
            if (k === exceptColumnKey) continue;
            const st = columnFilterStates.value[k];
            if (st?.sortOrder === 'asc' || st?.sortOrder === 'desc') {
                st.sortOrder = null;
                if (!hasFilterState(st)) delete columnFilterStates.value[k];
            }
        }
        columnFilterStates.value = {...columnFilterStates.value};
    }

    function applySortedData(data: Record<string, unknown>[]): Record<string, unknown>[] {
        let sortCol: string | null = null;
        let sortOrder: 'asc' | 'desc' | null = null;
        for (const k of Object.keys(columnFilterStates.value)) {
            const o = columnFilterStates.value[k]?.sortOrder;
            if (o === 'asc' || o === 'desc') {
                sortCol = k;
                sortOrder = o;
                break;
            }
        }
        if (!sortCol || !sortOrder) return data;

        const col = columns.activeFlatColumns.value.find((c) => c.key === sortCol);
        const type = col?.dataType;
        const ds = data.map((row, i) => ({...row, _originalIndex: i})) as Array<
            Record<string, unknown> & { _originalIndex: number }
        >;

        ds.sort((a, b) => {
            const av = a[sortCol!];
            const bv = b[sortCol!];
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
            if (cmp !== 0) return sortOrder === 'asc' ? cmp : -cmp;
            return (a._originalIndex as number) - (b._originalIndex as number);
        });

        return ds.map(({_originalIndex, ...row}) => row);
    }

    const sortedFilteredData = computed(() => applySortedData(filteredData.value));

    function buildComboTextMap(controlDef?: TGridNtsControl): Map<any, string> {
        const map = new Map<any, string>();
        const items = (controlDef?.list ?? controlDef?.pattern ?? []) as Record<string, unknown>[];
        for (const it of items) {
            if (it) map.set(it.code, String(it.name ?? it.code));
        }
        return map;
    }

    function getUniqueValues(
        columnKey: string,
        controlDef?: TGridNtsControl,
        sourceOverride?: Record<string, unknown>[],
    ): { value: unknown; label: string }[] {
        const source = sourceOverride ?? getSourceForColumn(columnKey);
        const isCombo = controlDef?.controlType === 'ComboBox';
        const textMap = isCombo ? buildComboTextMap(controlDef) : null;
        const seen = new Map<any, string>();
        let hasBlank = false;

        for (const row of source) {
            const v = row[columnKey];
            if (isBlankValue(v)) {
                hasBlank = true;
                continue;
            }
            if (!seen.has(v)) {
                const label = textMap?.get(v) ?? String(v ?? '');
                seen.set(v, label);
            }
        }

        const items: { value: unknown; label: string }[] = [];
        if (hasBlank) items.push({value: BLANK, label: TGRID_I18N.blank});
        for (const [value, label] of seen.entries()) {
            items.push({value, label});
        }
        items.sort((a, b) => a.label.localeCompare(b.label, 'vi'));
        return items;
    }

    function openFilterPopup(columnKey: string, anchor: Element) {
        if (!filterableCols.value.has(columnKey)) return;
        activeFilterColumn.value = columnKey;
        filterPopupAnchor.value = anchor;
    }

    function closeFilterPopup() {
        activeFilterColumn.value = null;
        filterPopupAnchor.value = null;
    }

    function openFilterDetail(columnKey: string) {
        activeDetailColumn.value = columnKey;
        closeFilterPopup();
    }

    function closeFilterDetail() {
        activeDetailColumn.value = null;
    }

    function applyColumnAdvancedFilter(
        columnKey: string,
        advanced: AdvancedFilterState,
        sortOrder: 'asc' | 'desc' | null,
    ) {
        const target = getFilterTarget(columnKey);
        const enabled = !!advanced.enabled;
        let selectedValues: unknown[] = [];

        if (enabled) {
            const source = getSourceForColumn(columnKey);
            const params = advancedToApplyParams(target, advanced);
            const filtered = applyAdvancedFilter(
                source,
                columnKey,
                advanced.type ?? 'equals',
                target,
                params.value,
                params.valueTo,
                params.timeValue,
            );
            selectedValues = filtered.map((row) => row[columnKey]);
        }

        if (!columnFilterStates.value[columnKey]) {
            columnFilterStates.value[columnKey] = {};
        }
        const st = columnFilterStates.value[columnKey];
        st.advancedFilter = {...advanced, enabled};
        st.values = enabled ? (selectedValues.length ? selectedValues : undefined) : undefined;

        if (sortOrder) {
            clearOtherSort(columnKey);
            st.sortOrder = sortOrder;
        } else {
            st.sortOrder = st.sortOrder ?? null;
        }

        if (!hasFilterState(st) && !st.sortOrder) {
            delete columnFilterStates.value[columnKey];
            filterStack.value = filterStack.value.filter((k) => k !== columnKey);
        } else if (!filterStack.value.includes(columnKey)) {
            filterStack.value.push(columnKey);
        }

        columnFilterStates.value = {...columnFilterStates.value};
        filterStack.value = [...filterStack.value];
        closeFilterDetail();
    }

    function getCurrentAdvancedState(columnKey: string): AdvancedFilterState {
        return columnFilterStates.value[columnKey]?.advancedFilter ?? {
            enabled: false,
            type: 'equals',
            value: '',
            valueTo: '',
        };
    }

    function applyColumnFilter(columnKey: string, values: unknown[], sortOrder: 'asc' | 'desc' | null) {
        if (!columnFilterStates.value[columnKey]) {
            columnFilterStates.value[columnKey] = {};
        }
        const st = columnFilterStates.value[columnKey];
        st.advancedFilter = {enabled: false};
        const normalized = values.filter((v) => v !== BLANK);
        const wantsBlank = values.includes(BLANK);
        const allItems = getUniqueValues(columnKey);
        const allCount = allItems.length;

        if (values.length === 0 || values.length === allCount) {
            st.values = undefined;
        } else {
            st.values = wantsBlank ? [...normalized, null, ''] : normalized;
        }

        if (sortOrder) {
            clearOtherSort(columnKey);
            st.sortOrder = sortOrder;
        } else {
            st.sortOrder = null;
        }

        if (!hasFilterState(st) && !st.sortOrder) {
            delete columnFilterStates.value[columnKey];
            filterStack.value = filterStack.value.filter((k) => k !== columnKey);
        } else if (!filterStack.value.includes(columnKey)) {
            filterStack.value.push(columnKey);
        }

        columnFilterStates.value = {...columnFilterStates.value};
        filterStack.value = [...filterStack.value];
        closeFilterPopup();
    }

    function clearColumnFilter(columnKey: string) {
        delete columnFilterStates.value[columnKey];
        filterStack.value = filterStack.value.filter((k) => k !== columnKey);
        columnFilterStates.value = {...columnFilterStates.value};
        filterStack.value = [...filterStack.value];
        closeFilterPopup();
    }

    function getCurrentFilterState(columnKey: string): { checkedValues: unknown[]; sortOrder: 'asc' | 'desc' | null } {
        const st = columnFilterStates.value[columnKey];
        const checked: unknown[] = [];
        if (st?.values) {
            for (const v of st.values) {
                if (v === null || v === '') checked.push(BLANK);
                else checked.push(v);
            }
        }
        return {checkedValues: checked, sortOrder: st?.sortOrder ?? null};
    }

    /** flt.saveCurrentFilterState ? localStorage persistence */
    function saveCurrentFilterState(): {
        columnFilterStates: Record<string, ColumnFilterState>;
        filterStack: string[];
        filterableCols: string[];
    } {
        const state = {
            columnFilterStates: JSON.parse(JSON.stringify(columnFilterStates.value)),
            filterStack: filterStack.value.slice(),
            filterableCols: Array.from(filterableCols.value),
        };
        const gridId = core.options.value.gridId ?? 'default-grid';
        try {
            localStorage.setItem(`mgrid_filter_${gridId}`, JSON.stringify(state));
        } catch {
            /* ignore quota */
        }
        return state;
    }

    /** flt.restoreFilterState ? filterableCols —— initFilterMaster ———Ê‚——ÛŽ— */
    function restoreFilterState(savedState?: {
        columnFilterStates?: Record<string, ColumnFilterState>;
        filterStack?: string[];
        filterableCols?: string[];
    }): void {
        if (!savedState) return;
        const allowed = filterableCols.value;
        const nextStates: Record<string, ColumnFilterState> = {};
        for (const [key, st] of Object.entries(savedState.columnFilterStates ?? {})) {
            if (allowed.has(key)) nextStates[key] = st;
        }
        columnFilterStates.value = nextStates;
        filterStack.value = (savedState.filterStack ?? []).filter((k) => allowed.has(k));
    }

    function tryRestoreFilterFromStorage(): void {
        const gridId = core.options.value.gridId ?? 'default-grid';
        try {
            const raw = localStorage.getItem(`mgrid_filter_${gridId}`);
            if (raw) restoreFilterState(JSON.parse(raw));
        } catch {
            /* ignore */
        }
    }

    return {
        columnFilterStates,
        filterStack,
        filterableCols,
        activeFilterColumn,
        filterPopupAnchor,
        activeDetailColumn,
        filteredData,
        sortedFilteredData,
        initFilterMaster,
        applyFiltersInOrder,
        getSourceForColumn,
        getHeaderFilterIconClass,
        getFilterTarget,
        isFilterable,
        openFilterPopup,
        closeFilterPopup,
        openFilterDetail,
        closeFilterDetail,
        applyColumnFilter,
        applyColumnAdvancedFilter,
        clearColumnFilter,
        getUniqueValues,
        getCurrentFilterState,
        getCurrentAdvancedState,
        saveCurrentFilterState,
        restoreFilterState,
        tryRestoreFilterFromStorage,
        BLANK,
    };
}

export type TGridFilteringApi = ReturnType<typeof useTGridFiltering>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridFiltering = {
    useTGridFiltering,
} as const;
