<script lang="ts" setup>
/** sample/component/searchbox/searchbox-igGrid.xhtml based on */
import {ref} from 'vue';
import {
    buildDemoCodeNameRows,
    DEMO_TOOLTIP_GRID_COLUMNS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'SearchboxIggridCatalogPage'});

const selected = ref('002');
const rows = buildDemoCodeNameRows(12, false, true);
const log = ref('—');
</script>

<template>
    <div class="catalog-page-body">
        <h2>SearchBox (igGrid)</h2>
        <p class="hint"><code>mode="igGrid"</code> — {{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}</p>

        <nts-search-box
            :fields="['code', 'name']"
            :items="rows"
            com-id="catalog-search-iggrid"
            mode="igGrid"
            placeholder="Mã · Tên (Enter / tìm)"
            search-mode="highlight"
            target-key="code"
        />
        <nts-grid-list
            id="catalog-search-iggrid"
            v-model="selected"
            :columns="[...DEMO_TOOLTIP_GRID_COLUMNS]"
            :data-source="rows"
            :rows="5"
            primary-key="code"
        />
        <code>selected: {{ selected }} / {{ log }}</code>
    </div>
</template>
