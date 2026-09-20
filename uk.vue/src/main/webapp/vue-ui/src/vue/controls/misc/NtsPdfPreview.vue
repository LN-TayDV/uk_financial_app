<script lang="ts" setup>
/**
 * Xem trÆ°á»›c PDF â€” port pdf-preview-jquery-ext (tÆ°Æ¡ng Ä‘Æ°Æ¡ng base.web ntsPdfPreview)
 */
import {computed, nextTick, onBeforeUnmount, onMounted, ref, watch} from 'vue';
import {
    checkRealPdf,
    collectFailedFileIds,
    ensurePdfJsLib,
    pdfPreviewArrowUrl,
    pdfPreviewBlockClear,
    pdfPreviewBlockGrayout,
    type PdfPreviewFileItem,
    type PdfPreviewFileSource,
    type PdfPreviewLoadError,
    processPdfPreviewFiles,
    renderPdfDocument,
    renderPdfDocumentBuffered,
} from '../../pdf-preview/pdf-preview-core';
import {formatPdfFileNotFoundMessage} from '../../pdf-preview/pdf-preview-messages';
import {showLegacyDialogError} from '@/vue/dialog/notice-dialog-fallback';
import {viLocale} from '@/locale/vi';
import {VUE_WEB_STATIC} from '../../static-path';
import NtsComboBox from '../forms/NtsComboBox.vue';

defineOptions({name: 'NtsPdfPreview'});

const props = withDefaults(
    defineProps<{
        fileIds?: string[];
        files?: PdfPreviewFileSource[];
        height?: number;
        width?: number;
        staticPrefix?: string;
    }>(),
    {
        fileIds: () => [],
        files: () => [],
        height: -1,
        width: -1,
        staticPrefix: VUE_WEB_STATIC,
    },
);

const fileItems = ref<PdfPreviewFileItem[]>([]);
const showIdx = ref(0);
const currentPage = ref(1);
const totalPage = ref(1);
const pageOffsets = ref<number[]>([]);
const previewVisible = ref(false);
const pdfRendering = ref(false);
const tooltipVisible = ref(false);
const tooltipStyle = ref({top: '0px', left: '0px'});
const tooltipText = ref('');
const filenameOverflow = ref(false);

const containerRef = ref<any>(null);
const filenameRef = ref<any>(null);
const pdfViewRef = ref<any>(null);

const selectedFileId = computed({
    get: () => fileItems.value[showIdx.value]?.fileId ?? '',
    set: (fileId: string) => {
        const idx = fileItems.value.findIndex((x) => String(x.fileId) === String(fileId));
        if (idx >= 0) {
            showIdx.value = idx;
            void renderCurrentPdf(true);
        }
    },
});

const currentFile = computed(() => fileItems.value[showIdx.value]);
const currentFileName = computed(() => currentFile.value?.fileName ?? '');
const fileComboOptions = computed(() =>
    fileItems.value.map((f) => ({
        fileId: f.fileId,
        fileName: f.fileName,
    })),
);
const showPrevArrow = computed(() => fileItems.value.length > 1 && showIdx.value > 0);
const showNextArrow = computed(() => fileItems.value.length > 1 && showIdx.value < fileItems.value.length - 1);

const containerWidthStyle = computed(() =>
    props.width > 0 ? {width: `${props.width}px`} : {width: '100%'},
);

const prevArrowStyle = {backgroundImage: `url('${pdfPreviewArrowUrl('prev-arrow.png')}')`};
const nextArrowStyle = {backgroundImage: `url('${pdfPreviewArrowUrl('next-arrow.png')}')`};

const fileNameLabel = computed(() => `${viLocale.common.fileName}: `);

function showDialogError(message: { messageId?: string; message?: string }): void {
    showLegacyDialogError(message);
}

function showLoadErrors(loadErrors: PdfPreviewLoadError[]): void {
    const failedIds = collectFailedFileIds(loadErrors);
    if (failedIds.length === 0) return;
    showDialogError({
        messageId: 'Msg_001',
        message: formatPdfFileNotFoundMessage(failedIds),
    });
}

function calcCurrentPage(): void {
    const container = containerRef.value;
    if (!container || pageOffsets.value.length === 0) return;
    const scrollTop = container.scrollTop;
    const mid = scrollTop + container.clientHeight / 2;
    let page = 1;
    for (let i = 0; i < pageOffsets.value.length; i++) {
        if (mid >= pageOffsets.value[i] && mid < (pageOffsets.value[i + 1] ?? Infinity)) {
            page = i + 1;
            break;
        }
    }
    currentPage.value = page;
}

async function renderCurrentPdf(keepChromeVisible = false): Promise<void> {
    const item = currentFile.value;
    const container = containerRef.value;
    if (!item || !container) return;

    if (keepChromeVisible) {
        pdfRendering.value = true;
    } else {
        pdfPreviewBlockGrayout();
        previewVisible.value = false;
    }

    const isValid = await checkRealPdf(item.file);
    if (!isValid) {
        pdfRendering.value = false;
        if (!keepChromeVisible) {
            pdfPreviewBlockClear();
        }
        showDialogError({
            messageId: 'Msg_0000570',
            message: viLocale.common.pdfCorrupt,
        });
        return;
    }

    try {
        const pdfjsLib = await ensurePdfJsLib(props.staticPrefix);
        const result = keepChromeVisible
            ? await renderPdfDocumentBuffered(pdfjsLib, item, container)
            : await renderPdfDocument(pdfjsLib, item, container);
        totalPage.value = result.numPages;
        currentPage.value = 1;
        pageOffsets.value = result.pageOffsets;
        previewVisible.value = true;
        container.scrollTop = 0;
        await nextTick();
        bindScrollHandler();
        checkFilenameOverflow();
    } catch {
        showDialogError({
            messageId: 'Msg_0000570',
            message: viLocale.common.pdfCorrupt,
        });
    } finally {
        pdfRendering.value = false;
        if (!keepChromeVisible) {
            pdfPreviewBlockClear();
        }
    }
}

function checkFilenameOverflow(): void {
    const el = filenameRef.value;
    filenameOverflow.value = el ? el.scrollWidth > el.clientWidth : false;
}

function onFilenameEnter(e: MouseEvent): void {
    checkFilenameOverflow();
    if (!filenameOverflow.value) return;
    tooltipText.value = currentFileName.value;
    tooltipVisible.value = true;
    tooltipStyle.value = {
        top: `${e.clientY + 14}px`,
        left: `${e.clientX + 8}px`,
    };
}

function onFilenameMove(e: MouseEvent): void {
    if (!tooltipVisible.value) return;
    tooltipStyle.value = {
        top: `${e.clientY + 14}px`,
        left: `${e.clientX + 8}px`,
    };
}

function onFilenameLeave(): void {
    tooltipVisible.value = false;
}

function toPrevPdf(): void {
    if (showIdx.value > 0) {
        showIdx.value--;
        void renderCurrentPdf(true);
    }
}

function toNextPdf(): void {
    if (showIdx.value < fileItems.value.length - 1) {
        showIdx.value++;
        void renderCurrentPdf(true);
    }
}

async function initPreview(): Promise<void> {
    const fileIds = [...props.fileIds];
    const files = [...props.files];
    if (fileIds.length === 0 && files.length === 0) {
        fileItems.value = [];
        previewVisible.value = false;
        return;
    }

    pdfPreviewBlockGrayout();
    try {
        await ensurePdfJsLib(props.staticPrefix);
        const {items, loadErrors} = await processPdfPreviewFiles(fileIds, files);
        fileItems.value = items;
        showIdx.value = 0;
        showLoadErrors(loadErrors);
        if (items.length > 0) {
            await renderCurrentPdf();
        }
    } catch (err) {
        console.warn('[NtsPdfPreview] preview unavailable:', err);
        previewVisible.value = false;
    } finally {
        pdfPreviewBlockClear();
    }
}

let scrollHandler: (() => void) | null = null;

function bindScrollHandler(): void {
    const container = containerRef.value;
    if (!container) return;
    if (scrollHandler) {
        container.removeEventListener('scroll', scrollHandler);
    }
    scrollHandler = () => {
        tooltipVisible.value = false;
        calcCurrentPage();
    };
    container.addEventListener('scroll', scrollHandler);
}

onMounted(() => {
    void initPreview();
});

onBeforeUnmount(() => {
    const container = containerRef.value;
    if (scrollHandler && container) {
        container.removeEventListener('scroll', scrollHandler);
    }
});

watch(
    () => [props.fileIds, props.files] as const,
    () => {
        void initPreview();
    },
    {deep: true},
);

defineExpose({
    refresh: initPreview,
    getFiles: () => fileItems.value,
});
</script>

<template>
    <div class="nts-pdf-preview-wrapper">
        <div ref="pdfViewRef" :style="{ visibility: previewVisible ? 'visible' : 'hidden' }" class="nts-pdf-preview">
            <div class="pdf-content-view">
                <span
                    :aria-hidden="!showPrevArrow"
                    :class="{ 'pdf-nav-hidden': !showPrevArrow }"
                    :style="prevArrowStyle"
                    class="prev-pdf"
                    role="button"
                    tabindex="0"
                    @click.prevent="toPrevPdf"
                />
                <div class="pdf-inner-column">
                    <div class="pdf-toolbar">
                        <div class="pdf-action">
                            <div class="pdf-name-list">
                                <NtsComboBox
                                    v-if="fileItems.length > 0"
                                    v-model="selectedFileId"
                                    :editable="false"
                                    :options="fileComboOptions"
                                    :select-first-if-null="false"
                                    :visible-items-count="8"
                                    class="pdf-name-combobox"
                                    drop-down-attached-to-body
                                    options-text="fileName"
                                    options-value="fileId"
                                    width="400"
                                />
                            </div>
                        </div>

                        <div class="pdf-filename-row">
                            <span class="pdf-filename-label">{{ fileNameLabel }}</span>
                            <span
                                ref="filenameRef"
                                :data-fullname="currentFileName"
                                :title="filenameOverflow ? currentFileName : undefined"
                                class="pdf-filename-value"
                                @mouseenter="onFilenameEnter"
                                @mouseleave="onFilenameLeave"
                                @mousemove="onFilenameMove"
                            >
                                {{ currentFileName }}
                            </span>
                            <div aria-live="polite" class="page-numbers">
                                <span class="space-page">{{ viLocale.common.page }}:</span>
                                <span class="current-page">{{ currentPage }}</span>
                                <span class="space-page">/</span>
                                <span class="total-page">{{ totalPage }}</span>
                            </div>
                        </div>
                    </div>

                    <div
                        ref="containerRef"
                        :class="{ 'is-rendering': pdfRendering }"
                        :style="containerWidthStyle"
                        class="pdf-container"
                    />
                </div>
                <span
                    :aria-hidden="!showNextArrow"
                    :class="{ 'pdf-nav-hidden': !showNextArrow }"
                    :style="nextArrowStyle"
                    class="next-pdf"
                    role="button"
                    tabindex="0"
                    @click.prevent="toNextPdf"
                />
            </div>
        </div>

        <div
            v-show="tooltipVisible"
            :style="tooltipStyle"
            class="pdf-filename-tooltip limited-label-view"
        >
            {{ tooltipText }}
        </div>
    </div>
</template>
