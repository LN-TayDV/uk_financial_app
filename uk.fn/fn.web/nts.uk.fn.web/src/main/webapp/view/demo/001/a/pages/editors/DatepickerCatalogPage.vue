<script lang="ts" setup>
/** sample/component/datepicker/datepicker.xhtml based on — allformat card */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'DatepickerCatalogPage'});

const dateString = ref('2026/06/04');
const dateWeek = ref('2026/06/04');
const dateWeekFull = ref('2026/06/04');
const yearMonth = ref('2026/06');
const year = ref('2026');
const fiscalYear = ref('2026');
const enable = ref(true);

const vueUsage = `import { ref } from 'vue';

const dateString = ref('2026/06/04');
const enable = ref(true);

<nts-form-label text="Ngày" />
<nts-date-picker v-model="dateString" :enable="enable" />

<nts-date-picker v-model="dateWeek" type="dateWeek" :enable="enable" />
<nts-date-picker v-model="yearMonth" type="yearmonth" :enable="enable" />
<nts-date-picker v-model="year" type="year" date-format="YYYY" :enable="enable" />
<nts-date-picker v-model="fiscalYear" type="fiscalYear" date-format="YYYY" :enable="enable" />`;

const resultRows = computed(() => [
    {label: 'dateString', value: String(dateString.value)},
    {label: 'dateWeek', value: String(dateWeek.value)},
    {label: 'dateWeekFull', value: String(dateWeekFull.value)},
    {label: 'yearMonth', value: String(yearMonth.value)},
    {label: 'year', value: String(year.value)},
    {label: 'fiscalYear', value: String(fiscalYear.value)},
    {label: 'enable', value: String(enable.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-date-picker</code> — thiết kế theo cách đọc tiếng Việt:
                ngày <strong>dd/MM/yyyy</strong>, thứ (T2…CN), tháng/năm <strong>MM/yyyy</strong>.
                Giá trị model/API vẫn <code>YYYY/MM/DD</code> để tương thích hệ thống.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Ngày (chuỗi)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Ngày (chuỗi)"/>
                        <nts-date-picker v-model="dateString" :enable="enable"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Thứ trong tuần</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Thứ (ngắn)"/>
                        <nts-date-picker v-model="dateWeek" :enable="enable" type="dateWeek"/>
                        <nts-form-label text="Thứ (đầy đủ)"/>
                        <nts-date-picker v-model="dateWeekFull" :enable="enable" type="dateWeekFull"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tháng/năm</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Tháng/năm"/>
                        <nts-date-picker v-model="yearMonth" :enable="enable" type="yearmonth"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Năm / Năm tài chính</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Năm"/>
                        <nts-date-picker v-model="year" :enable="enable" date-format="YYYY" type="year"/>
                        <nts-form-label text="Năm tài chính"/>
                        <nts-date-picker v-model="fiscalYear" :enable="enable" date-format="YYYY" type="fiscalYear"/>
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
