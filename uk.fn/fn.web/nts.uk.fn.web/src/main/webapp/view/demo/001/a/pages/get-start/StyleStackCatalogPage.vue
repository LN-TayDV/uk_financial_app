<script lang="ts" setup>
/** style-stack — L0–L4 / uk-app theme guide */
import {computed} from 'vue';
import {STYLE_BUNDLE_ORDER, STYLE_LAYERS, STYLE_RUNTIME_ORDER} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'StyleStackCatalogPage'});

const vueUsage = `// Customer theme: common/vue-ui/src/vue/style/theme/_uk-app-tokens.scss
// Validation: cd common && npm run verify:style-stack`;

const layerRows = computed(() =>
    STYLE_LAYERS.map((layer) => ({
        id: layer.id,
        owner: layer.owner,
        sources: layer.sources.join(', '),
    })),
);

const resultRows = computed(() => [
    {label: 'bundlePhases', value: STYLE_BUNDLE_ORDER.join(' → ')},
    {label: 'runtimePhases', value: STYLE_RUNTIME_ORDER.join(' → ')},
    {label: 'layerCount', value: String(STYLE_LAYERS.length)},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Style Stack (L0〜L4)</h3>
                        <span class="catalog-i18n-card__desc">vue-ui — thứ tự cascade common.bundle</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-article">
                        <p>
                            Định nghĩa tại
                            <code>common/vue-ui/src/vue/style/style-stack.ts</code>.
                            Xem thêm
                            <code>uk.vue/.../docs/flowcharts/xem-luu-do.html#m28</code>
                            và <code>vue-ui/src/vue/style/style-stack.ts</code>.
                        </p>
                        <table class="catalog-table">
                            <thead>
                            <tr>
                                <th>Lớp</th>
                                <th>Owner</th>
                                <th>Nguồn</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in layerRows" :key="row.id">
                                <td><code>{{ row.id }}</code></td>
                                <td>{{ row.owner }}</td>
                                <td class="hint">{{ row.sources }}</td>
                            </tr>
                            </tbody>
                        </table>
                        <h4>Xem trước uk-app</h4>
                        <div class="uk-app-canvas" style="padding: 1rem; border-radius: 8px">
                            <app-page-layout subtitle="--uk-app-canvas-bg (token L2)" title="Màu canvas">
                                <article class="uk-app-panel">
                                    Nền panel <code>--uk-app-panel-bg</code>
                                </article>
                            </app-page-layout>
                        </div>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
