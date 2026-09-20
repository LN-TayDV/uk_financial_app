<script lang="ts" setup>
/** sample/component/editor/time-editor.xhtml — format variants */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'TimeEditorCatalogPage'});

const dateVal = ref('2026/06/08');
const durationVal = ref('09:30');
const clockVal = ref('14:05:00');
const yearMonthVal = ref('2026/06');
const yearVal = ref('2026');
const fiscalYearVal = ref('2026');

const enable = ref(true);
const readonly = ref(false);
const required = ref(false);

const vueUsage = `<nts-time-editor v-model="duration" input-format="time" :enable="enable" />
<nts-time-editor v-model="clock" input-format="H:mm:ss" />
<nts-time-editor v-model="year" mode="year" required />
<nts-time-editor v-model="fiscal" mode="fiscal" required />

<!-- For dates use nts-date-picker -->
<nts-date-picker v-model="date" />`;

const resultRows = computed(() => [
    {label: 'date (model)', value: String(dateVal.value)},
    {label: 'duration', value: String(durationVal.value)},
    {label: 'clock', value: String(clockVal.value)},
    {label: 'yearMonth (model)', value: String(yearMonthVal.value)},
    {label: 'year', value: String(yearVal.value)},
    {label: 'fiscalYear', value: String(fiscalYearVal.value)},
    {label: 'enable', value: String(enable.value)},
    {label: 'readonly', value: String(readonly.value)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-time-editor</code> — nhập theo thói quen Việt: ngày <strong>dd/MM/yyyy</strong>,
                tháng/năm <strong>MM/yyyy</strong>, giờ <strong>HH:mm</strong>.
                Model/API giữ <code>YYYY/MM/DD</code> / <code>YYYY/MM</code>. Với chọn ngày nên dùng <code>nts-date-picker</code>.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Ngày (dd/MM/yyyy)</h3>
                        <span class="catalog-i18n-card__desc">Nên dùng: nts-date-picker</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Ngày (date-picker)"/>
                            <nts-date-picker v-model="dateVal" :enable="enable" :readonly="readonly"
                                             :required="required"/>
                        </div>
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Ngày (time-editor)"/>
                            <nts-time-editor
                                v-model="dateVal"
                                :enable="enable"
                                :readonly="readonly"
                                :required="required"
                                input-format="date"
                            />
                        </div>
                        <code class="catalog-ts-api-code">model: {{ dateVal }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Khoảng thời gian (HH:mm)</h3>
                        <span class="catalog-i18n-card__desc">input-format="time"</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Khoảng thời gian"/>
                            <nts-time-editor
                                v-model="durationVal"
                                :enable="enable"
                                :readonly="readonly"
                                input-format="time"
                            />
                            <code class="catalog-ts-api-code">{{ durationVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Đồng hồ (H:mm:ss)</h3>
                        <span class="catalog-i18n-card__desc">Tự thêm :00 khi blur</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Giờ"/>
                            <nts-time-editor
                                v-model="clockVal"
                                :enable="enable"
                                :readonly="readonly"
                                input-format="H:mm:ss"
                            />
                            <code class="catalog-ts-api-code">{{ clockVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tháng/năm (MM/yyyy)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Tháng/năm"/>
                            <nts-time-editor
                                v-model="yearMonthVal"
                                :enable="enable"
                                :readonly="readonly"
                                :required="required"
                            />
                            <code class="catalog-ts-api-code">model: {{ yearMonthVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Năm / Năm tài chính</h3>
                        <span class="catalog-i18n-card__desc">mode="year" | mode="fiscal"</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Năm"/>
                            <nts-time-editor
                                v-model="yearVal"
                                :enable="enable"
                                :readonly="readonly"
                                mode="year"
                                required
                            />
                        </div>
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Năm tài chính"/>
                            <nts-time-editor
                                v-model="fiscalYearVal"
                                :enable="enable"
                                :readonly="readonly"
                                mode="fiscal"
                                required
                            />
                        </div>
                        <code class="catalog-ts-api-code">{{ yearVal }} / {{ fiscalYearVal }}</code>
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
                <nts-checkbox v-model="required" text="bắt buộc"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
