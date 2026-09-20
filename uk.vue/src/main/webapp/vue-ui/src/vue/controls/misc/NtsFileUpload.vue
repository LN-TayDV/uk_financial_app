<script lang="ts" setup>
/**
 * Upload tá»‡p Ä‘Æ¡n â€” port fileupload-ko.ext / ntsFileUpload
 */
import {computed, ref, watch} from 'vue';
import {clearFileUploadInput, type FileUploadOption, uploadSingleFile} from './fileupload/useSingleFileUpload';
import {showLegacyDialogAlert} from '@/vue/dialog/notice-dialog-fallback';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsFileUpload'});

const props = withDefaults(
    defineProps<{
        filename?: string;
        enable?: boolean;
        maxSize?: number;
        accept?: string;
        /** KO aslink: true â†’ filenamelabel, false â†’ nts-editor */
        aslink?: boolean;
        /** NhÃ£n nÃºt chá»n tá»‡p */
        text?: string;
        stereoType?: string;
    }>(),
    {filename: '', enable: true, aslink: false, text: viLocale.common.browse, stereoType: 'samplefile'},
);

const emit = defineEmits<{
    'update:filename': [value: string];
    change: [value: string];
    uploadFinished: [info: { name: string; file?: File; data?: unknown }];
    filenameclick: [name: string];
}>();

const fileInputRef = ref<HTMLInputElement | null>(null);

const buttonText = computed(() => props.text);

watch(
    () => props.filename,
    (n) => {
        if (!n && fileInputRef.value) fileInputRef.value.value = '';
    },
);

const browse = () => {
    if (!props.enable) return;
    fileInputRef.value?.click();
};

const onFileChange = (e: Event) => {
    const input = e.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) return;
    if (props.maxSize && file.size > props.maxSize * 1048576) {
        showLegacyDialogAlert(viLocale.fileUpload.maxSizeExceeded(props.maxSize));
        emit('uploadFinished', {name: ''});
        input.value = '';
        return;
    }
    emit('update:filename', file.name);
    emit('change', file.name);
    emit('uploadFinished', {name: file.name, file});
};

const onLabelClick = () => {
    if (props.filename) {
        emit('filenameclick', props.filename);
        browse();
    }
};

/** $.fn.ntsFileUpload â€” upload lÃªn server */
async function upload(option?: Partial<FileUploadOption>): Promise<unknown> {
    const opts: FileUploadOption = {
        stereoType: option?.stereoType ?? props.stereoType,
        onSuccess: option?.onSuccess,
        onFail: option?.onFail,
    };
    const data = await uploadSingleFile(fileInputRef.value, opts);
    emit('uploadFinished', {name: props.filename, data});
    return data;
}

defineExpose({
    clear: () => {
        clearFileUploadInput(fileInputRef.value);
        emit('update:filename', '');
        emit('change', '');
    },
    upload,
    ntsFileUpload: (option: string | Partial<FileUploadOption>) => {
        if (option === 'clear') {
            clearFileUploadInput(fileInputRef.value);
            return undefined;
        }
        return upload(option as Partial<FileUploadOption>);
    },
});
</script>

<template>
    <div>
        <div class="nts-fileupload-container cf">
            <button
                :disabled="!enable"
                class="browser-button proceed"
                tabindex="1"
                type="button"
                @click="browse"
            >
                {{ buttonText }}
            </button>
            <span :class="{ hidden: aslink }" class="nts-editor-wrapped ntsControl">
                <input
                    :disabled="!enable"
                    :value="filename"
                    class="nts-editor nts-input"
                    readonly
                    tabindex="-1"
                    type="text"
                />
            </span>
            <span
                :class="{ hidden: !aslink }"
                class="filenamelabel hyperlink"
                @click="onLabelClick"
            >{{ filename }}</span>
            <input
                ref="fileInputRef"
                :accept="accept"
                class="fileinput"
                type="file"
                @change="onFileChange"
            />
        </div>
    </div>
</template>
