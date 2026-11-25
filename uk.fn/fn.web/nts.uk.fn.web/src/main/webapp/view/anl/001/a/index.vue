<script lang="ts" setup>
/**
 * ANL 001 — A: Phân tích danh mục (Portfolio Analytics)
 * Template only — mọi logic/binding nằm ở `./anl001.a.vm.ts`.
 * Production format: app-page-layout + nts-button (uk.vue contract).
 */
import {onMounted, computed} from 'vue';

import {
    driftStatus,
    evidenceLabel,
    fmtComparisonValue,
    fmtMoney,
    fmtPct,
    periodLabels,
    periods,
    portfolios,
    t,
} from './anl001.a.vm';

const vm = getModel('ANL001_A');

function navigateToRoute(path: string, query?: Record<string, string>): void {
    const router = (window as unknown as {__VUE_ROUTER__?: {push?: (p: string, q?: Record<string, string>) => void}}).__VUE_ROUTER__;
    router?.push?.(`${path}${query ? '?' + new URLSearchParams(query).toString() : ''}`);
}

function goToRebalanceScreen() {
    vm.switchTab('rebalance');
    navigateToRoute('/view/anl/002/a', {portfolioId: vm.selectedPortfolio});
}

function onHoldingClick(symbol: string) {
    navigateToRoute('/view/sec/002/a', {securityId: symbol});
}

function diffClass(row: {diff: number | null; higherIsBetter: boolean; format: string}): string {
    if (row.diff === null) return '';
    if (row.diff === 0) return 'delta--flat';
    const good = row.higherIsBetter ? row.diff > 0 : row.diff < 0;
    return good ? 'delta--good' : 'delta--bad';
}

// Performance chart: portfolio vs benchmark line, re-derived theo kỳ đang chọn
const performanceChartOption = computed<Record<string, unknown>>(() => ({
    tooltip: {
        trigger: 'axis',
        valueFormatter: (v: number | string) => (typeof v === 'number' ? `${v.toFixed(2)}%` : `${v}`),
    },
    grid: {left: 56, right: 24, bottom: 48, top: 44},
    legend: {data: [t('ANL001A_57'), t('ANL001A_58')]},
    xAxis: {
        type: 'category',
        data: vm.performanceSeries.map((p) => p.period),
        axisLabel: {fontSize: 12},
    },
    yAxis: {
        type: 'value',
        name: t('ANL001A_66'),
        axisLabel: {formatter: (v: number) => `${v.toFixed(1)}%`, fontSize: 12},
    },
    series: [
        {
            name: t('ANL001A_57'),
            type: 'line',
            smooth: true,
            data: vm.performanceSeries.map((p) => p.portfolio),
            itemStyle: {color: '#2563eb'},
            lineStyle: {width: 3},
            areaStyle: {color: 'rgba(37,99,235,0.06)'},
        },
        {
            name: t('ANL001A_58'),
            type: 'line',
            smooth: true,
            data: vm.performanceSeries.map((p) => p.benchmark),
            itemStyle: {color: '#94a3b8'},
            lineStyle: {width: 2, type: 'dashed'},
        },
    ],
}));

// Allocation chart: pie / bar
const allocChartType = computed<'pie' | 'bar'>(() => 'pie');

const allocationChartOption = computed<Record<string, unknown>>(() => {
    const rows = vm.allocations;
    const isPie = allocChartType.value === 'pie';
    return {
        tooltip: {
            trigger: 'item',
            formatter: (p: {name: string; value: number}) => `${p.name}: ${p.value}%`,
        },
        legend: {bottom: 0, type: 'scroll'},
        series: [
            isPie
                ? {
                    name: t('ANL001A_69'),
                    type: 'pie',
                    radius: ['42%', '68%'],
                    center: ['50%', '45%'],
                    avoidLabelOverlap: true,
                    itemStyle: {borderColor: '#fff', borderWidth: 2},
                    label: {formatter: '{b}\n{d}%', fontSize: 11},
                    data: rows.map((a) => ({
                        name: a.sector,
                        value: a.current,
                        itemStyle: {color: vm.sectorColor(a.sector)},
                    })),
                }
                : {
                    name: t('ANL001A_70'),
                    type: 'bar',
                    barMaxWidth: 42,
                    itemStyle: {borderRadius: [4, 4, 0, 0]},
                    label: {show: true, position: 'top', formatter: '{c}%', fontSize: 11},
                    data: rows.map((a) => ({
                        name: a.sector,
                        value: a.current,
                        itemStyle: {color: vm.sectorColor(a.sector)},
                    })),
                },
        ],
    };
});

// Risk distribution histogram
const returnHistogram = computed(() => {
    const pts = vm.performanceSeries;
    const bins: {label: string; portfolio: number; benchmark: number}[] = [];
    const edges = [-20, -10, -5, 0, 5, 10, 20, 40, 100];
    for (let i = 0; i < edges.length - 1; i++) {
        const lo = edges[i], hi = edges[i + 1];
        const inBin = (v: number) => v >= lo && (i === edges.length - 2 ? v <= hi : v < hi);
        bins.push({
            label: `${lo}%…${hi}%`,
            portfolio: pts.filter((p) => inBin(p.portfolio)).length,
            benchmark: pts.filter((p) => inBin(p.benchmark)).length,
        });
    }
    return bins;
});

const riskDistributionOption = computed<Record<string, unknown>>(() => ({
    tooltip: {trigger: 'axis', axisPointer: {type: 'shadow'}},
    legend: {data: [t('ANL001A_57'), t('ANL001A_58')]},
    grid: {left: 48, right: 24, bottom: 56, top: 44},
    xAxis: {
        type: 'category',
        data: returnHistogram.value.map((b) => b.label),
        axisLabel: {fontSize: 10, interval: 0, rotate: 30},
    },
    yAxis: {
        type: 'value',
        name: t('ANL001A_53'),
        minInterval: 1,
        axisLabel: {fontSize: 12},
    },
    series: [
        {
            name: t('ANL001A_57'),
            type: 'bar',
            barGap: '10%',
            itemStyle: {color: '#2563eb'},
            data: returnHistogram.value.map((b) => b.portfolio),
        },
        {
            name: t('ANL001A_58'),
            type: 'bar',
            itemStyle: {color: '#94a3b8'},
            data: returnHistogram.value.map((b) => b.benchmark),
        },
    ],
}));

onMounted(() => {
    void vm.loadData();
});
</script>

<template>
    <app-page-layout :max-width="1440" align="center" class="anl001-a-page">
        <div :class="{'is-loading': vm.screenState === 'LOADING'}" class="anl001-container">
            <!-- Command Bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <h1 class="cmd-bar__title">{{ t('ANL001A_1') }}</h1>
                    <select v-model="vm.selectedPortfolio" :aria-label="t('ANL001A_2')" class="form-select" @change="vm.selectPortfolio(vm.selectedPortfolio)">
                        <option v-for="p in portfolios" :key="p.value" :value="p.value">{{ p.label }}</option>
                    </select>
                </div>
                <div class="cmd-bar__right">
                    <button :aria-label="t('ANL001A_4')" class="btn btn--outline btn--icon" @click="vm.onRefresh">
                        🔄 {{ t('ANL001A_4') }}
                    </button>
                    <button :aria-label="t('ANL001A_50')" class="btn btn--outline btn--icon" @click="vm.onExport">
                        📥 {{ t('ANL001A_50') }}
                    </button>
                    <button class="btn btn--primary" @click="goToRebalanceScreen">
                        {{ t('ANL001A_49') }}
                    </button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div class="kpi-strip" role="region" :aria-label="t('ANL001A_1')">
                <div id="kpi-alpha-card" :class="'kpi-card--' + vm.alphaClass" class="kpi-card">
                    <div class="kpi-card__label">{{ t('ANL001A_18') }}</div>
                    <div id="anl001-kpi-alpha" :class="'kpi-card__value--' + vm.alphaClass" class="kpi-card__value">
                        {{ vm.alphaValue }}
                    </div>
                    <div class="kpi-card__sub">{{ t('ANL001A_104') }}</div>
                </div>
                <div id="kpi-beta-card" class="kpi-card" :class="'kpi-card--' + vm.betaClass">
                    <div class="kpi-card__label">{{ t('ANL001A_19') }}</div>
                    <div class="kpi-card__value kpi-card__value--neutral">{{ vm.betaValue }}</div>
                </div>
                <div id="kpi-total-return-card" :class="'kpi-card--' + vm.totalReturnClass" class="kpi-card">
                    <div class="kpi-card__label">{{ t('ANL001A_2') }}</div>
                    <div id="anl001-kpi-total-return" :class="'kpi-card__value--' + vm.totalReturnClass" class="kpi-card__value">
                        {{ vm.totalReturnValue }}
                    </div>
                </div>
                <div id="kpi-ytd-card" :class="'kpi-card--' + vm.ytdClass" class="kpi-card">
                    <div class="kpi-card__label">{{ t('ANL001A_48') }}</div>
                    <div id="anl001-kpi-ytd" :class="'kpi-card__value--' + vm.ytdClass" class="kpi-card__value">
                        {{ vm.ytdValue }}
                    </div>
                </div>
            </div>

            <!-- Provenance bar -->
            <div v-if="vm.asOfLabel" class="provenance-bar" aria-live="polite">
                <span class="provenance-bar__text">{{ vm.asOfLabel }} · {{ t('ANL001A_56') }}</span>
            </div>

            <!-- Tab Container -->
            <div class="tab-container">
                <div class="tab-strip" role="tablist" :aria-label="t('ANL001A_46')">
                    <button
                        :aria-selected="vm.currentTab === 'performance'"
                        :class="{active: vm.currentTab === 'performance'}"
                        class="tab"
                        role="tab"
                        @click="vm.switchTab('performance')"
                    >{{ t('ANL001A_6') }}</button>
                    <button
                        :aria-selected="vm.currentTab === 'allocation'"
                        :class="{active: vm.currentTab === 'allocation'}"
                        class="tab"
                        role="tab"
                        @click="vm.switchTab('allocation')"
                    >{{ t('ANL001A_7') }}</button>
                    <button
                        :aria-selected="vm.currentTab === 'risk'"
                        :class="{active: vm.currentTab === 'risk'}"
                        class="tab"
                        role="tab"
                        @click="vm.switchTab('risk')"
                    >{{ t('ANL001A_8') }}</button>
                    <button
                        :aria-selected="vm.currentTab === 'rebalance'"
                        :class="{active: vm.currentTab === 'rebalance'}"
                        class="tab"
                        role="tab"
                        @click="vm.switchTab('rebalance')"
                    >{{ t('ANL001A_9') }}</button>
                </div>

                <!-- Performance Tab -->
                <div id="tab-performance" :class="{active: vm.currentTab === 'performance'}" class="tab-content" role="tabpanel">
                    <div class="tab-header">
                        <div>
                            <h3>{{ t('ANL001A_13') }}</h3>
                            <p class="section-note">{{ t('ANL001A_56') }}</p>
                        </div>
                        <div class="period-selector" role="group" :aria-label="t('ANL001A_54')">
                            <button
                                v-for="p in periods"
                                :key="p"
                                :class="{active: vm.currentPeriod === p}"
                                class="period-btn"
                                type="button"
                                @click="vm.changePeriod(p)"
                            >{{ t(periodLabels[p]) }}</button>
                        </div>
                    </div>

                    <div class="performance-layout">
                        <!-- Chart panel -->
                        <figure class="chart-figure">
                            <div class="chart-placeholder"></div>
                            <figcaption class="sr-only">{{ t('ANL001A_13') }}</figcaption>
                        </figure>

                        <!-- Holdings table panel -->
                        <div class="holdings-panel">
                            <h3 class="section-title">{{ t('ANL001A_36') }}</h3>
                            <div class="table-section" role="region" :aria-label="t('ANL001A_36')">
                                <table class="data-table" role="grid" :aria-label="t('ANL001A_36')">
                                    <thead>
                                        <tr role="row">
                                            <th role="columnheader" scope="col">{{ t('ANL001A_10') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001A_13') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001A_14') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001A_15') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001A_16') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="h in vm.holdings" :key="h.symbol" role="row" @click="onHoldingClick(h.symbol)" style="cursor: pointer;">
                                            <th role="rowheader" scope="row">
                                                <div class="asset-cell">
                                                    <div class="ticker-badge" :style="{background: vm.sectorColor(h.sector)}">{{ h.symbol }}</div>
                                                    <div>
                                                        <b>{{ h.name }}</b><small>{{ h.sector }}</small>
                                                    </div>
                                                </div>
                                            </th>
                                            <td class="num" role="gridcell">{{ h.percentage.toFixed(1) }}%</td>
                                            <td class="num" role="gridcell">{{ fmtMoney(h.value) }}</td>
                                            <td class="num" role="gridcell">
                                                <span :class="['delta-cell', h.gainLoss >= 0 ? 'delta--positive' : 'delta--negative']">
                                                    {{ h.gainLoss >= 0 ? '+' : '' }}{{ fmtMoney(Math.abs(h.gainLoss)) }} ({{ h.gainLoss >= 0 ? '+' : '' }}{{ h.gainLossPct.toFixed(1) }}%)
                                                </span>
                                            </td>
                                            <td role="gridcell">
                                                <span :class="['trend-indicator', 'trend--' + h.trend]">
                                                    {{ h.trend === 'up' ? '↗' : h.trend === 'down' ? '↘' : '→' }}
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>

                    <!-- Trend matrix -->
                    <div class="analysis-block" role="region" :aria-label="t('ANL001A_77')">
                        <h3 class="section-title">{{ t('ANL001A_77') }}</h3>
                        <div class="table-section">
                            <table class="anl-matrix" role="grid" :aria-label="t('ANL001A_77')">
                                <caption class="sr-only">{{ t('ANL001A_77') }}</caption>
                                <thead>
                                    <tr role="row">
                                        <th role="columnheader" scope="col">{{ t('ANL001A_80') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_56') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_57') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_18') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="cell in vm.trendMatrix" :key="cell.period" role="row">
                                        <th role="rowheader" scope="row">{{ cell.period }}</th>
                                        <td class="num" role="gridcell">{{ fmtPct(cell.portfolio) }}</td>
                                        <td class="num" role="gridcell">{{ fmtPct(cell.benchmark) }}</td>
                                        <td class="num" role="gridcell">
                                            <span :class="cell.alpha >= 0 ? 'delta--positive' : 'delta--negative'">{{ fmtPct(cell.alpha) }}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Attribution -->
                    <div class="analysis-block" role="region" :aria-label="t('ANL001A_96')">
                        <h3 class="section-title">{{ t('ANL001A_96') }}</h3>
                        <div class="table-section">
                            <table class="anl-matrix" role="grid" :aria-label="t('ANL001A_96')">
                                <caption class="sr-only">{{ t('ANL001A_96') }}</caption>
                                <thead>
                                    <tr role="row">
                                        <th role="columnheader" scope="col">{{ t('ANL001A_17') }}</th>
                                        <th role="columnheader" scope="col">{{ t('ANL001A_55') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_91') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_15') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_92') }} (pp)</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in vm.attributionRows" :key="row.symbol" role="row">
                                        <th role="rowheader" scope="row">{{ row.symbol }}</th>
                                        <td role="gridcell">{{ row.name }} · {{ row.sector }}</td>
                                        <td class="num" role="gridcell">{{ row.weight.toFixed(1) }}%</td>
                                        <td class="num" role="gridcell">
                                            <span :class="row.gainLossPct >= 0 ? 'delta--positive' : 'delta--negative'">{{ fmtPct(row.gainLossPct) }}</span>
                                        </td>
                                        <td class="num" role="gridcell">
                                            <span :class="row.contributionPp >= 0 ? 'delta--positive' : 'delta--negative'">{{ fmtPct(row.contributionPp) }}</span>
                                        </td>
                                    </tr>
                                    <tr class="anl-matrix__total" role="row">
                                        <th role="rowheader" scope="row" colspan="2">{{ t('ANL001A_96') }}</th>
                                        <td class="num" role="gridcell" colspan="2">—</td>
                                        <td class="num" role="gridcell">{{ vm.totalAttribution >= 0 ? '+' : '' }}{{ vm.totalAttribution.toFixed(1) }} pp</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p class="section-note">{{ t('ANL001A_82') }}: contribution = weight × P&L% · {{ t('ANL001A_83') }}: holdings · {{ t('ANL001A_84') }}: {{ evidenceLabel('DERIVED') }}</p>
                    </div>
                </div>

                <!-- Allocation Tab -->
                <div id="tab-allocation" :class="{active: vm.currentTab === 'allocation'}" class="tab-content" role="tabpanel">
                    <div class="tab-header">
                        <div>
                            <h3>{{ t('ANL001A_7') }}</h3>
                            <p class="section-note">{{ t('ANL001A_51') }} vs {{ t('ANL001A_82') }}</p>
                        </div>
                        <div class="chart-toggle" role="group" :aria-label="t('ANL001A_7')">
                            <button
                                :class="{active: allocChartType === 'pie'}"
                                :aria-pressed="allocChartType === 'pie'"
                                class="chart-btn"
                                type="button"
                            >🥧 {{ t('ANL001A_67') }}</button>
                            <button
                                :class="{active: allocChartType === 'bar'}"
                                :aria-pressed="allocChartType === 'bar'"
                                class="chart-btn"
                                type="button"
                            >📊 {{ t('ANL001A_68') }}</button>
                        </div>
                    </div>

                    <div class="allocation-layout">
                        <figure class="chart-figure">
                            <div class="chart-placeholder"></div>
                            <figcaption class="sr-only">{{ t('ANL001A_7') }}</figcaption>
                        </figure>

                        <div class="breakdown-panel">
                            <h3 class="section-title">{{ t('ANL001A_69') }}</h3>
                            <div class="table-section" role="region" :aria-label="t('ANL001A_7')">
                                <table class="data-table" role="grid" :aria-label="t('ANL001A_7')">
                                    <thead>
                                        <tr role="row">
                                            <th role="columnheader" scope="col">{{ t('ANL001A_9') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001A_49') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001A_51') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001A_82') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001A_61') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="a in vm.allocations" :key="a.sector" role="row">
                                            <th role="rowheader" scope="row"><span class="sector-name">{{ a.sector }}</span></th>
                                            <td class="num" role="gridcell">{{ a.current.toFixed(1) }}%</td>
                                            <td class="num" role="gridcell">{{ a.target.toFixed(1) }}%</td>
                                            <td class="num" role="gridcell">{{ a.drift > 0 ? '+' : '' }}{{ a.drift.toFixed(1) }}%</td>
                                            <td role="gridcell">
                                                <span :class="['status-badge', 'status-badge--' + driftStatus(a.drift)]">
                                                    {{ driftStatus(a.drift) === 'breach' ? t('ANL001A_63') : t('ANL001A_62') }}
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>

                            <div class="drift-summary">
                                <div class="summary-item">
                                    <span class="summary-label">Tổng drift</span>
                                    <span class="summary-value" :class="vm.totalDriftClass">{{ vm.totalDrift >= 0 ? '+' : '' }}{{ vm.totalDrift.toFixed(1) }}%</span>
                                </div>
                                <div class="summary-item">
                                    <span class="summary-label">Vượt ngưỡng</span>
                                    <span class="summary-value breach-count">{{ vm.breachCount }}</span>
                                </div>
                                <div class="summary-item">
                                    <span class="summary-label">Đề xuất</span>
                                    <button class="btn btn--outline btn--sm" @click="vm.switchTab('rebalance')">
                                        {{ t('ANL001A_49') }}
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Risk Tab -->
                <div id="tab-risk" :class="{active: vm.currentTab === 'risk'}" class="tab-content" role="tabpanel">
                    <h3 class="section-title">{{ t('ANL001A_38') }}</h3>

                    <!-- Risk Metrics Grid -->
                    <div class="risk-metrics-grid" role="region" :aria-label="t('ANL001A_38')">
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_21') }}</div>
                            <div class="risk-metric__value">{{ fmtPct(vm.risk?.volatility ?? 0) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_97') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_25') }}</div>
                            <div class="risk-metric__value">{{ fmtPct(vm.risk?.var95 ?? 0) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_25') }} · {{ t('ANL001A_101') }}: {{ vm.risk?.period ?? '1Y' }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_22') }}</div>
                            <div class="risk-metric__value">{{ (vm.risk?.sharpe ?? 0).toFixed(2) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_22') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_24') }}</div>
                            <div class="risk-metric__value">{{ fmtPct(vm.risk?.maxDrawdown ?? 0) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_24') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_23') }}</div>
                            <div class="risk-metric__value">{{ (vm.risk?.sortino ?? 0).toFixed(2) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_23') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_27') }}</div>
                            <div class="risk-metric__value">{{ fmtPct(vm.risk?.trackingError ?? 0) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_27') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_26') }}</div>
                            <div class="risk-metric__value">{{ fmtPct(vm.risk?.cvar ?? 0) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_26') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_29') }}</div>
                            <div class="risk-metric__value">{{ (vm.risk?.infoRatio ?? 0).toFixed(2) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_29') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_19') }}</div>
                            <div class="risk-metric__value">{{ vm.betaValue }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_19') }} · {{ t('ANL001A_102') }}</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_98') }}</div>
                            <div class="risk-metric__value">{{ vm.treynorValue }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_98') }} [CC-ANL-001-01]</div>
                        </div>
                        <div class="risk-metric">
                            <div class="risk-metric__label">{{ t('ANL001A_88') }}</div>
                            <div class="risk-metric__value">{{ (vm.risk?.correlation ?? 0).toFixed(2) }}</div>
                            <div class="risk-metric__sub">{{ t('ANL001A_88') }} · {{ t('ANL001A_100') }}</div>
                        </div>
                    </div>

                    <!-- Comparison matrix -->
                    <div class="analysis-block" role="region" :aria-label="t('ANL001A_78')">
                        <h3 class="section-title">{{ t('ANL001A_78') }}</h3>
                        <div class="table-section">
                            <table class="anl-matrix" role="grid" :aria-label="t('ANL001A_78')">
                                <caption class="sr-only">{{ t('ANL001A_78') }}</caption>
                                <thead>
                                    <tr role="row">
                                        <th role="columnheader" scope="col">{{ t('ANL001A_59') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_56') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_57') }}</th>
                                        <th role="columnheader" scope="col" class="num">{{ t('ANL001A_80') }}</th>
                                        <th role="columnheader" scope="col">{{ t('ANL001A_82') }}</th>
                                        <th role="columnheader" scope="col">{{ t('ANL001A_84') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in vm.comparisonRows" :key="row.id" role="row">
                                        <th role="rowheader" scope="row">{{ t(row.labelKey) }}</th>
                                        <td class="num" role="gridcell">{{ fmtComparisonValue(row, row.portfolio) }}</td>
                                        <td class="num" role="gridcell">{{ fmtComparisonValue(row, row.benchmark) }}</td>
                                        <td class="num" role="gridcell">
                                            <span v-if="row.diff !== null" :class="diffClass(row)">{{ fmtComparisonValue(row, row.diff) }}</span>
                                            <span v-else>—</span>
                                        </td>
                                        <td role="gridcell">{{ row.formula }}</td>
                                        <td role="gridcell">
                                            <span :class="['evidence-chip', 'evidence-chip--' + row.evidence.toLowerCase()]">{{ evidenceLabel(row.evidence) }}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Traceability -->
                    <div class="analysis-block" role="region" :aria-label="t('ANL001A_89')">
                        <h3 class="section-title">{{ t('ANL001A_89') }}</h3>
                        <div class="table-section">
                            <table class="anl-matrix" role="grid" :aria-label="t('ANL001A_89')">
                                <caption class="sr-only">{{ t('ANL001A_89') }}</caption>
                                <thead>
                                    <tr role="row">
                                        <th role="columnheader" scope="col">{{ t('ANL001A_90') }}</th>
                                        <th role="columnheader" scope="col">{{ t('ANL001A_84') }}</th>
                                        <th role="columnheader" scope="col">{{ t('ANL001A_85') }}</th>
                                        <th role="columnheader" scope="col">{{ t('ANL001A_86') }}</th>
                                        <th role="columnheader" scope="col">{{ t('ANL001A_87') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="tr in vm.metricTraces" :key="tr.id" role="row">
                                        <th role="rowheader" scope="row">{{ t(tr.labelKey) }}</th>
                                        <td role="gridcell" class="mono">{{ tr.formula }}</td>
                                        <td role="gridcell">{{ tr.source }}</td>
                                        <td role="gridcell">{{ tr.period }}</td>
                                        <td role="gridcell">{{ tr.unit }}</td>
                                        <td role="gridcell">
                                            <span :class="['evidence-chip', 'evidence-chip--' + tr.evidence.toLowerCase()]">{{ evidenceLabel(tr.evidence) }}</span>
                                            <small v-if="tr.bookRef" class="trace-ref">· {{ tr.bookRef }}</small>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Risk distribution -->
                    <div class="risk-distribution" role="region" :aria-label="t('ANL001A_32')">
                        <h3 class="section-title">{{ t('ANL001A_32') }}</h3>
                        <figure class="chart-figure chart-figure--flush">
                            <div class="chart-placeholder"></div>
                            <figcaption class="sr-only">{{ t('ANL001A_32') }}</figcaption>
                        </figure>
                        <p class="section-note">{{ t('ANL001A_56') }}</p>
                    </div>
                </div>

                <!-- Rebalance Tab -->
                <div id="tab-rebalance" :class="{active: vm.currentTab === 'rebalance'}" class="tab-content" role="tabpanel">
                    <div class="rebalance-tab">
                        <div class="rebalance-summary-card">
                            <h3 class="rebalance-title">{{ t('ANL001A_75') }}</h3>
                            <div class="rebalance-metrics">
                                <div class="rebalance-metric">
                                    <span class="rebalance-metric__label">{{ t('ANL001A_30') }} (Σ|drift|)</span>
                                    <span class="rebalance-metric__value" :class="vm.totalDriftClass">{{ vm.totalDrift.toFixed(1) }}%</span>
                                </div>
                                <div class="rebalance-metric">
                                    <span class="rebalance-metric__label">{{ t('ANL001A_31') }}</span>
                                    <span class="rebalance-metric__value">{{ vm.breachCount }}</span>
                                </div>
                                <div class="rebalance-metric">
                                    <span class="rebalance-metric__label">{{ t('ANL001A_76') }}</span>
                                    <span class="rebalance-metric__value">±{{ vm.driftThreshold }}%</span>
                                </div>
                            </div>
                            <div class="rebalance-action" :class="{'show-cta': vm.totalDrift > 10}">
                                <p class="rebalance-hint">
                                    {{ vm.totalDrift > 10 ? t('ANL001A_72') : t('ANL001A_62') }}
                                </p>
                                <button
                                    id="anl001-rebalance-cta"
                                    class="btn btn--primary"
                                    :disabled="vm.totalDrift <= 10"
                                    @click="goToRebalanceScreen"
                                >
                                    {{ t('ANL001A_49') }} → ANL-002
                                </button>
                            </div>
                        </div>

                        <div class="rebalance-preview">
                            <h3 class="section-title">{{ t('ANL001A_74') }}</h3>
                            <div class="table-section">
                                <table class="data-table" role="grid" :aria-label="t('ANL001A_74')">
                                    <thead>
                                        <tr role="row">
                                            <th role="columnheader" scope="col">{{ t('ANL001A_70') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001A_10') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001A_14') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001A_55') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="row in vm.previewTrades" :key="row.symbol" role="row">
                                            <td role="gridcell">
                                                <span :class="['trade-badge', row.action === 'BUY' ? 'trade-badge--buy' : 'trade-badge--sell']">
                                                    {{ row.action === 'BUY' ? t('ANL001A_70') : t('ANL001A_72') }}
                                                </span>
                                            </td>
                                            <td role="gridcell"><strong class="symbol-cell">{{ row.symbol }}</strong></td>
                                            <td class="num" role="gridcell">{{ fmtMoney(row.value) }}</td>
                                            <td role="gridcell"><span class="reason-text">{{ row.reason }}</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="vm.showToast" :class="'toast--' + vm.toastType" aria-live="polite" class="toast" role="status">
                {{ vm.toastMessage }}
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./anl001.a.style.css"></style>
