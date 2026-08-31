<script lang="ts" setup>
/** sample/component/editor/timewithday-editor.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'TimewithdayCatalogPage'});

const rawMinutes = ref(90);
const withDayMinutes = ref(1500);
const readonlyMinutes = ref(2880);

const enable = ref(true);
const readonly = ref(false);

const vueUsage = `<!-- Raw value in phúts -->
<nts-time-with-day-editor v-model="minutes" :enable="enable" />

<!-- 1 day = 1440minute (default) -->
<nts-time-with-day-editor v-model="minutes" :minutes-per-day="1440" :readonly="readonly" />`;

const resultRows = computed(() => [
    {label: 'raw (minute)', value: String(rawMinutes.value)},
    {label: 'withDay (minute)', value: String(withDayMinutes.value)},
    {label: 'readonly (minute)', value: String(readonlyMinutes.value)},
    {label: 'enable', value: String(enable.value)},
    {label: 'readonly', value: String(readonly.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-time-with-day-editor</code> — giá trị nội bộ theo phút; hiển thị tiếng Việt
                (<strong>1 ngày 01:00</strong>, dưới 1 ngày chỉ <strong>01:30</strong>).
                Dùng cho ca làm việc qua ngày, không copy nhãn kỹ thuật tiếng Nhật.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Giờ thô (90 phút)</h3>
                        <span class="catalog-i18n-card__desc">Dưới 1 ngày — chỉ hiển thị giờ:phút</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Theo phút (dưới 1 ngày)"/>
                        <nts-time-with-day-editor v-model="rawMinutes" :enable="enable" :readonly="readonly"/>
                        <code class="catalog-ts-api-code">{{ rawMinutes }} phút</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Có thuộc tính ngày (1500 phút)</h3>
                        <span class="catalog-i18n-card__desc">Quá 1 ngày — hiển thị 「1 ngày 01:00」</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Giờ kèm ngày (1 ngày 01:00)"/>
                        <nts-time-with-day-editor
                            v-model="withDayMinutes"
                            :enable="enable"
                            :minutes-per-day="1440"
                            :readonly="readonly"
                        />
                        <code class="catalog-ts-api-code">{{ withDayMinutes }} phút</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Chỉ đọc (2880 phút)</h3>
                        <span class="catalog-i18n-card__desc">2 ngày phút — mẫu chỉ xem</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="xem"/>
                        <nts-time-with-day-editor v-model="readonlyMinutes" readonly/>
                        <code class="catalog-ts-api-code">{{ readonlyMinutes }} phút (2 ngày)</code>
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
        </template>
    </CatalogPageLayout>
</template>
