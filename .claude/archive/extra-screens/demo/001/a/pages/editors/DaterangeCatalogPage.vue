<script lang="ts" setup>
/** sample/component/daterange/daterange.xhtml based on — with validation rules */
import {computed, nextTick, onMounted, ref} from 'vue';
import {getMessage} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'DaterangeCatalogPage'});

const range = ref({startDate: '2026/06/01', endDate: '2026/06/30'});
const rangeMonth = ref({startDate: '2026/06/01', endDate: '2026/08/13'});
const rangeJump = ref({startDate: '2026/06/01', endDate: '2026/06/30'});
const rangeYear = ref({startDate: '2026/01/01', endDate: '2026/12/31'});
const rangeThreeYear = ref({startDate: '2024/01/01', endDate: '2028/12/31'});
const rangeFiveYear = ref({startDate: '2020/01/01', endDate: '2026/12/31'});
const rangeYearMonth = ref({startDate: '2026/01', endDate: '2026/12'});
const rangeInvalid = ref({startDate: '2026/06/30', endDate: '2026/06/01'});
const rangePickOnly = ref({startDate: '2026/06/01', endDate: '2026/06/15'});

const enable = ref(true);
const required = ref(false);
const validateLog = ref('—');

const rangeRef = ref<{ validate: () => void; hasError: () => boolean } | null>(null);
const invalidRef = ref<{ validate: () => void; hasError: () => boolean } | null>(null);
const monthRef = ref<{ validate: () => void; hasError: () => boolean } | null>(null);
const threeYearRef = ref<{ validate: () => void; hasError: () => boolean } | null>(null);
const fiveYearRef = ref<{ validate: () => void; hasError: () => boolean } | null>(null);

const validationRuleDefs = [
    {
        rule: 'Ngày kết thúc trước ngày bắt đầu',
        maxRange: '(optional)',
        messageId: 'MsgB_21',
        sampleParams: ['Khoảng ngày']
    },
    {rule: 'Vượt 31 ngày (năm/tháng/ngày)', maxRange: 'oneMonth', messageId: 'MsgB_22', sampleParams: ['Khoảng ngày']},
    {rule: 'Vượt 1 năm', maxRange: 'oneYear', messageId: 'MsgB_23', sampleParams: ['Khoảng ngày']},
    {rule: 'Vượt 3 năm', maxRange: 'threeYear', messageId: 'MsgB_58', sampleParams: ['Khoảng ngày', '3']},
    {rule: 'Vượt 5 năm', maxRange: 'fiveYear', messageId: 'MsgB_57', sampleParams: ['Khoảng ngày']},
    {rule: 'Bắt buộc / định dạng', maxRange: '—', messageId: 'each DatePicker', sampleParams: [] as string[]},
];

const validationRules = computed(() =>
    validationRuleDefs.map((row) => ({
        ...row,
        messageText: row.messageId === 'each DatePicker'
            ? '—'
            : getMessage(row.messageId, row.sampleParams),
    })),
);

const vueUsage = `<nts-date-range-picker
 ref="rangeRef"
 v-model="range"
 name="Attendance period"
 max-range="oneMonth"
 :required="true"
 show-next-previous
 @change="onRangeChange"
/>

<!-- Manual validation -->
rangeRef.value?.validate()`;

const runValidate = (target: 'basic' | 'invalid'): void => {
    const api = target === 'invalid' ? invalidRef.value : rangeRef.value;
    api?.validate();
    validateLog.value = `${target}: hasError=${api?.hasError?.() ?? '—'}`;
};

onMounted(() => {
    void nextTick(() => {
        invalidRef.value?.validate();
        monthRef.value?.validate();
        threeYearRef.value?.validate();
        fiveYearRef.value?.validate();
    });
});

const resultRows = computed(() => [
    {label: 'range', value: `${range.value.startDate} ~ ${range.value.endDate}`},
    {label: 'invalid', value: `${rangeInvalid.value.startDate} ~ ${rangeInvalid.value.endDate}`},
    {label: 'threeYear', value: `${rangeThreeYear.value.startDate} ~ ${rangeThreeYear.value.endDate}`},
    {label: 'fiveYear', value: `${rangeFiveYear.value.startDate} ~ ${rangeFiveYear.value.endDate}`},
    {label: 'validate', value: validateLog.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-date-range-picker</code> — khoảng ngày hiển thị dd/MM/yyyy; model lưu YYYY/MM/DD.
                Validation giống UK <code>daterangepicker-ko.ext</code> (MsgB_21–57).
                Khoảng hiển thị <strong>dd/MM/yyyy ~ dd/MM/yyyy</strong> (dấu <code>~</code>, không dùng ～ kiểu Nhật).
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Quy tắc validation</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <table class="catalog-table daterange-rules-table">
                            <thead>
                            <tr>
                                <th>Điều kiện</th>
                                <th>maxRange</th>
                                <th>Mã thông báo</th>
                                <th>Thông báo (i18n)</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in validationRules" :key="row.messageId">
                                <td>{{ row.rule }}</td>
                                <td><code>{{ row.maxRange }}</code></td>
                                <td><code>{{ row.messageId }}</code></td>
                                <td>{{ row.messageText }}</td>
                            </tr>
                            </tbody>
                        </table>
                        <p class="hint">
                            Khoảng không hợp lệ thêm viền đỏ trên picker và đăng ký lỗi (bấm
                            <code>c-error</code> trên thanh chức năng hoặc chạy <code>validate()</code> để mở danh
                            sách).
                        </p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Cơ bản + validate()</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Kỳ"/>
                        <nts-date-range-picker
                            ref="rangeRef"
                            v-model="range"
                            :enable="enable"
                            :required="required"
                            name="DemoPeriod"
                        />
                        <button class="demo-btn proceed" type="button" @click="runValidate('basic')">
                            validate()
                        </button>
                        <code class="catalog-ts-api-code">{{ range.startDate }} ~ {{ range.endDate }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">MsgB_21 — Kết thúc &lt; Bắt đầu</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">Đã đặt kết thúc trước bắt đầu. Lỗi khi blur hoặc validate().</p>
                        <nts-date-range-picker
                            ref="invalidRef"
                            v-model="rangeInvalid"
                            :enable="enable"
                            name="Inverted range"
                        />
                        <button class="demo-btn" type="button" @click="runValidate('invalid')">
                            Chạy validate()
                        </button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">maxRange: oneMonth (MsgB_22)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Trong 31 ngày"/>
                        <nts-date-range-picker
                            ref="monthRef"
                            v-model="rangeMonth"
                            :enable="enable"
                            :required="required"
                            max-range="oneMonth"
                            name="One-month range"
                        />
                        <p class="hint">
                            Mẫu vượt 31 ngày — ô nhập hiển thị viền đỏ; lỗi liệt kê qua
                            <code>c-error</code> / <code>nts-error-dialog</code>.
                        </p>
                        <button class="demo-btn" type="button" @click="monthRef?.validate()">validate()</button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">maxRange: oneYear (MsgB_23)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-date-range-picker
                            v-model="rangeYear"
                            :enable="enable"
                            max-range="oneYear"
                            name="1YearPeriod"
                            show-next-previous
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">maxRange: threeYear (MsgB_58)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-date-range-picker
                            ref="threeYearRef"
                            v-model="rangeThreeYear"
                            :enable="enable"
                            max-range="threeYear"
                            name="3YearPeriod"
                        />
                        <p class="hint">Giá trị hiện tại cố ý vượt 3 năm — validate khi đổi</p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">maxRange: fiveYear (MsgB_57)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-date-range-picker
                            ref="fiveYearRef"
                            v-model="rangeFiveYear"
                            :enable="enable"
                            max-range="fiveYear"
                            name="5YearPeriod"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nhảy + tháng/năm</h3>
                        <span class="catalog-i18n-card__desc">jump-unit="year"</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-date-range-picker
                            v-model="rangeJump"
                            :enable="enable"
                            show-next-previous
                        />
                        <nts-date-range-picker
                            v-model="rangeYearMonth"
                            :enable="enable"
                            jump-unit="year"
                            max-range="oneYear"
                            show-next-previous
                            type="yearmonth"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">pickOnly</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-date-range-picker
                            v-model="rangePickOnly"
                            :enable="enable"
                            name="Picker only"
                            pick-only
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
                <nts-checkbox v-model="required" text="bắt buộc (Bắt đầu · Kết thúc)"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
