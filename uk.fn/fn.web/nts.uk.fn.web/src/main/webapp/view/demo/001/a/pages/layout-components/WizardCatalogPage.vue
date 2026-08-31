<script lang="ts" setup>
/** sample/component/wizard/wizard.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'WizardCatalogPage'});

const step = ref(0);
const wizardRef = ref<any>(null);

const name = ref('');
const dept = ref('');
const memo = ref('');
const confirmOk = ref(false);

const steps = [
    {content: '.wizard-step-1', label: 'Cơ bản'},
    {content: '.wizard-step-2', label: 'Chi tiết'},
    {content: '.wizard-step-3', label: 'Xác nhận'},
];

const summary = computed(() => ({
    name: name.value || '(chưa nhập)',
    dept: dept.value || '(chưa nhập)',
    memo: memo.value || '(chưa nhập)',
}));

const vueUsage = `<nts-wizard ref="wizardRef" v-model="step" :steps="steps">
 <div class="wizard-step-1">Step 1</div>
 <div class="wizard-step-2 hidden">Step 2</div>
 <div class="wizard-step-3 hidden">Step 3</div>
</nts-wizard>

<button @click="wizardRef?.prev()">Quay lại</button>
<button @click="wizardRef?.next()">Tiếp</button>
<button @click="wizardRef?.goto(2)">Go to review</button>`;

const resultRows = computed(() => [
    {label: 'step', value: String(step.value)},
    {label: 'name', value: name.value || '—'},
    {label: 'dept', value: dept.value || '—'},
    {label: 'confirm', value: confirmOk.value ? 'OK' : '—'},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-wizard</code> — Luồng nhập 3 bước. — demo bấm sidebar và API prev / next / goto.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Wizard đăng ký</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-wizard ref="wizardRef" v-model="step" :steps="steps">
                            <div class="wizard-step-1 catalog-wizard-panel">
                                <h4>Bước 1: Thông tin cơ bản</h4>
                                <div class="catalog-ts-api-field">
                                    <nts-form-label text="Tên"/>
                                    <nts-text-editor v-model="name" :constraint="{ max: 20 }" name="Name"
                                                     required/>
                                </div>
                            </div>
                            <div class="wizard-step-2 hidden catalog-wizard-panel">
                                <h4>Bước 2: Chi tiết</h4>
                                <div class="catalog-ts-api-field">
                                    <nts-form-label text="Phòng ban"/>
                                    <nts-text-editor v-model="dept" constraint="DepartmentCode" name="Department"/>
                                </div>
                                <div class="catalog-ts-api-field">
                                    <nts-form-label text="Ghi chú"/>
                                    <nts-text-editor v-model="memo" :constraint="{ max: 40 }" name="Remarks"/>
                                </div>
                            </div>
                            <div class="wizard-step-3 hidden catalog-wizard-panel">
                                <h4>Bước 3: Xem lại</h4>
                                <ul class="catalog-wizard-summary">
                                    <li>Tên: {{ summary.name }}</li>
                                    <li>Phòng ban: {{ summary.dept }}</li>
                                    <li>Ghi chú: {{ summary.memo }}</li>
                                </ul>
                                <nts-checkbox v-model="confirmOk" text="Tôi đã xác nhận nội dung"/>
                            </div>
                        </nts-wizard>

                        <div class="catalog-demo-actions">
                            <button :disabled="step <= 0" class="demo-btn" type="button" @click="wizardRef?.prev()">
                                Quay lại
                            </button>
                            <button :disabled="step >= 2" class="demo-btn" type="button" @click="wizardRef?.next()">
                                Tiếp
                            </button>
                            <button class="demo-btn" type="button" @click="wizardRef?.goto(2)">Nhảy tới bước xem lại
                            </button>
                        </div>
                        <code class="catalog-ts-api-code">step: {{ step }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>

<style scoped>
.catalog-wizard-panel {
    padding: 8px 0;
}

.catalog-wizard-panel h4 {
    margin: 0 0 12px;
}

.catalog-wizard-summary {
    margin: 0 0 12px;
    padding-left: 1.2em;
}
</style>
