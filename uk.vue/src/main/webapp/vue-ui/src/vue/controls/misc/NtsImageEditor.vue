<script lang="ts" setup>
/**
 * imageeditor â€Etriá»ƒn khai Vue (tÆ°Æ¡ng Ä‘Æ°Æ¡ng base.web imageeditor-ko.ext + jquery-ext)
 */
import {computed, ref, toRef} from 'vue';
import {VUE_WEB_STATIC} from '../../static-path';
import NtsCheckbox from '../forms/NtsCheckbox.vue';
import {useImageEditor} from '../../image-editor/useImageEditor';
import type {ImageLoadedPayload} from '../../image-editor/types';
import {viLocale} from '@/locale/vi';

defineOptions({name: 'NtsImageEditor'});

const props = withDefaults(
    defineProps<{
        modelValue?: string;
        enable?: boolean;
        editable?: boolean;
        zoomble?: boolean;
        width?: number;
        height?: number;
        maxWidth?: number;
        maxHeight?: number;
        freeResize?: boolean;
        resizeRatio?: number;
        accept?: string[];
        msgIdForUnknownFile?: string;
        maxSize?: number;
    }>(),
    {
        enable: true,
        editable: false,
        zoomble: false,
        width: 600,
        height: 600,
        freeResize: true,
        resizeRatio: 1,
        msgIdForUnknownFile: 'Msg_77',
    },
);

const emit = defineEmits<{
    'update:modelValue': [value: string];
    change: [value: string];
    imgloaded: [payload: ImageLoadedPayload];
}>();

const inputRef = ref<any>(null);
const cropConfirmed = ref(true);
const acceptList = computed(() => props.accept ?? []);

const editor = useImageEditor({
    editable: toRef(props, 'editable'),
    zoomble: toRef(props, 'zoomble'),
    width: toRef(props, 'width'),
    height: toRef(props, 'height'),
    freeResize: toRef(props, 'freeResize'),
    resizeRatio: toRef(props, 'resizeRatio'),
    accept: acceptList,
    msgIdForUnknownFile: toRef(props, 'msgIdForUnknownFile'),
    maxSize: toRef(props, 'maxSize'),
    enable: toRef(props, 'enable'),
    cropConfirmed,
    staticPrefix: VUE_WEB_STATIC,
    onImgLoaded: (payload) => {
        emit('imgloaded', payload as any);
        if (editor.previewUrl.value) {
            emit('update:modelValue', editor.previewUrl.value as any);
            emit('change', editor.previewUrl.value as any);
        }
    },
});

const boxW = computed(() => (props.maxWidth ?? props.width) - 12);
const boxH = computed(() => (props.maxHeight ?? props.height) - 12);
const acceptAttr = computed(() => props.accept?.join(', ') ?? 'image/*');

const setImageRef = (el: any) => {
    editor.imageRef.value = el as HTMLImageElement | null;
};

const browse = () => {
    if (!props.enable) return;
    inputRef.value?.click();
};

const onChange = (e: Event) => {
    const input = e.target as HTMLInputElement;
    editor.handleFileInput(input.files);
    input.value = '';
};

const onDrop = (e: DragEvent) => {
    e.preventDefault();
    if (e.dataTransfer?.files?.length) {
        editor.handleDrop(e.dataTransfer.files);
    }
};

const onDragOver = (e: DragEvent) => e.preventDefault();

defineExpose({
    upload: editor.upload,
    uploadOriginal: editor.uploadOriginal,
    selectByFileId: editor.selectByFileId,
    showByUrl: editor.showByUrl,
    clear: editor.clear,
    getImgStatus: editor.getImgStatus,
});
</script>

<template>
    <div class="ntsControl uk-app-image-editor">
        <div class="image-editor-container">
            <div class="image-upload-container uk-app-file-toolbar cf">
                <button :disabled="!enable" class="upload-btn proceed" type="button" @click="browse">
                    {{ viLocale.common.imageBrowse }}
                </button>
                <div class="uk-app-file-meta">
                    <span class="image-name-lbl limited-label">{{
                            editor.fileName.value || 'â€”'
                        }}</span>
                    <span v-if="editor.imageSizeLabel.value" class="image-info-lbl info-label">{{
                            editor.imageSizeLabel.value
                        }}</span>
                </div>
                <input
                    ref="inputRef"
                    :accept="acceptAttr"
                    class="fileinput"
                    tabindex="-1"
                    type="file"
                    @change="onChange"
                />
            </div>
            <div v-if="editable" class="edit-action-container image-editor-area">
                <div class="checkbox-holder image-editor-component">
                    <NtsCheckbox
                        v-model="cropConfirmed"
                        :label="viLocale.common.cropSelectArea"
                        class="comfirm-checkbox style-button"
                    />
                    <div class="crop-description cf">
                        <div class="crop-icon inline-container"/>
                        <div class="crop-description-text inline-container">
                            <label class="info-label">{{ viLocale.common.cropApplyMain }}</label>
                        </div>
                        <div class="mouse-icon inline-container"/>
                        <div class="mouse-description-text inline-container">
                            <label class="info-label">{{ viLocale.common.cropDragHint }}</label>
                        </div>
                    </div>
                </div>
            </div>
            <div
                class="image-preview-container image-editor-area"
                @dragover="onDragOver"
                @drop="onDrop"
                @dragenter.prevent
                @dragleave.prevent
            >
                <div
                    :class="{ 'container-no-upload-background': !editor.previewUrl.value }"
                    class="image-container"
                >
                    <div
                        :class="{ 'image-upload-icon': !editor.previewUrl.value }"
                        :style="{ width: `${boxW}px`, height: `${boxH}px` }"
                        class="image-holder image-editor-component"
                    >
                        <img
                            v-show="editor.previewUrl.value"
                            :ref="setImageRef"
                            :src="editor.previewUrl.value"
                            alt=""
                            class="image-preview"
                            @error="editor.onImageError"
                            @load="editor.onImageLoad"
                        />
                    </div>
                </div>
            </div>
        </div>
    </div>
</template>
