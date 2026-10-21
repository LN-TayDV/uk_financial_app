<template>
    <screen-template>
        <div class="tsx-shared-page tsx001">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX001A_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX001A_SUBTITLE') }}</p>
                </div>

                <div class="tsx-shared-header-right">
                    <div class="tsx-shared-filters">
                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX001A_FILTER_FROM') }}</span>
                            <select
                                class="tsx-shared-select"
                                :value="fromPeriod"
                                :disabled="isLoading"
                                @change="onFromChange"
                            >
                                <option v-for="p in availablePeriods" :key="`from-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>

                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX001A_FILTER_TO') }}</span>
                            <select
                                class="tsx-shared-select"
                                :value="toPeriod"
                                :disabled="isLoading"
                                @change="onToChange"
                            >
                                <option v-for="p in availablePeriods" :key="`to-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>

                        <label class="tsx-shared-checkbox">
                            <input
                                type="checkbox"
                                :checked="certifiedOnly"
                                :disabled="isLoading"
                                @change="onCertifiedToggle"
                            />
                            <span>{{ t('TSX001A_FILTER_CERTIFIED_ONLY') }}</span>
                        </label>
                    </div>

                    <div class="tsx-shared-actions">
                        <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goMatrix">
                            {{ t('TSX001A_ACTION_MATRIX') }}
                        </button>
                        <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goCompare">
                            {{ t('TSX001A_ACTION_COMPARE') }}
                        </button>
                        <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="goExport">
                            {{ t('TSX001A_ACTION_EXPORT') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX001A_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX001A_RETRY') }}
                    </button>
                </div>

                <div v-else-if="isEmpty" class="tsx-shared-empty">
                    <p class="tsx-shared-empty__title">{{ t('TSX001A_EMPTY') }}</p>
                    <p class="tsx-shared-empty__hint">{{ t('TSX001A_EMPTY_HINT') }}</p>
                </div>

                <div v-else class="tsx-shared-content">
                    <!-- KPI row -->
                    <section class="tsx-shared-section" aria-labelledby="tsx001-kpi-heading">
                        <h2 id="tsx001-kpi-heading" class="tsx-shared-section-title">
                            {{ t('TSX001A_SECTION_KPI') }}
                        </h2>

                        <div class="tsx001-kpi-row">
                            <article v-for="tile in kpiTiles" :key="tile.key" class="tsx001-kpi">
                                <header class="tsx001-kpi__head">
                                    <span class="tsx001-kpi__label">{{ tile.label }}</span>
                                    <span
                                        class="tsx-shared-badge"
                                        :class="tile.certStatus === 'Đã chốt' ? 'tsx-shared-badge--ok' : 'tsx-shared-badge--warn'"
                                    >
                                        {{ certLabel(tile.certStatus) }}
                                    </span>
                                </header>

                                <p class="tsx001-kpi__value">{{ fmtValue(tile.value, tile.unit, tile.scale) }}</p>
                                <p class="tsx001-kpi__delta" :class="deltaClass(tile.deltaPct)">
                                    {{ fmtDelta(tile.deltaPct) }}
                                </p>
                                <p v-if="tile.zone" class="tsx001-kpi__zone">{{ tile.zone }}</p>

                                <button
                                    class="tsx-shared-btn tsx-shared-btn--ghost tsx-shared-btn--sm"
                                    type="button"
                                    @click="openExplain(tile.explainCode)"
                                >
                                    {{ t('TSX001A_EXPLAIN_OPEN') }}
                                </button>
                                <button
                                    class="tsx-shared-btn tsx-shared-btn--ghost tsx-shared-btn--sm"
                                    type="button"
                                    :title="t('TSX001A_DETAIL_HINT')"
                                    @click="openMetricDetailFor(tile.metricCode, tile.periodId ?? undefined)"
                                >
                                    {{ t('TSX001A_DETAIL_OPEN') }}
                                </button>
                            </article>
                        </div>
                    </section>

                    <div class="tsx001-grid">
                        <!-- Chart -->
                        <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-chart-heading">
                            <h2 id="tsx001-chart-heading" class="tsx-shared-section-title">
                                {{ t('TSX001A_SECTION_CHART') }}
                            </h2>

                            <svg
                                class="tsx001-chart"
                                :viewBox="`0 0 ${CHART_WIDTH} ${CHART_HEIGHT}`"
                                role="img"
                                :aria-label="t('TSX001A_SECTION_CHART')"
                            >
                                <title>{{ t('TSX001A_SECTION_CHART') }}</title>
                                <line
                                    class="tsx001-chart__axis"
                                    :x1="28"
                                    :y1="CHART_HEIGHT - 28"
                                    :x2="CHART_WIDTH - 28"
                                    :y2="CHART_HEIGHT - 28"
                                />
                                <polyline
                                    v-for="series in chartSeries"
                                    :key="series.key"
                                    class="tsx001-chart__line"
                                    :points="series.points.map(p => `${p.x},${p.y}`).join(' ')"
                                    :style="{stroke: series.color}"
                                />
                            </svg>

                            <ul class="tsx001-legend">
                                <li v-for="series in chartSeries" :key="series.key" class="tsx001-legend__item">
                                    <span
                                        class="tsx001-legend__swatch"
                                        :style="{background: series.color}"
                                        aria-hidden="true"
                                    ></span>
                                    <span>{{ series.label }}</span>
                                </li>
                            </ul>
                        </section>

                        <!-- Explain card -->
                        <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-explain-heading">
                            <h2 id="tsx001-explain-heading" class="tsx-shared-section-title">
                                {{ t('TSX001A_SECTION_EXPLAIN') }}
                            </h2>

                            <p v-if="!explainOpen" class="tsx-shared-muted">{{ t('TSX001A_EXPLAIN_OPEN') }}</p>

                            <div v-else-if="explainLoading" class="tsx-shared-muted" role="status">
                                {{ t('TSX001A_EXPLAIN_LOADING') }}
                            </div>

                            <div v-else-if="explainError" class="tsx-shared-form-error" role="alert">
                                {{ explainError }}
                            </div>

                            <div v-else-if="explainCard" class="tsx001-explain">
                                <p class="tsx001-explain__decision">{{ explainCard.decisionLine }}</p>
                                <p class="tsx001-explain__formula">
                                    <span class="tsx001-explain__label">{{ t('TSX001A_EXPLAIN_FORMULA') }}</span>
                                    {{ explainCard.formula }}
                                </p>

                                <h3 class="tsx-shared-subsection-title">{{ t('TSX001A_EXPLAIN_INPUTS') }}</h3>
                                <dl class="tsx-shared-deflist">
                                    <div v-for="input in explainCard.inputs" :key="input.code" class="tsx-shared-deflist__row">
                                        <dt>{{ input.label }}</dt>
                                        <dd>{{ input.value === null ? t('TSX001A_NO_VALUE') : input.value }}</dd>
                                    </div>
                                </dl>

                                <p class="tsx001-explain__note">
                                    <span class="tsx001-explain__label">{{ t('TSX001A_EXPLAIN_NOTE') }}</span>
                                    {{ explainCard.note }}
                                </p>

                                <p
                                    v-if="explainCard.stubApp"
                                    class="tsx-shared-badge tsx-shared-badge--warn tsx-shared-badge--inline"
                                >
                                    {{ t('TSX001A_EXPLAIN_STUB') }}
                                </p>
                            </div>

                            <button
                                v-if="explainOpen"
                                class="tsx-shared-btn tsx-shared-btn--ghost tsx-shared-btn--sm"
                                type="button"
                                @click="closeExplain"
                            >
                                {{ t('TSX001A_EXPLAIN_CLOSE') }}
                            </button>
                        </section>
                    </div>

                    <!-- Table -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001-table-heading">
                        <h2 id="tsx001-table-heading" class="tsx-shared-section-title">
                            {{ t('TSX001A_SECTION_TABLE') }}
                        </h2>

                        <div class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX001A_SECTION_TABLE') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX001A_CATALOG_ACTIVE') }}</th>
                                        <th v-for="p in orderedPeriodIds" :key="p" scope="col">{{ p }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                        <tr v-for="row in metricRows" :key="row.code">
                                            <th scope="row">
                                                <button
                                                    class="tsx001-metric-code tsx001-metric-code--link"
                                                    type="button"
                                                    :title="t('TSX001A_DETAIL_HINT')"
                                                    @click="openMetricDetailFor(row.code)"
                                                >{{ row.code }}</button>
                                                <span class="tsx001-metric-label">{{ row.label }}</span>
                                            </th>
                                        <td
                                            v-for="(value, idx) in row.values"
                                            :key="`${row.code}-${orderedPeriodIds[idx]}`"
                                            :class="value === null ? 'is-missing' : ''"
                                            :title="value === null ? t('TSX001A_MISSING_VALUE') : undefined"
                                        >
                                            {{ fmtValue(value, row.unit, row.scale) }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <h3 class="tsx-shared-subsection-title">{{ t('TSX001A_CATALOG_ACTIVE') }}</h3>
                        <p v-if="!activeMetrics.length" class="tsx-shared-muted">{{ t('TSX001A_CATALOG_NONE') }}</p>
                        <ul v-else class="tsx-shared-list">
                            <li v-for="m in activeMetrics" :key="m.code" class="tsx001-metric-list__item">
                                <span class="tsx001-metric-code">{{ m.code }}</span>
                                <span>{{ m.name }}</span>
                                <span class="tsx-shared-muted">{{ m.group }} · {{ m.phase }}</span>
                            </li>
                        </ul>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">
                    {{ t('TSX001A_ACTION_HINT') }}
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX001A_MOCK_NOTICE') }}</span>
                </p>
                <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goFx">
                    {{ t('TSX001A_ACTION_FX') }}
                </button>
            </footer>

            <!-- Metric Detail Workspace — dùng chung 8 màn TSX -->
            <MetricDetailWorkspace
                :open="detailOpen"
                :detail="detailData"
                :definitions="detailDefinitions"
                :loading="detailState === 'LOADING'"
                :error="detailError"
                :active-tab="detailTab"
                @update:active-tab="onDetailTabChange"
                @close="closeMetricDetail"
                @pick="pickMetric"
                @change-period="changeDetailPeriod"
                @open-metric="openMetricAt"
            />
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import MetricDetailWorkspace from '@/components/tsx/MetricDetailWorkspace.vue'
import type {TsxDetailTab} from '@/views/tsx/tsxMetricDetail'
import {
    changeDetailPeriod,
    closeMetricDetail,
    detailData,
    detailDefinitions,
    detailError,
    detailOpen,
    detailState,
    detailTab,
    openMetricAt,
    pickMetric,
} from '@/views/tsx/tsxMetricDetailState'
import {
    CHART_HEIGHT,
    CHART_WIDTH,
    activeMetrics,
    availablePeriods,
    certLabel,
    certifiedOnly,
    chartSeries,
    closeExplain,
    deltaClass,
    explainCard,
    explainError,
    explainLoading,
    explainOpen,
    fmtDelta,
    fmtValue,
    fromPeriod,
    getStateLabel,
    isEmpty,
    isError,
    isLoading,
    isMock,
    kpiTiles,
    loadData,
    metricRows,
    onFilterChange,
    onRetry,
    openExplain,
    openMetricDetailFor,
    orderedPeriodIds,
    t,
    toPeriod,
} from './tsx001.vm'

const router = useRouter()

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onFromChange(event: Event) {
    fromPeriod.value = (event.target as HTMLSelectElement).value
    onFilterChange()
}

function onToChange(event: Event) {
    toPeriod.value = (event.target as HTMLSelectElement).value
    onFilterChange()
}

function onCertifiedToggle(event: Event) {
    certifiedOnly.value = (event.target as HTMLInputElement).checked
    onFilterChange()
}

function goMatrix() {
    router.push({name: 'TSX002A', query: {from: fromPeriod.value, to: toPeriod.value}})
}

function goCompare() {
    router.push({name: 'TSX003A', query: {from: fromPeriod.value, to: toPeriod.value}})
}

function goExport() {
    router.push({name: 'TSX001C', query: {from: fromPeriod.value, to: toPeriod.value}})
}

function goFx() {
    router.push({name: 'TSX001B', query: {from: fromPeriod.value, to: toPeriod.value}})
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx001.style.css"></style>
