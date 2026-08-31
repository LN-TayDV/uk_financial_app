<script lang="ts" setup>
/** sample/component/editor/multiline-editor.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'MultilineEditorCatalogPage'});

const value = ref('multiplerow\nText');
const enable = ref(true);
const readonly = ref(false);
const required = ref(false);

const vueUsage = `import { ref } from 'vue';

const value = ref('multiplerow\\nText');
const enable = ref(true);

<nts-form-label text="multiplerow" />
<nts-multiline-editor
 v-model="value"
 :rows="4"
 :enable="enable"
 :readonly="readonly"
 :required="required"
/>`;

const resultRows = computed(() => [
    {label: 'value', value: String(value.value)},
    {label: 'enable', value: String(enable.value)},
    {label: 'readonly', value: String(readonly.value)},
    {label: 'required', value: String(required.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">MultilineEditor</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Nhiều dòng"/>
                        <nts-multiline-editor
                            v-model="value"
                            :enable="enable"
                            :readonly="readonly"
                            :required="required"
                            :rows="4"
                        />
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="enable" text="bật"/>
                <nts-checkbox v-model="readonly" text="chỉ đọc"/>
                <nts-checkbox v-model="required" text="bắt buộc"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
