<script lang="ts" setup>
/** nts-grid — igGrid passthrough / TGrid エンジン切替デモ */
import {computed, ref} from 'vue';
import type {NtsGridOptions} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

import {
    buildDemoCodeNameRows,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_TOOLTIP_GRID_COLUMNS,
    DEMO_TOOLTIP_LEAD
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'NtsGridCatalogPage'});

const rows = ref(buildDemoCodeNameRows(24, false, true));

const selected = ref<string | undefined>('001');
const apiLog = ref('—');

const gridOptions = computed<NtsGridOptions>(() => ({
    primaryKey: 'code',
    gridId: 'catalog-nts-grid',
    columns: [...DEMO_TOOLTIP_GRID_COLUMNS],
    dataSource: rows.value,
    features: [{name: 'Selection', mode: 'row', multipleSelection: false}],
    rows: DEMO_GRID_VISIBLE_ROWS,
}));

const onSelectionChange = (value: string | string[] | undefined): void => {
    selected.value = Array.isArray(value) ? value[0] : value;
    apiLog.value = `selectionChange → ${selected.value ?? '—'}`;
};

const addRow = (): void => {
    const next = String(rows.value.length + 1).padStart(3, '0');
    rows.value = [...rows.value, {code: next, name: `New ${next}`}];
    apiLog.value = `addRow → ${next}`;
};

const vueUsage = `<nts-grid
  :options="{
    primaryKey: 'code',
    columns: [{ key: 'code', headerText: 'Code' }, { key: 'name', headerText: 'Name' }],
    dataSource: rows,
    features: [{ name: 'Selection', mode: 'row' }],
  }"
  @selection-change="onSelection"
/>

<!-- ntsControls あり → NtsTGrid エンジン（TGrid ページ参照） -->`;

const resultRows = computed(() => [
    {label: 'selected', value: String(selected.value ?? '—')},
    {label: 'rowCount', value: String(rows.value.length)},
    {label: 'apiLog', value: apiLog.value},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">NtsGrid (passthrough)</h3>
                        <span class="catalog-i18n-card__desc">
              Không có <code>ntsControls</code> — ủy quyền cho <code>NtsGridList</code>
            </span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">{{ DEMO_TOOLTIP_LEAD.replace(/<\/?strong>/g, '') }}</p>
                        <nts-grid :options="gridOptions" @selection-change="onSelectionChange"/>
                        <code class="catalog-ts-api-code">selected: {{ selected ?? '—' }}</code>
                        <div class="catalog-demo-actions">
                            <button class="demo-btn" type="button" @click="addRow">Thêm dòng</button>
                        </div>
                        <code class="catalog-ts-api-code">{{ apiLog }}</code>
                    </div>
                </article>
            </div>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            <b>Tag:</b> <code>&lt;nts-grid :options="..." /&gt;</code><br/>
            <b>Passthrough:</b> Danh sách đơn giản — DOM tương đương GridList.<br/>
            <b>TGrid:</b> Có <code>ntsControls</code> thì dùng <code>NtsTGrid</code> — xem trang TGrid.
        </template>
    </CatalogPageLayout>
</template>
