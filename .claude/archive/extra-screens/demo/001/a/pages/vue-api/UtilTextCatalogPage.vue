<script lang="ts" setup>
/** sample/utilities/textulitility/text.xhtml — text/ TS API */
import {computed, ref} from 'vue';
import {countHalf, padLeft, padRight, replaceAll} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UtilTextCatalogPage'});

const input = ref('ＡＢＣ123');
const padChar = ref('0');
const padLen = ref(6);

const halfCount = computed(() => countHalf(input.value));
const leftPadded = computed(() => padLeft(input.value.slice(0, 8), padChar.value, Number(padLen.value) || 0));
const rightPadded = computed(() => padRight(input.value.slice(0, 8), padChar.value, Number(padLen.value) || 0));
const noComma = computed(() => replaceAll(input.value, ',', ''));

const samples = [
    {text: 'abc', half: countHalf('abc')},
    {text: 'ＡＢ', half: countHalf('ＡＢ')},
    {text: 'ｱｲ', half: countHalf('ｱｲ')},
    {text: 'ＡＢ', half: countHalf('ＡＢ')},
];

const resultRows = computed(() => [
    {label: 'countHalf', value: String(halfCount.value)},
    {label: 'padLeft', value: leftPadded.value},
    {label: 'padRight', value: rightPadded.value},
    {label: 'replaceAll(,)', value: noComma.value},
]);

const vueUsage = `import { countHalf, padLeft, padRight, replaceAll } from 'nts.uk.vue.web';

countHalf('ＡＢ'); // 4 (full-width=2)
padLeft('42', '0', 5); // '00042'
padRight('x', '-', 4); // 'x---'
replaceAll('a,b', ',', '');`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                Full-width/half-width count (<code>countHalf</code>) is used for validation and tối đa checks.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">countHalf — đếm độ rộng ký tự</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Chuỗi nhập"/>
                            <nts-text-editor v-model="input" :constraint="{ max: 40 }"/>
                        </div>
                        <code class="catalog-ts-api-code">countHalf('{{ input }}') = {{ halfCount }}</code>
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>e.g.</th>
                                <th>countHalf</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in samples" :key="row.text">
                                <td><code>{{ row.text }}</code></td>
                                <td><strong>{{ row.half }}</strong></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">padLeft / padRight</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-options-grid">
                            <label class="catalog-ts-api-field">
                                <span class="catalog-i18n-field__label">Pad character</span>
                                <input v-model="padChar" class="demo-input" maxlength="1" type="text"/>
                            </label>
                            <label class="catalog-ts-api-field">
                                <span class="catalog-i18n-field__label">Digit count</span>
                                <input v-model="padLen" class="demo-input" maxlength="2" type="text"/>
                            </label>
                        </div>
                        <code class="catalog-ts-api-code">padLeft → 「{{ leftPadded }}」</code>
                        <code class="catalog-ts-api-code">padRight → 「{{ rightPadded }}」</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">replaceAll</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <code class="catalog-ts-api-code">
                            replaceAll('{{ input }}', ',', '') → {{ noComma }}
                        </code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
