/**
 * Legacy $.widget('md.tGrid') / $(el).tGrid(method) type definitions
 * NtsTGrid defineExpose 1:1 with
 */
import type {TGridCellError, TGridUpdatedCell} from '../types';
import type {TGridApi} from '../useTGrid';

/** Phase P0 â€Eimplemented */
export interface TGridWidgetApiP0 {
    dataSource(): Record<string, any>[];

    updateCell(id: any, key: string, value: any): boolean;

    updatedCells(allSheets?: boolean): TGridUpdatedCell[];

    errors(allPages?: boolean): TGridCellError[];

    validate(showAll?: boolean): TGridCellError[];

    insertions(): Record<string, any>[];

    cellAt(id: any, key: string): any;

    getRowValue(id: any): Record<string, any> | undefined;

    setErrors(errs: TGridCellError[]): void;

    clearErrors(): void;

    showColumn(key: string): void;

    hideColumn(key: string): void;

    selectedPage(): number;

    selectedSheet(): string;

    getGrid(): TGridApi;
}

/** Phase P1 â€Eedit, selection, disable */
export interface TGridWidgetApiP1 extends TGridWidgetApiP0 {
    disableNtsControlAt?(id: any, key: string, hidden?: boolean): void;

    enableNtsControlAt?(id: any, key: string): void;

    enableNtsControls?(columnKey: string, controlType?: string, header?: boolean): void;

    disableNtsControls?(columnKey: string, controlType?: string, header?: boolean): void;

    getCellValue?(id: any, key: string): any;

    getColumnValues?(key: string): { key: any; value: any }[];

    checkAll?(columnKey: string): void;

    uncheckAll?(columnKey: string): void;

    setState?(id: any, key: string, states: string[]): void;

    clearState?(idArr: any[], key?: string): void;

    hideZero?(hide?: boolean): boolean;

    insertRow?(row: Record<string, any>): void;

    replace?(
        key: string,
        condition: (value: any, row: Record<string, any>) => boolean,
        valueFn: (value: any, row: Record<string, any>) => any,
    ): number;

    optionsList?(id: any, key: string): Record<string, any>[] | null;
}

/** Phase P2 â€Efilter, copy, resize, row hide */
export interface TGridWidgetApiP2 extends TGridWidgetApiP1 {
    viewErrors?(): void;

    columnWidth?(col: string, sheet?: boolean): number;

    hideRow?(id: any): void;

    showHiddenRows?(): void;

    copieData?(coupe?: boolean): Promise<string | null> | string | null;

    collerData?(text: string): void;

    annuler?(): void;

    directEnter?(direct: boolean | string): void;

    setHeaderText?(key: string, text: string, group?: string): void;

    resetOrigDataSource?(ds?: Record<string, any>[]): void;
}

/** Phase P3 â€Evirtual, destroy */
export interface TGridWidgetApiP3 extends TGridWidgetApiP2 {
    destroy?(): void;
}

export type TGridWidgetApi = TGridWidgetApiP3;

/** NtsTGrid.vue defineExpose â€Eref IDE / vue-tsc ) */
export type NtsTGridExpose = TGridWidgetApi;
