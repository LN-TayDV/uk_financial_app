<script lang="ts" setup>
/** sample/component/monthdays/monthdays.xhtml — UI VN: Ngày → Tháng */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'MonthdaysCatalogPage'});

const monthDays = ref(315);
const enable = ref(true);

const formatMonthDaysLong = (value: number): string => {
    const n = Number(value);
    if (!n) return '—';
    const month = Math.floor(n / 100);
    const day = n % 100;
    if (!month || !day) return '—';
    return `ngày ${day} tháng ${month}`;
};

const formatMonthDaysShort = (value: number): string => {
    const n = Number(value);
    if (!n) return '—';
    const month = Math.floor(n / 100);
    const day = n % 100;
    if (!month || !day) return '—';
    return `${String(day).padStart(2, '0')}/${String(month).padStart(2, '0')}`;
};

const vueUsage = `<nts-monthdays v-model="days" :enable="enable" />
<!-- Hiển thị: ngày 15 tháng 3 — model API: 315 (tháng×100 + ngày) -->`;

const displayText = computed(() => formatMonthDaysLong(monthDays.value));
const displayShort = computed(() => formatMonthDaysShort(monthDays.value));

const resultRows = computed(() => [
    {label: 'hiển thị', value: displayText.value},
    {label: 'model (API)', value: String(monthDays.value ?? '—')},
    {label: 'enable', value: String(enable.value ?? '—')},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-month-days</code> — chọn <strong>ngày</strong> rồi <strong>tháng</strong> (thứ tự đọc tiếng
                Việt).
                Ô hiển thị dạng <strong>dd/MM</strong> trong năm (ví dụ 15/03). Giá trị model legacy
                <code>tháng×100 + ngày</code> (315 = ngày 15 tháng 3) — giữ tương thích API.
            </p>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Ngày và tháng (lặp hàng năm)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <label class="checkbox-wrapper nts-input">
                            <input v-model="enable" type="checkbox"/>
                            <span>Bật</span>
                        </label>

                        <nts-form-label text="Ngày / tháng"/>
                        <nts-month-days v-model="monthDays" :enable="enable"/>
                        <code class="catalog-ts-api-code">
                            {{ displayText }} ({{ displayShort }}) · model: {{ monthDays }}
                        </code>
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
