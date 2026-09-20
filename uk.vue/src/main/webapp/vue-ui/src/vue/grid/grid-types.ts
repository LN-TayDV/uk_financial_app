/**
 * NtsGridList / igGrid passthrough  Ekiểu chung (tách khỏi .vue đềEIDE resolve ổn định)
 */

export interface GridRowRecord {
    [key: string]: unknown;
}

/** Giá trềEprimaryKey của hàng */
export type GridSelectionId = string | number | boolean | null | undefined;

/** v-model  Emột ID hoặc mảng nhiều ID */
export type GridListModelValue = GridSelectionId | GridSelectionId[];

export interface GridColumn {
    key: string;
    prop?: string;
    header?: string;
    headerText?: string;
    width?: number;
    length?: number;
    hidden?: boolean;
    columnCssClass?: string;
    formatter?: (val: unknown, row: GridRowRecord) => string;
}

export interface GridSelectedRow {
    id: GridSelectionId;
    index: number;
}

/** Một phần tử igGridSelection.selectedRow / selectedRows */
export interface IgGridSelectionRow {
    id: GridSelectionId;
    index: number;
}
