<script lang="ts" setup>
/** sample/functionwrap/block/index.xhtml based on */
import {computed, onUnmounted, ref} from 'vue';
import {pdfPreviewBlockClear, pdfPreviewBlockGrayout} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'BlockUiCatalogPage'});

const demoText = ref('Ô nhập vẫn hiển thị khi bị chặn');
const log = ref('—');
let autoClearTimer: ReturnType<typeof setTimeout> | undefined;

onUnmounted(() => {
    pdfPreviewBlockClear();
    if (autoClearTimer) {
        clearTimeout(autoClearTimer);
    }
});

const runGrayout = (): void => {
    pdfPreviewBlockGrayout();
    log.value = 'pdfPreviewBlockGrayout()';
};

const runClear = (): void => {
    pdfPreviewBlockClear();
    log.value = 'pdfPreviewBlockClear()';
};

const runTimedGrayout = (): void => {
    pdfPreviewBlockGrayout();
    log.value = 'grayout() → clear() after 2 seconds';
    if (autoClearTimer) {
        clearTimeout(autoClearTimer);
    }
    autoClearTimer = setTimeout(() => {
        pdfPreviewBlockClear();
        log.value = 'auto clear()';
    }, 2000);
};

const vueUsage = `import { pdfPreviewBlockGrayout, pdfPreviewBlockClear } from 'nts.uk.vue.web';

pdfPreviewBlockGrayout();
pdfPreviewBlockClear();`;

const resultRows = computed(() => [
    {label: 'demoText', value: String(demoText.value)},
    {label: 'log', value: String(log.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Block Ui</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="catalog-ts-api-lead">
                            Vue API <code>pdfPreviewBlockGrayout / Clear</code> — dùng khi xem trước PDF hoặc
                            thao tác chặn tương tự.
                        </p>
                        <div class="demo-block-ui-panel">
                            <nts-text-editor v-model="demoText"/>
                            <p>Không thao tác được khi lớp phủ đang hiển thị.</p>
                            <div class="catalog-demo-actions">
                                <button class="demo-btn" type="button" @click="runGrayout">chặn (grayout)</button>
                                <button class="demo-btn" type="button" @click="runClear">gỡ chặn (clear)</button>
                                <button class="demo-btn proceed" type="button" @click="runTimedGrayout">chặn 2s →
                                    gỡ
                                </button>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
