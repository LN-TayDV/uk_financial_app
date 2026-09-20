/**
 * Upload nhi?u file ? Vue composable (t??ng ???ng base.web ntsMultiFileUpload)
 */
import {computed, ref, type Ref} from 'vue';
import {isNumber} from '../../../../number';
import {ajax} from '@/request/ajax';
import {uploadFile as requestUploadFile} from '@/request/file-api';
import {randomId} from '../../../../util/browser';
import {isNullOrEmpty} from '../../../../util/object';
import {showLegacyDialogAlert, showLegacyDialogError} from '@/vue/dialog/notice-dialog-fallback';
import {openPdfPreviewDialog} from './open-pdf-preview-dialog';
import type {NtsMultiFileUploadOptions, UploadListItem} from './types';

function isBusinessError(res: any): boolean {
    return res != null && typeof res === 'object' && Boolean((res as {
        businessException?: boolean
    }).businessException);
}

function promiseFromJq<T = any>(p: any): Promise<T> {
    return new Promise((resolve, reject) => {
        const jqP = p as { done?: (fn: (v: T) => void) => { fail?: (fn: (e: any) => void) => void } };
        if (jqP?.done) {
            jqP.done((v) => resolve(v)).fail?.((e) => reject(e));
            return;
        }
        Promise.resolve(p as T).then(resolve, reject);
    });
}

async function checkRealPdf(file: File): Promise<boolean> {
    return new Promise((resolve) => {
        const reader = new FileReader();
        reader.onload = (e) => {
            try {
                const arr = new Uint8Array(e.target?.result as ArrayBuffer);
                resolve(
                    arr.length >= 5 &&
                    arr[0] === 0x25 &&
                    arr[1] === 0x50 &&
                    arr[2] === 0x44 &&
                    arr[3] === 0x46 &&
                    arr[4] === 0x2d,
                );
            } catch {
                resolve(false);
            }
        };
        reader.onerror = () => resolve(false);
        reader.readAsArrayBuffer(file.slice(0, 5));
    });
}

export function useMultiFileUpload(optionsRef: Ref<NtsMultiFileUploadOptions>) {
    const pendingFiles = ref<UploadListItem[]>([]);
    const uploadedIds = ref<string[]>([...(optionsRef.value.listPdfUploadedPreview ?? [])]);
    const disableUpload = ref(!!optionsRef.value.disableUpload);
    const dragOver = ref(false);
    const inputId = randomId();

    const acceptList = computed(() => {
        const acc = optionsRef.value.accept;
        const raw = Array.isArray(acc) ? acc : typeof acc === 'string' && acc ? acc.split(',') : [];
        return raw
            .map((x) => (x || '').trim().toLowerCase())
            .filter(Boolean)
            .map((x) => (x.startsWith('.') || x.includes('/') ? x : `.${x}`));
    });

    const uploadedMeta = ref<Map<string, { name: string; size: number }>>(new Map());

    const displayItems = computed(() => {
        const uploaded = uploadedIds.value.map(
            (id): UploadListItem => ({
                id,
                name: uploadedMeta.value.get(id)?.name ?? id,
                size: uploadedMeta.value.get(id)?.size ?? 0,
                isUploaded: true,
            }),
        );
        return [...pendingFiles.value, ...uploaded];
    });

    const hasDropLabel = computed(() => displayItems.value.length === 0);
    const hasPdfPreview = computed(
        () =>
            pendingFiles.value.some((f) => f.name.toLowerCase().endsWith('.pdf')) || uploadedIds.value.length > 0,
    );

    const dropAreaStyle = computed(() => {
        const h = optionsRef.value.height;
        if (!h) return {};
        const px =
            typeof h === 'number'
                ? h
                : parseInt(String(h).replace(/px/i, ''), 10) || 0;
        const inner = `${Math.max(0, px - 50)}px`;
        return {height: inner, maxHeight: inner};
    });

    const wrapperStyle = computed(() => {
        const w = optionsRef.value.width;
        if (!w) return {};
        const px = isNumber(w) ? `${w}px` : String(w).includes('px') ? String(w) : `${w}px`;
        return {width: px};
    });

    function formatFileSize(bytes: number): string {
        if (bytes === 0) return '0 B';
        const k = 1024;
        const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return `${parseFloat((bytes / k ** i).toFixed(2))} ${sizes[i]}`;
    }

    function isValidExtension(file: File): boolean {
        const name = (file.name || '').toLowerCase();
        const ext = name.includes('.') ? name.slice(name.lastIndexOf('.')) : '';
        const type = (file.type || '').toLowerCase();
        return acceptList.value.includes(ext) || (!!type && acceptList.value.includes(type));
    }

    function isOverMaxSize(file: File): boolean {
        const max = optionsRef.value.maxFileSizeMB ?? 10;
        return file.size > max * 1024 * 1024;
    }

    async function handleFiles(fileList: FileList | File[]): Promise<void> {
        const newFiles = Array.from(fileList);
        if (newFiles.length === 0 || disableUpload.value) return;

        const currentCount = pendingFiles.value.length + uploadedIds.value.length;
        const maxFiles = optionsRef.value.maxFiles ?? -1;
        if (maxFiles !== -1 && currentCount + newFiles.length > maxFiles) {
            showLegacyDialogError({messageId: optionsRef.value.overMaxFileMessageId ?? 'Msg_0000449'});
            return;
        }

        let hasInvalid = false;
        let hasOverSize = false;

        for (const file of newFiles) {
            if (isOverMaxSize(file)) {
                hasOverSize = true;
                continue;
            }
            if (!isValidExtension(file)) {
                hasInvalid = true;
                continue;
            }
            const isPdf = file.name.toLowerCase().endsWith('.pdf');
            if (isPdf && !(await checkRealPdf(file))) {
                hasInvalid = true;
                continue;
            }
            pendingFiles.value.push({
                id: randomId(),
                name: file.name,
                size: file.size,
                file,
            });
        }

        if (hasOverSize) {
            showLegacyDialogError({messageId: optionsRef.value.overMaxSizeMessageId ?? 'Msg_0000448'});
        } else if (hasInvalid) {
            showLegacyDialogError({
                messageId: optionsRef.value.invalidFileMessageId ?? 'Hcs_0000280',
                messageParams: [nts.uk.resource.getText('Name_0001131')],
            });
        }
    }

    function removeItem(item: UploadListItem): void {
        if (disableUpload.value) return;
        if (item.isUploaded) {
            uploadedIds.value = uploadedIds.value.filter((id) => id !== item.id);
        } else {
            pendingFiles.value = pendingFiles.value.filter((f) => f.id !== item.id);
        }
        optionsRef.value.onRemove?.(item.file ?? item);
    }

    function downloadItem(item: UploadListItem): void {
        if (disableUpload.value && !optionsRef.value.allowDownloadWhenDisabled) return;
        if (item.isUploaded) {
            const url = `${nts.uk.request.location.appRoot.rawUrl}${nts.uk.request.location.ajaxRootDir}share/file/adl/${item.id}`;
            const a = document.createElement('a');
            a.href = url;
            a.download = item.name;
            a.click();
        } else if (item.file) {
            const url = URL.createObjectURL(item.file);
            const a = document.createElement('a');
            a.href = url;
            a.download = item.name;
            a.click();
            URL.revokeObjectURL(url);
        }
    }

    async function ukUploadFile(file: File): Promise<string> {
        const formData = new FormData();
        formData.append('stereotype', optionsRef.value.stereoType ?? 'samplefile');
        formData.append('userfile', file);
        formData.append('filename', file.name);
        const data = await promiseFromJq<{ id: string } | { businessException?: boolean }>(requestUploadFile(formData));
        if (isBusinessError(data)) throw data;
        return (data as { id: string }).id;
    }

    async function hcUploadFiles(): Promise<string[]> {
        const ack = await promiseFromJq<{ key: string }>(
            ajax(
                'hc',
                `share/file/ack/${optionsRef.value.fileType}/${optionsRef.value.fileSubType ?? 'none'}?${Date.now()}`,
            ),
        );
        const formData = new FormData();
        formData.append('key', ack.key);
        pendingFiles.value.forEach((f) => {
            if (f.file) {
                formData.append('names', f.file.name);
                formData.append('file[]', f.file, f.file.name);
            }
        });
        const uploaded = await promiseFromJq<{ id: string }[]>(requestUploadFile(formData));
        return uploaded.map((r) => r.id);
    }

    async function uploadFiles(): Promise<string[]> {
        if (pendingFiles.value.length === 0) return [];

        if (nts.uk.request.location.isHcWeb()) {
            if (isNullOrEmpty(optionsRef.value.fileType)) {
                showLegacyDialogAlert('ƒtƒ@ƒCƒ‹Ží—ÞÝ’è‚µ‚Ä‚­‚¾‚³‚¢');
                throw new Error('fileType required');
            }
            const ids = await hcUploadFiles();
            pendingFiles.value = [];
            uploadedIds.value = [...uploadedIds.value, ...ids];
            optionsRef.value.listPdfUploadedPreview = uploadedIds.value;
            optionsRef.value.onUploadComplete?.();
            return ids;
        }

        const ids = await Promise.all(
            pendingFiles.value.filter((f) => f.file).map((f) => ukUploadFile(f.file!)),
        );
        pendingFiles.value = [];
        uploadedIds.value = [...uploadedIds.value, ...ids];
        optionsRef.value.listPdfUploadedPreview = uploadedIds.value;
        optionsRef.value.onUploadComplete?.();
        return ids;
    }

    function clear(): void {
        pendingFiles.value = [];
        uploadedIds.value = [];
        uploadedMeta.value = new Map();
        optionsRef.value.listPdfUploadedPreview = [];
    }

    function previewFiles(): void {
        const pdfFiles = pendingFiles.value
            .filter((f) => f.file && f.name.toLowerCase().endsWith('.pdf'))
            .map((f) => f.file!);
        const pdfIds = [...uploadedIds.value];
        if (pdfFiles.length === 0 && pdfIds.length === 0) return;
        if (optionsRef.value.onPreview) {
            optionsRef.value.onPreview(pdfFiles, pdfIds);
            return;
        }
        openPdfPreviewDialog(
            pdfIds,
            pdfFiles.map((f) => ({name: f.name, url: URL.createObjectURL(f)})),
        );
    }

    function setDisableUpload(value: boolean): void {
        disableUpload.value = value;
    }

    async function loadUploadedFiles(fileIds: string[]): Promise<void> {
        if (!fileIds?.length) return;
        uploadedIds.value = [...fileIds];
        optionsRef.value.listPdfUploadedPreview = [...fileIds];
        await Promise.all(
            fileIds.map(async (fileId) => {
                try {
                    const res = await promiseFromJq<Record<string, any>>(
                        nts.uk.request.location.isHcWeb()
                            ? ajax('hc', `/share/file/meta/${fileId}`)
                            : ajax(`/shr/infra/file/storage/infor/${fileId}`),
                    );
                    uploadedMeta.value.set(fileId, {
                        name: String(res?.name ?? res?.fileName ?? res?.originalName ?? fileId),
                        size: Number(res?.size ?? res?.fileSize ?? 0),
                    });
                } catch {
                    uploadedMeta.value.set(fileId, {name: fileId, size: 0});
                }
            }),
        );
    }

    return {
        displayItems,
        disableUpload,
        dragOver,
        inputId,
        hasDropLabel,
        hasPdfPreview,
        dropAreaStyle,
        wrapperStyle,
        formatFileSize,
        handleFiles,
        removeItem,
        downloadItem,
        uploadFiles,
        clear,
        previewFiles,
        loadUploadedFiles,
        setDisableUpload,
        getAllFileIds: () => uploadedIds.value,
        getFiles: () => pendingFiles.value.filter((f) => f.file).map((f) => f.file!),
    };
}

/** B? m?t global cong khai (window.nts.uk ? ???c registerNtsUkGlobals tham chi?u. Khong ???c xoa) */
export const common_ui_fileupload_useMultiFileUpload = {
    useMultiFileUpload,
} as const;
