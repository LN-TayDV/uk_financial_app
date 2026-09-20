<script lang="ts" setup>
/** sample/component/treedraganddrop/tree.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

import {
    buildDemoOrgTree,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'TreeDndCatalogPage'});

const selected = ref('ORG1-01');
const treeData = buildDemoOrgTree(18, 10, true);

const vueUsage = `<nts-tree-dnd
 v-model="selected"
 :rows="${DEMO_GRID_VISIBLE_ROWS}"
/>`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Tree Dnd</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">Kéo thả — mở rộng ORG1 · hover tên dài.
                            {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}</p>
                        <nts-tree-drag-drop
                            v-model="selected"
                            :data-source="treeData"
                            :initial-expand-depth="1"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            child-data-key="children"
                            options-text="name"
                            primary-key="code"
                        />
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>
    </CatalogPageLayout>
</template>
