<script lang="ts" setup>
/** sample/component/fixedtable/fixed-table.xhtml based on */
import {computed, ref} from 'vue';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';
import {
    DEMO_CODE_COL_WIDTH,
    DEMO_GRID_VISIBLE_ROWS,
    DEMO_LONG_TEXT_REMARKS,
    DEMO_NAME_COL_WIDTH
} from '@view/demo/001/a/pages/_data/catalog-scroll-demo-data';

defineOptions({name: 'FixedTableCatalogPage'});

const selectedIndex = ref(-1);
const enableTooltip = ref(true);
const rows = [
    {code: '001', name: 'John Smith', remarks: '—'},
    {code: '002', name: 'Jane Doe', remarks: DEMO_LONG_TEXT_REMARKS},
    {code: '003', name: 'Bob Lee', remarks: '—'},
];

const fixedTableWidth = 420;
const fixedRemarksColWidth = fixedTableWidth - DEMO_CODE_COL_WIDTH - DEMO_NAME_COL_WIDTH;

const vueUsage = `<nts-fixed-table
  v-model="selectedIndex"
  selectable
  :rows="${DEMO_GRID_VISIBLE_ROWS}"
  :width="${fixedTableWidth}"
>
  <colgroup>
    <col width="${DEMO_CODE_COL_WIDTH}" />
    <col width="${DEMO_NAME_COL_WIDTH}" />
    <col width="${fixedRemarksColWidth}" />
  </colgroup>
  <thead><tr><th>Mã</th><th>Tên</th><th>Ghi chú</th></tr></thead>
  <tbody>...</tbody>
</nts-fixed-table>`;

const resultRows = computed(() => [
    {label: 'selectedIndex', value: String(selectedIndex.value ?? '—')},
]);
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <div class="catalog-ts-api-gallery">
                <article class="catalog-ts-api-card">
                    <header class="catalog-ts-api-card__head">
                        <h3 class="catalog-ts-api-card__title">Fixed Table</h3>
                        <span class="catalog-i18n-card__desc">Header cố định + chọn dòng (cuộn)</span>
                    </header>
                    <div class="catalog-ts-api-card__body catalog-ts-api-card__body--stack">
                        <p class="hint">Dòng <strong>002</strong> — Remarks dài: hover để xem tooltip đầy đủ.</p>
                        <nts-fixed-table v-model="selectedIndex" :enable-tooltip="enableTooltip"
                                         :rows="DEMO_GRID_VISIBLE_ROWS"
                                         :width="fixedTableWidth" selectable>
                            <colgroup>
                                <col :width="DEMO_CODE_COL_WIDTH"/>
                                <col :width="DEMO_NAME_COL_WIDTH"/>
                                <col :width="fixedRemarksColWidth"/>
                            </colgroup>
                            <thead>
                            <tr>
                                <th>Mã</th>
                                <th>Tên</th>
                                <th>Ghi chú</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in rows" :key="row.code">
                                <td>{{ row.code }}</td>
                                <td>{{ row.name }}</td>
                                <td><span class="text-limited">{{ row.remarks }}</span></td>
                            </tr>
                            <tr v-for="n in 8" :key="`fx-${n}`">
                                <td>P{{ String(n).padStart(2, '0') }}</td>
                                <td>dòng {{ n }}</td>
                                <td>cuộn</td>
                            </tr>
                            </tbody>
                        </nts-fixed-table>
                        <code class="catalog-ts-api-code">chỉ số chọn: {{ selectedIndex }}</code>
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
