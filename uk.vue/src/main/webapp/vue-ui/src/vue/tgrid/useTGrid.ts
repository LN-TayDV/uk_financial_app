import {computed, onMounted, onUnmounted, ref, type Ref, watch} from 'vue';

import {BODY_ROW_HEIGHT, SUM_HEIGHT} from './constants';
import type {TGridColumn, TGridOptions} from './types';
import {useTGridColumnResize} from './composables/useTGridColumnResize';
import {useTGridColumns} from './composables/useTGridColumns';
import {useTGridControls} from './composables/useTGridControls';
import {useTGridCopyPaste} from './composables/useTGridCopyPaste';
import {useTGridCore} from './composables/useTGridCore';
import {useTGridDataSource} from './composables/useTGridDataSource';
import {useTGridEditing} from './composables/useTGridEditing';
import {useTGridFiltering} from './composables/useTGridFiltering';
import {useTGridPaging} from './composables/useTGridPaging';
import {useTGridSelection} from './composables/useTGridSelection';
import {useTGridSheet} from './composables/useTGridSheet';
import {useTGridSorting} from './composables/useTGridSorting';
import {useTGridSummaries} from './composables/useTGridSummaries';
import {useTGridUndo} from './composables/useTGridUndo';
import {useTGridValidation} from './composables/useTGridValidation';
import {useTGridHeaderCheckbox} from './composables/useTGridHeaderCheckbox';
import {useTGridCellState} from './composables/useTGridCellState';
import {useTGridLoadOnDemand} from './composables/useTGridLoadOnDemand';
import {useTGridSpecialColumn} from './composables/useTGridSpecialColumn';
import {useTGridCellNavigation} from './composables/useTGridCellNavigation';
import {useTGridCellFormatter} from './composables/useTGridCellFormatter';
import {useTGridCellMerging} from './composables/useTGridCellMerging';
import {useTGridVirtualScroll} from './composables/useTGridVirtualScroll';
import {useTGridColumnMoving} from './composables/useTGridColumnMoving';
import {useTGridTooltip} from './composables/useTGridTooltip';
import {useTGridActions} from './composables/useTGridActions';
import {bindOverflowTooltipDismiss, type OverflowTooltipDismissHandle,} from '../shared/overflow-tooltip-dismiss';
import {clearGridCellBlink, TGRID_FOCUS_CELL_EVENT, type TGridFocusCellDetail,} from './composables/grid-cell-focus';

export interface TGridSelectedCell {
    rowId: any;
    columnKey: string;
}

/** composables composition â€EMGrid equivalent */
export function useTGrid(optionsRef: Ref<TGridOptions>, hostRef?: Ref<any>) {
    const core = useTGridCore(optionsRef);
    const dataSource = useTGridDataSource(optionsRef);
    const sheet = useTGridSheet(core);
    const columns = useTGridColumns(core, sheet);
    const controls = useTGridControls(core);
    const selection = useTGridSelection();
    const editing = useTGridEditing();
    const sorting = useTGridSorting(core);
    const columnResize = useTGridColumnResize(core);

    const mergedData = computed(() => dataSource.buildMergedData());
    const filtering = useTGridFiltering(core, columns, mergedData, controls);
    const pipelineData = computed(() => {
        if (core.filteringFeature.value) return filtering.sortedFilteredData.value;
        return sorting.applySort(mergedData.value);
    });

    const paging = useTGridPaging(core, pipelineData);
    useTGridLoadOnDemand(optionsRef, core, paging);
    const summaries = useTGridSummaries(core, dataSource, paging, columns, pipelineData);

    const cellState = useTGridCellState(dataSource, optionsRef);
    const validation = useTGridValidation(
        optionsRef,
        dataSource.getCellValue,
        {
            isColumnHidden: (key) => columns.hiddenColumnKeys.value.has(key),
            isCellLocked: cellState.isCellLocked,
            isCellDisabled: dataSource.isCellDisabled,
        },
        {
            getErrorContext: () => ({
                page: paging.currentPage.value,
                sheet: sheet.currentSheet.value,
            }),
        },
    );

    const headerCheckbox = useTGridHeaderCheckbox(optionsRef, columns, mergedData);
    const cellFormatter = useTGridCellFormatter(optionsRef);
    const cellMerging = useTGridCellMerging(optionsRef);
    const tooltip = useTGridTooltip(optionsRef);
    const columnMoving = useTGridColumnMoving(optionsRef, (keys) => columns.reorderColumns(keys));

    const virtualScrollEnabled = computed(() => paging.pageData.value.length >= 31);
    const virtualScroll = useTGridVirtualScroll(
        paging.pageData,
        columns.rowHeightPx,
        virtualScrollEnabled,
        computed(() => optionsRef.value.minRows),
        computed(() => optionsRef.value.maxRows),
    );

    const displayBodyRows = computed(() => virtualScroll.windowState.value.visibleRows);
    const bodyScrollMeta = computed(() => ({
        topSpacerPx: virtualScroll.windowState.value.topSpacerPx,
        bottomSpacerPx: virtualScroll.windowState.value.bottomSpacerPx,
        totalBodyHeightPx: virtualScroll.windowState.value.totalBodyHeightPx,
        virtualEnabled: virtualScroll.windowState.value.enabled,
    }));

    const destroyed = ref(false);

    function getCellValue(row: Record<string, any>, col: TGridColumn): any {
        return dataSource.getCellValue(row, col);
    }

    function applyCellValueSilent(id: any, key: string, value: any): boolean {
        return dataSource.updateCell(id, key, value, mergedData.value);
    }

    const undo = useTGridUndo(applyCellValueSilent);

    let scrollToRowFn: ((rowIndex: number) => void) | undefined;

    const cellNavigation = useTGridCellNavigation(
        optionsRef,
        selection,
        () => columns.activeFlatColumns.value.map((c) => c.key),
        () => paging.pageData.value,
        (rowIndex) => {
            virtualScroll.scrollToRow(rowIndex);
            scrollToRowFn?.(rowIndex);
        },
    );

    const specialColumn = useTGridSpecialColumn(
        optionsRef,
        columns,
        controls,
        getCellValue,
        (id) => dataSource.getRowValue(id, mergedData.value),
        applyCellValueSilent,
    );

    const copyPaste = useTGridCopyPaste(
        core,
        selection,
        paging,
        columns,
        controls,
        getCellValue,
        applyCellValueSilent,
        undo.recordBatch,
        (rowId, columnKey, pastedText, origValue) =>
            specialColumn.trySpecialPaste(rowId, columnKey, pastedText, origValue),
    );

    const actions = useTGridActions({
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
        scrollToCell: (rowIndex) => scrollToRowFn?.(rowIndex),
        rootRef: hostRef,
    });

    watch(
        () => optionsRef.value.dataSource,
        () => {
            dataSource.resetDataState();
            paging.resetPage();
            sheet.resetSheet();
            selection.clearAll();
            editing.endEdit();
            filtering.initFilterMaster();
            undo.clearHistory();
            cellState.clearAllStates();
            cellState.applyInitialCellStyles();
        },
        {deep: true},
    );

    watch(() => paging.currentPage.value, () => {
        selection.clearAll();
        editing.endEdit();
        validation.restoreContextErrors();
    });

    watch(
        () => sheet.currentSheet.value,
        () => {
            validation.restoreContextErrors();
        },
    );

    watch(
        () => [sheet.currentSheet.value, columns.freeColumns.value] as const,
        () => {
            if (!columnResize.widthSaveEnabled()) return;
            columnResize.loadWidths(columns.freeColumns.value, sheet.currentSheet.value);
        },
        {deep: true},
    );

    let tooltipDismiss: OverflowTooltipDismissHandle | null = null;

    onMounted(() => {
        dataSource.captureOrigDataSource();
        filtering.initFilterMaster();
        if (core.filteringFeature.value) filtering.tryRestoreFilterFromStorage();
        cellState.applyInitialCellStyles();
        editing.attachDocumentEndEdit(() => {
            const el: any = document.activeElement;
            if (el?.classList.contains('medit')) actions.commitEdit(el.value);
            else actions.commitEdit();
        });

        const onFocusCell = (e: Event) => {
            const detail = (e as CustomEvent<TGridFocusCellDetail>).detail;
            if (!detail?.columnKey) return;
            void actions.focusCellById(detail.rowId, detail.columnKey);
        };
        hostRef?.value?.addEventListener(TGRID_FOCUS_CELL_EVENT, onFocusCell);
        if (hostRef) {
            (hostRef as any)._tgridFocusCellOff = () => {
                hostRef.value?.removeEventListener(TGRID_FOCUS_CELL_EVENT, onFocusCell);
            };
        }

        const root = hostRef?.value;
        if (root instanceof HTMLElement) {
            tooltipDismiss = bindOverflowTooltipDismiss(root, () => tooltip.hide());
        }
    });

    onUnmounted(() => {
        tooltipDismiss?.unbind();
        tooltipDismiss = null;
        clearGridCellBlink();
        editing.detachDocumentEndEdit();
        (hostRef as any)?._tgridFocusCellOff?.();
        actions.destroyGrid();
    });

    return {
        ...core,
        ...dataSource,
        ...sheet,
        ...columns,
        ...controls,
        ...paging,
        ...summaries,
        ...sorting,
        ...filtering,
        selection,
        editing,
        validation,
        columnResize,
        copyPaste,
        undo,
        mergedData,
        pipelineData,
        BODY_ROW_HEIGHT,
        SUM_HEIGHT,
        getCellValue,
        getRowValue: (id: any) => dataSource.getRowValue(id, mergedData.value),
        cellAt: actions.cellAt,
        updateCell: actions.updateCell,
        removeRow: actions.removeRow,
        loadSavedWidths: actions.loadSavedWidths,
        getDataSource: () => dataSource.getDataSource(mergedData.value),
        getInsertions: dataSource.getInsertions,
        getUpdatedCells: dataSource.getUpdatedCells,
        getErrors: validation.getErrors,
        setErrors: validation.setErrors,
        clearErrors: validation.clearErrors,
        loading: dataSource.loading,
        validate: (allPages = false) =>
            validation.validate(
                allPages ? pipelineData.value : paging.pageData.value,
                columns.activeFlatColumns.value,
                allPages,
            ),
        handleCellSelect: actions.handleCellSelect,
        handleCellDoubleClick: actions.handleCellDoubleClick,
        commitEdit: actions.commitEdit,
        onHeaderClick: actions.onHeaderClick,
        onGridKeyDown: actions.onGridKeyDown,
        copieData: copyPaste.copieData,
        collerData: copyPaste.collerData,
        annuler: undo.annuler,
        errors: validation.errors,
        pagingFeature: core.pagingFeature,
        sheetFeature: core.sheetFeature,
        summariesFeature: core.summariesFeature,
        filteringFeature: core.filteringFeature,
        copyFeature: core.copyFeature,
        resizingFeature: core.resizingFeature,
        widthSaveFeature: core.widthSaveFeature,
        ...cellState,
        checkAll: actions.checkAll,
        uncheckAll: actions.uncheckAll,
        isHeaderChecked: headerCheckbox.isHeaderChecked,
        hasHeaderCheckbox: headerCheckbox.hasHeaderCheckbox,
        directEnter: cellNavigation.directEnter,
        setHeaderText: columns.setHeaderText,
        resetOrigDataSource: dataSource.resetOrigDataSource,
        cellFormatter,
        cellMerging,
        tooltip,
        columnMoving,
        virtualScroll,
        displayBodyRows,
        bodyScrollMeta,
        destroyed,
        hideRow: dataSource.hideRow,
        showHiddenRows: dataSource.showHiddenRows,
        hideZero: dataSource.hideZero,
        insertRow: actions.insertRow,
        getColumnValues: actions.getColumnValues,
        getCellValueById: actions.getCellValueById,
        replace: actions.replace,
        optionsList: actions.optionsList,
        viewErrors: actions.viewErrors,
        focusCellById: actions.focusCellById,
        destroyGrid: actions.destroyGrid,
        handleBodyScroll: actions.handleBodyScroll,
        setBodyViewportHeight: actions.setBodyViewportHeight,
        getCellTooltipText: actions.getCellTooltipText,
        getCellErrorMessage: actions.getCellErrorMessage,
        removeInsertions: dataSource.removeInsertions,
        columnOrder: columns.columnOrder,
        registerScrollToRow(fn: (rowIndex: number) => void) {
            scrollToRowFn = fn;
        },
    };
}

/** composable return type(for script) */
export type TGridApi = ReturnType<typeof useTGrid>;

/** template / IntelliJ â€Enested Ref.value access */
export type TGridTemplateApi = ReturnType<typeof useTGrid> & Record<string, any>;

/** Global export surfacewindow.nts.uk â€EregisterNtsUkGlobals used bydo not remove */
export const common_ui_tgrid_useTGrid = {
    useTGrid,
} as const;
