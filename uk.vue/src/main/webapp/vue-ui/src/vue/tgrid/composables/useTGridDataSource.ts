import {ref, type Ref} from 'vue';

import type {TGridColumn, TGridOptions} from '../types';
import {normalizeUpdatedRowId} from './row-id-utils';
import {cloneDeep} from './utils';

/** data source and dirty tracking */
export function useTGridDataSource(optionsRef: Ref<TGridOptions>) {
    const dirties = ref<Record<string, Record<string, any>>>({});
    const insertions = ref<Record<string, any>[]>([]);
    const disabledCells = ref<Record<string, Set<string>>>({});
    const disabledHeaderColumns = ref<Set<string>>(new Set());
    /** v._voilerRows ? hideRow hidden rows */
    const hiddenRowIds = ref<Set<string>>(new Set());
    /** hideZero ? tgrid.ts _zeroHidden */
    const hideZeroActive = ref(!!optionsRef.value.hideZero);
    /** resetOrigDataSource snapshot for */
    const origDataSource = ref<Record<string, any>[] | null>(null);
    /** loading state for async operations */
    const loading = ref(false);

    function resetDataState() {
        dirties.value = {};
        insertions.value = [];
        hiddenRowIds.value = new Set();
        hideZeroActive.value = !!optionsRef.value.hideZero;
    }

    function captureOrigDataSource(): void {
        origDataSource.value = cloneDeep(optionsRef.value.dataSource);
    }

    /** ntsAction resetOrigDataSource */
    function resetOrigDataSource(ds?: Record<string, any>[]): void {
        if (ds) {
            optionsRef.value.dataSource = cloneDeep(ds);
            origDataSource.value = cloneDeep(ds);
        } else if (origDataSource.value) {
            optionsRef.value.dataSource = cloneDeep(origDataSource.value);
        }
        resetDataState();
    }

    function getCellValue(row: Record<string, any>, col: TGridColumn): any {
        const pk = optionsRef.value.primaryKey;
        const id = String(row[pk]);
        if (dirties.value[id]?.[col.key] !== undefined) return dirties.value[id][col.key];
        return row[col.key];
    }

    function getRowValue(id: any, mergedRows: Record<string, any>[]): Record<string, any> | undefined {
        return mergedRows.find((r) => r[optionsRef.value.primaryKey] === id);
    }

    function updateCell(id: any, key: string, value: any, mergedRows: Record<string, any>[]): boolean {
        const sid = String(id);
        if (!dirties.value[sid]) dirties.value[sid] = {};
        dirties.value[sid][key] = value;
        const row = mergedRows.find((r) => r[optionsRef.value.primaryKey] === id);
        if (row) row[key] = value;
        optionsRef.value.notice?.(true, id, key, row ?? {});
        return true;
    }

    function getDataSource(mergedRows: Record<string, any>[]): Record<string, any>[] {
        return cloneDeep(mergedRows);
    }

    /** tgrid.ts updatedCells ? rowId primaryKeyDataType / pk column dataType convert to match */
    function getUpdatedCells(): { rowId: any; columnKey: string; value: any }[] {
        const arr: { rowId: any; columnKey: string; value: any }[] = [];
        const opts = optionsRef.value;
        for (const id of Object.keys(dirties.value)) {
            const rowId = normalizeUpdatedRowId(id, opts);
            for (const key of Object.keys(dirties.value[id])) {
                arr.push({rowId, columnKey: key, value: dirties.value[id][key]});
            }
        }
        return arr;
    }

    function getInsertions(): Record<string, any>[] {
        return cloneDeep(insertions.value);
    }

    function isCellDisabled(id: any, key: string): boolean {
        return disabledCells.value[String(id)]?.has(key) ?? false;
    }

    function disableNtsControlAt(id: any, key: string) {
        const sid = String(id);
        if (!disabledCells.value[sid]) disabledCells.value[sid] = new Set();
        disabledCells.value[sid].add(key);
    }

    function enableNtsControlAt(id: any, key: string) {
        disabledCells.value[String(id)]?.delete(key);
    }

    function disableNtsControls(columnKey: string, _controlType?: string, header?: boolean) {
        const pk = optionsRef.value.primaryKey;
        for (const row of buildMergedData()) {
            disableNtsControlAt(row[pk], columnKey);
        }
        if (header) {
            disabledHeaderColumns.value.add(columnKey);
        }
    }

    function enableNtsControls(columnKey: string, _controlType?: string, header?: boolean) {
        const pk = optionsRef.value.primaryKey;
        for (const row of buildMergedData()) {
            enableNtsControlAt(row[pk], columnKey);
        }
        if (header) {
            disabledHeaderColumns.value.delete(columnKey);
        }
    }

    function isHeaderCheckboxDisabled(columnKey: string): boolean {
        return disabledHeaderColumns.value.has(columnKey);
    }

    function buildMergedData(): Record<string, any>[] {
        const pk = optionsRef.value.primaryKey;
        const ds = cloneDeep([...optionsRef.value.dataSource, ...insertions.value]).filter(
            (r) => !hiddenRowIds.value.has(String(r[pk])),
        );
        for (const id of Object.keys(dirties.value)) {
            const row = ds.find((r) => String(r[pk]) === id);
            if (row) Object.assign(row, dirties.value[id]);
        }
        return ds;
    }

    function hideRow(id: any): void {
        hiddenRowIds.value.add(String(id));
    }

    function showHiddenRows(): void {
        hiddenRowIds.value = new Set();
    }

    function isRowHidden(id: any): boolean {
        return hiddenRowIds.value.has(String(id));
    }

    function hideZero(hide?: boolean): boolean {
        if (hide !== undefined) hideZeroActive.value = hide;
        return hideZeroActive.value;
    }

    /** encarterRow ? insert row */
    function insertRow(row: Record<string, any>): void {
        insertions.value.push(cloneDeep(row));
    }

    function removeInsertions(): void {
        insertions.value = [];
    }

    function getColumnValues(key: string, mergedRows: Record<string, any>[]): { key: any; value: any }[] {
        const pk = optionsRef.value.primaryKey;
        return mergedRows.map((row) => ({key: row[pk], value: row[key]}));
    }

    /** replace ? conditional bulk update */
    function replaceColumn(
        key: string,
        condition: (value: any, row: Record<string, any>) => boolean,
        valueFn: (value: any, row: Record<string, any>) => any,
        mergedRows: Record<string, any>[],
    ): number {
        const pk = optionsRef.value.primaryKey;
        let count = 0;
        for (const row of mergedRows) {
            const old = row[key];
            if (!condition(old, row)) continue;
            const next = valueFn(old, row);
            updateCell(row[pk], key, next, mergedRows);
            count++;
        }
        return count;
    }

    /** su.deleteRow ? DeleteButton for */
    function removeRow(id: any): boolean {
        const pk = optionsRef.value.primaryKey;
        const dsBefore = optionsRef.value.dataSource.length;
        const insBefore = insertions.value.length;
        optionsRef.value.dataSource = optionsRef.value.dataSource.filter((r) => r[pk] !== id);
        insertions.value = insertions.value.filter((r) => r[pk] !== id);
        delete dirties.value[String(id)];
        delete disabledCells.value[String(id)];
        return optionsRef.value.dataSource.length < dsBefore || insertions.value.length < insBefore;
    }

    return {
        dirties,
        insertions,
        disabledCells,
        hiddenRowIds,
        hideZeroActive,
        loading,
        resetDataState,
        getCellValue,
        getRowValue,
        updateCell,
        getDataSource,
        getUpdatedCells,
        getInsertions,
        isCellDisabled,
        disableNtsControlAt,
        enableNtsControlAt,
        disableNtsControls,
        enableNtsControls,
        isHeaderCheckboxDisabled,
        buildMergedData,
        removeRow,
        hideRow,
        showHiddenRows,
        isRowHidden,
        hideZero,
        insertRow,
        removeInsertions,
        getColumnValues,
        replaceColumn,
        origDataSource,
        captureOrigDataSource,
        resetOrigDataSource,
    };
}

export type TGridDataSourceApi = ReturnType<typeof useTGridDataSource>;

/** Global export surfacewindow.nts.uk ? registerNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_composables_useTGridDataSource = {
    useTGridDataSource,
} as const;
