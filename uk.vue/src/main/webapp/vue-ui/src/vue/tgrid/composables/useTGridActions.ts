import type {ComputedRef, Ref} from 'vue';
import {nextTick} from 'vue';

import {CONTROL_TYPE, isClickToEditControl} from '../control-types';
import {eventDomElement} from '../dom-ref';
import {blinkGridCell, findGridCellElement} from './grid-cell-focus';
import {applyInputProcess, resolveComboOptions} from '../control-options';
import {normalizeCellStoreValue} from '../grid-cell-value';
import type {TGridColumn, TGridOptions} from '../types';
import type {TGridCellStateApi} from './useTGridCellState';
import type {TGridColumnsApi} from './useTGridColumns';
import type {TGridControlsApi} from './useTGridControls';
import type {TGridCoreApi} from './useTGridCore';
import type {TGridDataSourceApi} from './useTGridDataSource';
import type {TGridEditingApi} from './useTGridEditing';
import type {TGridFilteringApi} from './useTGridFiltering';
import type {TGridHeaderCheckboxApi} from './useTGridHeaderCheckbox';
import type {TGridPagingApi} from './useTGridPaging';
import type {TGridSelectionApi} from './useTGridSelection';
import type {TGridSortingApi} from './useTGridSorting';
import type {TGridTooltipApi} from './useTGridTooltip';
import type {TGridUndoApi} from './useTGridUndo';
import type {TGridValidationApi} from './useTGridValidation';
import type {TGridVirtualScrollApi} from './useTGridVirtualScroll';
import type {TGridCellNavigationApi} from './useTGridCellNavigation';
import type {TGridColumnResizeApi} from './useTGridColumnResize';
import type {TGridCopyPasteApi} from './useTGridCopyPaste';
import type {TGridSheetApi} from './useTGridSheet';

declare const $: JQueryStatic;

/** M? l?i calendar khi click l?i o Date ?ang edit */
function revealGridDatePicker(target: EventTarget | null): void {
    const el = eventDomElement(target);
    const td = el?.closest('td.mcell');
    const input = td?.querySelector<HTMLInputElement>('input.medit.ntsDatepicker');
    if (!input || typeof $ === 'undefined') return;
    const $input = $(input);
    if (!$input.data('datepicker')) return;
    input.focus({preventScroll: true});
    $input.datepicker('show');
}

export interface UseTGridActionsParams {
    optionsRef: Ref<TGridOptions>;
    core: TGridCoreApi;
    dataSource: TGridDataSourceApi;
    columns: TGridColumnsApi;
    controls: TGridControlsApi;
    paging: TGridPagingApi;
    selection: TGridSelectionApi;
    editing: TGridEditingApi;
    cellState: TGridCellStateApi;
    headerCheckbox: TGridHeaderCheckboxApi;
    sorting: TGridSortingApi;
    filtering: TGridFilteringApi;
    validation: TGridValidationApi;
    undo: TGridUndoApi;
    tooltip: TGridTooltipApi;
    virtualScroll: TGridVirtualScrollApi;
    cellNavigation: TGridCellNavigationApi;
    copyPaste: TGridCopyPasteApi;
    columnResize: TGridColumnResizeApi;
    sheet: TGridSheetApi;
    destroyed: Ref<boolean>;
    mergedData: ComputedRef<Record<string, any>[]>;
    pipelineData: ComputedRef<Record<string, any>[]>;
    applyCellValueSilent: (id: any, key: string, value: any) => boolean;
    getCellValue: (row: Record<string, any>, col: TGridColumn) => any;
    scrollToCell?: (rowIndex: number, columnKey: string) => void;
    rootRef?: Ref<any>;
}

export function useTGridActions(p: UseTGridActionsParams) {
    const {
        optionsRef,
        core,
        dataSource,
        columns,
        controls,
        paging,
        selection,
        editing,
        cellState,
        headerCheckbox,
        sorting,
        filtering,
        validation,
        undo,
        tooltip,
        virtualScroll,
        cellNavigation,
        copyPaste,
        columnResize,
        sheet,
        destroyed,
        mergedData,
        pipelineData,
        applyCellValueSilent,
        getCellValue,
        scrollToCell,
        rootRef,
    } = p;

    function updateCell(id: any, key: string, value: any): boolean {
        const row = dataSource.getRowValue(id, mergedData.value);
        const col = columns.activeFlatColumns.value.find((c) => c.key === key);
        const controlName = col && row ? controls.getControlName(col, row) : null;
        const controlDef = controls.getControlDef(controlName);

        let next = value;
        if (row) {
            if (controlDef?.inputProcess) next = applyInputProcess(controlDef, next, row);
            else if (col?.inputProcess) next = col.inputProcess(next, row);
        }

        const controlType = col && row ? controls.getControlType(col, row) : '';
        next = normalizeCellStoreValue(col, controlType, controlDef, next);

        const oldValue = row && col ? getCellValue(row, col) : undefined;
        const ok = applyCellValueSilent(id, key, next);

        if (ok) {
            undo.recordChange(id, key, oldValue, next);
            if (headerCheckbox.checkboxKeys.value.includes(key)) {
                headerCheckbox.onCheckboxCellChange(key, oldValue === true, next === true);
            }
        }
        return ok;
    }

    function cellAt(id: any, key: string): any {
        const row = dataSource.getRowValue(id, mergedData.value);
        if (!row) return undefined;
        const col = columns.activeFlatColumns.value.find((c) => c.key === key);
        if (!col) return undefined;
        return getCellValue(row, col);
    }

    function getCellValueById(id: any, key: string): any {
        return cellAt(id, key);
    }

    function getColumnValues(key: string): { key: any; value: any }[] {
        return dataSource.getColumnValues(key, mergedData.value);
    }

    function insertRow(row: Record<string, any>): void {
        dataSource.insertRow(row);
    }

    function replace(
        key: string,
        condition: (value: any, row: Record<string, any>) => boolean,
        valueFn: (value: any, row: Record<string, any>) => any,
    ): number {
        return dataSource.replaceColumn(key, condition, valueFn, mergedData.value);
    }

    function optionsList(id: any, key: string): Record<string, any>[] | null {
        const row = dataSource.getRowValue(id, mergedData.value);
        if (!row) return null;
        const col = columns.activeFlatColumns.value.find((c) => c.key === key);
        if (!col) return null;
        const controlName = controls.getControlName(col, row);
        const controlDef = controls.getControlDef(controlName);
        const type = controls.getControlType(col, row);
        if (type === 'ComboBox') {
            return resolveComboOptions(controlDef, row, id);
        }
        if (type === 'ReferButton' && controlDef?.pattern && controlDef.list) {
            const listMap = controlDef.list as Record<string, any>;
            const pattern = controlDef.pattern as Record<string, Record<string, any>[]>;
            return pattern[String(listMap[String(id)])] ?? null;
        }
        return null;
    }

    function checkAll(key: string): void {
        if (!headerCheckbox.checkboxKeys.value.includes(key)) return;
        const pk = optionsRef.value.primaryKey;
        for (const row of mergedData.value) {
            const id = row[pk];
            const r = dataSource.getRowValue(id, mergedData.value);
            const col = columns.activeFlatColumns.value.find((c) => c.key === key);
            const oldValue = r && col ? getCellValue(r, col) : undefined;
            if (oldValue === true) continue;
            applyCellValueSilent(id, key, true);
            undo.recordChange(id, key, oldValue, true);
        }
        headerCheckbox.syncAllCheck(key, true);
    }

    function uncheckAll(key: string): void {
        if (!headerCheckbox.checkboxKeys.value.includes(key)) return;
        const pk = optionsRef.value.primaryKey;
        for (const row of mergedData.value) {
            const id = row[pk];
            const r = dataSource.getRowValue(id, mergedData.value);
            const col = columns.activeFlatColumns.value.find((c) => c.key === key);
            const oldValue = r && col ? getCellValue(r, col) : undefined;
            if (oldValue === false) continue;
            applyCellValueSilent(id, key, false);
            undo.recordChange(id, key, oldValue, false);
        }
        headerCheckbox.syncAllCheck(key, false);
    }

    function commitEdit(value?: any): void {
        const ed = editing.activeEditor.value;
        if (!ed) return;

        let next = value;
        if (next === undefined && typeof document !== 'undefined') {
            const el: any = document.activeElement;
            if (el?.classList.contains('medit')) next = el.value;
        }

        const col = columns.activeFlatColumns.value.find((c) => c.key === ed.columnKey);
        const row = dataSource.getRowValue(ed.rowId, mergedData.value);
        const controlName = col && row ? controls.getControlName(col, row) : null;
        const controlDef = controls.getControlDef(controlName);

        if (next !== undefined) {
            next = normalizeCellStoreValue(col, ed.controlType, controlDef, next);
        }

        const textLike =
            ed.controlType === CONTROL_TYPE.TEXTBOX || ed.controlType === 'time';

        const persistTypes =
            textLike
            || ed.controlType === CONTROL_TYPE.DATE_PICKER
            || ed.controlType === CONTROL_TYPE.COMBOBOX;

        if (next !== undefined && persistTypes) {
            updateCell(ed.rowId, ed.columnKey, next);
        }
        editing.endEdit();
        validation.validate(paging.pageData.value, columns.activeFlatColumns.value);
    }

    function handleCellSelect(
        rowIndex: number,
        rowId: any,
        columnKey: string,
        columnKeys: string[],
        e: MouseEvent,
    ): void {
        const prev = editing.activeEditor.value;
        if (prev && (prev.rowId !== rowId || prev.columnKey !== columnKey)) {
            commitEdit();
        }

        const alreadySelected = selection.isCellSelected(rowIndex, columnKey);
        selection.handleCellMouseDown(rowIndex, columnKey, columnKeys, e);

        const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey);
        if (!col) return;

        if (cellState.isCellLocked(rowId, columnKey) || dataSource.isCellDisabled(rowId, columnKey)) {
            return;
        }

        const row = paging.pageData.value[rowIndex] ?? {};
        const controlType = controls.getControlType(col, row);
        const beganEdit = editing.tryBeginEdit(
            rowIndex,
            rowId,
            columnKey,
            controlType,
            alreadySelected,
            col.dataType,
        );
        /* legacy su.binding ? Date/Combo on edit start mousedown stop propagation */
        if (beganEdit && isClickToEditControl(controlType)) {
            e.stopPropagation();
            if (controlType === CONTROL_TYPE.DATE_PICKER) {
                void nextTick(() => revealGridDatePicker(e.target));
            }
        }
    }

    /** ï¿½_ï¿½uï¿½ï¿½ï¿½Nï¿½ï¿½ï¿½bï¿½N ? TextBox / Time / Date / Combo ï¿½ð‘¦•ÒWï¿½ilegacy MGrid ï¿½ï¿½ï¿½ï¿½ï¿½j */
    function handleCellDoubleClick(
        rowIndex: number,
        rowId: any,
        columnKey: string,
        columnKeys: string[],
        e: MouseEvent,
    ): void {
        const prev = editing.activeEditor.value;
        if (prev && (prev.rowId !== rowId || prev.columnKey !== columnKey)) {
            commitEdit();
        }

        selection.handleCellMouseDown(rowIndex, columnKey, columnKeys, e);

        const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey);
        if (!col) return;

        if (cellState.isCellLocked(rowId, columnKey) || dataSource.isCellDisabled(rowId, columnKey)) {
            return;
        }

        const row = paging.pageData.value[rowIndex] ?? {};
        const controlType = controls.getControlType(col, row);
        const textLike =
            controlType === CONTROL_TYPE.TEXTBOX || col.dataType === 'time';

        if (textLike || isClickToEditControl(controlType)) {
            editing.beginEdit(rowIndex, rowId, columnKey, controlType, col.dataType);
            e.preventDefault();
            e.stopPropagation();
            if (controlType === CONTROL_TYPE.DATE_PICKER) {
                void nextTick(() => revealGridDatePicker(e.target));
            }
        }
    }

    function onHeaderClick(col: TGridColumn, e: MouseEvent, anchor: any): void {
        if (!col.key || col.group?.length) return;

        if (core.filteringFeature.value) {
            if (filtering.isFilterable(col.key)) {
                e.stopPropagation();
                filtering.openFilterPopup(col.key, anchor);
            }
            return;
        }
        sorting.toggleSort(col.key);
    }

    function onGridKeyDown(e: KeyboardEvent): void {
        if (editing.activeEditor.value) {
            if (e.key === 'Escape') {
                editing.endEdit();
                e.preventDefault();
                return;
            }
        }

        if (cellNavigation.navigateOnKeyDown(e)) return;
        if (cellNavigation.navigateArrowKeys(e)) return;

        const last = selection.lastSelected.value;
        if (last) {
            const col = columns.activeFlatColumns.value.find((c) => c.key === last.columnKey);
            const row = paging.pageData.value[last.rowIndex];
            const rowId = row?.[optionsRef.value.primaryKey];
            const controlType = col && row ? controls.getControlType(col, row) : '';

            /* F2 ? start editsu.binding key 113 */
            if (e.key === 'F2' && col && row) {
                if (
                    !cellState.isCellLocked(rowId, last.columnKey)
                    && !dataSource.isCellDisabled(rowId, last.columnKey)
                    && (controlType === CONTROL_TYPE.TEXTBOX || col.dataType === 'time')
                ) {
                    editing.beginEdit(last.rowIndex, rowId, last.columnKey, controlType);
                    e.preventDefault();
                    return;
                }
            }

            /* Delete ? clear cell */
            if (e.key === 'Delete' && col && rowId != null) {
                if (
                    !cellState.isCellLocked(rowId, last.columnKey)
                    && !dataSource.isCellDisabled(rowId, last.columnKey)
                    && (controlType === CONTROL_TYPE.TEXTBOX || col.dataType === 'time')
                ) {
                    updateCell(rowId, last.columnKey, '');
                    e.preventDefault();
                    return;
                }
            }

            /* Space ? CheckBox toggle */
            if (e.key === ' ' && col?.checkbox && rowId != null) {
                if (
                    !cellState.isCellLocked(rowId, last.columnKey)
                    && !dataSource.isCellDisabled(rowId, last.columnKey)
                ) {
                    const cur = getCellValue(row, col);
                    updateCell(rowId, last.columnKey, cur !== true);
                    e.preventDefault();
                    return;
                }
            }

            /* alphanumeric input ? type-to-editsu.binding */
            if (
                e.key.length === 1
                && !e.ctrlKey
                && !e.metaKey
                && !e.altKey
                && col
                && row
                && rowId != null
                && (controlType === CONTROL_TYPE.TEXTBOX || col.dataType === 'time')
                && !cellState.isCellLocked(rowId, last.columnKey)
                && !dataSource.isCellDisabled(rowId, last.columnKey)
                && !editing.activeEditor.value
            ) {
                editing.beginEdit(last.rowIndex, rowId, last.columnKey, controlType);
                e.preventDefault();
                return;
            }
        }

        undo.handleKeyDown(e);
        copyPaste.handleKeyDown(e);
    }

    /** kt.turfSurf ? WidthMemory restore */
    function loadSavedWidths(gridElementId?: string): void {
        if (!columnResize.widthSaveEnabled()) return;
        columnResize.resolveStorageKey(gridElementId);
        if (columns.hasFixed.value) {
            columnResize.loadWidths(columns.fixedColumns.value, 'reparer', gridElementId);
        }
        const free = columns.hasFixed.value ? columns.freeColumns.value : columns.activeFlatColumns.value;
        columnResize.loadWidths(free, sheet.currentSheet.value, gridElementId);
    }

    function viewErrors(scrollToRow?: (rowIndex: number) => void): void {
        const errs = validation.errors.value;
        if (!errs.length) return;
        const first = errs[0];
        const pk = optionsRef.value.primaryKey;
        const pageRowIndex = paging.pageData.value.findIndex((r) => r[pk] == first.id);
        if (pageRowIndex >= 0) scrollToRow?.(pageRowIndex);
        void focusCellById(first.id, first.columnKey);
        /* legacy falcon events */
        const host: any = rootRef?.value;
        if (host) {
            host.dispatchEvent(new CustomEvent('falcon', {bubbles: true, detail: {errors: errs}}));
        }
    }

    /** ï¿½Gï¿½ï¿½ï¿½[ï¿½_ï¿½Cï¿½Aï¿½ï¿½ï¿½Oï¿½sï¿½Nï¿½ï¿½ï¿½bï¿½N ? ï¿½Yï¿½ï¿½ï¿½Zï¿½ï¿½ï¿½ÖƒXï¿½Nï¿½ï¿½ï¿½[ï¿½ï¿½ï¿½Eï¿½Iï¿½ï¿½ï¿½Eï¿½_ï¿½ï¿½ */
    async function focusCellById(rowId: any, columnKey: string): Promise<void> {
        const pk = optionsRef.value.primaryKey;
        const rows = pipelineData.value;
        const globalIndex = rows.findIndex((r) => r[pk] == rowId);
        if (globalIndex < 0) return;

        if (core.pagingFeature.value) {
            const pageIndex = Math.floor(globalIndex / paging.pageSize.value);
            if (paging.currentPage.value !== pageIndex) {
                paging.goPage(pageIndex);
                await nextTick();
            }
        }

        const pageRowIndex = paging.pageData.value.findIndex((r) => r[pk] == rowId);
        if (pageRowIndex < 0) return;

        virtualScroll.scrollToRow(pageRowIndex);
        scrollToCell?.(pageRowIndex, columnKey);
        selection.clearAll();
        selection.selectCell(pageRowIndex, columnKey);

        const col = columns.activeFlatColumns.value.find((c) => c.key === columnKey);
        const row = paging.pageData.value[pageRowIndex] ?? {};
        if (
            col &&
            !cellState.isCellLocked(rowId, columnKey) &&
            !dataSource.isCellDisabled(rowId, columnKey)
        ) {
            const controlType = controls.getControlType(col, row);
            const textLike =
                controlType === CONTROL_TYPE.TEXTBOX || col.dataType === 'time';
            if (textLike || isClickToEditControl(controlType)) {
                editing.beginEdit(pageRowIndex, rowId, columnKey, controlType);
            }
        }

        await nextTick();
        await nextTick();
        const host = rootRef?.value as HTMLElement | null | undefined;
        if (!host) return;

        const td = findGridCellElement(host, rowId, columnKey);
        if (!td) return;

        td.scrollIntoView({block: 'center', inline: 'nearest', behavior: 'smooth'});
        blinkGridCell(td);

        const focusTarget =
            (td.querySelector(
                'input:not([type="hidden"]), textarea, select, button',
            ) as HTMLElement | null) ?? td;
        if (focusTarget === td && !td.hasAttribute('tabindex')) {
            td.setAttribute('tabindex', '-1');
        }
        window.requestAnimationFrame(() => {
            focusTarget.focus({preventScroll: true});
        });
    }

    function destroyGrid(): void {
        if (core.filteringFeature.value) {
            const saved = filtering.saveCurrentFilterState();
            const host: any = rootRef?.value;
            if (host) {
                try {
                    host.setAttribute('data-saved-filter', JSON.stringify(saved));
                } catch {
                    /* ignore */
                }
            }
        }
        destroyed.value = true;
        selection.clearAll();
        editing.endEdit();
        undo.clearHistory();
        tooltip.hide();
    }

    function handleBodyScroll(el: any): void {
        virtualScroll.onScroll(el);
    }

    function setBodyViewportHeight(h: number): void {
        virtualScroll.setViewportHeight(h);
    }

    function getCellTooltipText(row: Record<string, any>, col: TGridColumn): string | undefined {
        const fn = (col as TGridColumn & { tooltip?: (row: Record<string, any>) => string }).tooltip;
        if (typeof fn === 'function') return fn(row);
        return undefined;
    }

    function getCellErrorMessage(rowId: any, columnKey: string): string | undefined {
        return validation.errors.value.find((e) => e.id === rowId && e.columnKey === columnKey)?.message;
    }

    return {
        updateCell,
        removeRow: dataSource.removeRow,
        removeInsertions: dataSource.removeInsertions,
        columnOrder: columns.columnOrder,
        cellAt,
        getCellValueById,
        getColumnValues,
        insertRow,
        replace,
        optionsList,
        checkAll,
        uncheckAll,
        commitEdit,
        handleCellSelect,
        handleCellDoubleClick,
        onHeaderClick,
        onGridKeyDown,
        loadSavedWidths,
        viewErrors,
        focusCellById,
        destroyGrid,
        handleBodyScroll,
        setBodyViewportHeight,
        getCellTooltipText,
        getCellErrorMessage,
    };
}

export type TGridActionsApi = ReturnType<typeof useTGridActions>;

export const common_ui_tgrid_composables_useTGridActions = {
    useTGridActions,
} as const;
