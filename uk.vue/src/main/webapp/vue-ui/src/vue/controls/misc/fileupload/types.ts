/**
 * NtsMultiFileUpload — kiểu option (tương đương base.web fileupload-multi)
 */
export interface NtsMultiFileUploadOptions {
    multiple?: boolean;
    accept?: string | string[];
    onUploadComplete?: (() => void) | null;
    maxFiles?: number;
    onRemove?: ((file: File | UploadListItem) => void) | null;
    stereoType?: string;
    require?: boolean;
    name?: string;
    fileType?: string;
    fileSubType?: string;
    needEncrypt?: boolean;
    height?: number | string | null;
    width?: number | string | null;
    showInvalidFileAlert?: boolean;
    invalidFileMessageId?: string;
    listPdfUploadedPreview?: string[];
    disableUpload?: boolean;
    ExposeDisplayed?: boolean;
    allowDownloadWhenDisabled?: boolean;
    maxFileSizeMB?: number;
    onFail?: (() => void) | null;
    overMaxFileMessageId?: string;
    overMaxSizeMessageId?: string;
    onPreview?: ((pdfFiles: File[], pdfIds: string[]) => void) | null;
    enablePdfPreview?: boolean;
}

export interface UploadListItem {
    id: string;
    name: string;
    size: number;
    file?: File;
    isUploaded?: boolean;
}
