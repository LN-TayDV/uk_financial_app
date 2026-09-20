<script lang="ts" setup>
/** sample/utilities/i18n/index.xhtml — v-i18n / i18n API */
import {computed, ref} from 'vue';
import {getMessage, i18n, resolveI18nKey} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'UtilI18nCatalogPage'});

const paramCount = ref('3');
const sampleMessageParam = ref('Mã nhân viên');

const titleText = computed(() => resolveI18nKey('Com_Save'));
const saveLabel = computed(() => resolveI18nKey("i18n('Com_Save')"));

const vueUsage = `import { i18n, getMessage, resolveI18nKey, useI18nText } from 'nts.uk.vue.web';
import { loadI18nResources } from 'nts.uk.vue.web';

await loadI18nResources();

<!-- Directives -->
<span v-i18n="'Com_Save'">Com_Save</span>
<span data-i18n-type="message" v-i18n="{ key: 'MsgB_1', params: ['Employee code'] }" />

<!-- component prop (resolved by useI18nText) -->
<nts-form-label text="i18n('Com_Save')" />

const label = useI18nText(() => 'Com_Save');
const text = i18n('Com_Save');
const msg = getMessage('MsgB_1', ['Employee code']);`;

const resultRows = computed(() => [
    {label: 'resolveI18nKey Com_Save', value: resolveI18nKey('Com_Save')},
    {label: "resolveI18nKey i18n('Com_Save')", value: resolveI18nKey("i18n('Com_Save')")},
    {label: 'i18n(Com_Save)', value: i18n('Com_Save')},
    {label: 'getMessage(MsgB_1)', value: getMessage('MsgB_1', [sampleMessageParam.value])},
    {label: 'titleText', value: titleText.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Util I18n</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint catalog-i18n-lead">
                            Text màn lưu trong <code>window.names</code>; message trong <code>window.messages</code>.
                            Key resolve từ resource BE tải bởi <code>loadI18nResources()</code>.
                        </p>

                        <div class="catalog-i18n-gallery">
                            <article class="catalog-i18n-card">
                                <header class="catalog-i18n-card__head">
                                    <h3 class="catalog-i18n-card__title">v-i18n Directives</h3>
                                    <span class="catalog-i18n-card__desc">textContent phần tử từ key thay thế</span>
                                </header>
                                <div class="catalog-i18n-card__body">
                                    <table class="catalog-table catalog-i18n-table">
                                        <thead>
                                        <tr>
                                            <th>key (đầu vào)</th>
                                            <th>Hiển thị (đầu ra)</th>
                                        </tr>
                                        </thead>
                                        <tbody>
                                        <tr>
                                            <td><code>Com_Save</code></td>
                                            <td><span v-i18n="'Com_Save'" class="catalog-i18n-output">Com_Save</span>
                                            </td>
                                        </tr>
                                        <tr>
                                            <td><code>Com_Delete</code></td>
                                            <td><span v-i18n="'Com_Delete'"
                                                      class="catalog-i18n-output">Com_Delete</span></td>
                                        </tr>
                                        <tr>
                                            <td><code>Com_Cancel</code></td>
                                            <td><span v-i18n="'Com_Cancel'"
                                                      class="catalog-i18n-output">Com_Cancel</span></td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </article>

                            <article class="catalog-i18n-card">
                                <header class="catalog-i18n-card__head">
                                    <h3 class="catalog-i18n-card__title">message + tham số</h3>
                                    <span
                                        class="catalog-i18n-card__desc">data-i18n-type="message" — từ điển messages</span>
                                </header>
                                <div class="catalog-i18n-card__body catalog-i18n-card__body--stack">
                                    <div class="catalog-i18n-field">
                                        <span class="catalog-i18n-field__label">MsgB_1</span>
                                        <span
                                            v-i18n="{ key: 'MsgB_1', params: [sampleMessageParam] }"
                                            class="catalog-i18n-output"
                                            data-i18n-type="message"
                                        >MsgB_1</span>
                                    </div>
                                    <div class="catalog-i18n-field">
                                        <span class="catalog-i18n-field__label">MsgB_1 ({0})</span>
                                        <span
                                            v-i18n="{ key: 'MsgB_1', params: [paramCount] }"
                                            class="catalog-i18n-output"
                                            data-i18n-type="message"
                                        >MsgB_1</span>
                                    </div>
                                    <p class="catalog-i18n-card__hint">
                                        Số tham số: <code>{{ paramCount }}</code> — cập nhật khi đổi tùy chọn
                                    </p>
                                </div>
                            </article>

                            <article class="catalog-i18n-card">
                                <header class="catalog-i18n-card__head">
                                    <h3 class="catalog-i18n-card__title">Prop component</h3>
                                    <span
                                        class="catalog-i18n-card__desc">nts-form-label — prop useI18nText resolve</span>
                                </header>
                                <div class="catalog-i18n-card__body catalog-i18n-card__body--stack">
                                    <div class="catalog-i18n-field">
                                        <nts-form-label text="Com_Save"/>
                                        <nts-text-editor :constraint="{ max: 40 }" :model-value="titleText"
                                                         readonly/>
                                    </div>
                                    <div class="catalog-i18n-field">
                                        <nts-form-label text="i18n('Com_Save')"/>
                                        <button class="demo-btn proceed" type="button">{{ saveLabel }}</button>
                                    </div>
                                </div>
                            </article>

                            <article class="catalog-i18n-card">
                                <header class="catalog-i18n-card__head">
                                    <h3 class="catalog-i18n-card__title">API script</h3>
                                    <span
                                        class="catalog-i18n-card__desc">Ngoài template · computed từ cùng từ điển</span>
                                </header>
                                <div class="catalog-i18n-card__body">
                                    <table class="catalog-table catalog-i18n-table">
                                        <tbody>
                                        <tr>
                                            <th scope="row">resolveI18nKey</th>
                                            <td><code>Com_Save</code> → <strong>{{ titleText }}</strong></td>
                                        </tr>
                                        <tr>
                                            <th scope="row">i18n()</th>
                                            <td><code>Com_Save</code> → <strong>{{ saveLabel }}</strong></td>
                                        </tr>
                                        <tr>
                                            <th scope="row">getMessage()</th>
                                            <td>
                                                <code>MsgB_1, [{{ sampleMessageParam }}]</code>
                                                → <strong>{{ getMessage('MsgB_1', [sampleMessageParam]) }}</strong>
                                            </td>
                                        </tr>
                                        </tbody>
                                    </table>
                                </div>
                            </article>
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
                <label class="catalog-i18n-option">
                    <span>MsgB_1 {0}</span>
                    <input v-model="sampleMessageParam" class="demo-input catalog-i18n-param-input" maxlength="40"
                           type="text"/>
                </label>
                <label class="catalog-i18n-option">
                    <span>MsgB_1 alt {0}</span>
                    <input v-model="paramCount" class="demo-input catalog-i18n-param-input" maxlength="4" type="text"/>
                </label>
            </div>
        </template>

        <template #note>
            <b>Production:</b>
            khi khởi động màn gọi <code>loadI18nResources()</code>
            tải <code>/{app}/webapi/i18n/resources/screen</code>,
            inject <code>window.names</code> / <code>window.messages</code>.
            Định dạng key: <code>#[ScreenCode]</code> (tiêu đề màn) và <code>Com_*</code> (nút dùng chung).
        </template>
    </CatalogPageLayout>
</template>
