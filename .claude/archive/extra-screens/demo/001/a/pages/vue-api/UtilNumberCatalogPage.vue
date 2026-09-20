<script lang="ts" setup>
/** sample/utilities/numberulitility/number.xhtml */
import {computed, ref} from 'vue';
import {formatNumber} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UtilNumberCatalogPage'});

const amount = ref(1234567.89);
const decLen = ref(2);
const groupLen = ref(3);

const fmtSeparated = computed(() =>
    formatNumber(amount.value, {
        formatId: 'Number_Separated',
        grouplength: Number(groupLen.value) || 3,
        decimallength: Number(decLen.value) || 0,
    }),
);

const fmtPlain = computed(() =>
    formatNumber(amount.value, {decimallength: 0}),
);

const fmtCurrency = computed(() =>
    formatNumber(amount.value, {
        formatId: 'Number_Separated',
        grouplength: 3,
        decimallength: 2,
        decimalseperator: '.',
    }),
);

const resultRows = computed(() => [
    {label: 'Number_Separated', value: fmtSeparated.value},
    {label: 'Integer only', value: fmtPlain.value},
    {label: 'Decimal point separator', value: fmtCurrency.value},
]);

const vueUsage = `import { formatNumber } from 'nts.uk.vue.web';

formatNumber(1234567.89, {
 formatId: 'Number_Separated',
 grouplength: 3,
 decimallength: 2,
});`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                <code>formatNumber</code> UK screen NumberDisplay · editor same asformatOption use.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Giá trị nhập</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <nts-number-editor v-model="amount"/>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Xem trước định dạng</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Option</th>
                                <th>Result</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr>
                                <td><code>Number_Separated</code> (digit grouping + Decimal)</td>
                                <td><strong>{{ fmtSeparated }}</strong></td>
                            </tr>
                            <tr>
                                <td><code>decimallength: 0</code></td>
                                <td><strong>{{ fmtPlain }}</strong></td>
                            </tr>
                            <tr>
                                <td>Decimal <code>.</code> separator</td>
                                <td><strong>{{ fmtCurrency }}</strong></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <label class="catalog-ts-api-field">
                    <span class="catalog-i18n-field__label">grouplength</span>
                    <input v-model="groupLen" class="demo-input" maxlength="1" type="text"/>
                </label>
                <label class="catalog-ts-api-field">
                    <span class="catalog-i18n-field__label">decimallength</span>
                    <input v-model="decLen" class="demo-input" maxlength="1" type="text"/>
                </label>
            </div>
        </template>
    </CatalogPageLayout>
</template>
