<template>
    <screen-template :title="t('screenName')" screen-id="CFN001A">
        <div class="cfn001">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('screenName') }}</div>
                <div class="cmd-bar__right">
                    <select v-model="analysisMode" class="select">
                        <option value="standard">{{ t('fields_AnalysisMode') }}: {{ t('mode_Standard') }}</option>
                        <option value="detailed">{{ t('fields_AnalysisMode') }}: {{ t('mode_Detailed') }}</option>
                    </select>
                    <label class="checkbox-label">
                        <input v-model="onlyCertified" type="checkbox"/>
                        {{ t('fields_OnlyCertified') }}
                    </label>
                    <button class="btn btn--outline" @click="exportExcel">{{ t('export') }}</button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card kpi-card--success">
                    <div class="kpi-card__label">{{ t('kpi_ROE') }}</div>
                    <div class="kpi-card__value">{{ fmtPct(kpiData.roe) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('kpi_ROA') }}</div>
                    <div class="kpi-card__value">{{ fmtPct(kpiData.roa) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('kpi_ProfitMargin') }}</div>
                    <div class="kpi-card__value">{{ fmtPct(kpiData.profitMargin) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('fields_VongQuayTaiSan') }}</div>
                    <div class="kpi-card__value">{{ kpiData.assetTurnover.toFixed(2) }}x</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('fields_HeSoDonBay') }}</div>
                    <div class="kpi-card__value">{{ kpiData.financialLeverage.toFixed(2) }}x</div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="card">
                <div class="card__header">
                    <div class="tabs">
                        <button :class="{ 'tab--active': activeTab === 'chart' }" class="tab"
                                @click="setActiveTab('chart')">{{ t('tab_Chart') }}</button>
                        <button :class="{ 'tab--active': activeTab === 'table' }" class="tab"
                                @click="setActiveTab('table')">{{ t('tab_Table') }}</button>
                        <button :class="{ 'tab--active': activeTab === 'formula' }" class="tab"
                                @click="setActiveTab('formula')">{{ t('tab_Formula') }}</button>
                    </div>
                </div>
                <div class="card__body">
                    <!-- Chart Tab -->
                    <div v-if="activeTab === 'chart'">
                        <FinoraChart :option="dupontChartOption" />
                    </div>

                    <!-- Table Tab (FinoraTable) -->
                    <div v-if="activeTab === 'table'" class="table-tab-panel">
                        <FinoraTable
                            :columns="dupontTableColumns"
                            :data="dupontData"
                            :loading="false"
                            :striped="true"
                            :rowClickable="false"
                            :showSearch="false"
                            :showFilters="false"
                            :showPagination="false"
                            :emptyMessage="t('noData')"
                            :itemLabel="'năm'"
                            :pageSize="20"
                        >
                            <!-- Year -->
                            <template #cell-year="{ value }">{{ value }}</template>

                            <!-- Profit Margin: percent -->
                            <template #cell-profitMargin="{ value }">
                                <span class="num">{{ fmtPct(value) }}</span>
                            </template>

                            <!-- Asset Turnover: number with x -->
                            <template #cell-assetTurnover="{ value }">
                                <span class="num">{{ value.toFixed(2) }}x</span>
                            </template>

                            <!-- Leverage: number with x -->
                            <template #cell-leverage="{ value }">
                                <span class="num">{{ value.toFixed(2) }}x</span>
                            </template>

                            <!-- ROE: percent with sign -->
                            <template #cell-roe="{ row }">
                                <span
                                    :class="['num', 'roe-cell', row.roe >= 0 ? 'positive' : 'negative']"
                                >
                                    {{ row.roe >= 0 ? '+' : '' }}{{ fmtPct(row.roe) }}
                                </span>
                            </template>
                        </FinoraTable>
                    </div>

                    <!-- Formula Tab (FinoraTable) -->
                    <div v-if="activeTab === 'formula'" class="formula-tab-panel">
                        <div class="dupont-formula">
                            <span>ROE</span>
                            <span class="op">=</span>
                            <span>Biên LN</span>
                            <span class="op">×</span>
                            <span>Vòng quay TS</span>
                            <span class="op">×</span>
                            <span>Đòn bẩy</span>
                        </div>
                        <div style="margin-top: 16px;">
                            <FinoraTable
                                :columns="formulaTableColumns"
                                :data="metricsTable"
                                :loading="false"
                                :striped="true"
                                :rowClickable="false"
                                :showSearch="false"
                                :showFilters="false"
                                :showPagination="false"
                                :emptyMessage="t('noData')"
                                :itemLabel="'chỉ tiêu'"
                                :pageSize="20"
                            >
                                <!-- Indicator -->
                                <template #cell-indicator="{ value }">{{ value }}</template>

                                <!-- Value: currency -->
                                <template #cell-value="{ row }">
                                    <span class="num">{{ fmtMoney(row.value) }}</span>
                                </template>

                                <!-- Change: delta -->
                                <template #cell-change="{ value }">
                                    <span
                                        :class="['num', 'change-cell', value.startsWith('+') ? 'positive' : 'negative']"
                                    >
                                        {{ value }}
                                    </span>
                                </template>
                            </FinoraTable>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, computed} from 'vue'
import type {EChartsOption} from 'echarts'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import {
    activeTab,
    analysisMode,
    dupontData,
    exportExcel,
    fmtMoney,
    fmtPct,
    kpiData,
    loadData,
    metricsTable,
    onlyCertified,
    setActiveTab,
    showToast,
    toastMessage,
    toastType,
    t,
} from './cfn001.vm'

// Dupont chart: ROE decomposition over years (Profit Margin × Asset Turnover × Leverage = ROE)
const dupontChartOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis' },
    grid: { left: 60, right: 40, bottom: 60, top: 60 },
    legend: { data: ['ROE', 'Biên LN', 'Vòng quay TS', 'Đòn bẩy'] },
    xAxis: {
        type: 'category',
        data: dupontData.value.map(d => d.year),
        axisLabel: { fontSize: 12 },
    },
    yAxis: {
        type: 'value',
        axisLabel: { formatter: (v: number) => v.toFixed(1), fontSize: 12 },
    },
    series: [
        {
            name: 'ROE',
            type: 'line',
            smooth: true,
            data: dupontData.value.map(d => d.roe),
            itemStyle: { color: '#2563eb' },
            lineStyle: { width: 3 },
        },
        {
            name: 'Biên LN',
            type: 'line',
            smooth: true,
            data: dupontData.value.map(d => d.profitMargin),
            itemStyle: { color: '#16a34a' },
            lineStyle: { width: 2 },
        },
        {
            name: 'Vòng quay TS',
            type: 'line',
            smooth: true,
            data: dupontData.value.map(d => d.assetTurnover * 10),
            itemStyle: { color: '#dc2626' },
            lineStyle: { width: 2 },
        },
        {
            name: 'Đòn bẩy',
            type: 'line',
            smooth: true,
            data: dupontData.value.map(d => d.leverage * 10),
            itemStyle: { color: '#f59e0b' },
            lineStyle: { width: 2 },
        },
    ],
}))

// ============ FinoraTable columns: DuPont table ============
const dupontTableColumns = [
    { key: 'year', label: 'Năm', align: 'left' as const },
    { key: 'profitMargin', label: 'Biên LN', align: 'right' as const, width: '110px', format: 'percent' as const },
    { key: 'assetTurnover', label: 'Vòng quay TS', align: 'right' as const, width: '120px', format: 'number' as const },
    { key: 'leverage', label: 'Đòn bẩy', align: 'right' as const, width: '110px', format: 'number' as const },
    { key: 'roe', label: 'ROE', align: 'right' as const, width: '110px', format: 'percent' as const },
]

// ============ FinoraTable columns: Formula metrics table ============
const formulaTableColumns = [
    { key: 'indicator', label: 'Chỉ tiêu', align: 'left' as const },
    { key: 'value', label: 'Giá trị', align: 'right' as const, width: '150px', format: 'currency' as const },
    { key: 'change', label: 'Thay đổi', align: 'right' as const, width: '110px', format: 'delta' as const },
]

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cfn001.style.css"></style>

<style>
/* CFN001A — Dupont Analysis redesign additions */
.table-tab-panel,
.formula-tab-panel {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 16px;
}

.roe-cell.positive { color: #15803d; font-weight: 600; }
.roe-cell.negative { color: #b91c1c; font-weight: 600; }

.change-cell.positive { color: #15803d; font-weight: 600; }
.change-cell.negative { color: #b91c1c; font-weight: 600; }

.num {
    font-variant-numeric: tabular-nums;
}
</style>
