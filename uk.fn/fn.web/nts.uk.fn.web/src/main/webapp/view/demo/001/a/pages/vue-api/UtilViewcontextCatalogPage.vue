<script lang="ts" setup>
/** sample/utilities/viewcontext/viewcontext.xhtml */
import {computed, ref} from 'vue';
import {getConstraintFromContext, getViewContext, writeConstraint} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UtilViewcontextCatalogPage'});

const itemCode = ref('DemoItem');
const fieldVal = ref('Sample');
const max = ref(10);
const required = ref(true);
const charType = ref('Any');

const rootPath = computed(() => getViewContext().rootPath ?? '/');
const constraintJson = computed(() => {
    const c = getConstraintFromContext(itemCode.value);
    return c ? JSON.stringify(c, null, 2) : '(not registered)';
});

const runWrite = (): void => {
    writeConstraint(itemCode.value, {
        itemCode: itemCode.value,
        max: Number(max.value) || 10,
        charType: charType.value,
        required: required.value,
    });
};

const resultRows = computed(() => [
    {label: 'rootPath', value: rootPath.value},
    {label: `getConstraint(${itemCode.value})`, value: constraintJson.value.replace(/\s+/g, ' ')},
]);

const vueUsage = `import { getViewContext, writeConstraint, getConstraintFromContext } from 'nts.uk.vue.web';

writeConstraint('PersonId', {
 itemCode: 'PersonId',
 max: 10,
 charType: 'Any',
 required: true,
});

const c = getConstraintFromContext('PersonId');
const ctx = getViewContext();`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                passed from the server on screen loadconstraint definitions <code>writeConstraint</code> merge them and,
                editor <code>constraint</code> prop and stay in sync.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">getViewContext</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <code class="catalog-ts-api-code">rootPath: {{ rootPath }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">writeConstraint</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="itemCode"/>
                            <nts-text-editor v-model="itemCode" :constraint="{ max: 20 }"/>
                        </div>
                        <div class="catalog-options-grid">
                            <label class="catalog-ts-api-field">
                                <span class="catalog-i18n-field__label">max</span>
                                <input v-model="max" class="demo-input" maxlength="3" type="text"/>
                            </label>
                            <label class="catalog-ts-api-field">
                                <span class="catalog-i18n-field__label">charType</span>
                                <input v-model="charType" class="demo-input" maxlength="12" type="text"/>
                            </label>
                            <label class="checkbox-wrapper nts-input">
                                <input v-model="required" type="checkbox"/>
                                <span>required</span>
                            </label>
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn proceed" type="button" @click="runWrite">writeConstraint</button>
                        </div>
                        <pre class="catalog-code-block catalog-ts-api-code">{{ constraintJson }}</pre>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Demo liên kết editor</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-form-label :constraint="itemCode" :required="required" :text="itemCode"/>
                        <nts-text-editor
                            v-model="fieldVal"
                            :constraint="itemCode"
                            :name="itemCode"
                            :required="required"
                        />
                        <p class="catalog-ts-api-card__hint">
                            writeConstraint đăng ký itemCode; constraint áp dụng khi gán lên editor (max, charType, …).
                        </p>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
