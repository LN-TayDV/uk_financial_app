<template>
    <screen-template :title="t('ACC001_1')" screen-id="ACC001A">
        <template #actions>
            <button class="btn btn--outline" @click="exportData">
                <span aria-hidden="true">⬇</span>
                {{ t('ACC001_4') }}
            </button>
            <button class="btn btn--outline" @click="refreshData">
                <span aria-hidden="true">🔄</span>
                {{ t('ACC001_REFRESH') }}
            </button>
        </template>

        <div class="acc001">
            <!-- Page Header -->
            <div class="section-header">
                <div>
                    <h1 class="section-header__title">{{ t('ACC001_2') }}</h1>
                    <nav class="breadcrumb">
                        <a href="#" @click.prevent>{{ t('ACC001_26') }}</a>
                        <span class="breadcrumb__sep">/</span>
                        <a href="#" @click.prevent>{{ t('ACC001_27') }}</a>
                        <span class="breadcrumb__sep">/</span>
                        <span class="breadcrumb__current">{{ t('ACC001_2') }}</span>
                    </nav>
                </div>
                <div class="section-header__nav">
                    <label class="sr-only">{{ t('ACC001_3') }}</label>
                    <select v-model="period" class="filter-select">
                        <option value="ACC001_PERIOD_Q3">{{ t('ACC001_PERIOD_Q3') }}</option>
                        <option value="ACC001_PERIOD_Q2">{{ t('ACC001_PERIOD_Q2') }}</option>
                        <option value="ACC001_PERIOD_Q1">{{ t('ACC001_PERIOD_Q1') }}</option>
                    </select>
                </div>
            </div>

            <!-- KPI Strip: liquidity position vs policy threshold (MOCK period data, labeled) -->
            <div class="kpi-strip" v-if="movementsData && screenState !== 'LOADING'" role="region" :aria-label="t('ACC001_ARIA_KPI')">
                <div class="kpi-card kpi-card--positive">
                    <div class="kpi-card__label">{{ t('ACC001_5') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.totalInflow.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span></div>
                    <div class="kpi-card__sub">{{ t('ACC001_102') }}</div>
                </div>
                <div class="kpi-card kpi-card--negative">
                    <div class="kpi-card__label">{{ t('ACC001_6') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.totalOutflow.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span></div>
                    <div class="kpi-card__sub">{{ t('ACC001_102') }}</div>
                </div>
                <div class="kpi-card" :class="isBreach ? 'kpi-card--breach' : 'kpi-card--neutral'">
                    <div class="kpi-card__label">{{ t('ACC001_7') }}</div>
                    <div class="kpi-card__value" :class="movementsData.netFlow.value < 0 ? 'kpi-card__value--negative' : 'kpi-card__value--positive'">
                        {{ movementsData.netFlow.value >= 0 ? '+' : '' }}{{ fmtNum(movementsData.netFlow.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span>
                    </div>
                    <div class="kpi-card__sub">{{ t('ACC001_103') }}</div>
                </div>
                <div class="kpi-card" :class="isBreach ? 'kpi-card--warning' : ''">
                    <div class="kpi-card__label">{{ t('ACC001_8') }}</div>
                    <div class="kpi-card__value">{{ fmtNum(movementsData.safetyThreshold.value) }} <span class="kpi-card__unit">{{ t('ACC001_91') }}</span></div>
                    <div class="kpi-card__indicator" :class="isBreach ? 'kpi-card__indicator--breach' : 'kpi-card__indicator--positive'" role="status">
                        <span aria-hidden="true">{{ isBreach ? '⚠' : '✓' }}</span>
                        <span v-if="isBreach">{{ t('ACC001_44') }}<template v-if="movementsData.breachDate"> · {{ movementsData.breachDate }}</template></span>
                        <span v-else>{{ t('ACC001_45') }}</span>
                    </div>
                    <div class="kpi-card__sub">{{ t('ACC001_104') }}</div>
                </div>
            </div>

            <!-- Loading state -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('ACC001_37') }}
            </div>

            <!-- Error state -->
            <div v-if="screenState === 'ERROR'" class="state-error">
                <div class="error-banner">{{ errorMessage || t('ACC001_38') }}</div>
                <button class="btn btn--primary" @click="refreshData">{{ t('ACC001_39') }}</button>
            </div>

            <!-- Tab + Content Area -->
            <div v-if="screenState === 'LOADED' || screenState === 'SELECTED'" class="chart-section">
                <div class="chart-header">
                    <div>
                        <div class="chart-title">{{ t('ACC001_10') }}</div>
                        <div class="chart-caption">{{ t('ACC001_12_caption') }}</div>
                    </div>
                    <div class="tab-list">
                        <button
                            v-for="tab in tabs"
                            :key="tab.id"
                            :class="{ 'tab--active': activeTab === tab.id }"
                            class="tab"
                            @click="switchTab(tab.id as 'list' | 'category' | 'trend')"
                        >{{ t(tab.labelKey) }}</button>
                    </div>
                </div>

                <!-- List Tab -->
                    <div class="tab-content" v-if="activeTab === 'list'">
                    <div class="chart-caption">{{ t('ACC001_105') }}</div>

                    <!-- Filter bar: statement query parameters (category/type/status) -->
                    <div class="filter-bar" role="search" :aria-label="t('ACC001_ARIA_FILTERS')">
                        <div class="filter-group">
                            <label class="filter-label" for="acc001-f-cat">{{ t('ACC001_13') }}</label>
                            <select id="acc001-f-cat" v-model="filterCategory" class="filter-select">
                                <option value="">{{ t('ACC001_106') }}</option>
                                <option value="OPERATING">{{ t('ACC001_57') }}</option>
                                <option value="INVESTING">{{ t('ACC001_58') }}</option>
                                <option value="FINANCING">{{ t('ACC001_59') }}</option>
                            </select>
                        </div>
                        <div class="filter-group">
                            <label class="filter-label" for="acc001-f-status">{{ t('ACC001_14') }}</label>
                            <select id="acc001-f-status" v-model="filterStatus" class="filter-select">
                                <option value="">{{ t('ACC001_106') }}</option>
                                <option value="COMPLETED">{{ t('ACC001_47') }}</option>
                                <option value="PENDING">{{ t('ACC001_48') }}</option>
                                <option value="BREACH">{{ t('ACC001_44') }}</option>
                                <option value="FAILED">{{ t('ACC001_49') }}</option>
                            </select>
                        </div>
                        <div class="filter-group">
                            <label class="filter-label" for="acc001-f-type">{{ t('ACC001_15') }}</label>
                            <select id="acc001-f-type" v-model="filterType" class="filter-select">
                                <option value="">{{ t('ACC001_106') }}</option>
                                <option value="INFLOW">{{ t('ACC001_24') }}</option>
                                <option value="OUTFLOW">{{ t('ACC001_25') }}</option>
                            </select>
                        </div>
                        <div class="filter-group actions">
                            <button class="btn btn--primary btn--sm" type="button" @click="applyFilters">{{ t('ACC001_29') }}</button>
                            <button class="btn btn--outline btn--sm" type="button" @click="clearFilters">{{ t('ACC001_30') }}</button>
                        </div>
                        <div class="filter-note" v-if="movementsData">{{ t('ACC001_107') }} · {{ t('ACC001_102') }}</div>
                    </div>

                    <!-- Empty state -->
                    <div v-if="movementsData.statements.length === 0" class="empty-state">
                        <div class="empty-state__title">{{ t('ACC001_36') }}</div>
                        <div class="empty-state__hint">{{ t('ACC001_108') }}</div>
                    </div>

                    <!-- Data table: movement ledger (amounts in period unit; signed net/cumulative) -->
                    <div v-else class="data-table-wrap">
                        <table class="data-table" :aria-label="t('ACC001_ARIA_TABLE_LIST')">
                            <caption class="sr-only">{{ t('ACC001_2') }} — {{ t('ACC001_91') }} · {{ t('ACC001_102') }}</caption>
                            <thead>
                            <tr>
                                <th scope="col" class="sortable" @click="sortBy('date')">{{ t('ACC001_17') }}</th>
                                <th scope="col">{{ t('ACC001_95') }}</th>
                                <th scope="col" class="sortable" @click="sortBy('type')">{{ t('ACC001_15') }}</th>
                                <th scope="col">{{ t('ACC001_13') }}</th>
                                <th scope="col" class="sortable num" @click="sortBy('amount')">{{ t('ACC001_18') }}</th>
                                <th scope="col" class="sortable num" @click="sortBy('netAmount')">{{ t('ACC001_96') }}</th>
                                <th scope="col" class="sortable num" @click="sortBy('cumulative')">{{ t('ACC001_97') }}</th>
                                <th scope="col">{{ t('ACC001_14') }}</th>
                                <th scope="col">{{ t('ACC001_52') }}</th>
                                <th scope="col" class="col-actions">{{ t('ACC001_100') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr
                                v-for="stmt in movementsData.statements"
                                :key="stmt.id"
                                :class="{ 'row--breach': stmt.isBreachDate }"
                                @click="viewStatement(stmt.id)"
                                tabindex="0"
                                @keydown.enter.prevent="viewStatement(stmt.id)"
                            >
                                <td>{{ stmt.date }}</td>
                                <td class="ref-code">{{ stmt.reference }}</td>
                                <td><span :class="stmt.type === 'INFLOW' ? 'type-badge--inflow' : 'type-badge--outflow'" class="type-badge">{{ t('TRANSACTION_TYPE.' + stmt.type) }}</span></td>
                                <td>{{ t('FLOW_CATEGORY.' + stmt.category) }}</td>
                                <td class="amount num" :class="stmt.type === 'INFLOW' ? 'amount--positive' : 'amount--negative'">{{ stmt.type === 'INFLOW' ? '+' : '-' }}{{ fmtNum(stmt.amount) }}</td>
                                <td class="amount num" :class="(stmt.netAmount ?? 0) >= 0 ? 'amount--positive' : 'amount--negative'">{{ stmt.netAmount !== undefined ? (stmt.netAmount >= 0 ? '+' : '') + fmtNum(stmt.netAmount) : '—' }}</td>
                                <td class="amount cum num" :class="{ 'cum--below': (stmt.cumulative ?? 0) < movementsData.safetyThreshold.value }">
                                    {{ stmt.cumulative !== undefined ? (stmt.cumulative >= 0 ? '+' : '') + fmtNum(stmt.cumulative) : '—' }}
                                    <span v-if="stmt.isBreachDate" class="breach-mark" :title="t('ACC001_44')" aria-label="Breach">⚠</span>
                                </td>
                                <td><span :class="{
                                    'badge--completed': stmt.status === 'COMPLETED',
                                    'badge--pending': stmt.status === 'PENDING',
                                    'badge--breach': stmt.status === 'BREACH' || stmt.isBreachDate,
                                    'badge--failed': stmt.status === 'FAILED'
                                }" class="badge">{{ t('MOVEMENT_STATUS.' + (stmt.isBreachDate && stmt.status !== 'BREACH' ? 'BREACH' : stmt.status)) }}</span></td>
                                <td class="desc-cell">{{ stmt.description }}</td>
                                <td class="cell-actions">
                                    <button class="btn btn--outline btn--sm" type="button" @click.stop="viewStatement(stmt.id)">{{ t('ACC001_109') }}</button>
                                </td>
                            </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Pagination -->
                    <div class="pagination-bar" v-if="movementsData && movementsData.statements.length > 0">
                        <div class="pagination-info">
                            <span>{{ t('ACC001_35') }}</span>
                            <strong>{{ movementsData.pagination.total }}</strong>
                            <span>{{ t('ACC001_90') }}</span>
                        </div>
                        <div class="pagination-nav">
                            <button class="page-btn" :disabled="currentPage === 1" @click="prevPage">‹</button>
                            <span>{{ currentPage }}</span>
                            <span>/</span>
                            <span>{{ movementsData.pagination.totalPages }}</span>
                            <button class="page-btn" :disabled="currentPage >= movementsData.pagination.totalPages" @click="nextPage">›</button>
                        </div>
                    </div>
                </div>

                <!-- Category Tab -->
                <div class="tab-content" v-else-if="activeTab === 'category' && categoryData">
                    <div class="chart-split">
                        <div class="summary-panel">
                            <div class="summary-panel__title">{{ t('ACC001_70') }}</div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_5') }}</span>
                                <span class="summary-row__value summary-row__value--positive">{{ fmtNum(categoryData.totalInflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_6') }}</span>
                                <span class="summary-row__value summary-row__value--negative">{{ fmtNum(categoryData.totalOutflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_7') }}</span>
                                <span class="summary-row__value">{{ fmtNum(categoryData.totalInflow.value - categoryData.totalOutflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_71') }}</span>
                                <span class="summary-row__value">{{ categoryData.transactionCount }}</span>
                            </div>
                        </div>
                        <div class="chart-area">
                            <div class="chart-area__header">
                                <span class="chart-area__title">{{ t('ACC001_73') }}</span>
                            </div>
                            <FinoraChart :option="categoryChartOption" />
                        </div>
                    </div>
                </div>

                <!-- Trend Tab -->
                <div class="tab-content" v-else-if="activeTab === 'trend' && trendData">
                    <div class="chart-split">
                        <div class="summary-panel">
                            <div class="summary-panel__title">{{ t('ACC001_74') }}</div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_83') }}</span>
                                <span class="summary-row__value">{{ trendData.breachDate || t('ACC001_87') }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_75') }}</span>
                                <span class="summary-row__value summary-row__value--positive">{{ fmtNum(trendData.summary.avgDailyInflow.value) }}</span>
                            </div>
                            <div class="summary-row">
                                <span class="summary-row__label">{{ t('ACC001_76') }}</span>
                                <span class="summary-row__value summary-row__value--negative">{{ fmtNum(trendData.summary.avgDailyOutflow.value) }}</span>
                            </div>
                        </div>
                        <div class="chart-area">
                            <div class="chart-area__header">
                                <span class="chart-area__title">{{ t('ACC001_86') }}</span>
                            </div>
                            <FinoraChart :option="trendChartOption" />
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed} from 'vue'
import type {EChartsOption} from 'echarts'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import {
    activeTab,
    applyFilters,
    clearFilters,
    categoryData,
    currentPage,
    errorMessage,
    exportData,
    filterCategory,
    filterStatus,
    filterType,
    fmtNum,
    isBreach,
    movementsData,
    nextPage,
    period,
    prevPage,
    refreshData,
    screenState,
    sortBy,
    switchTab,
    trendData,
    t,
    viewStatement
} from './acc001.vm'

const tabs = [
    {id: 'list', labelKey: 'ACC001_12'},
    {id: 'category', labelKey: 'ACC001_11'},
    {id: 'trend', labelKey: 'ACC001_9'}
];

// SPEC §275: category allocation — inflow/outflow by operating/investing/financing (MOCK)
const categoryChartOption = computed<EChartsOption>(() => {
    const cats = categoryData.value.categories
    const unit = t('ACC001_91')
    return {
        tooltip: {
            trigger: 'axis',
            axisPointer: {type: 'shadow'},
            valueFormatter: (v) => `${fmtNum(Number(v ?? 0))} ${unit}`,
        },
        grid: {left: 64, right: 24, bottom: 48, top: 48, containLabel: true},
        legend: {top: 4, data: [t('ACC001_5'), t('ACC001_6')]},
        xAxis: {
            type: 'category',
            data: cats.map(c => t(`FLOW_CATEGORY.${c.category}`)),
            axisLabel: {fontSize: 11},
        },
        yAxis: {
            type: 'value',
            name: unit,
            nameTextStyle: {fontSize: 10},
            axisLabel: {formatter: (v: number) => fmtNum(v), fontSize: 11},
            splitLine: {lineStyle: {type: 'dashed', opacity: 0.5}},
        },
        series: [
            {
                name: t('ACC001_5'),
                type: 'bar',
                itemStyle: {color: '#16a34a', borderRadius: [2, 2, 0, 0]},
                data: cats.map(c => c.inflow),
                barMaxWidth: 42,
            },
            {
                name: t('ACC001_6'),
                type: 'bar',
                itemStyle: {color: '#dc2626', borderRadius: [2, 2, 0, 0]},
                data: cats.map(c => c.outflow),
                barMaxWidth: 42,
            },
        ],
    }
})

// SPEC §278: cumulative liquidity trend + safety threshold (breach risk view, MOCK)
const trendChartOption = computed<EChartsOption>(() => {
    const pts = trendData.value.points
    const unit = t('ACC001_91')
    return {
        tooltip: {
            trigger: 'axis',
            valueFormatter: (v) => `${fmtNum(Number(v ?? 0))} ${unit}`,
        },
        grid: {left: 64, right: 24, bottom: 56, top: 48, containLabel: true},
        legend: {top: 4, data: [t('ACC001_86'), t('ACC001_85')]},
        xAxis: {
            type: 'category',
            data: pts.map(p => p.date),
            axisLabel: {fontSize: 11, rotate: pts.length > 6 ? 20 : 0},
        },
        yAxis: {
            type: 'value',
            name: unit,
            nameTextStyle: {fontSize: 10},
            axisLabel: {formatter: (v: number) => fmtNum(v), fontSize: 11},
            splitLine: {lineStyle: {type: 'dashed', opacity: 0.5}},
        },
        series: [
            {
                name: t('ACC001_86'),
                type: 'line',
                smooth: true,
                symbol: 'circle',
                symbolSize: 6,
                itemStyle: {color: '#2563eb'},
                lineStyle: {width: 2.5},
                areaStyle: {color: 'rgba(37,99,235,0.08)'},
                data: pts.map(p => p.cumulative),
                markPoint: pts.some(p => p.isBreachDate) ? {
                    symbol: 'pin',
                    symbolSize: 46,
                    label: {fontSize: 10, formatter: t('ACC001_44')},
                    itemStyle: {color: '#dc2626'},
                    data: pts.filter(p => p.isBreachDate).map(p => ({
                        name: t('ACC001_83'),
                        coord: [p.date, p.cumulative],
                        value: t('ACC001_44'),
                    })),
                } : undefined,
            },
            {
                name: t('ACC001_85'),
                type: 'line',
                symbol: 'none',
                itemStyle: {color: '#dc2626'},
                lineStyle: {width: 2, type: 'dashed'},
                data: pts.map(p => p.threshold),
                markLine: {
                    silent: true,
                    symbol: 'none',
                    lineStyle: {opacity: 0},
                    data: [],
                },
            },
        ],
    }
})
</script>

<style scoped src="./acc001.style.css"></style>