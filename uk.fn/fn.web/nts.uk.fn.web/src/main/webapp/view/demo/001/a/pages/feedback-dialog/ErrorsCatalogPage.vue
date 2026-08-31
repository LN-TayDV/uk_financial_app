<script lang="ts" setup>
/** sample/functionwrap/error/error.xhtml based on */
import {computed, ref} from 'vue';
import {errors as errorsApi, getErrors} from 'nts.uk.vue.web';
import {useDemoCatalogState} from '@view/demo/001/a/catalog/bootstrap/catalog-state';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ErrorsCatalogPage'});

const state = useDemoCatalogState();
const {
    showCError,
    feedbackSampleErrors,
    feedbackErrorCount,
    feedbackErrorList,
    addFeedbackDemoError,
    clearFeedbackDemoErrors,
    openFeedbackErrorDialog,
} = state;

const fieldVal = ref('');
const fieldEditorRef = ref<any>(null);
const fieldLog = ref('—');
const errorVm = getErrors();

const addFieldError = (): void => {
    const input: any = fieldEditorRef.value?.getInputElement?.() ?? null;
    if (!input) return;
    errorsApi.add({
        errorCode: 'FIELD_DEMO',
        message: 'Manual field error',
        $control: input,
    });
    fieldLog.value = 'errors.add → FIELD_DEMO (click c-error to open list)';
};

const validateField = (): void => {
    const ok = fieldEditorRef.value?.validate?.() ?? false;
    fieldLog.value = ok
        ? 'validate → OK (no errors)'
        : 'validate → invalid — error registered on field; c-error button appears';
};

const clearFieldErrors = (): void => {
    errorsApi.clearAll();
    errorVm.hide();
    fieldLog.value = 'clearAll';
};

const onFieldValidate = (valid: boolean): void => {
    if (!valid) {
        fieldLog.value = 'Field invalid — error added to shared list (click c-error to view)';
    }
};

const resultRows = computed(() => [
    {label: 'Error count', value: `${feedbackErrorCount.value} mục`},
    {label: 'Field action', value: fieldLog.value},
    {label: 'Lỗi mẫu', value: showCError.value ? 'BẬT' : 'TẮT'},
]);

const vueUsage = `import { errors, getErrors } from 'nts.uk.vue.web';

<!-- Function bar (top-right on real screens) -->
<c-error />

<!-- Editors register errors automatically on validate / blur -->
<nts-text-editor ref="editorRef" constraint="BusinessCode" required />
<button @click="editorRef?.validate()">validate</button>

<!-- Or register manually -->
errors.add({
  errorCode: 'DEMO',
  message: 'Input error',
  $control: inputElement,
});

errors.clearAll();`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                Khi trường không pass validation, lỗi được thêm vào danh sách lỗi dùng chung.
                <code>c-error</code> xuất hiện trên thanh chức năng; <strong>click</strong> để mở
                <code>nts-error-dialog</code> với mọi lỗi đã đăng ký.
            </p>

            <ol class="demo-cerror-steps">
                <li>Để trống <strong>Mã nghiệp vụ</strong> (hoặc nhập text không hợp lệ).</li>
                <li>Click <strong>validate</strong> — ô nhập viền đỏ và lỗi được đăng ký.</li>
                <li>Nút đỏ <strong>Có lỗi</strong> xuất hiện trên thanh xem trước (thanh chức năng trên màn thật).
                </li>
                <li>Click <strong>Có lỗi</strong> để mở hộp thoại danh sách lỗi.</li>
            </ol>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Xem trước c-error</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <div class="demo-cerror-preview">
              <span class="demo-cerror-preview-label">
                Xem trước (trên màn thật nằm góc trên-phải thanh chức năng)
              </span>
                            <div class="demo-cerror-bar">
                                <span class="demo-cerror-bar-filler">Đăng ký · Xóa · Xuất …</span>
                                <c-error/>
                            </div>
                        </div>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Validation trường</h3>
                        <span class="catalog-i18n-card__desc">validate() → errors.add (tự động)</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Mã nghiệp vụ"/>
                            <nts-text-editor
                                ref="fieldEditorRef"
                                v-model="fieldVal"
                                constraint="BusinessCode"
                                name="Mã nghiệp vụ"
                                required
                                @validate="onFieldValidate"
                            />
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn proceed" type="button" @click="validateField">validate</button>
                            <button class="demo-btn" type="button" @click="clearFieldErrors">clearAll</button>
                            <button class="demo-btn" type="button" @click="addFieldError">errors.add (thủ công)</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ fieldLog }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Danh sách lỗi mẫu</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="demo-cerror-actions">
                            <nts-checkbox
                                v-model="showCError"
                                :text="`Gồm ${feedbackSampleErrors.length} lỗi mẫu`"
                            />
                            <span class="demo-cerror-count">(hiện {{ feedbackErrorCount }} mục)</span>
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="addFeedbackDemoError">+ Thêm lỗi</button>
                            <button class="demo-btn" type="button" @click="clearFeedbackDemoErrors">xóa hết</button>
                            <button class="demo-btn proceed" type="button" @click="openFeedbackErrorDialog">
                                Mở hộp thoại lỗi
                            </button>
                        </div>
                        <ul v-if="feedbackErrorCount > 0" class="demo-cerror-list">
                            <li v-for="(err, i) in feedbackErrorList" :key="`${err.errorCode}-${i}`">
                                <span class="demo-cerror-code">{{ err.errorCode || '—' }}</span>
                                {{ err.messageText || err.message }}
                            </li>
                        </ul>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
