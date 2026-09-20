<script lang="ts" setup>
/**
 * Upload nhiá»u file â€Etriá»ƒn khai Vue (tÆ°Æ¡ng Ä‘Æ°Æ¡ng base.web ntsMultiFileUpload)
 */
import {toRef, watch} from 'vue';
import type {NtsMultiFileUploadOptions} from './fileupload/types';
import {useMultiFileUpload} from './fileupload/useMultiFileUpload';

defineOptions({name: 'NtsMultiFileUpload'});

const props = withDefaults(
    defineProps<{
        options?: NtsMultiFileUploadOptions;
    }>(),
    {
        options: () => ({}),
    },
);

const optionsRef = toRef(props, 'options');
const upload = useMultiFileUpload(optionsRef);

function label(id: string): string {
    const r = nts.uk.resource as { getTextOrMes?: (x: string) => string; getText?: (x: string) => string };
    return r.getTextOrMes?.(id) ?? r.getText?.(id) ?? id;
}

function onInputChange(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files) void upload.handleFiles(input.files);
    input.value = '';
}

function onDragOver(e: DragEvent): void {
    e.preventDefault();
    if (!upload.disableUpload.value) upload.dragOver.value = true;
}

function onDragLeave(e: DragEvent): void {
    e.preventDefault();
    upload.dragOver.value = false;
}

function onDrop(e: DragEvent): void {
    e.preventDefault();
    upload.dragOver.value = false;
    if (upload.disableUpload.value || !e.dataTransfer?.files) return;
    void upload.handleFiles(e.dataTransfer.files);
}

watch(
    () => props.options?.disableUpload,
    (v) => {
        if (v !== undefined) upload.setDisableUpload(!!v);
    },
);

defineExpose({
    uploadFiles: () => upload.uploadFiles(),
    getFiles: () => upload.getFiles(),
    clear: () => upload.clear(),
    getAllFileIds: () => upload.getAllFileIds(),
    previewFiles: () => upload.previewFiles(),
    loadUploadedFiles: (ids: string[]) => upload.loadUploadedFiles(ids),
    option: (key: string, value?: any) => {
        if (key === 'disableUpload' && value !== undefined) upload.setDisableUpload(!!value);
        if (key === 'listPdfUploadedPreview' && Array.isArray(value)) {
            void upload.loadUploadedFiles(value as string[]);
        }
    },
    ntsMultiFileUpload: (action: string, param?: any) => {
        switch (action) {
            case 'uploadFiles':
                return upload.uploadFiles();
            case 'getFiles':
                return upload.getFiles();
            case 'getAllFileIds':
                return upload.getAllFileIds();
            case 'clear':
                upload.clear();
                return undefined;
            case 'previewFiles':
                upload.previewFiles();
                return undefined;
            case 'loadUploadedFiles':
                return upload.loadUploadedFiles(param as string[]);
            default:
                return undefined;
        }
    },
});
</script>

<template>
    <div :style="upload.wrapperStyle.value" class="nts-file-upload-wrapper nts-multi-file-upload-host">
        <div
            :class="{
                dragover: upload.dragOver.value,
                'upload-disabled': upload.disableUpload.value,
                'allow-download-when-disabled': upload.disableUpload.value && options?.allowDownloadWhenDisabled,
            }"
            :style="upload.dropAreaStyle.value"
            class="drop-area"
            @dragleave="onDragLeave"
            @dragover="onDragOver"
            @drop="onDrop"
        >
            <div :class="{ 'upload-disabled': upload.disableUpload.value }" class="file-list">
                <div v-for="item in upload.displayItems.value" :key="item.id" class="nts-upload-item">
                    <div
                        class="upload-file-icon delete-icon"
                        role="button"
                        tabindex="0"
                        @click="upload.removeItem(item)"
                    />
                    <div class="upload-file-icon attach-icon"/>
                    <div class="upload-file-info">
                        <span class="limited-label">{{ item.name }}</span>
                        <span>{{ upload.formatFileSize(item.size) }}</span>
                    </div>
                    <div
                        class="upload-file-icon download-icon"
                        role="button"
                        tabindex="0"
                        @click="upload.downloadItem(item)"
                    />
                </div>
            </div>
            <div v-show="upload.hasDropLabel.value" class="drop-label-area">
                <label class="drop-label">{{ label('Name_0001228') }}</label>
                <label class="use-add-file-label">{{ label('Name_0001229') }}</label>
            </div>
        </div>

        <div class="file-upload"/>
        <div :class="{ 'is-disabled': upload.disableUpload.value }" class="file-add">
            <input
                :id="upload.inputId"
                :accept="typeof options?.accept === 'string' ? options.accept : undefined"
                :disabled="upload.disableUpload.value"
                :multiple="options?.multiple"
                class="hidden"
                type="file"
                @change="onInputChange"
            />
            <label
                :aria-disabled="upload.disableUpload.value ? 'true' : 'false'"
                :class="{ 'is-disabled': upload.disableUpload.value }"
                :for="upload.inputId"
                class="add-file-label"
            >
                {{ label('Name_0001241') }}
            </label>
            <button
                v-if="options?.enablePdfPreview !== false"
                :class="{ 'is-disabled': !upload.hasPdfPreview.value }"
                :disabled="!upload.hasPdfPreview.value"
                class="nts-btn-preview"
                type="button"
                @click="upload.previewFiles()"
            >
                {{ label('Name_0000324') }}
            </button>
        </div>
    </div>
</template>
