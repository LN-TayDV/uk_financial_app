<script lang="ts" setup>
/** MAIN-CBM-01 — statements live; SET owns full assumptions */
import CbmFleetNav from '../../cbm-fleet-nav.vue';
import CbmKpiStrip from '../../cbm-kpi-strip.vue';
import {computed, ref, watch} from 'vue';

const vm = getModel('CBM001_A');

/** Data-group tabs (was one long vertical dump of 6 tables) — pure-analysis screen, vertical tabs
 * per the established UK convention (same as apar/001/a's Aging|DSO split). */
type TabId = 'pnl' | 'cf' | 'bs' | 'valuation' | 'ratio' | 'monthly';
const activeTab = ref<TabId>('pnl');
const tabs: Array<{ id: TabId; title: string }> = [
    {id: 'pnl', title: 'P&L năm'},
    {id: 'cf', title: 'Cash Flow'},
    {id: 'bs', title: 'Bảng cân đối'},
    {id: 'valuation', title: 'Định giá'},
    {id: 'ratio', title: 'Tỷ số'},
    {id: 'monthly', title: 'Theo tháng'},
];

/**
 * Chart placement: each data area (tab) shows only its OWN chart(s) — previously the 3 named charts
 * (Gross Margin / Cash / Rev&NI) sat in the global actions bar regardless of which tab was active,
 * and the 3 catalog charts (Cash Curve/No-Invest/Yes-Invest) were 3 separate always-shown buttons
 * inside the Cash Flow tab. Now: one trigger per tab, always opening the shared `table-chart-modal`
 * directly; when a tab has more than one chart, the modal itself carries an `nts-combo-box` chart
 * picker (via TableChartModal's `#picker` slot) so switching happens in place, modal open throughout.
 */
type ChartEntry = { id: string; title: string; option: Record<string, unknown> };
const chartsByTab = computed<Partial<Record<TabId, ChartEntry[]>>>(() => ({
    pnl: [{id: 'margin', title: 'Gross Margin % (năm)', option: vm.marginChartOption}],
    cf: [
        {id: 'cash', title: 'Cash — ending', option: vm.cashChartOption},
        ...vm.catalogChartOptions,
    ],
    monthly: [{id: 'ni', title: 'Revenue & Net Income (tháng YR1)', option: vm.niChartOption}],
}));
const chartsForActiveTab = computed<ChartEntry[]>(() => chartsByTab.value[activeTab.value] ?? []);
const pickerTabs = computed(() => chartsForActiveTab.value.map((c) => ({id: c.id, title: c.title})));

const selectedChartId = ref<string | null>(null);
watch(activeTab, () => {
    selectedChartId.value = null;
});
const chartModalOpen = ref(false);
const activeChart = computed<ChartEntry | null>(() => {
    const charts = chartsForActiveTab.value;
    if (!charts.length) return null;
    return charts.find((c) => c.id === selectedChartId.value) ?? charts[0];
});

function openChartModal(): void {
    if (!selectedChartId.value) selectedChartId.value = chartsForActiveTab.value[0]?.id ?? null;
    chartModalOpen.value = true;
}

/**
 * Statement tables: `nts-grid` (read-only display, no cell editing) — was raw `<table>` (ADR-FE-07
 * dynamic YR/month columns). All 5 period-matrix tabs share the same row shape
 * (`{id, metric, [periodLabel]: number}`), so one column/grid builder covers them; valuation is a
 * single fixed 'Giá trị' column, built separately.
 *
 * Row height (measured, not the nominal 30px `GRID_ROW_HEIGHT` token): `.nts-column` cells render at
 * 32px (line-height 30 + 1px/1px padding), so sizing off the nominal 30 under-counts and clips the
 * last visible row. Cap at 15 rows — beyond that, scroll inside the grid instead of growing the page.
 * Period columns: fixed 120px width, right-aligned via `columnCssClass` (headers center via
 * `.cbm001-a-page .ui-iggrid-header` in cbm001.a.style.css).
 */
const GRID_ROW_H = 32;
const GRID_HEADER_H = 30;
const GRID_MAX_ROWS = 15;
const GRID_NUM_COL_W = 100;

function buildStatementColumns(periods: readonly string[]) {
    return [
        {key: 'metric', headerText: 'Chỉ tiêu', width: 220},
        ...periods.map((p) => ({
            key: p,
            headerText: p,
            width: GRID_NUM_COL_W,
            columnCssClass: 'cbm-grid-num',
            dataType: 'number' as const,
            formatter: (v: unknown, row: Record<string, unknown>) => vm.fmtCell(row.id, v).text,
        })),
    ];
}

function buildStatementGrid(rows: Array<Record<string, unknown>>, periods: readonly string[], gridId: string) {
    const visibleRows = Math.min(rows.length, GRID_MAX_ROWS);
    return {
        primaryKey: 'id',
        gridId,
        height: visibleRows * GRID_ROW_H + GRID_HEADER_H,
        columns: buildStatementColumns(periods),
        dataSource: rows,
    };
}

const pnlGrid = computed(() => buildStatementGrid(vm.annualRows, vm.annualLabels, 'cbm001-pnl'));
const cfGrid = computed(() => buildStatementGrid(vm.cfRows, vm.annualLabels, 'cbm001-cf'));
const bsGrid = computed(() => buildStatementGrid(vm.bsRows, vm.annualLabels, 'cbm001-bs'));
const ratioGrid = computed(() => buildStatementGrid(vm.ratioRows, vm.annualLabels, 'cbm001-ratio'));
const monthlyGrid = computed(() => buildStatementGrid(vm.monthlyRows, vm.monthlyLabels, 'cbm001-monthly'));

const valuationGrid = computed(() => {
    const visibleRows = Math.min(vm.valuationRows.length, GRID_MAX_ROWS);
    return {
        primaryKey: 'id',
        gridId: 'cbm001-valuation',
        height: visibleRows * GRID_ROW_H + GRID_HEADER_H,
        columns: [
            {key: 'metric', headerText: 'Chỉ tiêu', width: 220},
            {
                key: 'Point',
                headerText: 'Giá trị',
                width: GRID_NUM_COL_W,
                columnCssClass: 'cbm-grid-num',
                dataType: 'number' as const,
                formatter: (v: unknown, row: Record<string, unknown>) => vm.fmtCell(row.id, v).text,
            },
        ],
        dataSource: vm.valuationRows,
    };
});
</script>

<template>
    <app-page-layout align="start" class="cbm001-a-page">
        <section aria-label="Điều hướng và driver" class="cbm001-a-criteria">
            <CbmFleetNav current="cbm/001/a"/>
            <p class="cbm001-a-note">{{ vm.sourceNote }}</p>
            <p v-if="vm.setBridgeNote" class="cbm001-a-note">{{ vm.setBridgeNote }}</p>

            <CbmKpiStrip :items="vm.kpiItems"/>

            <div class="cbm001-a-criteria__fields uk-app-criteria-strip">
                <div class="uk-app-field cbm001-a-field--rev">
                    <nts-form-label text="Công suất bán"/>
                    <nts-number-editor
                        v-model="vm.capacity"
                        :decimallength="0"
                        :min="0"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
                <div class="uk-app-field cbm001-a-field--mix">
                    <nts-form-label text="Mix M12"/>
                    <nts-number-editor
                        v-model="vm.mixM12"
                        :decimallength="2"
                        :max="1"
                        :min="0"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
                <div class="uk-app-field cbm001-a-field--mix">
                    <nts-form-label text="Rf (R1)"/>
                    <nts-number-editor
                        v-model="vm.rfR1"
                        :decimallength="3"
                        :max="1"
                        :min="0"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
                <div class="uk-app-field cbm001-a-field--mix">
                    <nts-form-label text="CEO FTE M12"/>
                    <nts-number-editor
                        v-model="vm.staffCeoFteM12"
                        :decimallength="2"
                        :max="10"
                        :min="0"
                        @update:model-value="() => vm.applyInput()"
                    />
                </div>
            </div>
            <p class="cbm001-a-note cbm001-a-parity">
                Parity {{ vm.parityLog.ok ? 'OK' : 'FAIL' }}
                · BS {{ vm.liveSummary.bsBal ? 'cân' : 'lệch' }}
                · Rev YR1 {{ vm.fmtCell('product_revenue', vm.liveSummary.e10).text }}
            </p>
        </section>

        <!-- Statement tables: nts-grid (see buildStatementGrid/valuationGrid, script) -->
        <nts-tab-panel v-model="activeTab" :data-source="tabs" direction="vertical">
            <template v-if="activeTab === 'pnl'">
                <div aria-label="FIN-P&L annual" class="cbm001-a-stmt" role="group">
                    <p class="cbm001-a-chart-title">P&L năm (YR1–YR5)</p>
                    <p v-if="chartsForActiveTab.length" class="cbm001-a-chart-triggers">
                        <nts-button
                            :text="
                                chartsForActiveTab.length > 1
                                    ? `Xem biểu đồ (${chartsForActiveTab.length})`
                                    : `Xem biểu đồ: ${chartsForActiveTab[0].title}`
                            "
                            @click="openChartModal"
                        />
                    </p>
                    <nts-grid :options="pnlGrid"/>
                </div>
            </template>

            <template v-else-if="activeTab === 'cf'">
                <div aria-label="Cash flow" class="cbm001-a-stmt" role="group">
                    <p class="cbm001-a-chart-title">Cash Flow</p>
                    <p v-if="chartsForActiveTab.length" class="cbm001-a-chart-triggers">
                        <nts-button
                            :text="
                                chartsForActiveTab.length > 1
                                    ? `Xem biểu đồ (${chartsForActiveTab.length})`
                                    : `Xem biểu đồ: ${chartsForActiveTab[0].title}`
                            "
                            @click="openChartModal"
                        />
                    </p>
                    <nts-grid :options="cfGrid"/>
                </div>
            </template>

            <template v-else-if="activeTab === 'bs'">
                <div aria-label="Balance sheet" class="cbm001-a-bs" role="group">
                    <p class="cbm001-a-chart-title">Balance Sheet</p>
                    <nts-grid :options="bsGrid"/>
                </div>
            </template>

            <template v-else-if="activeTab === 'valuation'">
                <div aria-label="Valuation" class="cbm001-a-stmt" role="group">
                    <p class="cbm001-a-chart-title">Valuation First Round</p>
                    <nts-grid :options="valuationGrid"/>
                </div>
            </template>

            <template v-else-if="activeTab === 'ratio'">
                <div aria-label="Ratios" class="cbm001-a-stmt" role="group">
                    <p class="cbm001-a-chart-title">Tỷ số tài chính</p>
                    <nts-grid :options="ratioGrid"/>
                </div>
            </template>

            <template v-else>
                <div aria-label="Monthly bridge" class="cbm001-a-table-scroll">
                    <p class="cbm001-a-chart-title">Cầu tháng YR1</p>
                    <p v-if="chartsForActiveTab.length" class="cbm001-a-chart-triggers">
                        <nts-button
                            :text="
                                chartsForActiveTab.length > 1
                                    ? `Xem biểu đồ (${chartsForActiveTab.length})`
                                    : `Xem biểu đồ: ${chartsForActiveTab[0].title}`
                            "
                            @click="openChartModal"
                        />
                    </p>
                    <nts-grid :options="monthlyGrid"/>
                </div>
            </template>
        </nts-tab-panel>

        <table-chart-modal
            v-model="chartModalOpen"
            :option="activeChart?.option ?? {}"
            :title="activeChart?.title ?? ''"
            :width="880"
            chart-height="360px"
        >
            <template v-if="chartsForActiveTab.length > 1" #picker>
                <nts-combo-box
                    v-model="selectedChartId"
                    :options="pickerTabs"
                    options-text="title"
                    options-value="id"
                />
            </template>
        </table-chart-modal>
        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button text="Áp dụng" variant="primary" @click="() => vm.applyInput()"/>
                    <nts-button text="Đặt lại" @click="() => vm.resetInput()"/>
                </div>
                <div class="fn-actions__support">
                    <nts-link-button :action="() => vm.openSet()">Giả định</nts-link-button>
                    <nts-link-button :action="() => vm.openHub()">Mục lục</nts-link-button>
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./cbm001.a.style.css"></style>
