<script lang="ts" setup>
/**
 * Chart catalog — UK Pattern A/B: [Biểu đồ] → Modal · cùng data với bảng mẫu.
 * SoT: createChartOptions + nts-chart (không invent lib).
 */
import {computed, reactive, ref} from 'vue';
import {createChartOptions, createTGridOptions} from 'nts.uk.vue.web';
import CatalogPageLayout from '@view/demo/001/a/pages/_shared/CatalogPageLayout.vue';
import CatalogDemoResult from '@view/demo/001/a/pages/_shared/CatalogDemoResult.vue';

defineOptions({name: 'ChartCatalogPage'});

const chartModalOpen = ref(false);

const tableRows = [
    {id: '1', ky: 'T1', doanhThu: 120, chiPhi: 80},
    {id: '2', ky: 'T2', doanhThu: 140, chiPhi: 90},
    {id: '3', ky: 'T3', doanhThu: 110, chiPhi: 95},
    {id: '4', ky: 'T4', doanhThu: 160, chiPhi: 100},
];

const grid = reactive(
    createTGridOptions({
        primaryKey: 'id',
        gridId: 'demo-chart-grid',
        width: '100%',
        height: '220px',
        dataSource: tableRows,
        columns: [
            {key: 'ky', headerText: 'Kỳ', width: 80},
            {key: 'doanhThu', headerText: 'Doanh thu', width: 120, dataType: 'number'},
            {key: 'chiPhi', headerText: 'Chi phí', width: 120, dataType: 'number'},
        ],
    }),
);

const chartOption = computed(() =>
    createChartOptions({
        option: {
            tooltip: {trigger: 'axis'},
            legend: {bottom: 0},
            xAxis: {type: 'category', data: tableRows.map((r) => r.ky)},
            yAxis: {type: 'value', name: 'Triệu'},
            series: [
                {name: 'Doanh thu', type: 'bar', data: tableRows.map((r) => r.doanhThu)},
                {name: 'Chi phí', type: 'line', data: tableRows.map((r) => r.chiPhi)},
            ],
        },
    }),
);

const resultRows = computed(() => [
    {label: 'pattern', value: 'A/B — [Biểu đồ] → Modal'},
    {label: 'data', value: 'cùng dataSource với nts-t-grid'},
    {label: 'modal', value: String(chartModalOpen.value)},
]);

const vueUsage = `<!-- Pattern A/B: nút góc phải vùng table → Modal → nts-chart cùng data -->
<div class="uk-chart-toolbar">
  <nts-button text="Biểu đồ" @click="chartModalOpen = true"/>
</div>
<nts-t-grid :options="grid"/>
<nts-modal v-model="chartModalOpen" title="Biểu đồ">
  <nts-chart :option="chartOption" height="320px" width="100%"/>
</nts-modal>`;
</script>

<template>
    <CatalogPageLayout :vue-usage="vueUsage">
        <template #demo>
            <p class="hint catalog-ts-api-lead">
                Pattern A/B (UK RULES §4): nút <strong>Biểu đồ</strong> → Modal · data trùng bảng.
                Pair J (table‖chart) chỉ khi có ADR trong <code>uk-design.md</code>.
            </p>

            <article class="catalog-ts-api-card">
                <header class="catalog-ts-api-card__head">
                    <h3 class="catalog-ts-api-card__title">Bảng + Biểu đồ (Modal)</h3>
                    <span class="catalog-i18n-card__desc">createChartOptions · nts-chart</span>
                </header>
                <div class="catalog-ts-api-card__body">
                    <div class="demo-row" style="justify-content: flex-end; margin-bottom: 8px">
                        <nts-button text="Biểu đồ" @click="chartModalOpen = true"/>
                    </div>
                    <nts-t-grid :options="grid"/>
                </div>
            </article>

            <nts-modal
                v-model="chartModalOpen"
                :close-on-overlay-click="true"
                dialog-class="catalog-chart-modal"
                height="auto"
                width="min(720px, 94vw)"
            >
                <template #title>Biểu đồ — cùng dữ liệu bảng</template>
                <nts-chart :option="chartOption" height="320px" width="100%"/>
            </nts-modal>
        </template>

        <template #result>
            <CatalogDemoResult :rows="resultRows"/>
        </template>

        <template #note>
            <b>Luật</b><br/>
            1. List A/B → Modal, không chen chart inline giữa list<br/>
            2. Option qua <code>createChartOptions</code> — không tay grid/font lung tung<br/>
            3. Pair J chỉ khi IA + ADR
        </template>
    </CatalogPageLayout>
</template>
