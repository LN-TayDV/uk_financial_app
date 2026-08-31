<script lang="ts" setup>
/** sample/component/colorpicker/colorpicker.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ColorpickerCatalogPage'});

const colorDiv = ref('#4a90d9');
const colorInput = ref('#e74c3c');
const colorRequired = ref('#2ecc71');
const textMirror = ref('#4a90d9');

const enable = ref(true);
const required = ref(false);

const vueUsage = `<nts-text-editor v-model="hex" />
<nts-color-picker v-model="hex" :enable="enable" :width="200" />

<!-- required -->
<nts-color-picker v-model="hex" required :width="200" name="Color" />`;

const resultRows = computed(() => [
    {label: 'div host', value: String(colorDiv.value)},
    {label: 'input host', value: String(colorInput.value)},
    {label: 'required', value: String(colorRequired.value)},
    {label: 'text mirror', value: String(textMirror.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-color-picker</code> — div / text-editor liên kết / bắt buộc (3 kiểu host legacy UK, Vue).
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Host div</h3>
                        <span class="catalog-i18n-card__desc">width: 200</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Màu"/>
                        <nts-color-picker v-model="colorDiv" :enable="enable" :width="200"/>
                        <code class="catalog-ts-api-code">{{ colorDiv }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Liên kết text-editor</h3>
                        <span class="catalog-i18n-card__desc">Đồng bộ giá trị với TextEditor</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-text-editor v-model="textMirror" :enable="enable" name="HEX"/>
                        <nts-color-picker v-model="textMirror" :enable="enable" :width="200"/>
                        <code class="catalog-ts-api-code">{{ textMirror }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Màu khác + bắt buộc</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Màu bắt buộc"/>
                        <nts-color-picker
                            v-model="colorRequired"
                            :enable="enable"
                            :required="required"
                            :width="200"
                            name="Color"
                        />
                        <code class="catalog-ts-api-code">{{ colorRequired }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Màu phụ (tương đương input)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-color-picker v-model="colorInput" :enable="enable" :width="160"/>
                        <code class="catalog-ts-api-code">{{ colorInput }}</code>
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
            </div>
        </template>
    </CatalogPageLayout>
</template>
