/**
 * NtsTGrid â€EdefineExpose imperative API equivalent to defineExpose
 */
import type {TGridCellError} from '../types';
import type {useTGrid} from '../useTGrid';

export function useTGridExposeApi(
    grid: ReturnType<typeof useTGrid>,
    scrollToRowIndex: (rowIndex: number) => void,
) {
    function dataSource(): Record<string, any>[] {
        return grid.getDataSource();
    }

    function updateCell(id: any, key: string, value: any): boolean {
        return grid.updateCell(id, key, value);
    }

    function errors(allPages?: boolean) {
        return grid.getErrors(allPages);
    }

    function validate(showAll?: boolean) {
        return grid.validate(!!showAll);
    }

    function updatedCells(_allSheets?: boolean) {
        return grid.getUpdatedCells();
    }

    function insertions() {
        return grid.getInsertions();
    }

    function cellAt(id: any, key: string) {
        return grid.cellAt(id, key);
    }

    function getRowValue(id: any) {
        return grid.getRowValue(id);
    }

    function setErrors(errs: TGridCellError[]) {
        grid.setErrors(errs);
    }

    function clearErrors() {
        grid.clearErrors();
    }

    function showColumn(key: string, ufx?: boolean | 'fixed' | 'free') {
        grid.showColumn(key, ufx);
    }

    function hideColumn(key: string, ufx?: boolean | 'fixed' | 'free') {
        grid.hideColumn(key, ufx);
    }

    function columnOrder() {
        return grid.columnOrder();
    }

    function removeInsertions() {
        grid.removeInsertions();
    }

    function selectedPage() {
        return grid.currentPage.value;
    }

    function selectedSheet() {
        return grid.currentSheet.value;
    }

    function copieData(coupe?: boolean) {
        return grid.copieData(!!coupe);
    }

    function collerData(text: string) {
        grid.collerData(text);
    }

    function annuler() {
        grid.annuler();
    }

    function columnWidth(key: string) {
        return grid.columnResize.columnWidth(key);
    }

    function checkAll(columnKey: string) {
        grid.checkAll(columnKey);
    }

    function uncheckAll(columnKey: string) {
        grid.uncheckAll(columnKey);
    }

    function setState(id: any, key: string, states: string[]) {
        grid.setState(id, key, states);
    }

    function clearState(idArr: any[], key?: string) {
        grid.clearState(idArr, key);
    }

    function disableNtsControlAt(id: any, key: string) {
        grid.disableNtsControlAt(id, key);
    }

    function enableNtsControlAt(id: any, key: string) {
        grid.enableNtsControlAt(id, key);
    }

    function enableNtsControls(columnKey: string, controlType?: string, header?: boolean) {
        grid.enableNtsControls(columnKey, controlType, header);
    }

    function disableNtsControls(columnKey: string, controlType?: string, header?: boolean) {
        grid.disableNtsControls(columnKey, controlType, header);
    }

    function directEnter(to?: string | boolean) {
        grid.directEnter(to);
    }

    function setHeaderText(key: string, text: string, group?: string) {
        grid.setHeaderText(key, text, group);
    }

    function resetOrigDataSource(ds?: Record<string, any>[]) {
        grid.resetOrigDataSource(ds);
    }

    function getCellValue(id: any, key: string) {
        return grid.getCellValueById(id, key);
    }

    function getColumnValues(key: string) {
        return grid.getColumnValues(key);
    }

    function hideZero(hide?: boolean) {
        return grid.hideZero(hide);
    }

    function hideRow(id: any) {
        grid.hideRow(id);
    }

    function showHiddenRows() {
        grid.showHiddenRows();
    }

    function insertRow(row: Record<string, any>) {
        grid.insertRow(row);
    }

    function replace(
        key: string,
        condition: (value: any, row: Record<string, any>) => boolean,
        valueFn: (value: any, row: Record<string, any>) => any,
    ) {
        return grid.replace(key, condition, valueFn);
    }

    function optionsList(id: any, key: string) {
        return grid.optionsList(id, key);
    }

    function viewErrors() {
        grid.viewErrors(scrollToRowIndex);
    }

    function destroy() {
        grid.destroyGrid();
    }

    return {
        dataSource,
        updateCell,
        errors,
        validate,
        updatedCells,
        insertions,
        cellAt,
        getRowValue,
        setErrors,
        clearErrors,
        showColumn,
        hideColumn,
        columnOrder,
        removeInsertions,
        selectedPage,
        selectedSheet,
        copieData,
        collerData,
        annuler,
        columnWidth,
        checkAll,
        uncheckAll,
        setState,
        clearState,
        disableNtsControlAt,
        enableNtsControlAt,
        enableNtsControls,
        disableNtsControls,
        directEnter,
        setHeaderText,
        resetOrigDataSource,
        getCellValue,
        getColumnValues,
        hideZero,
        hideRow,
        showHiddenRows,
        insertRow,
        replace,
        optionsList,
        viewErrors,
        destroy,
        getGrid: () => grid,
    };
}
