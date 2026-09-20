/** composable integration test â€EVue ref harness */
import {computed, ref, type Ref} from 'vue';

import {FEATURE, type TGridColumn, type TGridOptions} from '../types';
import {useTGridActions} from '../composables/useTGridActions';
import {useTGridCellNavigation} from '../composables/useTGridCellNavigation';
import {useTGridCellState} from '../composables/useTGridCellState';
import {useTGridColumnResize} from '../composables/useTGridColumnResize';
import {useTGridColumns} from '../composables/useTGridColumns';
import {useTGridControls} from '../composables/useTGridControls';
import {useTGridCopyPaste} from '../composables/useTGridCopyPaste';
import {useTGridCore} from '../composables/useTGridCore';
import {useTGridDataSource} from '../composables/useTGridDataSource';
import {useTGridEditing} from '../composables/useTGridEditing';
import {useTGridFiltering} from '../composables/useTGridFiltering';
import {useTGridHeaderCheckbox} from '../composables/useTGridHeaderCheckbox';
import {useTGridPaging} from '../composables/useTGridPaging';
import {useTGridSelection} from '../composables/useTGridSelection';
import {useTGridSheet} from '../composables/useTGridSheet';
import {useTGridSorting} from '../composables/useTGridSorting';
import {useTGridSpecialColumn} from '../composables/useTGridSpecialColumn';
import {useTGridSummaries} from '../composables/useTGridSummaries';
import {useTGridTooltip} from '../composables/useTGridTooltip';
import {useTGridUndo} from '../composables/useTGridUndo';
import {useTGridValidation} from '../composables/useTGridValidation';
import {useTGridVirtualScroll} from '../composables/useTGridVirtualScroll';
import {baseTGridOptions} from './helpers';

export const sampleRows = [
    {id: '1', name: 'Charlie', dept: 'B', amount: 30, date: '20240615'},
    {id: '2', name: 'Alice', dept: 'A', amount: 10, date: '20240601'},
    {id: '3', name: 'Bob', dept: 'A', amount: 20, date: '20240608'},
];

export const sampleColumns: TGridColumn[] = [
    {key: 'id', dataType: 'string'},
    {key: 'name', dataType: 'string'},
    {key: 'dept', dataType: 'string'},
    {key: 'amount', dataType: 'number'},
    {key: 'date', dataType: 'date'},
];

export function createOptionsRef(overrides: Partial<TGridOptions> = {}): Ref<TGridOptions> {
    return ref(
        baseTGridOptions({
            gridId: 'test-grid',
            columns: sampleColumns,
            dataSource: [...sampleRows],
            features: [{name: FEATURE.FILTERING, columnSettings: []}],
            ...overrides,
        }),
    );
}

export function mountCore(overrides: Partial<TGridOptions> = {}) {
    const optionsRef = createOptionsRef(overrides);
    const core = useTGridCore(optionsRef);
    return {optionsRef, core};
}

export function mountFiltering(overrides: Partial<TGridOptions> = {}) {
    const {optionsRef, core} = mountCore({
        features: [{name: FEATURE.FILTERING, columnSettings: []}],
        ...overrides,
    });
    const mergedData = ref([...optionsRef.value.dataSource]);
    const columns = {
        activeFlatColumns: ref([...(optionsRef.value.columns ?? sampleColumns)]),
    };
    const controls = useTGridControls(core);
    const filtering = useTGridFiltering(core, columns, mergedData, controls);
    filtering.initFilterMaster();
    return {optionsRef, core, mergedData, columns, filtering};
}

/** columnsheetdataSource standard mount bundle */
export function mountGridStack(overrides: Partial<TGridOptions> = {}) {
    const {optionsRef, core} = mountCore(overrides);
    const ds = useTGridDataSource(optionsRef);
    const mergedData = ref(ds.buildMergedData());
    const sheet = useTGridSheet(core);
    sheet.resetSheet();
    const columns = useTGridColumns(core, sheet);
    const sortedData = ref([...mergedData.value]);
    const paging = useTGridPaging(core, sortedData);
    const controls = useTGridControls(core);

    const getCellValue = (row: Record<string, any>, col: TGridColumn) => ds.getCellValue(row, col);
    const applyCellValue = (id: any, key: string, value: any) => {
        ds.updateCell(id, key, value, mergedData.value);
        return true;
    };

    return {
        optionsRef,
        core,
        ds,
        mergedData,
        sheet,
        columns,
        sortedData,
        paging,
        controls,
        getCellValue,
        applyCellValue,
    };
}

/** Copy/Paste â€ETextBox with column */
export function mountCopyPaste(overrides: Partial<TGridOptions> = {}) {
    const editableColumns: TGridColumn[] = sampleColumns.map((c) =>
        c.key === 'name' ? {...c, ntsControl: 'nameCtrl'} : c,
    );
    const stack = mountGridStack({
        features: [{name: FEATURE.COPY}],
        ntsControls: [{name: 'nameCtrl', controlType: 'TextBox'}],
        columns: editableColumns,
        ...overrides,
    });
    const selection = useTGridSelection();
    const copyPaste = useTGridCopyPaste(
        stack.core,
        selection,
        stack.paging,
        stack.columns,
        stack.controls,
        stack.getCellValue,
        stack.applyCellValue,
    );
    return {...stack, selection, copyPaste};
}

/** useTGrid ã¨åŒã˜ pipeline â€Esummary ã®è‡ªå‹•åEè¨ˆç®—ã‚’æ­£ã—ãæ¤œè¨¼ */
export function mountSummaries(overrides: Partial<TGridOptions> = {}) {
    const stack = mountGridStack({
        features: [
            {name: FEATURE.SUMMARIES, columnSettings: [{columnKey: 'amount', summaryCalculator: 'Number'}]},
            {name: FEATURE.PAGING, pageSize: 2},
        ],
        ...overrides,
    });
    const mergedData = computed(() => stack.ds.buildMergedData());
    const sorting = useTGridSorting(stack.core);
    const pipelineData = computed(() => sorting.applySort(mergedData.value));
    const paging = useTGridPaging(stack.core, pipelineData);
    const summaries = useTGridSummaries(stack.core, stack.ds, paging, stack.columns, pipelineData);
    return {...stack, mergedData, sorting, pipelineData, paging, summaries};
}

/** useTGridActions equivalent full stack */
export function mountActions(overrides: Partial<TGridOptions> = {}) {
    const optionsRef = createOptionsRef(overrides);
    const core = useTGridCore(optionsRef);
    const ds = useTGridDataSource(optionsRef);
    const sheet = useTGridSheet(core);
    sheet.resetSheet();
    const columns = useTGridColumns(core, sheet);
    const controls = useTGridControls(core);
    const selection = useTGridSelection();
    const editing = useTGridEditing();
    const sorting = useTGridSorting(core);
    const columnResize = useTGridColumnResize(core);
    const mergedData = computed(() => ds.buildMergedData());
    const filtering = useTGridFiltering(core, columns, mergedData, controls);
    filtering.initFilterMaster();
    const pipelineData = computed(() =>
        core.filteringFeature.value
            ? filtering.sortedFilteredData.value
            : sorting.applySort(mergedData.value),
    );
    const paging = useTGridPaging(core, pipelineData);
    const cellState = useTGridCellState(ds, optionsRef);
    const validation = useTGridValidation(optionsRef, ds.getCellValue, {
        isColumnHidden: (key) => columns.hiddenColumnKeys.value.has(key),
        isCellLocked: cellState.isCellLocked,
        isCellDisabled: ds.isCellDisabled,
    });
    const headerCheckbox = useTGridHeaderCheckbox(optionsRef, columns, mergedData);
    const tooltip = useTGridTooltip(optionsRef);
    const virtualScroll = useTGridVirtualScroll(
        paging.pageData,
        columns.rowHeightPx,
        computed(() => paging.pageData.value.length >= 31),
        computed(() => optionsRef.value.minRows),
        computed(() => optionsRef.value.maxRows),
    );
    const destroyed = ref(false);

    const getCellValue = (row: Record<string, any>, col: TGridColumn) => ds.getCellValue(row, col);
    const applyCellValueSilent = (id: any, key: string, value: any) =>
        ds.updateCell(id, key, value, mergedData.value);
    const undo = useTGridUndo(applyCellValueSilent);
    const cellNavigation = useTGridCellNavigation(
        optionsRef,
        selection,
        () => columns.activeFlatColumns.value.map((c) => c.key),
        () => paging.pageData.value,
        (rowIndex) => virtualScroll.scrollToRow(rowIndex),
    );
    const specialColumn = useTGridSpecialColumn(
        optionsRef,
        columns,
        controls,
        getCellValue,
        (id) => ds.getRowValue(id, mergedData.value),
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
        dataSource: ds,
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
    });

    return {
        optionsRef,
        core,
        ds,
        sheet,
        columns,
        controls,
        selection,
        editing,
        sorting,
        filtering,
        paging,
        mergedData,
        pipelineData,
        cellState,
        validation,
        headerCheckbox,
        undo,
        virtualScroll,
        cellNavigation,
        actions,
        getCellValue,
        applyCellValueSilent,
    };
}
