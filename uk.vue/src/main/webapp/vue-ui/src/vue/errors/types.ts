/** base.web ui/errors.ts 窶・ﾄ黛ｻ杵h nghﾄｩa ki盻ブ (cho Vue) */

export interface ErrorListItem {
    errorCode: string;
    messageText?: string;
    message?: any;
    /** getMessage 逕ｨ 窶・DateRange 遲・{0},{1} 隍・焚繝代Λ繝｡繝ｼ繧ｿ */
    messageParams?: unknown[];
    location?: string;
    tab?: string;
    businessError?: boolean;
}

export interface ErrorMessage {
    message: string;
    messageId?: string;
    parameterIds?: string[];
}

export interface GridCellError {
    rowId: any;
    columnKey: string;
    message: string;
    code?: string;
}
