<template>
    <screen-template :title="t('CAS002_36')" screen-id="CAS002A">
        <div class="cas002">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__title">{{ t('CAS002_36') }}</div>
                <div class="cmd-bar__right">
                    <select v-model="selectedPeriod" class="select">
                        <option value="2024-Q1">{{ t('CAS002_1') }}: 2024-Q1</option>
                        <option value="2024-Q2">{{ t('CAS002_1') }}: 2024-Q2</option>
                        <option value="2024-Q3">{{ t('CAS002_1') }}: 2024-Q3</option>
                    </select>
                    <button class="btn btn--primary" @click="runForecast">
                        <span>&#9654;</span> {{ t('CAS002_3') }}
                    </button>
                    <button class="btn btn--outline" @click="saveVersion">{{ t('CAS002_4') }}</button>
                    <button class="btn btn--warning" @click="lockVersion">{{ t('CAS002_5') }}</button>
                    <button class="btn btn--outline" @click="exportReport">{{ t('CAS002_6') }}</button>
                </div>
            </div>

            <!-- Scenario Selector -->
            <div class="scenario-selector">
                <button
                    v-for="s in scenarios"
                    :key="s.id"
                    :class="{ 'scenario-chip--active': currentScenario.id === s.id, 'scenario-chip--live': s.status === 'live', 'scenario-chip--draft': s.status === 'draft' }"
                    class="scenario-chip"
                    @click="selectScenario(s)"
                >
                    {{ s.name }} ({{ s.version }})
                    <span v-if="s.status === 'live'" class="alert-badge alert-badge--success">{{
                            t('CAS002_23')
                        }}</span>
                    <span v-else class="alert-badge alert-badge--warning">{{ t('CAS002_24') }}</span>
                </button>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card kpi-card--success">
                    <div class="kpi-card__label">{{ t('CAS002_15') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalInflow) }}</div>
                </div>
                <div class="kpi-card kpi-card--danger">
                    <div class="kpi-card__label">{{ t('CAS002_16') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.totalOutflow) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('CAS002_40') }}</div>
                    <div :class="kpiData.netCashFlow >= 0 ? 'positive' : 'negative'" class="kpi-card__value">
                        {{ fmtMoney(kpiData.netCashFlow) }}
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('CAS002_17') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(kpiData.endingBalance) }}</div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="card">
                <div class="card__header">
                    <div class="tabs">
                        <button :class="{ 'tab--active': activeTab === 'chart' }" class="tab"
                                @click="setActiveTab('chart')">{{ t('CAS002_10') }}
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'summary' }" class="tab"
                                @click="setActiveTab('summary')">{{ t('CAS002_11') }}
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'forecast' }" class="tab"
                                @click="setActiveTab('forecast')">{{ t('CAS002_12') }}
                        </button>
                        <button :class="{ 'tab--active': activeTab === 'actual' }" class="tab"
                                @click="setActiveTab('actual')">{{ t('CAS002_13') }}
                        </button>
                    </div>
                    <div v-if="kpiData.maxDeficit < 0" class="alert-badge alert-badge--danger">
                        <span>&#9888;</span> {{ t('CAS002_32') }}
                    </div>
                </div>
                <div class="card__body">
                    <!-- Chart Tab -->
                    <div v-if="activeTab === 'chart'">
                        <FinoraChart :option="forecastChartOption" />
                        <table class="data-table" style="margin-top: 16px;">
                            <tr>
                                <td>{{ t('CAS002_20') }}</td>
                                <td class="num">{{ fmtMoney(kpiData.safetyThreshold) }}</td>
                            </tr>
                            <tr>
                                <td>{{ t('CAS002_19') }}</td>
                                <td class="num negative">{{ fmtMoney(kpiData.maxDeficit) }}</td>
                            </tr>
                            <tr>
                                <td>{{ t('CAS002_18') }}</td>
                                <td class="num">{{ kpiData.thresholdDate }}</td>
                            </tr>
                        </table>
                    </div>

                    <!-- Summary Tab -->
                    <div v-if="activeTab === 'summary'">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('CAS002_21') }}</th>
                                <th>{{ t('CAS002_2') }}</th>
                                <th>{{ t('CAS002_17') }}</th>
                                <th>{{ t('CAS002_20') }}</th>
                                <th>{{ t('CAS002_22') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="s in scenarios" :key="s.id">
                                <td>{{ s.version }}</td>
                                <td>{{ s.name }}</td>
                                <td class="num">{{ fmtMoney(kpiData.endingBalance) }}</td>
                                <td class="num">{{ fmtMoney(kpiData.safetyThreshold) }}</td>
                                <td>
                                    <span v-if="s.status === 'live'"
                                          class="alert-badge alert-badge--success">{{ t('CAS002_23') }}</span>
                                    <span v-else class="alert-badge alert-badge--warning">{{ t('CAS002_24') }}</span>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- 13-Week Forecast Tab -->
                    <div v-if="activeTab === 'forecast'">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('CAS002_37') }}</th>
                                <th class="num">{{ t('CAS002_38') }}</th>
                                <th class="num">{{ t('CAS002_39') }}</th>
                                <th class="num">{{ t('CAS002_40') }}</th>
                                <th class="num">{{ t('CAS002_41') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in forecastData" :key="row.week">
                                <td>{{ row.week }}</td>
                                <td class="num positive">{{ fmtMoney(row.inflow) }}</td>
                                <td class="num negative">{{ fmtMoney(row.outflow) }}</td>
                                <td :class="row.net >= 0 ? 'positive' : 'negative'" class="num">{{
                                        fmtMoney(row.net)
                                    }}
                                </td>
                                <td class="num">{{ fmtMoney(row.balance) }}</td>
                            </tr>
                            <tr class="total-row">
                                <td>{{ t('CAS002_43') }}</td>
                                <td class="num positive">{{
                                        fmtMoney(forecastData.reduce((a, b) => a + b.inflow, 0))
                                    }}
                                </td>
                                <td class="num negative">{{
                                        fmtMoney(forecastData.reduce((a, b) => a + b.outflow, 0))
                                    }}
                                </td>
                                <td class="num">{{ fmtMoney(forecastData.reduce((a, b) => a + b.net, 0)) }}</td>
                                <td></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- 12-Month Actual Tab -->
                    <div v-if="activeTab === 'actual'">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('CAS002_42') }}</th>
                                <th class="num">{{ t('CAS002_38') }}</th>
                                <th class="num">{{ t('CAS002_39') }}</th>
                                <th class="num">{{ t('CAS002_40') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="row in actualData" :key="row.month">
                                <td>{{ row.month }}</td>
                                <td class="num positive">{{ fmtMoney(row.inflow) }}</td>
                                <td class="num negative">{{ fmtMoney(row.outflow) }}</td>
                                <td :class="row.net >= 0 ? 'positive' : 'negative'" class="num">{{
                                        fmtMoney(row.net)
                                    }}
                                </td>
                            </tr>
                            <tr class="total-row">
                                <td>{{ t('CAS002_43') }}</td>
                                <td class="num positive">{{
                                        fmtMoney(actualData.reduce((a, b) => a + b.inflow, 0))
                                    }}
                                </td>
                                <td class="num negative">{{
                                        fmtMoney(actualData.reduce((a, b) => a + b.outflow, 0))
                                    }}
                                </td>
                                <td class="num">{{ fmtMoney(actualData.reduce((a, b) => a + b.net, 0)) }}</td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, computed} from 'vue'
import type {EChartsOption} from 'echarts'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import {
    activeTab,
    actualData,
    currentScenario,
    fmtMoney,
    forecastData,
    kpiData,
    loadData,
    lockVersion,
    runForecast,
    saveVersion,
    scenarios,
    selectedPeriod,
    selectScenario,
    setActiveTab,
    showToast,
    t,
    toastMessage,
    toastType,
    exportReport
} from './cas002.vm'

// Forecast chart: balance over 13 weeks + safety threshold line
const forecastChartOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis' },
    grid: { left: 60, right: 40, bottom: 60, top: 60 },
    xAxis: {
        type: 'category',
        data: forecastData.value.map(w => w.week),
        axisLabel: { fontSize: 10 },
    },
    yAxis: {
        type: 'value',
        axisLabel: {
            formatter: (v: number) => new Intl.NumberFormat('vi-VN', {maximumFractionDigits: 0}).format(v) + ' VND',
        },
    },
    series: [
        {
            name: 'Số dư',
            type: 'bar',
            data: forecastData.value.map(w => w.balance),
            itemStyle: { color: '#2563eb' },
        },
        {
            name: 'Ngưỡng an toàn',
            type: 'line',
            data: forecastData.value.map(() => kpiData.value.safetyThreshold),
            lineStyle: { color: '#dc2626', type: 'dashed', width: 2 },
            itemStyle: { color: '#dc2626' },
        },
    ],
}))

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cas002.style.css"></style>
