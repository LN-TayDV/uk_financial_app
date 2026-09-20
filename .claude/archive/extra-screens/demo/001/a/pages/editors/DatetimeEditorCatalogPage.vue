<script lang="ts" setup>
/** sample/component/datetime/datetime.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'DatetimeEditorCatalogPage'});

const dateTimePair = ref('2026/06/04 14:00:00');
const dateTimeRange = ref({
    start: '2026/06/01 09:00:00',
    end: '2026/06/30 18:00:00',
});
const enable = ref(true);

const vueUsage = `<nts-datetime-editor
 v-model="selected"
 :enable="enable"
/>`;

const resultRows = computed(() => [
    {label: 'dateTimePair', value: String(dateTimePair.value ?? '—')},
    {label: 'dateTimeRange', value: String(dateTimeRange.value ?? '—')},
    {label: 'enable', value: String(enable.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-datetime-pair-editor</code> / <code>nts-datetime-pair-range-editor</code> —
                ngày <strong>dd/MM/yyyy</strong> + giờ <strong>HH:mm:ss</strong>; model lưu <code>YYYY/MM/DD
                H:mm:ss</code>.
                Khoảng ngày giờ dùng dấu <code>~</code> (chuẩn VN).
            </p>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Cặp ngày giờ</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <label class="checkbox-wrapper nts-input">
                            <input v-model="enable" type="checkbox"/>
                            <span>Bật</span>
                        </label>
                        <nts-form-label text="Ngày giờ"/>
                        <nts-datetime-pair-editor v-model="dateTimePair" :enable="enable"/>
                        <code>{{ dateTimePair }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Khoảng ngày giờ</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-form-label text="Khoảng ngày giờ"/>
                        <nts-datetime-pair-range-editor v-model="dateTimeRange" :enable="enable" name="datetimePeriod"/>
                        <code>{{ dateTimeRange }}</code>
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
