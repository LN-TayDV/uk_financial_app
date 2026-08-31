<script lang="ts" setup>
/** fileupload — nts-file-upload / multi / pdf-preview */
import {computed, ref} from 'vue';
import {useDemoCatalogState} from '@view/demo/001/a/catalog/bootstrap/catalog-state';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UtilFileuploadCatalogPage'});

const state = useDemoCatalogState();
const {
    multiUploadRef,
    multiUploadLog,
    runMultiUpload,
    runMultiPreview,
    runMultiUploadClear,
    onPdfPreviewFileChange,
    pdfPreviewKey,
    pdfPreviewFiles,
} = state;

const fileUploadRef = ref<any>(null);
const fileName = ref('');
const singleLog = ref('Select a file, then call upload()');

const runUpload = async (): Promise<void> => {
    try {
        const data = await fileUploadRef.value?.upload({stereoType: 'samplefile'});
        singleLog.value = `upload() → ${JSON.stringify(data ?? null)}`;
    } catch (e: any) {
        singleLog.value = `upload() failed: ${String(e)}`;
    }
};

const resultRows = computed(() => [
    {label: 'single filename', value: fileName.value || '—'},
    {label: 'single log', value: singleLog.value},
    {label: 'multi log', value: multiUploadLog.value || '—'},
    {label: 'pdf files', value: String(pdfPreviewFiles.value?.length ?? 0)},
]);

const vueUsage = `<nts-file-upload
 ref="fileUploadRef"
 v-model:filename="fileName"
 stereo-type="samplefile"
/>
<button type="button" @click="runUpload">upload()</button>

<nts-multi-file-upload
 ref="multiUploadRef"
 :options="{
 multiple: true,
 accept: '.pdf',
 maxFiles: 5,
 stereoType: 'samplefile',
 enablePdfPreview: true,
 }"
/>

<nts-pdf-preview :files="pdfPreviewFiles" />`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                singlefile <code>nts-file-upload</code>, multiple <code>nts-multi-file-upload</code>,
                preview <code>nts-pdf-preview</code> — demo trực tiếp.
            </p>

            <div class="catalog-ts-api-gallery">
                <article id="util-file-single" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">nts-file-upload</h3>
                        <span class="catalog-i18n-card__desc">một file — xem + upload()</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-fileupload-demo">
                        <nts-file-upload ref="fileUploadRef" v-model:filename="fileName" stereo-type="samplefile"/>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn proceed" type="button" @click="runUpload">upload()</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ singleLog }}</code>
                    </div>
                </article>

                <article id="util-file-multi" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">nts-multi-file-upload</h3>
                        <span class="catalog-i18n-card__desc">nhiều PDF — uploadFiles / preview / clear</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-fileupload-demo">
                        <nts-multi-file-upload
                            ref="multiUploadRef"
                            :options="{
 multiple: true,
 accept: '.pdf',
 maxFiles: 5,
 maxFileSizeMB: 10,
 stereoType: 'samplefile',
 enablePdfPreview: true,
 }"
                        />
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="runMultiUpload">uploadFiles()</button>
                            <button class="demo-btn" type="button" @click="runMultiPreview">previewFiles()</button>
                            <button class="demo-btn" type="button" @click="runMultiUploadClear">clear()</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ multiUploadLog }}</code>
                    </div>
                </article>

                <article id="util-file-pdf" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">nts-pdf-preview</h3>
                        <span class="catalog-i18n-card__desc">Xem trước PDF chọn từ máy</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-fileupload-demo">
                        <div class="catalog-demo-actions">
                            <label class="demo-btn proceed catalog-fileupload-file-label">
                                Select local PDF
                                <input accept=".pdf,application/pdf" hidden multiple type="file"
                                       @change="onPdfPreviewFileChange"/>
                            </label>
                        </div>
                        <div class="catalog-fileupload-pdf-host">
                            <nts-pdf-preview :key="pdfPreviewKey" :files="pdfPreviewFiles"/>
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            <code>upload()</code> / <code>uploadFiles()</code> require a server API. Offline catalog may show a failure
            log
            when available.
        </template>
    </CatalogPageLayout>
</template>
