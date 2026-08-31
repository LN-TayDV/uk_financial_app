/** imageeditor ? ??nh ngh?a ki?u (t??ng ???ng base.web ko-ext / jquery-ext) */

export enum ImageStatus {
    NOT_INIT = 'NOT_INIT',
    LOADING = 'LOADING',
    FAIL = 'FAIL',
    LOADED = 'LOADED',
}

export interface ImageEditorStatus {
    imgOnView: boolean;
    status: ImageStatus;
}

export interface SrcChangeQuery {
    url: string;
    isOutSiteUrl: boolean;
    actionOnClose: () => void;
}

export interface ImageEditorUploadOption {
    stereoType?: string;
}

export interface SelectByFileIdOption {
    fileId: string;
    actionOnClose?: () => void;
}

export interface ShowByUrlOption {
    url?: string;
    fileId?: string;
    actionOnClose?: () => void;
}

export interface ImageLoadedPayload {
    size: number;
    height: number;
    width: number;
    name: string;
    fileType: string;
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_image_editor_types = {
    ImageStatus,
} as const;
