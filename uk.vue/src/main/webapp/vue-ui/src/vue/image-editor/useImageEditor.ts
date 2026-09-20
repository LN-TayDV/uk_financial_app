/**
 * Image editor â€Ecomposable (tÆ°Æ¡ng Ä‘Æ°Æ¡ng base.web imageeditor-ko.ext + jquery-ext)
 */
import {computed, type ComputedRef, onBeforeUnmount, ref, type Ref, shallowRef, watch} from 'vue';
import {ajax} from '@/request/ajax';
import {liveView} from '@/request/file-api';
import {randomId} from '@/util/browser';
import {isNullOrEmpty, isNullOrUndefined} from '@/util/object';
import {showLegacyDialogAlert, showLegacyDialogError} from '@/vue/dialog/notice-dialog-fallback';
import {ImageEditorHelper} from './image-editor-helper';
import {type CropperInstance, ensureCropper} from './load-cropper';
import {
    type ImageEditorStatus,
    type ImageEditorUploadOption,
    type ImageLoadedPayload,
    ImageStatus,
    type SelectByFileIdOption,
    type ShowByUrlOption,
    type SrcChangeQuery,
} from './types';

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

function isBusinessError(res: any): boolean {
    return res != null && typeof res === 'object' && Boolean((res as {
        businessException?: boolean
    }).businessException);
}

export interface UseImageEditorOptions {
    editable?: Ref<boolean> | boolean;
    zoomble?: Ref<boolean> | boolean;
    width?: Ref<number> | number;
    height?: Ref<number> | number;
    freeResize?: Ref<boolean> | boolean;
    resizeRatio?: Ref<number> | number;
    accept?: Ref<string[]> | ComputedRef<string[]> | string[] | undefined;
    msgIdForUnknownFile?: Ref<string> | string;
    maxSize?: Ref<number | undefined> | number | undefined;
    enable?: Ref<boolean> | boolean;
    cropConfirmed?: Ref<boolean>;
    staticPrefix?: string;
    onImgLoaded?: (payload: ImageLoadedPayload) => void;
}

function unwrap<T>(v: T | Ref<T>): T {
    if (v !== null && typeof v === 'object' && 'value' in (v as Ref<T>)) {
        return (v as Ref<T>).value;
    }
    return v as T;
}

export function useImageEditor(opts: UseImageEditorOptions) {
    const previewUrl = ref('');
    const fileName = ref('');
    const imageSizeLabel = ref('');
    const imgStatus = ref<ImageEditorStatus>({imgOnView: false, status: ImageStatus.NOT_INIT});
    const uploadBlob = shallowRef<Blob | File | null>(null);
    const fileType = ref('');
    const fileSize = ref(0);
    const cropper = shallowRef<CropperInstance | null>(null);
    const imageRef = ref<any>(null);

    const helper = computed(
        () =>
            new ImageEditorHelper(
                unwrap(opts.accept ?? []) as string[],
                unwrap(opts.msgIdForUnknownFile ?? 'Msg_77'),
                undefined,
                unwrap(opts.maxSize),
            ),
    );

    function changeStatus(status: ImageStatus) {
        let imgOnView = imgStatus.value.imgOnView;
        if (status === ImageStatus.LOADED) imgOnView = true;
        imgStatus.value = {imgOnView, status};
    }

    function backupData(_file: File | Blob | null, name: string, format: string, size: number) {
        fileName.value = name;
        fileType.value = format;
        fileSize.value = size;
    }

    function destroyCropper() {
        cropper.value?.destroy();
        cropper.value = null;
    }

    async function initCropper() {
        const img = imageRef.value;
        if (!img || !previewUrl.value) return;
        destroyCropper();
        const Cropper = await ensureCropper(opts.staticPrefix);
        const editable = unwrap(opts.editable ?? false);
        const zoomble = unwrap(opts.zoomble ?? false);
        const freeResize = unwrap(opts.freeResize ?? true);
        const resizeRatio = unwrap(opts.resizeRatio ?? 1);
        cropper.value = new Cropper(img, {
            viewMode: 1,
            guides: false,
            autoCrop: false,
            highlight: false,
            zoomable: zoomble,
            aspectRatio: freeResize ? 0 : resizeRatio,
            dragMode: editable ? 'crop' : 'none',
            modal: false,
        });
        changeStatus(ImageStatus.LOADED);
        opts.onImgLoaded?.({
            size: fileSize.value,
            height: img.naturalHeight,
            width: img.naturalWidth,
            name: fileName.value,
            fileType: fileType.value,
        });
    }

    async function onImageLoad() {
        const img = imageRef.value;
        if (!img) return;
        imageSizeLabel.value = ` (${img.naturalHeight}x${img.naturalWidth}px Â· ${helper.value.getFileSize(fileSize.value)})`;
        await initCropper();
    }

    function onImageError() {
        changeStatus(ImageStatus.FAIL);
    }

    function validateFile(file: File | undefined): boolean {
        if (isNullOrUndefined(file)) {
            showLegacyDialogError({
                messageId: helper.value.getMsgIdForUnknownFile(),
                messageParams: [helper.value.toStringExtension()],
            });
            return false;
        }
        const max = unwrap(opts.maxSize);
        if (max && file.size > max * 1048576) {
            showLegacyDialogError({messageId: 'Msg_70', messageParams: [max]});
            return false;
        }
        return true;
    }

    function assignImageToView(file: File) {
        const reader = new FileReader();
        reader.onload = () => {
            previewUrl.value = reader.result as string;
            uploadBlob.value = file;
            backupData(file, file.name, file.type.split('/')[1] ?? '', file.size);
        };
        reader.onerror = () => {
            void destroyImage({
                actionOnClose: () => {
                }
            });
        };
        reader.readAsDataURL(file);
    }

    function handleFileInput(files: FileList | null) {
        if (!unwrap(opts.enable ?? true)) return;
        changeStatus(ImageStatus.LOADING);
        if (isNullOrEmpty(files)) {
            changeStatus(ImageStatus.FAIL);
            return;
        }
        const first = helper.value.getFirstFile(files!);
        if (!validateFile(first)) {
            changeStatus(ImageStatus.FAIL);
            return;
        }
        assignImageToView(first!);
    }

    function handleDrop(fileList: FileList) {
        if (!unwrap(opts.enable ?? true)) return;
        const first = helper.value.getFirstFile(fileList);
        if (!validateFile(first)) {
            changeStatus(ImageStatus.FAIL);
            return;
        }
        assignImageToView(first!);
    }

    async function destroyImage(query: { actionOnClose: () => void }) {
        showLegacyDialogAlert('Invalid image data');
        changeStatus(ImageStatus.FAIL);
        backupData(null, '', '', 0);
        previewUrl.value = '';
        imageSizeLabel.value = '';
        destroyCropper();
        query.actionOnClose();
    }

    async function applySrcChange(query: SrcChangeQuery) {
        changeStatus(ImageStatus.LOADING);
        helper.value.data = query;
        const uri = query.url;

        if (uri.match(/^(data:image\/)/)) {
            const name = randomId();
            const type = uri.substring(uri.indexOf('/') + 1, uri.indexOf(';base64'));
            backupData(null, `${name}.${type}`, type, Math.floor((3 * uri.length) / 4));
            previewUrl.value = uri;
            return;
        }

        const target = helper.value.getUrl(query);
        const xhr = new XMLHttpRequest();
        xhr.open('GET', target);
        xhr.responseType = 'blob';
        xhr.onload = async () => {
            if (xhr.status !== 200 || xhr.response.type.indexOf('image') < 0) {
                await destroyImage({actionOnClose: query.actionOnClose});
                return;
            }
            uploadBlob.value = xhr.response;
            const reader = new FileReader();
            reader.onload = async () => {
                try {
                    const name = await helper.value.getFileNameFromUrl();
                    const type = xhr.response.type.split('/')[1] ?? '';
                    const resolvedName = query.isOutSiteUrl ? `${name}.${type}` : name;
                    backupData(null, resolvedName, type, xhr.response.size);
                    previewUrl.value = reader.result as string;
                } catch {
                    await destroyImage({actionOnClose: query.actionOnClose});
                }
            };
            reader.readAsDataURL(xhr.response);
        };
        xhr.onerror = () => {
            void destroyImage({actionOnClose: query.actionOnClose});
        };
        xhr.send();
    }

    function selectByFileId(option: string | SelectByFileIdOption) {
        let fileId = option as string;
        let actionOnClose = () => {
        };
        if (typeof option === 'object') {
            fileId = option.fileId;
            if (!isNullOrUndefined(option.actionOnClose)) actionOnClose = option.actionOnClose;
        }
        void applySrcChange({url: liveView(fileId), isOutSiteUrl: false, actionOnClose});
    }

    function showByUrl(option: string | ShowByUrlOption) {
        let url = option as string;
        let actionOnClose = () => {
        };
        if (typeof option === 'object') {
            url = isNullOrEmpty(option.url) ? (option.fileId ?? '') : (option.url ?? '');
            if (!isNullOrUndefined(option.actionOnClose)) actionOnClose = option.actionOnClose;
        }
        void applySrcChange({url, isOutSiteUrl: true, actionOnClose});
    }

    function clear() {
        cropper.value?.clear();
    }

    function getImgStatus(): ImageEditorStatus {
        return imgStatus.value;
    }

    async function upload(option?: ImageEditorUploadOption): Promise<any> {
        const crop = opts.cropConfirmed ? opts.cropConfirmed.value : true;
        return uploadInternal(option, crop);
    }

    async function uploadOriginal(option?: ImageEditorUploadOption): Promise<any> {
        return uploadInternal(option, false);
    }

    async function uploadInternal(option: ImageEditorUploadOption | undefined, isCrop: boolean): Promise<any> {
        if (isNullOrUndefined(uploadBlob.value)) {
            throw {message: 'Please select file', messageId: '0'};
        }
        if (!cropper.value) {
            throw {message: 'Cropper not ready', messageId: '0'};
        }
        const cropperData = cropper.value.getData(true);
        const formData = new FormData();
        formData.append('fileName', encodeURIComponent(fileName.value));
        formData.append('stereoType', option?.stereoType ?? 'image');
        formData.append('file', uploadBlob.value, 'image.jpg');
        formData.append('format', fileType.value);
        formData.append('x', String(cropperData.x));
        formData.append('y', String(cropperData.y));
        formData.append('width', String(cropperData.width));
        formData.append('height', String(cropperData.height));
        formData.append('crop', String(isCrop));
        formData.append('rotate', String(cropperData.rotate));

        try {
            const data = await promiseFromJq(
                ajax('com', 'image/editor/cropimage', formData, {
                    processData: false,
                    contentType: false,
                }),
            );
            if (isBusinessError(data)) throw data;
            return data;
        } catch (e) {
            if (e && typeof e === 'object' && 'messageId' in (e as object)) throw e;
            throw {message: 'Please check your network', messageId: '1'};
        }
    }

    watch(previewUrl, () => {
        if (!previewUrl.value) {
            destroyCropper();
            changeStatus(ImageStatus.NOT_INIT);
        }
    });

    onBeforeUnmount(() => destroyCropper());

    return {
        previewUrl,
        fileName,
        imageSizeLabel,
        imgStatus,
        imageRef,
        handleFileInput,
        handleDrop,
        onImageLoad,
        onImageError,
        selectByFileId,
        showByUrl,
        clear,
        getImgStatus,
        upload,
        uploadOriginal,
    };
}

/** Bá»Emáº·t global cÃ´ng khai (window.nts.uk â€EÄ‘Æ°á»£c registerNtsUkGlobals tham chiáº¿u. KhÃ´ng Ä‘Æ°á»£c xÃ³a) */
export const common_ui_image_editor_useImageEditor = {
    useImageEditor,
} as const;
