<script lang="ts" setup>
/** nts-checkbox — Vue CatalogDemo */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'CheckboxCatalogPage'});

const checked = ref(true);
const enable = ref(true);
const readonly = ref(false);
const styleMode = ref<'normal' | 'button' | 'warnpanel'>('normal');

const vueUsage = `<nts-checkbox
 v-model="checked"
 text="Label"
 :enable="true"
 :readonly="false"
 style="normal"
/>`;

const resultRows = computed(() => [
    {label: 'v-model', value: String(checked.value)},
    {label: 'enable', value: String(enable.value)},
    {label: 'readonly', value: String(readonly.value)},
    {label: 'style', value: styleMode.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Checkbox</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-checkbox
                            v-model="checked"
                            :enable="enable"
                            :readonly="readonly"
                            :style="styleMode"
                            text="Hộp kiểm đơn giản và gọn"
                        />

                        <div class="demo-checkbox-panel demo-checkbox-panel--outline">
                            <nts-checkbox
                                v-model="checked"
                                :enable="enable"
                                :readonly="readonly"
                                class="outline"
                                text="biến thể outline"
                            />
                        </div>

                        <div class="demo-checkbox-panel demo-checkbox-panel--yellow">
                            <nts-checkbox
                                v-model="checked"
                                :enable="enable"
                                :readonly="readonly"
                                class="minimalist"
                                text="biến thể minimalist"
                            />
                        </div>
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
            </div>
            <h3 class="catalog-demo-subtitle">kiểu (style)</h3>
            <div class="catalog-options-grid">
                <nts-radio-box v-model="styleMode" name="chk-style" text='normal' value="normal"/>
                <nts-radio-box v-model="styleMode" name="chk-style" text='button' value="button"/>
                <nts-radio-box v-model="styleMode" name="chk-style" text='warnpanel' value="warnpanel"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
