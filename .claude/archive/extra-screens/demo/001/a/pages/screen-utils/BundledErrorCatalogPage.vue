<script lang="ts" setup>
/** sample/functionwrap/bundledbusinesserror/bundledbusinesserror.xhtml based on */
import {computed, ref} from 'vue';
import {getErrors} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'BundledErrorCatalogPage'});

const log = ref('—');
const isBundled = ref<boolean | null>(null);
const anchorRef = ref<HTMLElement | null>(null);
const errorVm = getErrors();

const sampleBundled = {
    businessException: true,
    errors: [
        {messageId: 'MSG_BUNDLE_01', message: 'businessError 1', messageText: 'Lỗi nghiệp vụ gom (mục 1)'},
        {messageId: 'MSG_BUNDLE_02', message: 'businessError 2', messageText: 'Lỗi nghiệp vụ gom (mục 2)'},
    ],
};

const displayErrors = computed(() => errorVm.displayErrors.value);

/** Bundled business errorcheck (Vue For demo) */
const isBundledBusinessErrors = (exception: unknown): boolean => {
    const ex = exception as { businessException?: boolean; errors?: unknown[] } | null;
    return !!ex?.businessException && Array.isArray(ex.errors);
};

const checkBundled = (): void => {
    isBundled.value = isBundledBusinessErrors(sampleBundled);
    log.value = `isBundledBusinessErrors() = ${isBundled.value}`;
};

const showBundledErrors = (): void => {
    const anchor = anchorRef.value;
    if (!anchor) {
        log.value = 'anchor not ready';
        return;
    }

    errorVm.clearError();
    sampleBundled.errors.forEach((err, index) => {
        errorVm.addError({
            message: err.message,
            messageText: err.messageText,
            errorCode: err.messageId,
            item: `field-${index + 1}`,
            businessError: true,
            $control: anchor,
        });
    });
    errorVm.open();
    log.value = `errors ${sampleBundled.errors.length} items → nts-error-dialog`;
};

const resultRows = computed(() => [
    {label: 'isBundledBusinessErrors', value: isBundled.value == null ? '—' : String(isBundled.value)},
    {label: 'errors itemscount', value: String(displayErrors.value.length)},
    {label: 'log', value: log.value},
]);

const vueUsage = `import { getErrors } from 'nts.uk.vue.web';

const errorVm = getErrors();

// check server response
const isBundled = (res: unknown) =>
 !!(res as any)?.businessException && Array.isArray((res as any)?.errors);

// listDisplay ($control in the documentelement pass)
res.errors.forEach((err) => {
 errorVm.addError({
 messageText: err.messageText,
 errorCode: err.messageId,
 businessError: true,
 $control: anchorEl,
 });
});
errorVm.open();`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                Phản hồi server <code>businessException</code> + <code>errors[]</code> —
                <code>getErrors</code> + <code>nts-error-dialog</code> hiển thị danh sách.
            </p>

            <span ref="anchorRef" aria-hidden="true" class="demo-cerror-anchor"/>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Demo lỗi nghiệp vụ gom</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>messageId</th>
                                <th>messageText</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="err in sampleBundled.errors" :key="err.messageId">
                                <td><code>{{ err.messageId }}</code></td>
                                <td>{{ err.messageText }}</td>
                            </tr>
                            </tbody>
                        </table>

                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="checkBundled">isBundledBusinessErrors
                            </button>
                            <button class="demo-btn proceed" type="button" @click="showBundledErrors">Mở danh sách lỗi
                            </button>
                        </div>

                        <code class="catalog-ts-api-code">check: {{ isBundled }} / log: {{ log }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            <code>addError</code> <code>$control</code> phải tồn tại trong document (gỡ khỏi DOM sau 100ms).
            Gốc hộp thoại <code>nts-error-dialog</code> (kiban) được hiển thị.
        </template>
    </CatalogPageLayout>
</template>
