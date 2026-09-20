<script lang="ts" setup>
/** sample/component/editor/text-editor.xhtml based on — with validation rules */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'TextEditorCatalogPage'});

type TextEditorApi = { validate: () => void; hasError: () => boolean } | null;

const simpleVal = ref('Sample');
const businessVal = ref('ABC01');
const deptVal = ref('D001');
const kanaVal = ref('Katakana');
const employeeVal = ref('0001');
const codeVal = ref('1');
const enterVal = ref('');
const enterLog = ref('—');

const requiredEmptyVal = ref('');
const kanaInvalidVal = ref('hiragana');
const bizInvalidVal = ref('@#!');
const workplaceVal = ref('W001');
const postVal = ref('12ab');
const taskVal = ref('abc01');
const anyNameVal = ref('full-widthName');

const enable = ref(true);
const readonly = ref(false);
const required = ref(false);
const validateLog = ref('—');

const empRef = ref<TextEditorApi>(null);
const requiredRef = ref<TextEditorApi>(null);
const kanaInvalidRef = ref<TextEditorApi>(null);

const validationRules = [
    {
        constraint: 'WorkplaceCode',
        validator: 'WorkplaceCodeValidator',
        checks: 'Bắt buộc, kiểu ký tự, độ dài, pattern',
        messageId: 'MsgB_1 / charType'
    },
    {
        constraint: 'DepartmentCode',
        validator: 'DepartmentCodeValidator',
        checks: 'Bắt buộc, chữ-số, độ dài',
        messageId: 'Msg_3512'
    },
    {
        constraint: 'TaskCode',
        validator: 'TaskCodeValidator',
        checks: 'In hoa · Bắt buộc · chữ số',
        messageId: 'Msg_3858'
    },
    {constraint: 'PostCode', validator: 'PostCodeValidator', checks: 'Mã bưu điện · chữ số', messageId: 'Msg_1424'},
    {
        constraint: 'EmployeeCode',
        validator: 'EmployeeCodeValidator',
        checks: 'Bắt buộc · quy tắc mã nhân viên',
        messageId: 'MsgB_1'
    },
    {
        constraint: 'SelectionCode / ExternalCode',
        validator: 'SelectionCodeValidator',
        checks: 'Bắt buộc, kiểu ký tự, độ dài',
        messageId: 'Msg_3869 etc.'
    },
    {
        constraint: 'StampNumber etc.',
        validator: 'PunchCardNoValidator',
        checks: 'pattern · kiểu ký tự',
        messageId: 'Msg_1285'
    },
    {
        constraint: 'OutputCell / OutputColumn',
        validator: 'Output*Validator',
        checks: 'quy tắc định nghĩa output',
        messageId: 'Msg_2300 / Msg_3411'
    },
    {
        constraint: '(other primitiveValue)',
        validator: 'StringValidator',
        checks: 'Bắt buộc · charType · chữ số',
        messageId: 'MsgB_1 / MsgB_7 etc.'
    },
    {constraint: 'tối đa only', validator: '—', checks: 'Chỉ cắt độ dài khi nhập', messageId: '—'},
];

const timingRules = [
    {timing: 'keyup', desc: 'Thời gian thực (isCheckExpression=true)'},
    {timing: 'blur / change', desc: 'Chuẩn hóa và ghi v-model'},
    {timing: 'ref.validate()', desc: 'Validate thủ công trước khi lưu'},
];

const onEnter = (): void => {
    enterLog.value = `Enter → ${enterVal.value}`;
};

const runValidate = (target: 'employee' | 'required' | 'kana'): void => {
    const map = {employee: empRef, required: requiredRef, kana: kanaInvalidRef} as const;
    const api = map[target].value;
    api?.validate();
    validateLog.value = `${target}: hasError=${api?.hasError?.() ?? '—'}`;
};

const vueUsage = `<nts-text-editor
 ref="empRef"
 v-model="employeeVal"
 name="Employee code"
 constraint="EmployeeCode"
 :required="true"
/>

<!-- Manual validation -->
empRef.value?.validate()`;

const resultRows = computed(() => [
    {label: 'simple', value: simpleVal.value},
    {label: 'BusinessCode', value: businessVal.value},
    {label: 'requiredEmpty', value: requiredEmptyVal.value || '(empty)'},
    {label: 'kanaInvalid', value: kanaInvalidVal.value},
    {label: 'bizInvalid', value: bizInvalidVal.value},
    {label: 'workplace', value: workplaceVal.value},
    {label: 'post', value: postVal.value},
    {label: 'task', value: taskVal.value},
    {label: 'validate', value: validateLog.value},
    {label: 'enter', value: enterLog.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-text-editor</code> — giống UK <code>editor-ko-ext</code>,
                <strong>validator theo từng constraint</strong>. Chạy khi đổi giá trị; có thể gọi thêm <code>ref.validate()</code>.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Quy tắc validation</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <table class="catalog-table text-editor-rules-table">
                            <thead>
                            <tr>
                                <th>constraint</th>
                                <th>Validator</th>
                                <th>Kiểm tra</th>
                                <th>Mã thông báo</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in validationRules" :key="row.constraint">
                                <td><code>{{ row.constraint }}</code></td>
                                <td><code>{{ row.validator }}</code></td>
                                <td>{{ row.checks }}</td>
                                <td><code>{{ row.messageId }}</code></td>
                            </tr>
                            </tbody>
                        </table>
                        <table class="catalog-table text-editor-timing-table">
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
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Mã nhân viên"/>
                        <nts-text-editor
                            ref="empRef"
                            v-model="employeeVal"
                            :enable="enable"
                            :readonly="readonly"
                            constraint="EmployeeCode"
                            name="Employee code"
                            required
                        />
                        <button class="demo-btn proceed" type="button" @click="runValidate('employee')">
                            validate()
                        </button>
                        <code class="catalog-ts-api-code">{{ employeeVal }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">MsgB_1 — Bắt buộc (trống)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">Để trống khi bắt buộc — validate() chạy khi mount.</p>
                        <nts-text-editor
                            ref="requiredRef"
                            v-model="requiredEmptyVal"
                            :enable="enable"
                            constraint="BusinessCode"
                            immediate-validate
                            name="Required field"
                            required
                        />
                        <button class="demo-btn" type="button" @click="runValidate('required')">
                            Chạy validate()
                        </button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">MsgB_7 — Kana không hợp lệ</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">Nhập hiragana — lỗi khi blur hoặc validate().</p>
                        <nts-text-editor
                            ref="kanaInvalidRef"
                            v-model="kanaInvalidVal"
                            :enable="enable"
                            constraint="SampleKana"
                            immediate-validate
                            name="Kana"
                        />
                        <button class="demo-btn" type="button" @click="runValidate('kana')">
                            Chạy validate()
                        </button>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Lỗi kiểu ký tự — BusinessCode</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Nhập ký hiệu"/>
                        <nts-text-editor
                            v-model="bizInvalidVal"
                            :enable="enable"
                            :required="required"
                            constraint="BusinessCode"
                            immediate-validate
                            name="Code"
                        />
                        <p class="hint">Không phải chữ-số (@#!) — lỗi ngay khi gõ</p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Đơn giản / tối đa</h3>
                        <span class="catalog-i18n-card__desc">Không constraint — tối đa 20 (không validation)</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Văn bản"/>
                            <nts-text-editor
                                v-model="simpleVal"
                                :constraint="{ max: 20 }"
                                :enable="enable"
                                :readonly="readonly"
                                :required="required"
                                name="Text"
                            />
                            <code class="catalog-ts-api-code">{{ simpleVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">BusinessCode</h3>
                        <span class="catalog-i18n-card__desc">StringValidator — chữ và số</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="BusinessCode"/>
                            <nts-text-editor
                                v-model="businessVal"
                                :enable="enable"
                                :readonly="readonly"
                                :required="required"
                                constraint="BusinessCode"
                                name="Code"
                            />
                            <code class="catalog-ts-api-code">{{ businessVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">DepartmentCode</h3>
                        <span class="catalog-i18n-card__desc">DepartmentCodeValidator — Msg_3512</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Mã phòng ban"/>
                            <nts-text-editor
                                v-model="deptVal"
                                :enable="enable"
                                :readonly="readonly"
                                :required="required"
                                constraint="DepartmentCode"
                                name="Department"
                            />
                            <code class="catalog-ts-api-code">{{ deptVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">WorkplaceCode</h3>
                        <span class="catalog-i18n-card__desc">WorkplaceCodeValidator</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Mã nơi làm việc"/>
                            <nts-text-editor
                                v-model="workplaceVal"
                                :enable="enable"
                                :required="required"
                                constraint="WorkplaceCode"
                                name="Workplace"
                            />
                            <code class="catalog-ts-api-code">{{ workplaceVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">PostCode</h3>
                        <span class="catalog-i18n-card__desc">PostCodeValidator — Msg_1424</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label text="Mã bưu điện"/>
                        <nts-text-editor
                            v-model="postVal"
                            :enable="enable"
                            constraint="PostCode"
                            immediate-validate
                            name="Postal code"
                        />
                        <p class="hint">Mẫu sai (12ab) — dùng định dạng 123-4567</p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">TaskCode</h3>
                        <span class="catalog-i18n-card__desc">TaskCodeValidator — Uppercase</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Mã công việc"/>
                            <nts-text-editor
                                v-model="taskVal"
                                :enable="enable"
                                constraint="TaskCode"
                                immediate-validate
                                name="Task"
                            />
                            <code class="catalog-ts-api-code">{{ taskVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">SampleKana</h3>
                        <span class="catalog-i18n-card__desc">StringValidator — Katakana</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Kana"/>
                            <nts-text-editor
                                v-model="kanaVal"
                                :enable="enable"
                                :readonly="readonly"
                                constraint="SampleKana"
                                name="Kana"
                            />
                            <code class="catalog-ts-api-code">{{ kanaVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">SelectionCode (zero-pad)</h3>
                        <span class="catalog-i18n-card__desc">SelectionCodeValidator — 4digits</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Mã lựa chọn"/>
                            <nts-text-editor
                                v-model="codeVal"
                                :enable="enable"
                                :readonly="readonly"
                                constraint="SelectionCode"
                                name="Selection code"
                            />
                            <code class="catalog-ts-api-code">{{ codeVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">checkInputAny (toàn chiều rộng)</h3>
                        <span class="catalog-i18n-card__desc">DemoAnyName — Any + checkInputAny</span>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Tên"/>
                            <nts-text-editor
                                v-model="anyNameVal"
                                :enable="enable"
                                check-input-any
                                constraint="DemoAnyName"
                                name="Name"
                            />
                            <code class="catalog-ts-api-code">{{ anyNameVal }}</code>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Phím Enter</h3>
                        <span class="catalog-i18n-card__desc">@keyup.enter — xử lý Enter</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field" @keydown.enter="onEnter">
                            <nts-text-editor v-model="enterVal" :enable="enable" name="Enter"/>
                        </div>
                        <code class="catalog-ts-api-code">{{ enterLog }}</code>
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
