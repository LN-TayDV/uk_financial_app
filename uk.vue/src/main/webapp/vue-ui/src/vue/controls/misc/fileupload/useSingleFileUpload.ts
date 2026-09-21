/**
 * fileupload-jquery-ext ? upload() server-side
 */
import {uploadFile as requestUploadFile} from '@/request/file-api';

export interface FileUploadOption {
    stereoType: string;
    onSuccess?: () => void;
    onFail?: () => void;
}

function promiseFromJq<T>(p: unknown): Promise<T> {
    return new Promise((resolve, reject) => {
        const jqP = p as { done?: (fn: (v: T) => void) => { fail?: (fn: (e: unknown) => void) => void } };
        if (jqP?.done) {
            jqP.done((v) => resolve(v)).fail?.((e) => reject(e));
            return;
        }
        Promise.resolve(p as T).then(resolve, reject);
    });
}

function isBusinessError(res: unknown): boolean {
    return res != null && typeof res === 'object' && Boolean((res as {
        businessException?: boolean
    }).businessException);
}

function getMessageObj(id: string): { messageId: string; message?: string } {
    return {messageId: id, message: nts.uk.resource.getMessage(id)};
}

export async function uploadSingleFile(
    fileInput: HTMLInputElement | null,
    option: FileUploadOption,
): Promise<unknown> {
    if (!fileInput) {
        throw getMessageObj('Msg_1497');
    }
    const files = fileInput.files;
    if (!files?.length) {
        throw getMessageObj('Msg_1496');
    }
    const file = files[0];
    if (file.size === 0) {
        throw {message: nts.uk.resource.getMessage('Msg_158'), messageId: 'Msg_158'};
    }

    const formData = new FormData();
    formData.append('stereotype', option.stereoType);
    formData.append('userfile', file);
    formData.append('filename', file.name);

    try {
        const data = await requestUploadFile(formData);
        if (isBusinessError(data)) {
            option.onFail?.();
            throw data;
        }
        option.onSuccess?.();
        return data;
    } catch (err: unknown) {
        const status = (err as { status?: number })?.status;
        if (status === 413) {
            throw getMessageObj('Msg_1494');
        }
        if (isBusinessError(err)) {
            option.onFail?.();
            throw err;
        }
        throw getMessageObj('Msg_1495');
    }
}

export function clearFileUploadInput(fileInput: HTMLInputElement | null): void {
    if (fileInput) fileInput.value = '';
}

export const common_ui_fileupload_useSingleFileUpload = {
    uploadSingleFile,
    clearFileUploadInput,
} as const;
