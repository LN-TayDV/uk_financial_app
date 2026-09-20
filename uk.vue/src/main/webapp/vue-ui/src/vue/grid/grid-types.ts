/**
 * NtsGridList / igGrid passthrough â€Ekiá»ƒu chung (tÃ¡ch khá»i .vue Ä‘á»EIDE resolve á»•n Ä‘á»‹nh)
 */

export interface GridRowRecord {
    [key: string]: unknown;
}

/** GiÃ¡ trá»EprimaryKey cá»§a hÃ ng */
export type GridSelectionId = string | number | boolean | null | undefined;

/** v-model â€Emá»™t ID hoáº·c máº£ng nhiá»u ID */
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

/** Má»™t pháº§n tá»­ igGridSelection.selectedRow / selectedRows */
export interface IgGridSelectionRow {
    id: GridSelectionId;
    index: number;
}
