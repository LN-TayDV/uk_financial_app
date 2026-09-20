/** base.web ui/errors.ts â€EÄ‘á»‹nh nghÄ©a kiá»ƒu (cho Vue) */

export interface ErrorListItem {
    errorCode: string;
    messageText?: string;
    message?: any;
    /** getMessage ç”¨ â€EDateRange ç­E{0},{1} è¤E•°ãƒ‘ãƒ©ãƒ¡ãƒ¼ã‚¿ */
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
