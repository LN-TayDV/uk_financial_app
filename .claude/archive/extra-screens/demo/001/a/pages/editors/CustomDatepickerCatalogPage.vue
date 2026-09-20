<script lang="ts" setup>
/** sample/component/customdatepicker/customdatepicker.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'CustomDatepickerCatalogPage'});

const jumpDate = ref('2026/06/04');
const fiscalDate = ref('2026/06');
const coloredDate = ref('2026/06/15');
const enable = ref(true);

/** UK custom datepicker — cell highlight color classes */
const cssRanger = {
    2026: {
        6: {
            1: 'round-green',
            15: 'round-orange',
            20: 'rect-pink',
        },
    },
};

const vueUsage = `import { ref } from 'vue';

const jumpDate = ref('2026/06/04');
const enable = ref(true);

<nts-date-picker v-model="jumpDate" show-jump-buttons :enable="enable" />
<nts-date-picker v-model="fiscalDate" type="yearmonth" fiscal-months-mode :enable="enable" />
<nts-date-picker v-model="coloredDate" :css-ranger="cssRanger" :enable="enable" />`;

const resultRows = computed(() => [
    {label: 'jumpDate', value: String(jumpDate.value)},
    {label: 'fiscalDate', value: String(fiscalDate.value)},
    {label: 'coloredDate', value: String(coloredDate.value)},
    {label: 'enable', value: String(enable.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-date-picker</code> (tùy chỉnh) — vẫn hiển thị <strong>dd/MM/yyyy</strong> /
                <strong>MM/yyyy</strong>
                theo chuẩn Việt; các tùy chọn bên dưới là hành vi nghiệp vụ (nhảy tháng, năm tài chính, tô màu ô).
            </p>
            <div class="custom-datepicker-page catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nút nhảy</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Ngày (◀ ▶)"/>
                        <nts-date-picker v-model="jumpDate" :enable="enable" show-jump-buttons/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tháng tài chính</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Tháng tài chính"/>
                        <nts-date-picker v-model="fiscalDate" :enable="enable" fiscal-months-mode type="yearmonth"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Ô màu (cssRanger)</h3>
                        <span class="catalog-i18n-card__desc">Ngày 1 = xanh / 15 = cam / 20 = hồng</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Đánh dấu ngày"/>
                        <nts-date-picker v-model="coloredDate" :css-ranger="cssRanger" :enable="enable"/>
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
.custom-datepicker-page :deep(.round-green) {
    background-color: green !important;
    border-radius: 20px;
}

.custom-datepicker-page :deep(.round-orange) {
    background-color: orange !important;
    border-radius: 20px;
    font-weight: bold;
}

.custom-datepicker-page :deep(.rect-pink) {
    background-color: pink !important;
}
</style>
