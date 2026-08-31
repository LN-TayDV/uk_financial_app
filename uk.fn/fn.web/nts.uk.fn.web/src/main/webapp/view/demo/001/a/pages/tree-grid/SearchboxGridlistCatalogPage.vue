<script lang="ts" setup>
/** sample/component/searchbox/searchbox-gridlist.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

import {
    buildDemoCodeNameRows,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_GRIDLIST_WIDTH_FILL_LEAD,
    DEMO_SEARCH_TREE_WIDTH,
    DEMO_TOOLTIP_GRID_COLUMNS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'SearchboxGridlistCatalogPage'});

const selected = ref('001');
const rows = buildDemoCodeNameRows(24, false, true);
const searchRef = ref<any>(null);
const log = ref('—');

const vueUsage = `<nts-grid-list
  id="my-grid"
  v-model="selected"
  :data-source="rows"
  primary-key="code"
  :columns="[
    { key: 'code', headerText: 'Code', width: 72 },
    { key: 'name', headerText: 'Name', width: 216 },
  ]"
  :width="${DEMO_SEARCH_TREE_WIDTH}"
  :rows="${DEMO_GRID_VISIBLE_ROWS}"
/>
<!-- Code 72px; Name fills remaining shell width -->

<nts-search-box
  v-model="keyword"
  com-id="my-grid"
  target-key="code"
  :fields="['code', 'name']"
  :items="rows"
  search-mode="highlight"
  mode="listbox"
  placeholder="Mã · tên"
/>`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value ?? '—')},
    {label: 'searchRef', value: String(searchRef.value ?? '—')},
    {label: 'log', value: String(log.value ?? '—')},
]);

</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Searchbox Gridlist</h3>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">{{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}</p>
                        <p class="hint" v-html="DEMO_GRIDLIST_WIDTH_FILL_LEAD"/>
                        <nts-search-box
                            ref="searchRef"
                            :fields="['code', 'name']"
                            :items="rows"
                            com-id="catalog-search-gridlist"
                            mode="listbox"
                            placeholder="Mã · tên"
                            search-mode="highlight"
                            target-key="code"
                        />
                        <nts-grid-list
                            id="catalog-search-gridlist"
                            v-model="selected"
                            :columns="[...DEMO_TOOLTIP_GRID_COLUMNS]"
                            :data-source="rows"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :width="DEMO_SEARCH_TREE_WIDTH"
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
