<script lang="ts" setup>
/** sample/component/label/form-label.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'FormLabelCatalogPage'});

const enable = ref(true);
const required = ref(false);
const inline = ref(false);
const labelText = ref('layoutCode');
const fieldA = ref('');
const fieldB = ref('');

const vueUsage = `import { ref } from 'vue';

const enable = ref(true);
const required = ref(false);

<nts-form-label text="layoutCode" :enable="enable" :required="required" />
<nts-text-editor v-model="value" />`;

const resultRows = computed(() => [
    {label: 'enable', value: String(enable.value)},
    {label: 'required', value: String(required.value)},
    {label: 'inline', value: String(inline.value)},
    {label: 'fieldA', value: String(fieldA.value)},
    {label: 'fieldB', value: String(fieldB.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nhãn cơ bản</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label :enable="enable" :inline="inline" :required="required" :text="labelText"/>
                        <nts-text-editor v-model="fieldA"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Bắt buộc + vô hiệu</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label :enable="false" :required="true" text="layoutCode"/>
                        <nts-text-editor v-model="fieldB" :enable="false"/>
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
                <nts-checkbox v-model="required" text="bắt buộc"/>
                <nts-checkbox v-model="inline" text="cùng dòng"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
