<script lang="ts" setup>
/** sample/component/treegrid/treegrid.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

import {
    buildDemoOrgTree,
    buildDemoOrgTreeWithCheckbox,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'TreegridCatalogPage'});

const treeData = buildDemoOrgTree(18, 10, true);

const selected = ref('ORG1');
const checkboxData = ref(buildDemoOrgTreeWithCheckbox(18, 10, true));
const checkboxSel = ref('ORG1');
const enableTooltip = ref(true);

const treeCols = [
    {key: 'name', header: 'Organization name', length: 14},
];

const checkboxCols = [
    {key: 'name', header: 'Organization name', length: 14},
    {key: 'selected', header: 'select', formatType: 'checkbox', parentCompute: true},
];

const vueUsage = `<nts-tree-grid-view
 v-model="selected"
 :columns="[{ key: 'name', header: 'Organization name', length: 18 }]"
 :rows="${DEMO_GRID_VISIBLE_ROWS}"
/>`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value ?? '—')},
    {label: 'checkboxData', value: String(checkboxData.value ?? '—')},
    {label: 'checkboxSel', value: String(checkboxSel.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tree grid</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">Mẫu org-master — mở rộng ORG1 · hover tên dài (ORG1 / ORG1-2).
                            {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}</p>
                        <nts-tree-grid-view
                            v-model="selected"
                            :columns="treeCols"
                            :data-source="treeData"
                            :enable-tooltip="enableTooltip"
                            :initial-expand-depth="1"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            child-data-key="children"
                            primary-key="code"
                        />
                        <code>selected: {{ selected }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">formatColumns checkbox</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint"><code>formatType: 'checkbox'</code> + <code>parentCompute</code> — liên kết
                            cha-con</p>
                        <nts-tree-grid-view
                            v-model="checkboxSel"
                            :columns="checkboxCols"
                            :data-source="checkboxData"
                            :enable-tooltip="enableTooltip"
                            :initial-expand-depth="1"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            child-data-key="children"
                            primary-key="code"
                        />
                        <code>selected: {{ checkboxSel }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="enableTooltip" text="Tooltip ô (enableTooltip)"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
