<script lang="ts" setup>
/** sample/component/multicheckbox/multi-checkbox.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'MultiCheckboxCatalogPage'});

const options = [
    {id: 1, value: 1, name: 'Mon'},
    {id: 2, value: 2, name: 'Tue'},
    {id: 4, value: 4, name: 'Wed'},
    {id: 8, value: 8, name: 'Thu'},
    {id: 16, value: 16, name: 'Fri'},
];

const selectedObjects = ref<Record<string, unknown>[]>([{id: 1, value: 1, name: 'Mon'}]);
const selectedValues = ref<number[]>([1, 4]);
const selectedWide = ref<number[]>([2, 8]);

const enable = ref(true);
const boxCount = ref(4);

const visibleOptions = computed(() => options.slice(0, Math.min(boxCount.value, options.length)));

const vueUsage = `<!-- value array (option-value set) -->
<nts-multi-checkbox
 v-model="ids"
 :options="options"
 option-value="value"
 option-text="name"
 :enable="enable"
/>

<!-- Object array (option-value omitted) -->
<nts-multi-checkbox v-model="objects" :options="options" option-text="name" />`;

const resultRows = computed(() => [
    {label: 'objects', value: JSON.stringify(selectedObjects.value.map((o) => o.name))},
    {label: 'values', value: JSON.stringify(selectedValues.value)},
    {label: 'wide', value: JSON.stringify(selectedWide.value)},
    {label: 'enable', value: String(enable.value)},
]);

const addBoxes = (): void => {
    if (boxCount.value < options.length) boxCount.value += 1;
};

const removeBoxes = (): void => {
    if (boxCount.value > 1) boxCount.value -= 1;
};
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-multi-checkbox</code> — mảng object vs mảng giá trị, bố cục cột (col-2 / col-3) — demo.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Mảng object</h3>
                        <span class="catalog-i18n-card__desc">Không option-value — chọn = object tùy chọn</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Thứ trong tuần"/>
                        <div class="multicheck-col-100px">
                            <nts-multi-checkbox
                                v-model="selectedObjects"
                                :enable="enable"
                                :options="visibleOptions"
                                option-text="name"
                            />
                        </div>
                        <code class="catalog-ts-api-code">{{
                                selectedObjects.map((o) => o.name).join(', ') || '—'
                            }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Mảng giá trị (bit flags)</h3>
                        <span class="catalog-i18n-card__desc">option-value="value"</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="ID thứ trong tuần"/>
                        <div class="multicheck-col-100px">
                            <nts-multi-checkbox
                                v-model="selectedValues"
                                :enable="enable"
                                :options="options"
                                option-text="name"
                                option-value="value"
                            />
                        </div>
                        <code class="catalog-ts-api-code">{{ selectedValues.join(', ') || '—' }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Bố cục col-2 / col-3</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="multicheck-col-2">
                            <nts-multi-checkbox
                                v-model="selectedWide"
                                :enable="enable"
                                :options="options.slice(0, 4)"
                                option-text="name"
                                option-value="value"
                            />
                        </div>
                        <div class="multicheck-col-3">
                            <nts-multi-checkbox
                                v-model="selectedWide"
                                :enable="enable"
                                :options="options"
                                option-text="name"
                                option-value="value"
                            />
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="addBoxes">Thêm ô</button>
                            <button class="demo-btn" type="button" @click="removeBoxes">Bớt ô</button>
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
            </div>
        </template>
    </CatalogPageLayout>
</template>

<style scoped>
.multicheck-col-100px :deep(.ntsCheckBox),
.multicheck-col-100px :deep(.checkbox-wrapper) {
    width: 100px;
    display: inline-block;
}

.multicheck-col-2 :deep(.checkbox-wrapper) {
    width: 50%;
    display: inline-block;
}

.multicheck-col-3 :deep(.checkbox-wrapper) {
    width: 33%;
    display: inline-block;
}
</style>
