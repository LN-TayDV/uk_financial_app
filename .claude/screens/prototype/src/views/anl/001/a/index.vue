<template>
    <screen-template :title="t('ANL001_1')" screen-id="ANL001A">
        <div :class="{ 'is-loading': screenState === 'LOADING' }" class="anl001">
            <div class="anl001-container">
                <!-- Command Bar -->
                <div class="cmd-bar">
                    <div class="cmd-bar__left">
                        <h1 class="cmd-bar__title">{{ t('ANL001_1') }}</h1>
                        <select v-model="selectedPortfolio" :aria-label="t('ANL001_2')" class="form-select"
                                @change="selectPortfolio(selectedPortfolio)">
                            <option v-for="p in portfolios" :key="p.value" :value="p.value">{{ p.label }}</option>
                        </select>
                    </div>
                    <div class="cmd-bar__right">
                        <button :aria-label="t('ANL001_4')" class="btn btn--outline btn--icon" @click="onRefresh">
                            🔄 {{ t('ANL001_4') }}
                        </button>
                        <button :aria-label="t('ANL001_5')" class="btn btn--outline btn--icon" @click="onExport">
                            📥 {{ t('ANL001_5') }}
                        </button>
                        <button class="btn btn--primary" @click="goToRebalance">
                            {{ t('ANL001_47') }}
                        </button>
                    </div>
                </div>

                <!-- KPI Strip -->
                <div class="kpi-strip" role="region" :aria-label="t('ANL001_ARIA_KPI')">
                    <div id="kpi-alpha-card" :class="'kpi-card--' + alphaClass" class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL001_20') }}</div>
                        <div id="anl001-kpi-alpha" :class="'kpi-card__value--' + alphaClass" class="kpi-card__value">
                            {{ alphaValue }}
                        </div>
                        <div class="kpi-card__sub">{{ t('ANL001_102') }}</div>
                    </div>
                    <div id="kpi-beta-card" class="kpi-card" :class="'kpi-card--' + betaClass">
                        <div class="kpi-card__label">{{ t('ANL001_21') }}</div>
                        <div id="anl001-kpi-beta" class="kpi-card__value kpi-card__value--neutral">{{ betaValue }}</div>
                    </div>
                    <div id="kpi-total-return-card" :class="'kpi-card--' + totalReturnClass" class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL001_10') }}</div>
                        <div id="anl001-kpi-total-return" :class="'kpi-card__value--' + totalReturnClass"
                             class="kpi-card__value">{{ totalReturnValue }}
                        </div>
                    </div>
                    <div id="kpi-ytd-card" :class="'kpi-card--' + ytdClass" class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL001_22') }}</div>
                        <div id="anl001-kpi-ytd" :class="'kpi-card__value--' + ytdClass" class="kpi-card__value">
                            {{ ytdValue }}
                        </div>
                    </div>
                </div>

                <!-- Provenance bar (fix UX-ANL001-07: as-of + nguồn truy vết) -->
                <div v-if="asOfLabel" class="provenance-bar" aria-live="polite">
                    <span class="provenance-bar__text">{{ asOfLabel }} · {{ t('ANL001_56') }}</span>
                </div>

                <!-- Tab Container -->
                <div class="tab-container">
                    <div class="tab-strip" role="tablist" :aria-label="t('ANL001_ARIA_TABS')">
                        <button
                            :aria-selected="currentTab === 'performance'"
                            :class="{ active: currentTab === 'performance' }"
                            class="tab"
                            role="tab"
                            @click="switchTab('performance')"
                        >{{ t('ANL001_6') }}
                        </button>
                        <button
                            :aria-selected="currentTab === 'allocation'"
                            :class="{ active: currentTab === 'allocation' }"
                            class="tab"
                            role="tab"
                            @click="switchTab('allocation')"
                        >{{ t('ANL001_7') }}
                        </button>
                        <button
                            :aria-selected="currentTab === 'risk'"
                            :class="{ active: currentTab === 'risk' }"
                            class="tab"
                            role="tab"
                            @click="switchTab('risk')"
                        >{{ t('ANL001_8') }}
                        </button>
                        <button
                            :aria-selected="currentTab === 'rebalance'"
                            :class="{ active: currentTab === 'rebalance' }"
                            class="tab"
                            role="tab"
                            @click="switchTab('rebalance')"
                        >{{ t('ANL001_9') }}
                        </button>
                    </div>

                    <!-- Performance Tab -->
                    <div id="tab-performance" :class="{ active: currentTab === 'performance' }" class="tab-content"
                         role="tabpanel">
                        <div class="tab-header">
                            <div>
                                <h3>{{ t('ANL001_13') }}</h3>
                                <p class="section-note">{{ t('ANL001_56') }}</p>
                            </div>
                            <div class="period-selector" role="group" :aria-label="t('ANL001_54')">
                                <button
                                    v-for="p in periods"
                                    :key="p"
                                    :class="{ active: currentPeriod === p }"
                                    class="period-btn"
                                    type="button"
                                    @click="changePeriod(p)"
                                >{{ t(periodLabels[p]) }}
                                </button>
                            </div>
                        </div>

                        <div class="performance-layout">
                            <!-- Chart panel -->
                            <figure class="chart-figure">
                                <FinoraChart :option="performanceChartOption" />
                                <figcaption class="sr-only">{{ t('ANL001_13') }}</figcaption>
                            </figure>

                            <!-- Holdings table panel -->
                            <div class="holdings-panel">
                                <h3 class="section-title">{{ t('ANL001_37') }}</h3>
                                <div class="table-section" role="region" :aria-label="t('ANL001_37')">
                                    <FinoraTable
                                        :columns="holdingsTableColumns"
                                        :data="holdings"
                                        :loading="false"
                                        :striped="true"
                                        :rowClickable="true"
                                        :showSearch="false"
                                        :showFilters="false"
                                        :showPagination="false"
                                        :emptyMessage="t('ANL001_34')"
                                        :itemLabel="'chứng khoán'"
                                        :pageSize="20"
                                        @row-click="onHoldingClick"
                                    >
                                        <!-- Symbol: asset cell -->
                                        <template #cell-symbol="{ row }">
                                            <div class="asset-cell">
                                                <div class="ticker-badge" :style="{ background: sectorColor(row.sector) }">
                                                    {{ row.symbol }}
                                                </div>
                                                <div>
                                                    <b>{{ row.name }}</b>
                                                    <small>{{ row.sector }}</small>
                                                </div>
                                            </div>
                                        </template>

                                        <!-- Weight: percent -->
                                        <template #cell-percentage="{ value }">
                                            <span class="num weight-cell">{{ value.toFixed(1) }}%</span>
                                        </template>

                                        <!-- Value: currency -->
                                        <template #cell-value="{ value }">
                                            <span class="num">{{ fmtMoney(value) }}</span>
                                        </template>

                                        <!-- Gain/Loss: delta -->
                                        <template #cell-gainLoss="{ row }">
                                            <span
                                                :class="[
                                                    'delta-cell',
                                                    row.gainLoss >= 0 ? 'delta--positive' : 'delta--negative'
                                                ]"
                                            >
                                                {{ row.gainLoss >= 0 ? '+' : '' }}{{ fmtMoney(Math.abs(row.gainLoss)) }}
                                                ({{ row.gainLoss >= 0 ? '+' : '' }}{{ row.gainLossPct.toFixed(1) }}%)
                                            </span>
                                        </template>

                                        <!-- Trend: indicator -->
                                        <template #cell-trend="{ row }">
                                            <span
                                                :class="['trend-indicator', 'trend--' + row.trend]"
                                            >
                                                {{ row.trend === 'up' ? '↗' : row.trend === 'down' ? '↘' : '→' }}
                                            </span>
                                        </template>
                                    </FinoraTable>
                                </div>
                            </div>
                        </div>

                        <!-- MA TRẬN XU HƯỚNG (trend matrix) — lợi nhuận theo kỳ, danh mục vs benchmark, alpha theo kỳ -->
                        <div class="analysis-block" role="region" :aria-label="t('ANL001_76')">
                            <h3 class="section-title">{{ t('ANL001_76') }}</h3>
                            <div class="table-section">
                                <table class="anl-matrix" role="grid" :aria-label="t('ANL001_76')">
                                    <caption class="sr-only">{{ t('ANL001_76') }}</caption>
                                    <thead>
                                        <tr role="row">
                                            <th role="columnheader" scope="col">{{ t('ANL001_101') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_57') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_58') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_20') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="cell in trendMatrix" :key="cell.period" role="row">
                                            <th role="rowheader" scope="row">{{ cell.period }}</th>
                                            <td class="num" role="gridcell">{{ fmtPct(cell.portfolio) }}</td>
                                            <td class="num" role="gridcell">{{ fmtPct(cell.benchmark) }}</td>
                                            <td class="num" role="gridcell">
                                                <span :class="cell.alpha >= 0 ? 'delta--positive' : 'delta--negative'">
                                                    {{ fmtPct(cell.alpha) }}
                                                </span>
                                            </td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                        </div>

                        <!-- BRIDGE ĐÓNG GÓP (attribution) — ai tạo lợi nhuận danh mục -->
                        <div class="analysis-block" role="region" :aria-label="t('ANL001_91')">
                            <h3 class="section-title">{{ t('ANL001_91') }}</h3>
                            <div class="table-section">
                                <table class="anl-matrix" role="grid" :aria-label="t('ANL001_91')">
                                    <caption class="sr-only">{{ t('ANL001_91') }}</caption>
                                    <thead>
                                        <tr role="row">
                                            <th role="columnheader" scope="col">{{ t('ANL001_15') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_55') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_89') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_90') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_88') }} (pp)</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="row in attributionRows" :key="row.symbol" role="row">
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
                                            <th role="rowheader" scope="row" colspan="2">{{ t('ANL001_91') }}</th>
                                            <td class="num" role="gridcell" colspan="2">—</td>
                                            <td class="num" role="gridcell">{{ totalAttribution >= 0 ? '+' : '' }}{{ totalAttribution.toFixed(1) }} pp</td>
                                        </tr>
                                    </tbody>
                                </table>
                            </div>
                            <p class="section-note">{{ t('ANL001_80') }}: contribution = weight × P&L% · {{ t('ANL001_81') }}: holdings · {{ t('ANL001_82') }}: {{ evidenceLabel('DERIVED') }}</p>
                        </div>
                    </div>

                    <!-- Allocation Tab -->
                    <div id="tab-allocation" :class="{ active: currentTab === 'allocation' }" class="tab-content"
                         role="tabpanel">
                        <div class="tab-header">
                            <div>
                                <h3>{{ t('ANL001_7') }}</h3>
                                <p class="section-note">{{ t('ANL001_49') }} vs {{ t('ANL001_50') }}</p>
                            </div>
                            <div class="chart-toggle" role="group" :aria-label="t('ANL001_7')">
                                <button
                                    :class="{ active: allocChartType === 'pie' }"
                                    :aria-pressed="allocChartType === 'pie'"
                                    class="chart-btn"
                                    type="button"
                                    @click="allocChartType = 'pie'"
                                >🥧 {{ t('ANL001_66') }}</button>
                                <button
                                    :class="{ active: allocChartType === 'bar' }"
                                    :aria-pressed="allocChartType === 'bar'"
                                    class="chart-btn"
                                    type="button"
                                    @click="allocChartType = 'bar'"
                                >📊 {{ t('ANL001_67') }}</button>
                            </div>
                        </div>

                        <div class="allocation-layout">
                            <!-- Allocation chart: pie / bar toggle (SPEC slot allocationChartToggle) -->
                            <figure class="chart-figure">
                                <FinoraChart :option="allocationChartOption" />
                                <figcaption class="sr-only">{{ t('ANL001_7') }}</figcaption>
                            </figure>

                            <!-- Breakdown table -->
                            <div class="breakdown-panel">
                                <h3 class="section-title">{{ t('ANL001_68') }}</h3>
                                <div class="table-section" role="region" :aria-label="t('ANL001_7')">
                                    <FinoraTable
                                        :columns="allocationTableColumns"
                                        :data="allocations"
                                        :loading="false"
                                        :striped="true"
                                        :rowClickable="false"
                                        :showSearch="false"
                                        :showFilters="false"
                                        :showPagination="false"
                                        :emptyMessage="t('ANL001_34')"
                                        :itemLabel="'ngành'"
                                        :pageSize="20"
                                    >
                                        <!-- Sector cell -->
                                        <template #cell-sector="{ row }">
                                            <span class="sector-name">{{ row.sector }}</span>
                                        </template>

                                        <!-- Current: percent -->
                                        <template #cell-current="{ value }">
                                            <span class="num">{{ value.toFixed(1) }}%</span>
                                        </template>

                                        <!-- Target: percent -->
                                        <template #cell-target="{ value }">
                                            <span class="num">{{ value.toFixed(1) }}%</span>
                                        </template>

                                        <!-- Drift: delta — màu theo mức deviation (breach/ok), KHÔNG theo sign.
                                             Drift = độ lệch cần xử, không phải good/bad (fix UX-ANL001-04). -->
                                        <template #cell-drift="{ row }">
                                            <span
                                                :class="[
                                                    'delta-cell',
                                                    driftStatus(row.drift) === 'breach' ? 'delta--breach' : 'delta--flat'
                                                ]"
                                            >
                                                {{ row.drift > 0 ? '+' : '' }}{{ row.drift.toFixed(1) }}%
                                            </span>
                                        </template>

                                        <!-- Status: badge -->
                                        <template #cell-status="{ row }">
                                            <span :class="['status-badge', 'status-badge--' + driftStatus(row.drift)]">
                                                {{ driftStatus(row.drift) === 'breach' ? t('ANL001_62') : t('ANL001_61') }}
                                            </span>
                                        </template>
                                    </FinoraTable>
                                </div>

                                <!-- Drift summary -->
                                <div class="drift-summary">
                                    <div class="summary-item">
                                        <span class="summary-label">Tổng drift</span>
                                        <span class="summary-value" :class="totalDriftClass">{{ totalDrift >= 0 ? '+' : '' }}{{ totalDrift.toFixed(1) }}%</span>
                                    </div>
                                    <div class="summary-item">
                                        <span class="summary-label">Vượt ngưỡng</span>
                                        <span class="summary-value breach-count">{{ breachCount }}</span>
                                    </div>
                                    <div class="summary-item">
                                        <span class="summary-label">Đề xuất</span>
                                        <button class="btn btn--outline btn--sm" @click="switchTab('rebalance')">
                                            {{ t('ANL001_47') }}
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Risk Tab -->
                    <div id="tab-risk" :class="{ active: currentTab === 'risk' }" class="tab-content" role="tabpanel">
                        <h3 class="section-title">{{ t('ANL001_39') }}</h3>

                        <!-- Risk Metrics Grid -->
                        <div class="risk-metrics-grid" role="region" :aria-label="t('ANL001_39')">
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_23') }}</div>
                                <div class="risk-metric__value">{{ fmtPct(risk?.volatility ?? 0) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_92') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_27') }}</div>
                                <div class="risk-metric__value">{{ fmtPct(risk?.var95 ?? 0) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_27') }} · {{ t('ANL001_101') }}: {{ risk?.period ?? '1Y' }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_24') }}</div>
                                <div class="risk-metric__value">{{ (risk?.sharpe ?? 0).toFixed(2) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_24') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_26') }}</div>
                                <div class="risk-metric__value">{{ fmtPct(risk?.maxDrawdown ?? 0) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_26') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_25') }}</div>
                                <div class="risk-metric__value">{{ (risk?.sortino ?? 0).toFixed(2) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_25') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_29') }}</div>
                                <div class="risk-metric__value">{{ fmtPct(risk?.trackingError ?? 0) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_29') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_28') }}</div>
                                <div class="risk-metric__value">{{ fmtPct(risk?.cvar ?? 0) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_28') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_30') }}</div>
                                <div class="risk-metric__value">{{ (risk?.infoRatio ?? 0).toFixed(2) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_30') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_21') }}</div>
                                <div class="risk-metric__value">{{ betaValue }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_21') }} · {{ t('ANL001_102') }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_93') }}</div>
                                <div class="risk-metric__value">{{ treynorValue }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_93') }} [CC-ANL-001-01]</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_84') }}</div>
                                <div class="risk-metric__value">{{ (risk?.correlation ?? 0).toFixed(2) }}</div>
                                <div class="risk-metric__sub">{{ t('ANL001_84') }} · {{ t('ANL001_58') }}</div>
                            </div>
                        </div>

                        <!-- MA TRẬN SO SÁNH (comparative table) — danh mục vs benchmark cùng chỉ số -->
                        <div class="analysis-block" role="region" :aria-label="t('ANL001_77')">
                            <h3 class="section-title">{{ t('ANL001_77') }}</h3>
                            <div class="table-section">
                                <table class="anl-matrix" role="grid" :aria-label="t('ANL001_77')">
                                    <caption class="sr-only">{{ t('ANL001_77') }}</caption>
                                    <thead>
                                        <tr role="row">
                                            <th role="columnheader" scope="col">{{ t('ANL001_59') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_57') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_58') }}</th>
                                            <th role="columnheader" scope="col" class="num">{{ t('ANL001_79') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_80') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_82') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="row in comparisonRows" :key="row.id" role="row">
                                            <th role="rowheader" scope="row">{{ t(row.labelKey) }}</th>
                                            <td class="num" role="gridcell">{{ fmtComparisonValue(row, row.portfolio) }}</td>
                                            <td class="num" role="gridcell">{{ fmtComparisonValue(row, row.benchmark) }}</td>
                                            <td class="num" role="gridcell">
                                                <span v-if="row.diff !== null" :class="diffClass(row)">
                                                    {{ fmtComparisonValue(row, row.diff) }}
                                                </span>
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

                        <!-- TRUY VẾT CHỈ SỐ (traceability) — kết luận → dữ liệu → công thức → nguồn -->
                        <div class="analysis-block" role="region" :aria-label="t('ANL001_85')">
                            <h3 class="section-title">{{ t('ANL001_85') }}</h3>
                            <div class="table-section">
                                <table class="anl-matrix" role="grid" :aria-label="t('ANL001_85')">
                                    <caption class="sr-only">{{ t('ANL001_85') }}</caption>
                                    <thead>
                                        <tr role="row">
                                            <th role="columnheader" scope="col">{{ t('ANL001_86') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_80') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_81') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_101') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_83') }}</th>
                                            <th role="columnheader" scope="col">{{ t('ANL001_82') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="tr in metricTraces" :key="tr.id" role="row">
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

                        <!-- Risk Distribution Chart -->
                        <div class="risk-distribution" role="region" :aria-label="t('ANL001_52')">
                            <h3 class="section-title">{{ t('ANL001_52') }}</h3>
                            <figure class="chart-figure chart-figure--flush">
                                <FinoraChart :option="riskDistributionOption" />
                                <figcaption class="sr-only">{{ t('ANL001_52') }}</figcaption>
                            </figure>
                            <p class="section-note">{{ t('ANL001_56') }}</p>
                        </div>
                    </div>

                    <!-- Rebalance Tab -->
                    <div id="tab-rebalance" :class="{ active: currentTab === 'rebalance' }" class="tab-content"
                         role="tabpanel">
                        <div class="rebalance-tab">
                            <div class="rebalance-summary-card">
                                <h3 class="rebalance-title">{{ t('ANL001_74') }}</h3>
                                <div class="rebalance-metrics">
                                    <div class="rebalance-metric">
                                        <span class="rebalance-metric__label">{{ t('ANL001_31') }} (Σ|drift|)</span>
                                        <span class="rebalance-metric__value" :class="totalDriftClass">{{ totalDrift.toFixed(1) }}%</span>
                                    </div>
                                    <div class="rebalance-metric">
                                        <span class="rebalance-metric__label">{{ t('ANL001_32') }}</span>
                                        <span class="rebalance-metric__value">{{ breachCount }}</span>
                                    </div>
                                    <div class="rebalance-metric">
                                        <span class="rebalance-metric__label">{{ t('ANL001_75') }}</span>
                                        <span class="rebalance-metric__value">±{{ driftThreshold }}%</span>
                                    </div>
                                </div>
                                <!-- SPEC AC-4: CTA hiện khi Σ|drift| > 10% (không phải theo breachCount) -->
                                <div class="rebalance-action" :class="{ 'show-cta': totalDrift > 10 }">
                                    <p class="rebalance-hint">
                                        {{ totalDrift > 10 ? t('ANL001_71') : t('ANL001_61') }}
                                    </p>
                                    <button
                                        id="anl001-rebalance-cta"
                                        class="btn btn--primary"
                                        :disabled="totalDrift <= 10"
                                        @click="goToRebalanceScreen"
                                    >
                                        {{ t('ANL001_47') }} → ANL-002
                                    </button>
                                </div>
                            </div>

                            <div class="rebalance-preview">
                                <h3 class="section-title">{{ t('ANL001_73') }}</h3>
                                <div class="table-section">
                                    <FinoraTable
                                        :columns="previewTradesColumns"
                                        :data="previewTrades"
                                        :loading="false"
                                        :striped="true"
                                        :rowClickable="false"
                                        :showSearch="false"
                                        :showFilters="false"
                                        :showPagination="false"
                                        :emptyMessage="t('ANL001_34')"
                                        :itemLabel="'lệnh'"
                                        :pageSize="20"
                                    >
                                        <template #cell-action="{ row }">
                                            <span :class="['trade-badge', row.action === 'BUY' ? 'trade-badge--buy' : 'trade-badge--sell']">
                                                {{ row.action === 'BUY' ? t('ANL001_69') : t('ANL001_70') }}
                                            </span>
                                        </template>
                                        <template #cell-symbol="{ row }">
                                            <strong class="symbol-cell">{{ row.symbol }}</strong>
                                        </template>
                                        <template #cell-value="{ row }">
                                            <span class="num">{{ fmtMoney(row.value) }}</span>
                                        </template>
                                        <template #cell-reason="{ row }">
                                            <span class="reason-text">{{ row.reason }}</span>
                                        </template>
                                    </FinoraTable>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Toast -->
                <div v-if="showToast" :class="'toast--' + toastType" aria-live="polite" class="toast" role="status">
                    {{ toastMessage }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, ref} from 'vue'
import {useRouter} from 'vue-router'
import type {EChartsOption} from 'echarts'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import {
    allocations,
    alphaClass,
    alphaValue,
    asOfLabel,
    attributionRows,
    betaClass,
    betaValue,
    changePeriod,
    comparisonRows,
    currentPeriod,
    currentTab,
    driftStatus,
    DRIFT_THRESHOLD,
    evidenceLabel,
    fmtComparisonValue,
    fmtMoney,
    fmtPct,
    holdings,
    loadData,
    metricTraces,
    onExport,
    onRefresh,
    performanceSeries,
    periodLabels,
    periods,
    portfolios,
    risk,
    screenState,
    selectedPortfolio,
    selectPortfolio,
    showToast,
    switchTab,
    t,
    toastMessage,
    toastType,
    totalAttribution,
    totalReturnClass,
    totalReturnValue,
    treynorValue,
    trendMatrix,
    ytdClass,
    ytdValue,
} from './anl001.vm'

// Router: CTA Rebalance điều hướng thật sang ANL-002 (fix WP6 UX-ANL001-01: CTA orphan).
const router = useRouter()

/** CTA → ANL-002 với context contract (portfolioId). */
function goToRebalanceScreen() {
    switchTab('rebalance')
    router.push({name: 'ANL002A', query: {portfolioId: selectedPortfolio.value}})
}

/**
 * Màu cho chênh lệch (diff) trong ma trận so sánh.
 * Drift/risk là "độ lệch cần xử", không phải good/bad theo sign:
 * màu dương/âm chỉ định hướng; "cái nào tốt hơn" theo higherIsBetter của metric.
 */
function diffClass(row: { diff: number | null; higherIsBetter: boolean; format: string }): string {
    if (row.diff === null) return ''
    if (row.diff === 0) return 'delta--flat'
    const good = row.higherIsBetter ? row.diff > 0 : row.diff < 0
    return good ? 'delta--good' : 'delta--bad'
}

// Performance chart: portfolio vs benchmark line, re-derived theo kỳ đang chọn
const performanceChartOption = computed<EChartsOption>(() => ({
    tooltip: {
        trigger: 'axis',
        valueFormatter: (v) => (typeof v === 'number' ? `${v.toFixed(2)}%` : `${v}`),
    },
    grid: { left: 56, right: 24, bottom: 48, top: 44 },
    legend: { data: [t('ANL001_57'), t('ANL001_58')] },
    xAxis: {
        type: 'category',
        data: performanceSeries.value.map((p) => p.period),
        axisLabel: { fontSize: 12 },
    },
    yAxis: {
        type: 'value',
        name: t('ANL001_65'),
        axisLabel: { formatter: (v: number) => `${v.toFixed(1)}%`, fontSize: 12 },
    },
    series: [
        {
            name: t('ANL001_57'),
            type: 'line',
            smooth: true,
            data: performanceSeries.value.map((p) => p.portfolio),
            itemStyle: { color: '#2563eb' },
            lineStyle: { width: 3 },
            areaStyle: { color: 'rgba(37,99,235,0.06)' },
        },
        {
            name: t('ANL001_58'),
            type: 'line',
            smooth: true,
            data: performanceSeries.value.map((p) => p.benchmark),
            itemStyle: { color: '#94a3b8' },
            lineStyle: { width: 2, type: 'dashed' },
        },
    ],
}))

// ============ Allocation chart: pie / bar (SPEC slot allocationChartToggle) ============
const allocChartType = ref<'pie' | 'bar'>('pie')

/** Bảng màu ngành — dùng chung cho chart + ticker badge để hai vùng khớp màu. */
const SECTOR_COLORS: Record<string, string> = {
    'Tài chính': '#2563eb',
    'Bất động sản': '#10b981',
    'Tiêu dùng': '#8b5cf6',
    'Công nghệ': '#ec4899',
    'Năng lượng': '#f59e0b',
    'Y tế': '#14b8a6',
    'Khác': '#94a3b8',
}

const allocationChartOption = computed<EChartsOption>(() => {
    const rows = allocations.value
    const isPie = allocChartType.value === 'pie'
    return {
        tooltip: {
            trigger: 'item',
            formatter: (p: any) => `${p.name}: ${p.value}%`,
        },
        legend: { bottom: 0, type: 'scroll' },
        series: [
            isPie
                ? {
                    name: t('ANL001_68'),
                    type: 'pie',
                    radius: ['42%', '68%'],
                    center: ['50%', '45%'],
                    avoidLabelOverlap: true,
                    itemStyle: { borderColor: '#fff', borderWidth: 2 },
                    label: { formatter: '{b}\n{d}%', fontSize: 11 },
                    data: rows.map(a => ({
                        name: a.sector,
                        value: a.current,
                        itemStyle: { color: SECTOR_COLORS[a.sector] ?? '#64748b' },
                    })),
                }
                : {
                    name: t('ANL001_68'),
                    type: 'bar',
                    barMaxWidth: 42,
                    itemStyle: { borderRadius: [4, 4, 0, 0] },
                    label: { show: true, position: 'top', formatter: '{c}%', fontSize: 11 },
                    data: rows.map(a => ({
                        name: a.sector,
                        value: a.current,
                        itemStyle: { color: SECTOR_COLORS[a.sector] ?? '#64748b' },
                    })),
                },
        ],
    }
})

// ============ Risk distribution histogram ============
/**
 * Histogram phân phối lợi suất danh mục vs benchmark.
 * DERIVED từ MOCK_PERFORMANCE (các mốc kỳ) — KHÔNG phải daily return series.
 * DOMAIN_GAP: SPEC yêu cầu histogram daily returns; mock chỉ có 7 điểm theo kỳ
 * nên phân phối thu được là ước lượng sơ bộ, cần daily price series để đúng.
 */
const returnHistogram = computed(() => {
    const pts = performanceSeries.value
    const bins: { label: string; portfolio: number; benchmark: number }[] = []
    const edges = [-20, -10, -5, 0, 5, 10, 20, 40, 100]
    for (let i = 0; i < edges.length - 1; i++) {
        const lo = edges[i], hi = edges[i + 1]
        const inBin = (v: number) => v >= lo && (i === edges.length - 2 ? v <= hi : v < hi)
        bins.push({
            label: `${lo}%…${hi}%`,
            portfolio: pts.filter(p => inBin(p.portfolio)).length,
            benchmark: pts.filter(p => inBin(p.benchmark)).length,
        })
    }
    return bins
})

const riskDistributionOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    legend: { data: [t('ANL001_57'), t('ANL001_58')] },
    grid: { left: 48, right: 24, bottom: 56, top: 44 },
    xAxis: {
        type: 'category',
        data: returnHistogram.value.map(b => b.label),
        axisLabel: { fontSize: 10, interval: 0, rotate: 30 },
    },
    yAxis: {
        type: 'value',
        name: t('ANL001_53'),
        minInterval: 1,
        axisLabel: { fontSize: 12 },
    },
    series: [
        {
            name: t('ANL001_57'),
            type: 'bar',
            barGap: '10%',
            itemStyle: { color: '#2563eb' },
            data: returnHistogram.value.map(b => b.portfolio),
        },
        {
            name: t('ANL001_58'),
            type: 'bar',
            itemStyle: { color: '#94a3b8' },
            data: returnHistogram.value.map(b => b.benchmark),
        },
    ],
}))

// ============ Holdings Table Columns (FinoraTable) ============
const holdingsTableColumns = [
    { key: 'symbol', label: 'Mã CK', align: 'left' as const },
    { key: 'percentage', label: '% Tỷ trọng', align: 'right' as const, width: '110px' },
    { key: 'value', label: 'Giá trị', align: 'right' as const, width: '130px' },
    { key: 'gainLoss', label: 'Lãi/Lỗ', align: 'right' as const, width: '150px' },
    { key: 'trend', label: 'Xu hướng', align: 'center' as const, width: '90px' },
]

// ============ Allocation Table Columns (FinoraTable) ============
const allocationTableColumns = [
    { key: 'sector', label: 'Ngành', align: 'left' as const },
    { key: 'current', label: 'Hiện tại', align: 'right' as const, width: '110px' },
    { key: 'target', label: 'Mục tiêu', align: 'right' as const, width: '110px' },
    { key: 'drift', label: 'Lệch', align: 'right' as const, width: '110px' },
    { key: 'status', label: 'Trạng thái', align: 'center' as const, width: '120px', format: 'status' as const },
]

// ============ Preview Trades Columns ============
const previewTradesColumns = [
    { key: 'action', label: 'Hành động', align: 'center' as const, width: '90px' },
    { key: 'symbol', label: 'Mã CK', align: 'left' as const, width: '100px' },
    { key: 'value', label: 'Giá trị', align: 'right' as const, width: '120px' },
    { key: 'reason', label: 'Lý do', align: 'left' as const },
]

// ============ Computed ============
const totalDrift = computed(() =>
    allocations.value.reduce((s, a) => s + Math.abs(a.drift), 0)
)

const breachCount = computed(() =>
    allocations.value.filter(a => Math.abs(a.drift) >= 5).length
)

/**
 * Ngưỡng drift (SPEC §4.3 / BR-ANL-008): dùng chung DRIFT_THRESHOLD từ VM
 * (không hardcode) — ±5% là trigger ANL-002.
 */
const driftThreshold = DRIFT_THRESHOLD

const totalDriftClass = computed(() =>
    totalDrift.value >= 10 ? 'drift--breach' : totalDrift.value >= 5 ? 'drift--warn' : 'drift--ok'
)

const previewTrades = computed(() =>
    allocations.value
        .filter(a => Math.abs(a.drift) >= 5)
        .map(a => ({
            action: a.drift > 0 ? 'SELL' : 'BUY',
            symbol: a.sector.slice(0, 3).toUpperCase(),
            value: Math.abs(a.drift) * 10000000,
            reason: a.drift > 0 ? t('ANL001_71') : t('ANL001_72'),
        }))
)

// ============ Actions ============
function onHoldingClick(row: any) {
    // Drill-down: holding → SEC-002 security detail (context contract §14.1)
    router.push({name: 'SEC002A', query: {securityId: row.symbol}})
}

function goToRebalance() {
    // CTA (SPEC §4.5 rebalanceBtn / §6.6 AC-4): điều hướng thật sang ANL-002.
    // (Là CTA, không phải chỉ đổi tab.)
    goToRebalanceScreen()
}

function sectorColor(sector: string): string {
    return SECTOR_COLORS[sector] ?? '#64748b'
}

// Template-bound refs
void onRefresh
void onExport
void loadData
</script>

<style scoped src="./anl001.style.css"></style>

<style>
/* ANL001 — Analytics Dashboard redesign additions */
.performance-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 16px;
}

.chart-figure {
    margin: 0;
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 16px;
}

/* Bản không viền — dùng khi figure nằm trong card đã có nền/viền */
.chart-figure--flush {
    background: transparent;
    border: 0;
    border-radius: 0;
    padding: 0;
}

.holdings-panel {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 16px;
    display: flex;
    flex-direction: column;
}

.allocation-layout {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 20px;
    margin-top: 16px;
}

.chart-placeholder {
    background: #fff;
    border: 1px dashed #cbd5e1;
    border-radius: 8px;
    height: 260px;
    display: flex;
    align-items: center;
    justify-content: center;
    color: #94a3b8;
    font-size: 13px;
}

.chart-empty {
    text-align: center;
}

.breakdown-panel {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 16px;
    display: flex;
    flex-direction: column;
}

.chart-toggle {
    display: flex;
    gap: 8px;
    margin-bottom: 16px;
}

.chart-btn {
    padding: 6px 14px;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
    background: #fff;
    color: #475569;
    font-size: 12px;
    cursor: pointer;
    transition: all 0.15s;
}

.chart-btn.active {
    background: #2563eb;
    color: #fff;
    border-color: #2563eb;
}

.chart-btn:hover:not(.active) {
    border-color: #2563eb;
    color: #2563eb;
}

.table-section {
    margin-top: 8px;
    flex: 1;
}

.asset-cell {
    display: flex;
    align-items: center;
    gap: 8px;
}

.ticker-badge {
    min-width: 36px;
    height: 26px;
    border-radius: 6px;
    color: #fff;
    display: grid;
    place-items: center;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.04em;
}

.asset-cell b {
    display: block;
    font-size: 12.5px;
    font-weight: 600;
    color: #1e293b;
}

.asset-cell small {
    display: block;
    color: #64748b;
    font-size: 10px;
}

.num {
    font-variant-numeric: tabular-nums;
}

.weight-cell {
    font-weight: 600;
}

.delta-cell {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
}

.delta--breach {
    color: #b91c1c;
    font-weight: 700;
}

.delta--positive { color: #15803d; }
.delta--negative { color: #b91c1c; }
.delta--flat { color: #64748b; }

/* Chênh lệch trong ma trận so sánh: good/bad theo metric (không theo sign của drift). */
.delta--good { color: #15803d; font-weight: 600; }
.delta--bad { color: #b91c1c; font-weight: 600; }

/* ---- Provenance bar (as-of + nguồn) ---- */
.provenance-bar {
    margin-top: 8px;
    padding: 6px 12px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 6px;
    font-size: 11px;
    color: #64748b;
}

.provenance-bar__text { font-variant-numeric: tabular-nums; }

/* ---- Analysis blocks (trend / comparison / attribution / traceability) ---- */
.analysis-block {
    margin-top: 24px;
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 16px;
}

.analysis-block .section-title { margin: 0 0 12px 0; }

.anl-matrix {
    width: 100%;
    border-collapse: collapse;
    font-size: 12.5px;
}

.anl-matrix th,
.anl-matrix td {
    padding: 7px 10px;
    border-bottom: 1px solid #e2e8f0;
    text-align: left;
    vertical-align: top;
}

.anl-matrix thead th {
    font-size: 11px;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    color: #64748b;
    border-bottom: 2px solid #cbd5e1;
    white-space: nowrap;
}

.anl-matrix .num {
    text-align: right;
    font-variant-numeric: tabular-nums;
    white-space: nowrap;
}

.anl-matrix tbody th {
    font-weight: 600;
    color: #1e293b;
    white-space: nowrap;
}

.anl-matrix tbody tr:hover { background: #f8fafc; }

.anl-matrix__total th,
.anl-matrix__total td {
    font-weight: 700;
    border-top: 2px solid #cbd5e1;
    border-bottom: 0;
    background: #f8fafc;
}

.anl-matrix .mono {
    font-family: 'Noto Sans Mono', monospace;
    font-size: 11.5px;
    color: #475569;
}

/* Nhãn bằng chứng — màu = mức độ tin cậy, không phải trạng thái nghiệp vụ. */
.evidence-chip {
    display: inline-block;
    padding: 1px 7px;
    border-radius: 999px;
    font-size: 10px;
    font-weight: 600;
    letter-spacing: 0.03em;
    white-space: nowrap;
}

.evidence-chip--mock { background: rgba(100,116,139,.12); color: #475569; }
.evidence-chip--derived { background: rgba(37,99,235,.12); color: #1d4ed8; }
.evidence-chip--financial_reference { background: rgba(22,163,74,.12); color: #15803d; }
.evidence-chip--unverified { background: rgba(217,119,6,.14); color: #b45309; }
.evidence-chip--domain_gap { background: rgba(220,38,38,.12); color: #b91c1c; }

.trace-ref {
    display: block;
    margin-top: 2px;
    font-size: 10px;
    color: #94a3b8;
}

.trend-indicator {
    font-size: 12px;
    font-weight: 600;
}

.trend--up { color: #15803d; }
.trend--down { color: #b91c1c; }
.trend--neutral { color: #64748b; }

.sector-name {
    font-weight: 600;
    color: #1e293b;
}

.status-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    display: inline-block;
}

.status-badge.status-badge--breach {
    background: #fee2e2;
    color: #b91c1c;
}

.status-badge.status-badge--ok {
    background: #dcfce7;
    color: #15803d;
}

.trade-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    display: inline-block;
}

.trade-badge--buy {
    background: rgba(22, 163, 74, 0.12);
    color: #15803d;
}

.trade-badge--sell {
    background: rgba(220, 38, 38, 0.12);
    color: #b91c1c;
}

.symbol-cell {
    font-weight: 600;
    color: #2563eb;
}

.reason-text {
    font-size: 11px;
    color: #64748b;
    font-style: italic;
}

.drift-summary {
    display: flex;
    gap: 16px;
    padding: 16px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    margin-top: 16px;
    font-size: 13px;
}

.summary-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.summary-label {
    font-size: 11px;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.summary-value {
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: #1e293b;
}

.breach-count {
    color: #b91c1c;
}

.drift--breach { color: #b91c1c; font-weight: 700; }
.drift--warn { color: #d97706; font-weight: 600; }
.drift--ok { color: #15803d; font-weight: 600; }

.rebalance-tab {
    margin-top: 20px;
}

.rebalance-summary-card {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 20px;
    margin-bottom: 20px;
}

.rebalance-title {
    font-size: 16px;
    font-weight: 600;
    color: #1e293b;
    margin: 0 0 16px 0;
}

.rebalance-metrics {
    display: flex;
    gap: 24px;
    margin-bottom: 16px;
}

.rebalance-metric {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.rebalance-metric__label {
    font-size: 11px;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.rebalance-metric__value {
    font-size: 18px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: #1e293b;
}

.rebalance-action {
    padding: 16px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    display: flex;
    flex-direction: column;
    gap: 8px;
}

.rebalance-action.show-cta {
    border-color: #2563eb;
    background: #eff6ff;
}

.rebalance-hint {
    font-size: 13px;
    color: #475569;
    margin: 0;
}

.rebalance-preview {
    margin-top: 20px;
}

.risk-metrics-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 12px;
    margin-top: 16px;
}

.risk-metric {
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 16px;
    display: flex;
    flex-direction: column;
    gap: 6px;
}

.risk-metric__label {
    font-size: 11px;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.risk-metric__value {
    font-size: 20px;
    font-weight: 700;
    font-variant-numeric: tabular-nums;
    color: #1e293b;
    font-family: 'Noto Sans Mono', monospace;
}

.risk-metric__sub {
    font-size: 11px;
    color: #94a3b8;
}

.risk-distribution {
    margin-top: 20px;
    background: #fff;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    padding: 20px;
}

.section-title {
    font-size: 14px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #64748b;
    margin: 0 0 12px 0;
}

.section-note {
    font-size: 12px;
    color: #64748b;
    margin: 4px 0 0 0;
}

.tab-header {
    display: flex;
    justify-content: space-between;
    align-items: flex-start;
    margin-bottom: 16px;
}

@media (max-width: 1024px) {
    .performance-layout {
        grid-template-columns: 1fr;
    }
    .allocation-layout {
        grid-template-columns: 1fr;
    }
    .risk-metrics-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}
</style>
