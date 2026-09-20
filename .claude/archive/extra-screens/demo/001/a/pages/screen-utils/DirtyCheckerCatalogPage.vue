<script lang="ts" setup>
/** sample/functionwrap/dirtychecker/dirty-checker.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'DirtyCheckerCatalogPage'});

const value = ref(12);
const baseline = ref(12);
const log = ref('—');

/** UK DirtyChecker Vue equivalent (simplified) */
const isDirty = computed(() => value.value !== baseline.value);

const reset = (): void => {
    baseline.value = value.value;
    log.value = 'dirty.reset()';
};

const checkDirty = (): void => {
    log.value = isDirty.value ? 'isDirty() = true' : 'isDirty() = false';
    window.alert(isDirty.value ? 'Data is changed.' : "Data isn't changed.");
};

const reload = (): void => {
    window.location.reload();
};

const resultRows = computed(() => [
    {label: 'value', value: String(value.value)},
    {label: 'baseline', value: String(baseline.value)},
    {label: 'isDirty', value: String(isDirty.value)},
    {label: 'log', value: log.value},
]);

const vueUsage = `const value = ref(12);
const baseline = ref(12);
const isDirty = computed(() => value.value !== baseline.value);

const reset = () => { baseline.value = value.value; };
const checkDirty = () => alert(isDirty.value ? 'changed' : 'unchanged');`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                UK <code>nts.uk.ui.DirtyChecker</code> / <code>confirmSave</code> not ported yet.
                Vue compares <strong>baseline</strong> to current values for dirty detection.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Demo phát hiện thay đổi</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Số lượng (sửa để kiểm isDirty)"/>
                            <nts-number-editor v-model="value" :max="9999" :min="0"/>
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="reset">reset</button>
                            <button class="demo-btn proceed" type="button" @click="checkDirty">kiểm dirty</button>
                            <button class="demo-btn" type="button" @click="reload">tải lại trang</button>
                        </div>
                        <code class="catalog-ts-api-code">
                            isDirty: {{ isDirty }} / baseline: {{ baseline }} / log: {{ log }}
                        </code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            Savebeforecheck <code>if (isDirty.value) { /* confirm dialog */ }</code> like
            On reset, baseline matches current value and returns to unchanged.
        </template>
    </CatalogPageLayout>
</template>
