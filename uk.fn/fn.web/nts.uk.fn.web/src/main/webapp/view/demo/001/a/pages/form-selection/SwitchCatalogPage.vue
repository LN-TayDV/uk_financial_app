<script lang="ts" setup>
/** sample/component/switch/switch.xhtml — 2-choice / 3-choice + options */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'SwitchCatalogPage'});

const value = ref('on');
const value3 = ref('b');
const enable = ref(true);
const required = ref(false);

const options2 = [
    {id: 'off', title: 'OFF'},
    {id: 'on', title: 'ON'},
];
const options3 = [
    {id: 'a', title: 'A'},
    {id: 'b', title: 'B'},
    {id: 'c', title: 'C'},
];

const vueUsage = `import { ref } from 'vue';

const selected = ref('on');
const enable = ref(true);
const required = ref(false);
const rows = [
 { id: 'off', title: 'OFF' },
 { id: 'on', title: 'ON' },
];

<nts-switch-button
 v-model="selected"
 :options="rows"
 :enable="enable"
 :required="required"
/>`;

const resultRows = computed(() => [
    {label: '2-choice value', value: String(value.value)},
    {label: '3-choice value', value: String(value3.value)},
    {label: 'enable', value: String(enable.value)},
    {label: 'required', value: String(required.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-switch-button</code> — giống nhóm radio, luôn có một nút được chọn.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Switch 2 lựa chọn</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="ON / OFF"/>
                        <nts-switch-button
                            v-model="value"
                            :enable="enable"
                            :options="options2"
                            :required="required"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Switch 3 lựa chọn</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="A / B / C"/>
                        <nts-switch-button
                            v-model="value3"
                            :enable="enable"
                            :options="options3"
                            :required="required"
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
                <nts-checkbox v-model="required" text="bắt buộc"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
