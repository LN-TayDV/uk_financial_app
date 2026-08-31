<script lang="ts" setup>
/** sample/component/searchbox/searchbox.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

import {
    buildDemoCodeNameRows,
    buildDemoOrgTree,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_SEARCH_TREE_WIDTH,
    DEMO_TOOLTIP_LEAD,
    DEMO_TOOLTIP_LIST_COLUMNS,
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'SearchboxTreeCatalogPage'});

const enable = ref(true);

const treeSel = ref('ORG1-01');
const treeMultiSel = ref<string[]>(['ORG1-01', 'ORG2-01']);
const listSel = ref<string[]>(['001']);

const treeData = buildDemoOrgTree(18, 10, true);
const listItems = buildDemoCodeNameRows(24, false, true);

const vueUsage = `<!-- Tree highlight — Tree / ListBox の width で SearchBox も同幅に同期（com-id） -->
<nts-search-box
  com-id="tree-host"
  target-key="code"
  mode="igTree"
  :fields="['code', 'name']"
  search-mode="highlight"
  placeholder="Mã tổ chức · tên"
/>
<nts-tree-view
  id="tree-host"
  v-model="sel"
  :data-source="tree"
  primary-key="code"
  primary-text="name"
  child-data-key="children"
  :width="${DEMO_SEARCH_TREE_WIDTH}"
  :length="28"
  :rows="10"
/>

<!-- Multi-select -->
<nts-search-box com-id="tree-multi" mode="igTree" :fields="['code', 'name']" search-mode="highlight" />
<nts-tree-view id="tree-multi" v-model="codes" multiple :data-source="tree" :width="${DEMO_SEARCH_TREE_WIDTH}" :length="28" />

<!-- listbox + filter -->
<nts-search-box
  com-id="list-host"
  mode="listbox"
  search-mode="filter"
  target-key="code"
  :fields="['code', 'name']"
  :items="rows"
/>
<nts-list-box id="list-host" v-model="codes" multiple :options="rows" :width="${DEMO_SEARCH_TREE_WIDTH}" />`;

const resultRows = computed(() => [
    {label: 'treeSel', value: String(treeSel.value)},
    {label: 'treeMultiSel', value: treeMultiSel.value.join(', ') || '—'},
    {label: 'listSel', value: listSel.value.join(', ') || '—'},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="catalog-ts-api-lead">
                <code>nts-search-box</code> + <code>nts-tree-view</code> / <code>nts-list-box</code> — highlight ·
                multi-select · listbox filter.
                Target có <code>:width</code> ({{ DEMO_SEARCH_TREE_WIDTH }}px) thì SearchBox đồng bộ cùng chiều rộng.
                {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}
            </p>

            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Cây — highlight</h3>
                        <span class="catalog-i18n-card__desc">mode: igTree — chọn đơn · width {{
                                DEMO_SEARCH_TREE_WIDTH
                            }}px</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-search-box
                            :enable="enable"
                            :fields="['code', 'name']"
                            com-id="catalog-search-tree"
                            mode="igTree"
                            placeholder="Mã tổ chức · tên"
                            search-mode="highlight"
                            target-key="code"
                        />
                        <nts-tree-view
                            id="catalog-search-tree"
                            v-model="treeSel"
                            :data-source="treeData"
                            :enable="enable"
                            :initial-expand-depth="1"
                            :length="28"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :width="DEMO_SEARCH_TREE_WIDTH"
                            child-data-key="children"
                            primary-key="code"
                            primary-text="name"
                        />
                        <code class="catalog-ts-api-code">selected: {{ treeSel }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Cây — chọn đa</h3>
                        <span class="catalog-i18n-card__desc">width {{ DEMO_SEARCH_TREE_WIDTH }}px</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-search-box
                            :enable="enable"
                            :fields="['code', 'name']"
                            com-id="catalog-search-tree-multi"
                            mode="igTree"
                            placeholder="Cây chọn đa"
                            search-mode="highlight"
                            target-key="code"
                        />
                        <nts-tree-view
                            id="catalog-search-tree-multi"
                            v-model="treeMultiSel"
                            :data-source="treeData"
                            :enable="enable"
                            :initial-expand-depth="1"
                            :length="28"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :width="DEMO_SEARCH_TREE_WIDTH"
                            child-data-key="children"
                            multiple
                            primary-key="code"
                            primary-text="name"
                        />
                        <code class="catalog-ts-api-code">selected: {{ treeMultiSel.join(', ') || '—' }}</code>
                    </div>
                </article>

                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Listbox — lọc</h3>
                        <span class="catalog-i18n-card__desc">mode: listbox — filter · width {{
                                DEMO_SEARCH_TREE_WIDTH
                            }}px</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <nts-search-box
                            :enable="enable"
                            :fields="['code', 'name', 'description']"
                            :items="listItems"
                            com-id="catalog-search-listbox"
                            mode="listbox"
                            placeholder="Lọc theo mã · tên"
                            search-mode="filter"
                            target-key="code"
                        />
                        <nts-list-box
                            id="catalog-search-listbox"
                            v-model="listSel"
                            :columns="[...DEMO_TOOLTIP_LIST_COLUMNS]"
                            :enable="enable"
                            :options="listItems"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :width="DEMO_SEARCH_TREE_WIDTH"
                            multiple
                            primary-key="code"
                            primary-text="name"
                        />
                        <code class="catalog-ts-api-code">selected: {{ listSel.join(', ') || '—' }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #options>
            <div class="catalog-options-grid">
                <nts-checkbox v-model="enable" text="Bật (enable)"/>
            </div>
        </template>
    </CatalogPageLayout>
</template>
