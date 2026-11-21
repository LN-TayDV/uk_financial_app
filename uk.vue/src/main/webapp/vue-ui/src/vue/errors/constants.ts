/** base.web ui/jquery-ext/error-jquery-ext.ts */
export const DATA_SET_ERROR_STYLE = 'set-error-style';
export const DATA_CLEAR_ERROR_STYLE = 'clear-error-style';
export const DATA_HAS_ERROR = 'hasError';
export const DATA_GET_ERROR = 'getError';

/** Bề mặt global công khai (window.nts.uk — được registerNtsUkGlobals tham chiếu. Không được xóa) */
export const common_ui_errors_constants = {
    DATA_CLEAR_ERROR_STYLE,
    DATA_GET_ERROR,
    DATA_HAS_ERROR,
    DATA_SET_ERROR_STYLE,
} as const;
