<script lang="ts" setup>
/**
 * BE PrimitiveValue ↔ FE constraint — flow + mini demo
 */
import {computed, ref} from 'vue';
import {getConstraintFromContext} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {catalogScreenUrl} from '@view/demo/001/a/catalog/shared/catalog-routing';

defineOptions({name: 'PrimitiveConstraintCatalogPage'});

const demoRetirementAge = ref<number | null>(null);
const demoDept = ref('');

const ffr001Url = catalogScreenUrl('FFR001_A');

const flowSteps = [
    {n: '1', title: 'Java PrimitiveValue', desc: '@IntegerRange, @Msg — class FQCN trên domain'},
    {n: '2', title: 'defineConstraints', desc: 'Map SimpleName → FQCN (chỉ string, không object inline)'},
    {n: '3', title: '@Bean({ constraints })', desc: 'Đăng ký trên màn — mount tự apply'},
    {n: '4', title: 'applyConstraints', desc: 'POST /constraint/getlist → view-context'},
    {n: '5', title: 'Template', desc: 'constraint="RetirementAge" — tên SimpleName, không vm.cst'},
];

const mermaidFlow = `sequenceDiagram
    participant VM as *.vm.ts
    participant Bean as @Bean
    participant Mount as mountScreenView
    participant API as POST constraint/getlist
    participant Ctx as view-context
    participant Vue as index.vue

    VM->>Bean: defineConstraints (SimpleName → FQCN)
    Mount->>API: applyConstraints — FQCN list
    API-->>Mount: min max messageId
    Mount->>Ctx: merge BE DTO
    Mount->>VM: init()
    Vue->>Ctx: constraint="RetirementAge" → getConstraint`;

const vmTsSnippet = [
    "import { Bean, defineConstraints, ScreenModel } from '@common/screen';",
    "import { ref } from 'vue';",
    '',
    'export const FFR001_CONSTRAINTS = defineConstraints({',
    "    RetirementAge: 'application.domain.primitive.RetirementAge',",
    "    Year: 'nts.arc.time.calendar.Year',",
    '});',
    '',
    '@Bean({',
    "    screenId: 'FFR001_A',",
    "    path: 'ffr/001/a',",
    '    constraints: FFR001_CONSTRAINTS,',
    '})',
    'export class Ffr001A extends ScreenModel {',
    '    readonly retirementAge = ref<number | null>(null);',
    '    init(): void {}',
    '    mount(): void {}',
    '    destroy(): void {}',
    '}',
].join('\n');

const vueSnippet = [
    '<script setup lang="ts">',
    "const vm = getModel('FFR001_A');",
    '</' + 'script>',
    '',
    '<template>',
    '  <nts-form-label text="Tuổi nghỉ hưu" constraint="RetirementAge"/>',
    '  <nts-number-editor',
    '      v-model="vm.retirementAge"',
    '      name="Tuổi nghỉ hưu"',
    '      constraint="RetirementAge"',
    '  />',
    '</template>',
].join('\n');

const demoRetirementRule = computed(() => {
    const c = getConstraintFromContext('RetirementAge');
    return c ? `min=${c.min} max=${c.max}` : '(chưa load)';
});

const resultRows = computed(() => [
    {label: 'RetirementAge rule', value: demoRetirementRule.value},
    {label: 'constraint DepartmentCode', value: 'DepartmentCode'},
    {label: 'FFR001 demo', value: ffr001Url},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vmTsSnippet">
        <template #demo>
            <p class="catalog-ts-api-lead">
                Đồng bộ rule validate Java <strong>PrimitiveValue</strong> sang FE.
                Khai báo một lần trong <code>*.vm.ts</code>, template dùng
                <code>constraint="RetirementAge"</code> (SimpleName) và <code>v-model="vm.field"</code>.
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card catalog-ts-api-card--wide">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Luồng (flow)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <ol class="catalog-flow-steps">
                            <li v-for="step in flowSteps" :key="step.n">
                                <strong>{{ step.n }}. {{ step.title }}</strong>
                                — {{ step.desc }}
                            </li>
                        </ol>
                        <pre class="catalog-code-block catalog-mermaid-block">{{ mermaidFlow }}</pre>
                        <p class="catalog-hint">
                            Copy Mermaid vào
                            <a href="https://mermaid.live" rel="noopener" target="_blank">mermaid.live</a>
                            để xem sequence diagram.
                        </p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Demo nhỏ (constraint catalog)</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="catalog-hint">
                            Demo dùng primitive domain (<code>RetirementAge</code>, <code>DepartmentCode</code>)
                            qua <code>defineConstraints</code> + <code>applyConstraints</code>.
                            Catalog-only (<code>DemoQty</code>, <code>BusinessCode</code>, …) dùng
                            <code>writeConstraints</code> nội bộ bootstrap — không dùng trên màn production.
                        </p>
                        <nts-form-label constraint="RetirementAge" text="Tuổi nghỉ hưu"/>
                        <nts-number-editor
                            v-model="demoRetirementAge"
                            constraint="RetirementAge"
                            name="Tuổi nghỉ hưu"
                        />
                        <nts-form-label constraint="DepartmentCode" text="Mã bộ phận"/>
                        <nts-text-editor
                            v-model="demoDept"
                            constraint="DepartmentCode"
                            name="Mã bộ phận"
                        />
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Demo màn hình FFR 001</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p>
                            Màn hình đầy đủ: load BE, <code>constraint="…"</code> trên control
                            (<code>RetirementAge</code>, <code>Year</code>, …).
                        </p>
                        <p class="catalog-demo-actions">
                            <a
                                :href="ffr001Url"
                                class="demo-btn proceed"
                                rel="noopener"
                                target="_blank"
                            >Mở FFR 001 — A</a>
                        </p>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">index.vue</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <pre class="catalog-code-block">{{ vueSnippet }}</pre>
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
.catalog-flow-steps {
    margin: 0 0 1rem;
    padding-left: 1.25rem;
    line-height: 1.6;
}

.catalog-mermaid-block {
    font-size: 0.75rem;
    max-height: 280px;
    overflow: auto;
}

.catalog-ts-api-card--wide {
    grid-column: 1 / -1;
}
</style>
