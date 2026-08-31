<script lang="ts" setup>
/** TS API — time / validation / errors */
import {computed} from 'vue';
import {useDemoCatalogState} from '@view/demo/001/a/catalog/bootstrap/catalog-state';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'TsApiCatalogPage'});

const state = useDemoCatalogState();
const {
    tsDateVal,
    parseDemo,
    tsStringVal,
    tsDeptVal,
    errorFieldVal,
    validateLog,
    errorVm,
    runStringValidate,
    runDeptValidate,
    addDemoFieldError,
    clearDemoErrors,
    formatDate,
} = state;

const stringEditorRef = state.stringEditorRef;
const deptEditorRef = state.deptEditorRef;
const errorEditorRef = state.errorEditorRef;

const vueUsage = `import { parseMoment, formatDate, errors } from 'nts.uk.vue.web';

const r = parseMoment('2026/06/04', 'date');
formatDate(new Date(), 'yyyy/MM/dd');

<nts-text-editor
 v-model="code"
 name="Field name"
 constraint="BusinessCode"
 required
/>

errors.add({ errorCode: 'DEMO', message: '...', $control: inputEl });`;

const resultRows = computed(() => [
    {
        label: 'parseMoment',
        value: parseDemo.value.ok ? `OK → ${parseDemo.value.text}` : `NG → ${parseDemo.value.text}`,
    },
    {label: 'formatDate', value: formatDate(new Date(), 'yyyy/MM/dd')},
    {label: 'validate', value: validateLog.value || '—'},
    {label: 'errors', value: `${errorVm.errors.value.length} items`},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                UK editor DOM + validation / time / errors API (Vue implementation)
            </p>

            <div class="catalog-ts-api-gallery">
                <article id="util-time" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">parseMoment / formatDate</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="Ngày"/>
                            <nts-date-picker v-model="tsDateVal" :error="!parseDemo.ok"/>
                        </div>
                        <code class="catalog-ts-api-code">
                            {{ parseDemo.ok ? 'OK' : 'NG' }}: {{ parseDemo.text }}
                        </code>
                        <code class="catalog-ts-api-code">
                            formatDate: {{ formatDate(new Date(), 'yyyy/MM/dd') }}
                        </code>
                    </div>
                </article>

                <article id="util-moment" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tương đương Moment (parseMoment)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="catalog-ts-api-card__hint">
                            <code>util-time</code> same as API — date-string parse result above; verify.
                        </p>
                    </div>
                </article>

                <article id="util-common" class="catalog-ts-api-card demo-anchor">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">StringValidator / DepartmentCodeValidator</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="BusinessCode"/>
                            <nts-text-editor
                                ref="stringEditorRef"
                                v-model="tsStringVal"
                                constraint="BusinessCode"
                                name="Field name"
                                required
                            />
                        </div>
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="DepartmentCode"/>
                            <nts-text-editor
                                ref="deptEditorRef"
                                v-model="tsDeptVal"
                                constraint="DepartmentCode"
                                name="Department"
                                required
                            />
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="runStringValidate">String</button>
                            <button class="demo-btn" type="button" @click="runDeptValidate">Department</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ validateLog || 'blur / Button Validation' }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">nts.uk.ui.errors</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <div class="catalog-ts-api-field">
                            <nts-form-label text="SampleField"/>
                            <nts-text-editor
                                ref="errorEditorRef"
                                v-model="errorFieldVal"
                                constraint="BusinessCode"
                                name="Field name"
                            />
                        </div>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="addDemoFieldError">errors.add</button>
                            <button class="demo-btn" type="button" @click="clearDemoErrors">clearAll</button>
                        </div>
                        <code class="catalog-ts-api-code">itemscount: {{ errorVm.errors.value.length }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
