/** base.web ui/jquery-ext/error-jquery-ext.ts */
export const DATA_SET_ERROR_STYLE = 'set-error-style';
export const DATA_CLEAR_ERROR_STYLE = 'clear-error-style';
export const DATA_HAS_ERROR = 'hasError';
export const DATA_GET_ERROR = 'getError';

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_errors_constants = {
    DATA_CLEAR_ERROR_STYLE,
    DATA_GET_ERROR,
    DATA_HAS_ERROR,
    DATA_SET_ERROR_STYLE,
} as const;
