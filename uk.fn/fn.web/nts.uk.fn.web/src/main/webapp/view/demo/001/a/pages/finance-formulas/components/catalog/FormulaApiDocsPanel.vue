<script lang="ts" setup>
import {
    FORMULA_API_ENDPOINTS,
    FORMULA_MODULE_BLOCKS,
} from '@view/demo/001/a/pages/finance-formulas/data/finance-formula-catalog-data';
import type {FormulaCatalogInfo} from '@view/demo/001/a/pages/finance-formulas/utils/finance-formula-api';

defineOptions({name: 'FormulaApiDocsPanel'});

defineProps<{
    catalogInfo: FormulaCatalogInfo | null;
    sampleApiUrl: string;
    loading?: boolean;
}>();

defineEmits<{
    loadCatalog: [];
}>();
</script>

<template>
    <article class="catalog-ts-api-card fin-calc__scenario-card">
        <header class="catalog-ts-api-card__head">
            <h3 class="catalog-ts-api-card__title">Catalog &amp; API : Danh mục &amp; API</h3>
            <span class="catalog-i18n-card__desc">Bản đồ module · REST endpoints</span>
        </header>
        <div class="catalog-ts-api-card__body fin-calc__scenario-body">
            <div class="fin-calc__actions">
                <button :disabled="loading" class="demo-btn proceed" type="button" @click="$emit('loadCatalog')">
                    Tải catalog (POST)
                </button>
                <code class="fin-calc__detail-meta">{{ sampleApiUrl }}</code>
            </div>
            <p v-if="catalogInfo" class="fin-calc__lead">
                Danh mục: <strong>#{{ catalogInfo.minFormula }}–#{{ catalogInfo.maxFormula }}</strong>
                — {{ catalogInfo.conventions }}
            </p>

            <h4 class="fin-calc__pane-title">Bản đồ module (Java)</h4>
            <div class="fin-calc__table-wrap">
                <table class="catalog-table">
                    <thead>
                    <tr>
                        <th>Module</th>
                        <th>Phạm vi</th>
                        <th>Class</th>
                        <th>Mô tả</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="row in FORMULA_MODULE_BLOCKS" :key="row.module">
                        <td>{{ row.module }}</td>
                        <td><code>{{ row.range }}</code></td>
                        <td><code>{{ row.javaClass }}</code></td>
                        <td>{{ row.descriptionVi }}</td>
                    </tr>
                    </tbody>
                </table>
            </div>

            <h4 class="fin-calc__pane-title">REST endpoints (WS)</h4>
            <div class="fin-calc__table-wrap">
                <table class="catalog-table">
                    <thead>
                    <tr>
                        <th>Method</th>
                        <th>Path</th>
                        <th>Body</th>
                        <th>Công thức / mục đích</th>
                    </tr>
                    </thead>
                    <tbody>
                    <tr v-for="ep in FORMULA_API_ENDPOINTS" :key="ep.id">
                        <td>{{ ep.method }}</td>
                        <td><code>{{ ep.path }}</code></td>
                        <td><code>{{ ep.bodyHint }}</code></td>
                        <td>{{ ep.formulasVi }}</td>
                    </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </article>
</template>
