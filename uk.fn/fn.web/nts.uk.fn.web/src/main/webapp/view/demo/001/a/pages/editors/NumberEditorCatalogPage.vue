<script lang="ts" setup>
/** sample/component/editor/number-editor.xhtml based on — with validation rules */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'NumberEditorCatalogPage'});

type NumberEditorApi = { validate: () => void; hasError: () => boolean } | null;

const qty = ref<number | null>(100);
const qtyProps = ref<number | null>(100);
const decimal = ref<number | null>(12);
const halfInt = ref<number | null>(50);
const yen = ref<number | null>(1200);
const usd = ref<number | null>(200000);

const requiredEmpty = ref<number | null>(null);
const rangeInvalid = ref<number | null>(10000);
const formatInvalid = ref<number | string | null>('abc');
const halfInvalid = ref<number | string | null>('50.25');
const decimalInvalid = ref<number | string | null>('12.345');

const formatInvalidRef = ref<NumberEditorApi>(null);
const halfInvalidRef = ref<NumberEditorApi>(null);
const decimalInvalidRef = ref<NumberEditorApi>(null);

const enable = ref(true);
const readonly = ref(false);
const required = ref(false);
const validateLog = ref('—');

const qtyRef = ref<NumberEditorApi>(null);
const requiredRef = ref<NumberEditorApi>(null);
const rangeRef = ref<NumberEditorApi>(null);

const validationRules = [
    {valueType: 'Integer', checks: 'Số nguyên · min/max', messageId: 'MsgB_8'},
    {valueType: 'Decimal', checks: 'Thập phân · mantissaMaxLength', messageId: 'MsgB_8'},
    {valueType: 'HalfInt', checks: 'Chỉ bước 0.5', messageId: 'MsgB_8'},
    {valueType: 'Currency', checks: 'Số tiền · chữ số', messageId: 'MsgB_8'},
    {valueType: '(required)', checks: 'trống', messageId: 'MsgB_1'},
    {valueType: 'min / max props', checks: 'cũng cho phép không constraint', messageId: 'MsgB_8'},
];

const timingRules = [
    {timing: 'keyup', desc: 'Validation thời gian thực'},
    {timing: 'blur / change', desc: 'Chuẩn hóa và ghi giá trị'},
    {timing: 'ref.validate()', desc: 'Validate thủ công trước khi lưu'},
];

const runValidate = (target: 'qty' | 'required' | 'range'): void => {
    const map = {qty: qtyRef, required: requiredRef, range: rangeRef} as const;
    const api = map[target].value;
    api?.validate();
    validateLog.value = `${target}: hasError=${api?.hasError?.() ?? '—'}`;
};

const vueUsage = `<nts-number-editor
 ref="qtyRef"
 v-model="qty"
 name="Quantity"
 constraint="DemoQty"
 :required="true"
/>

<!-- Manual validation -->
qtyRef.value?.validate()`;

const resultRows = computed(() => [
    {label: 'Integer qty', value: String(qty.value ?? '—')},
    {label: 'requiredEmpty', value: requiredEmpty.value == null ? '(trống)' : String(requiredEmpty.value)},
    {label: 'rangeInvalid', value: String(rangeInvalid.value ?? '—')},
    {label: 'formatInvalid', value: String(formatInvalid.value ?? '—')},
    {label: 'halfInvalid', value: String(halfInvalid.value ?? '—')},
    {label: 'decimalInvalid', value: String(decimalInvalid.value ?? '—')},
    {label: 'validate', value: validateLog.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-number-editor</code> — giống UK <code>NumberValidator</code>,
                <strong>NumberValidation</strong> (MsgB_1 / MsgB_8). Chạy khi đổi giá trị; có thể gọi thêm <code>ref.validate()</code>.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Quy tắc validation</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <table class="catalog-table number-editor-rules-table">
                            <thead>
                            <tr>
                                <th>valueType</th>
                                <th>Kiểm tra</th>
                                <th>Mã thông báo</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in validationRules" :key="row.valueType">
                                <td><code>{{ row.valueType }}</code></td>
                                <td>{{ row.checks }}</td>
                                <td><code>{{ row.messageId }}</code></td>
                            </tr>
                            </tbody>
                        </table>
                        <table class="catalog-table number-editor-timing-table">
                            <thead>
                            <tr>
                                <th>Thời điểm</th>
                                <th>Hành vi</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in timingRules" :key="row.timing">
                                <td><code>{{ row.timing }}</code></td>
                                <td>{{ row.desc }}</td>
                            </tr>
                            </tbody>
                        </table>
                        <p class="hint">
                            Lỗi gắn vào nhãn và cũng hiển thị trong <code>nts-error-dialog</code>.
                        </p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Cơ bản + validate()</h3>
                        <span class="catalog-i18n-card__desc">DemoQty — Số nguyên 0〜9999</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Số lượng"/>
                        <nts-number-editor
                            ref="qtyRef"
                            v-model="qty"
                            :enable="enable"
                            :readonly="readonly"
                            :required="required"
                            constraint="DemoQty"
                            name="Quantity"
                        />
                        <button class="demo-btn proceed" type="button" @click="runValidate('qty')">
                            validate()
                        </button>
                        <code class="catalog-ts-api-code">{{ qty }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">MsgB_1 — Bắt buộc (trống)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">Để trống khi bắt buộc — validate() chạy khi mount.</p>
                        <nts-number-editor
                            ref="requiredRef"
                            v-model="requiredEmpty"
                            :enable="enable"
                            constraint="DemoQty"
                            immediate-validate
                            name="RequiredQuantity"
                            required
                        />
                        <button class="demo-btn" type="button" @click="runValidate('required')">
                            Chạy validate()
                        </button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">MsgB_8 — Ngoài phạm vi</h3>
                        <span class="catalog-i18n-card__desc">max 9999 — giá trị mẫu 10000</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Số lượng"/>
                        <nts-number-editor
                            ref="rangeRef"
                            v-model="rangeInvalid"
                            :enable="enable"
                            constraint="DemoQty"
                            immediate-validate
                            name="Quantity"
                        />
                        <button class="demo-btn" type="button" @click="runValidate('range')">
                            Chạy validate()
                        </button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">MsgB_8 — Định dạng không hợp lệ</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">"abc" — validate ngay khi mount.</p>
                        <nts-form-label text="Số nguyên"/>
                        <nts-number-editor
                            ref="formatInvalidRef"
                            v-model="formatInvalid"
                            :enable="enable"
                            constraint="DemoQty"
                            immediate-validate
                            name="Integer"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">HalfInt — bước 0.5 không hợp lệ</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Tỷ lệ"/>
                        <nts-number-editor
                            ref="halfInvalidRef"
                            v-model="halfInvalid"
                            :enable="enable"
                            constraint="DemoHalfInt"
                            immediate-validate
                            name="Ratio"
                            symbol-char="%"
                            symbol-position="right"
                        />
                        <p class="hint">50.25 không hợp lệ (chỉ 50 hoặc 50.5)</p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Decimal — Quá nhiều chữ số thập phân</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Thập phân"/>
                        <nts-number-editor
                            ref="decimalInvalidRef"
                            v-model="decimalInvalid"
                            :decimallength="2"
                            :enable="enable"
                            constraint="DemoDecimal"
                            immediate-validate
                            name="Decimal"
                        />
                        <p class="hint">12.345 vượt mantissaMaxLength=2</p>
                    </div>
                </article>

                <article id="number-editor-int" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Số nguyên (prop min / max)</h3>
                        <span class="catalog-i18n-card__desc">Không constraint — phạm vi qua prop</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-number-row">
                            <nts-form-label text="Số lượng"/>
                            <nts-number-editor
                                v-model="qtyProps"
                                :enable="enable"
                                :max="9999"
                                :min="0"
                                :readonly="readonly"
                                :required="required"
                                name="Quantity"
                            />
                            <code class="catalog-number-row__value">{{ qtyProps }}</code>
                        </div>
                    </div>
                </article>

                <article id="number-editor-decimal" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Thập phân (Decimal)</h3>
                        <span class="catalog-i18n-card__desc">DemoDecimal — 2 chữ số thập phân</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-number-row">
                            <nts-form-label text="Thập phân"/>
                            <nts-number-editor
                                v-model="decimal"
                                :decimallength="2"
                                :enable="enable"
                                :readonly="readonly"
                                constraint="DemoDecimal"
                                name="Decimal"
                            />
                            <code class="catalog-number-row__value">{{ decimal }}</code>
                        </div>
                    </div>
                </article>

                <article id="number-editor-half" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Nửa số nguyên (%)</h3>
                        <span class="catalog-i18n-card__desc">DemoHalfInt — Chỉ bước 0.5</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-number-row">
                            <nts-form-label text="HalfInt"/>
                            <nts-number-editor
                                v-model="halfInt"
                                :enable="enable"
                                :readonly="readonly"
                                constraint="DemoHalfInt"
                                name="Ratio"
                                symbol-char="%"
                                symbol-position="right"
                            />
                            <code class="catalog-number-row__value">{{ halfInt }}</code>
                        </div>
                    </div>
                </article>

                <article id="number-editor-jpy" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tiền tệ — yên (JPY)</h3>
                        <span class="catalog-i18n-card__desc">DemoCurrency — định dạng tiền tệ</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-number-row">
                            <nts-form-label text="Số tiền"/>
                            <nts-number-editor
                                v-model="yen"
                                :enable="enable"
                                :readonly="readonly"
                                constraint="DemoCurrency"
                                currencyformat="JPY"
                                currencyposition="left"
                                name="Amount"
                            />
                            <code class="catalog-number-row__value">{{ yen }}</code>
                        </div>
                    </div>
                </article>

                <article id="number-editor-usd" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tiền tệ — USD</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-number-row">
                            <nts-form-label text="Số tiền"/>
                            <nts-number-editor
                                v-model="usd"
                                :enable="enable"
                                :readonly="readonly"
                                constraint="DemoCurrency"
                                currencyformat="USD"
                                currencyposition="right"
                                name="Amount"
                            />
                            <code class="catalog-number-row__value">{{ usd }}</code>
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
                <nts-checkbox v-model="readonly" text="chỉ đọc"/>
                <nts-checkbox v-model="required" text="bắt buộc"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
