<script lang="ts" setup>
/** sample/component/swaplist/swaplist.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

import {
    buildDemoDeptRows,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_TOOLTIP_GRID_COLUMNS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'SwaplistCatalogPage'});

const selected = ref([{code: 'E01', name: 'Department A'}]);
const allRows = buildDemoDeptRows(24, true);
const enableTooltip = ref(true);

const vueUsage = `<nts-swap-list
 v-model="selected"
 :rows="${DEMO_GRID_VISIBLE_ROWS}"
 primary-key="code"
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
                        <h3 class="catalog-ts-api-card__title">Swaplist</h3>
                    </header>
                    <div class="catalog-ts-api-card__body">
                        <p class="hint">{{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}</p>
                        <nts-swap-list
                            id="catalog-swap-list"
                            v-model="selected"
                            :columns="[...DEMO_TOOLTIP_GRID_COLUMNS]"
                            :data-source="allRows"
                            :enable-tooltip="enableTooltip"
                            :rows="DEMO_GRID_VISIBLE_ROWS"
                            :search-criterion="['code', 'name']"
                            :show-search-box="{ showLeft: true, showRight: true }"
                            primary-key="code"
                            search-mode="filter"
                        />
                        <code>Danh sách phải: {{ selected.map((r) => r.code).join(', ') || '—' }}</code>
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
