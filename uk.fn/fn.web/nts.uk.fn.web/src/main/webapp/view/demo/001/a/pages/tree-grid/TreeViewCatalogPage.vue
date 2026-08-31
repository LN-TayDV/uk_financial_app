<script lang="ts" setup>
/** nts-tree-view standalone demo */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

import {
    buildDemoOrgTree,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'TreeViewCatalogPage'});

const treeSel = ref('ORG1-01');
const enableTooltip = ref(true);
const treeData = buildDemoOrgTree(18, 10, true);

const vueUsage = `<nts-tree-view
  v-model="treeSel"
  :data-source="treeData"
  primary-key="code"
  primary-text="name"
  child-data-key="children"
  :rows="10"
  :initial-expand-depth="1"
  :width="500"
  :length="28"
  :enable-tooltip="true"
/>`;

const resultRows = computed(() => [
    {label: 'treeSel', value: String(treeSel.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tree View</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="catalog-ts-api-lead"><code>nts-tree-view</code> — mở rộng ORG1 · hover tên node dài.
                            {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}</p>
                        <nts-tree-view
                            v-model="treeSel"
                            :data-source="treeData"
                            :enable-tooltip="enableTooltip"
                            :initial-expand-depth="1"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            child-data-key="children"
                            primary-key="code"
                            primary-text="name"
                        />
                        <code>selected: {{ treeSel }}</code>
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
