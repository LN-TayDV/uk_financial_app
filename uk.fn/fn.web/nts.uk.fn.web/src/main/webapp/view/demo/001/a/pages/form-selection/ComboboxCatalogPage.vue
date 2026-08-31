<script lang="ts" setup>
/** nts-combo-box — Vue CatalogDemo */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ComboboxCatalogPage'});

const isEnable = ref(true);
const isEditable = ref(true);
const isRequired = ref(false);
const selectFirstIfNull = ref(false);
const attachToBody = ref(true);

const itemList = [
    {code: 'A01', name: 'Tokyo', region: 'Kanto'},
    {code: 'A02', name: 'Osaka', region: 'Kansai'},
    {code: 'A03', name: 'Nagoya', region: 'inpart'},
    {code: 'A04', name: 'Fukuoka', region: 'Kyushu'},
];

const selectedCode = ref('A01');
const selectedCodeWide = ref('A02');
const selectedMultiCol = ref('A03');
const selectedNull = ref<string | null>(null);
const demoKey = ref(0);

const vueUsage = `<nts-combo-box
 v-model="code"
 :options="items"
 options-value="code"
 options-text="name"
 :enable="true"
 :editable="true"
 :width="300"
 :drop-down-attached-to-body="true"
 :select-first-if-null="false"
/>

<nts-combo-box
 v-model="code"
 :options="items"
 :columns="[{ prop: 'code', width: 60 }, { prop: 'name' }]"
 options-value="code"
/>`;

const resultRows = computed(() => [
    {label: 'v-model (mặc định)', value: String(selectedCode.value)},
    {label: 'v-model (rộng)', value: String(selectedCodeWide.value)},
    {label: 'v-model (nhiều cột)', value: String(selectedMultiCol.value)},
    {label: 'v-model (null)', value: String(selectedNull.value ?? 'null')},
    {label: 'attachToBody', value: String(attachToBody.value)},
]);

const reloadDemo = (): void => {
    demoKey.value += 1;
    selectedCode.value = 'A01';
    selectedCodeWide.value = 'A02';
    selectedMultiCol.value = 'A03';
    selectedNull.value = null;
};
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage" show-reload @reload="reloadDemo">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-combo-box</code> — widthset · multiplecolumn · dropDownAttachedToBody · selectFirstIfNull
                — demo.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Chiều rộng mặc định</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-combo-box
                            :key="demoKey"
                            v-model="selectedCode"
                            :drop-down-attached-to-body="attachToBody"
                            :editable="isEditable"
                            :enable="isEnable"
                            :options="itemList"
                            :required="isRequired"
                            :select-first-if-null="selectFirstIfNull"
                            options-text="name"
                            options-value="code"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Chiều rộng 300px</h3>
                        <span class="catalog-i18n-card__desc">:width="300"</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-combo-box
                            :key="`wide-${demoKey}`"
                            v-model="selectedCodeWide"
                            :drop-down-attached-to-body="attachToBody"
                            :editable="isEditable"
                            :enable="isEnable"
                            :options="itemList"
                            :required="isRequired"
                            :select-first-if-null="selectFirstIfNull"
                            :width="300"
                            options-text="name"
                            options-value="code"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">multiplecolumn</h3>
                        <span class="catalog-i18n-card__desc">Nhiều cột — code + name + region</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-combo-box
                            :key="`multi-${demoKey}`"
                            v-model="selectedMultiCol"
                            :columns="[
 { prop: 'code', width: 56 },
 { prop: 'name', width: 100 },
 { prop: 'region' },
 ]"
                            :drop-down-attached-to-body="attachToBody"
                            :editable="isEditable"
                            :enable="isEnable"
                            :options="itemList"
                            :width="320"
                            options-text="name"
                            options-value="code"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">selectFirstIfNull</h3>
                        <span
                            class="catalog-i18n-card__desc">Giá trị ban đầu null — đổi tùy chọn selectFirstIfNull</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-combo-box
                            :key="`null-${demoKey}`"
                            v-model="selectedNull"
                            :drop-down-attached-to-body="attachToBody"
                            :enable="isEnable"
                            :options="itemList"
                            :select-first-if-null="selectFirstIfNull"
                            null-text=" (chưa chọn)"
                            options-text="name"
                            options-value="code"
                        />
                        <code class="catalog-ts-api-code">v-model: {{ selectedNull ?? 'null' }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="isEnable" text="bật"/>
                <nts-checkbox v-model="isEditable" text="cho phép gõ"/>
                <nts-checkbox v-model="isRequired" text="bắt buộc"/>
                <nts-checkbox v-model="selectFirstIfNull" text="chọn mục đầu nếu null"/>
                <nts-checkbox v-model="attachToBody" text="gắn dropdown vào body"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
