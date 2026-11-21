<template>
    <screen-template>
        <div class="tsx-shared-page tsx002">
            <div v-if="showToast" :class="['tsx002-toast', 'tsx002-toast--' + toastType]" role="status">
                {{ toastMessage }}
            </div>

            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX002A_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX002A_SUBTITLE') }}</p>
                </div>

                <div class="tsx-shared-header-right">
                    <div class="tsx-shared-filters">
                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX002A_FILTER_FROM') }}</span>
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
                            <span class="tsx-shared-field__label">{{ t('TSX002A_FILTER_TO') }}</span>
                            <select
                                class="tsx-shared-select"
                                :value="toPeriod"
                                :disabled="isLoading"
                                @change="onToChange"
                            >
                                <option v-for="p in availablePeriods" :key="`to-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>
                    </div>

                    <div class="tsx-shared-actions">
                        <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                            {{ t('TSX002A_BACK') }}
                        </button>
                        <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="goVariance">
                            {{ t('TSX002A_ACTION_VARIANCE') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX002A_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX002A_RETRY') }}
                    </button>
                </div>

                <div v-else-if="isEmpty" class="tsx-shared-empty">
                    <p class="tsx-shared-empty__title">{{ t('TSX002A_EMPTY') }}</p>
                </div>

                <div v-else class="tsx-shared-content">
                    <!-- Provenance notice -->
                    <p class="tsx002-provenance-notice">{{ t('TSX002A_PROV_NOTICE') }}</p>

                    <!-- Trạng thái dữ liệu: thật / mô phỏng / thiếu pack -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-status-heading">
                        <h2 id="tsx002-status-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SECTION_DATA_STATUS') }} <span class="evidence-badge evidence--mock">MOCK</span>
                        </h2>
                        <p class="tsx-shared-hint">
                            <span class="tsx-shared-data-badge" :class="dataStatusBadgeClass(overallDataStatus)">
                                {{ dataStatusLabel(overallDataStatus) }}
                            </span>
                            {{ dataStatusNotice }}
                        </p>
                    </section>

                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-matrix-heading">
                        <h2 id="tsx002-matrix-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SECTION_MATRIX') }} <span class="evidence-badge evidence--derived">DERIVED</span>
                        </h2>

                        <div class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX002A_SECTION_MATRIX') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX002A_SECTION_MATRIX') }}</th>
                                        <th v-for="p in orderedPeriodIds" :key="p" scope="col">
                                            <span class="tsx-shared-period">{{ p }}</span>
                                            <span class="tsx-shared-badge" :class="certStatusByPeriod.get(p) === 'Đã chốt' ? 'tsx-shared-badge--ok' : 'tsx-shared-badge--warn'">
                                                {{ certLabel(certStatusByPeriod.get(p) ?? '') }}
                                            </span>
                                            <span class="tsx-shared-badge tsx-shared-badge--inline" :class="dataStatusBadgeClass(dataStatusByPeriod.get(p) ?? null)">
                                                {{ dataStatusLabel(dataStatusByPeriod.get(p) ?? null) }}
                                            </span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in matrixRows" :key="row.code">
                                        <th scope="row">
                                            <span class="tsx-shared-metric-code">{{ row.code }}</span>
                                            <span class="tsx-shared-metric-label">{{ row.label }}</span>
                                            <span v-if="row.modelLabel" class="tsx-shared-model-label">{{ row.modelLabel }}</span>
                                        </th>
                                        <td
                                            v-for="(cell, idx) in row.cells"
                                            :key="`${row.code}-${orderedPeriodIds[idx]}`"
                                            class="tsx002-cell"
                                            :class="[
                                                cell.level !== undefined ? `tsx-shared-heat-level-${cell.level}` : '',
                                                cell.missing ? 'tsx-shared-heat-missing' : ''
                                            ]"
                                            :title="cellTitle(row.code, cell, orderedPeriodIds[idx])"
                                        >
                                            <button
                                                class="tsx002-cell__open"
                                                type="button"
                                                :title="t('TSX002A_DETAIL_HINT')"
                                                @click="openMetricDetailFor(row.code, orderedPeriodIds[idx])"
                                            >
                                                {{ fmtValue(cell.value, row.unit, scaleOf(row.code)) }}
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-legend-heading">
                        <h2 id="tsx002-legend-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SECTION_LEGEND') }} <span class="evidence-badge evidence--derived">DERIVED</span>
                        </h2>
                        <ul class="tsx002-legend">
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch tsx-shared-heat-level-0"></span>
                                <span>{{ t('TSX002A_LEGEND_LOW') }}</span>
                            </li>
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch tsx-shared-heat-level-1"></span>
                                <span>{{ t('TSX002A_LEGEND_MEDIUM_LOW') }}</span>
                            </li>
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch tsx-shared-heat-level-2"></span>
                                <span>{{ t('TSX002A_LEGEND_MEDIUM_HIGH') }}</span>
                            </li>
                            <li class="tsx002-legend__item">
                                <span class="tsx002-legend__swatch tsx-shared-heat-level-3"></span>
                                <span>{{ t('TSX002A_LEGEND_HIGH') }}</span>
                            </li>
                        </ul>
                        <p class="tsx-shared-hint">{{ t('TSX002A_LEGEND_NOTE') }}</p>
                    </section>

                    <!-- Provenance: công thức · nguồn · phạm vi · giới hạn -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-prov-heading">
                        <h2 id="tsx002-prov-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SECTION_PROVENANCE') }} <span class="evidence-badge evidence--finref">FINANCIAL_REFERENCE</span>
                        </h2>
                        <div class="tsx002-prov-grid">
                            <article
                                v-for="pack in packProvenance"
                                :key="pack.pack"
                                class="tsx002-prov-card"
                            >
                                <h3 class="tsx-shared-subsection-title">{{ pack.packLabel }}</h3>
                                <dl class="tsx-shared-deflist">
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX002A_PROV_MODEL') }}</dt>
                                        <dd class="tsx002-prov-text">{{ pack.label ?? '—' }}</dd>
                                    </div>
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX002A_PROV_FORMULA') }}</dt>
                                        <dd class="tsx002-prov-formula">{{ pack.formula ?? '—' }}</dd>
                                    </div>
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX002A_PROV_SOURCE') }}</dt>
                                        <dd class="tsx002-prov-text">{{ pack.source ?? '—' }}</dd>
                                    </div>
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX002A_PROV_SCOPE') }}</dt>
                                        <dd class="tsx002-prov-text">{{ pack.scope ?? '—' }}</dd>
                                    </div>
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX002A_PROV_LIMITATIONS') }}</dt>
                                        <dd class="tsx002-prov-text">{{ pack.limitations ?? '—' }}</dd>
                                    </div>
                                </dl>
                            </article>
                        </div>
                    </section>

                    <!-- Nguồn dữ liệu của từng kỳ -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002-source-heading">
                        <h2 id="tsx002-source-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SOURCE_OF_PERIOD') }} <span class="evidence-badge evidence--mock">MOCK</span>
                        </h2>
                        <ul class="tsx-shared-list">
                            <li v-for="src in periodSources" :key="src.periodId" class="tsx002-source-row">
                                <span class="tsx-shared-period">{{ src.periodId }}</span>
                                <span class="tsx002-source-text">
                                    {{ src.sourceLabel ?? '—' }}
                                    <template v-if="src.entityName"> · {{ src.entityName }}</template>
                                    <template v-if="src.accountingStandard">
                                        · {{ t('TSX002A_SOURCE_STANDARD') }}: {{ src.accountingStandard }}
                                    </template>
                                    <template v-if="src.currency">
                                        · {{ t('TSX002A_SOURCE_CURRENCY') }}: {{ src.currency }}
                                    </template>
                                    <template v-if="src.filedAt">
                                        · {{ t('TSX002A_SOURCE_FILED_AT') }}: {{ src.filedAt }}
                                    </template>
                                    <template v-if="src.periodEnd">
                                        · {{ t('TSX002A_SOURCE_PERIOD_END') }}: {{ src.periodEnd }}
                                    </template>
                                </span>
                            </li>
                        </ul>
                    </section>

                    <!-- Danh mục nguồn ngoài (GET /api/v1/insight/sources) -->
                    <section
                        v-if="sourceCatalogView.length"
                        class="tsx-shared-section tsx-shared-card"
                        aria-labelledby="tsx002-source-catalog-heading"
                    >
                        <h2 id="tsx002-source-catalog-heading" class="tsx-shared-section-title">
                            {{ t('TSX002A_SECTION_SOURCE_CATALOG') }} <span class="evidence-badge evidence--unverified">UNVERIFIED</span>
                        </h2>
                        <ul class="tsx-shared-list">
                            <li v-for="cat in sourceCatalogView" :key="cat.sourceId" class="tsx002-catalog-row">
                                <span class="tsx-shared-period">{{ cat.sourceId }}</span>
                                <span class="tsx002-catalog-text">
                                    {{ cat.label }}
                                    <template v-if="cat.accountingStandard">
                                        · {{ t('TSX002A_SOURCE_STANDARD') }}: {{ cat.accountingStandard }}
                                    </template>
                                    <template v-if="cat.currency">
                                        · {{ t('TSX002A_SOURCE_CURRENCY') }}: {{ cat.currency }}
                                    </template>
                                    <template v-if="cat.periodGrain">
                                        · {{ cat.periodGrain }}
                                    </template>
                                    <template v-if="cat.mappedCodeCount">
                                        · {{ t('TSX002A_SOURCE_CATALOG_MAPPED') }}: {{ cat.mappedCodeCount }}
                                    </template>
                                    <template v-if="cat.requiredParams.length">
                                        · {{ t('TSX002A_SOURCE_CATALOG_PARAMS') }}:
                                        {{ cat.requiredParams.map(p => p.name).join(', ') }}
                                    </template>
                                    <template v-if="cat.sourceReference">
                                        · {{ cat.sourceReference }}
                                    </template>
                                    <template v-if="cat.licenseNote">
                                        · {{ cat.licenseNote }}
                                    </template>
                                    <template v-if="cat.limitations">
                                        · {{ t('TSX002A_SOURCE_CATALOG_LIMITATIONS') }}: {{ cat.limitations }}
                                    </template>
                                </span>
                            </li>
                        </ul>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">
                    {{ t('TSX002A_ACTION_HINT') }}
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX002A_MOCK_NOTICE') }}</span>
                </p>
                <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                    {{ t('TSX002A_BACK') }}
                </button>
            </footer>

            <!-- Metric Detail Workspace — dùng chung 8 màn TSX (mở theo ô ma trận) -->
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
import {onMounted, ref} from 'vue'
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
    availablePeriods,
    cellTitle,
    certLabel,
    certStatusByPeriod,
    dataStatusByPeriod,
    dataStatusLabel,
    dataStatusNotice,
    fmtValue,
    fromPeriod,
    getStateLabel,
    isEmpty,
    isError,
    isLoading,
    isMock,
    loadData,
    matrixRows,
    onRetry,
    openMetricDetailFor,
    orderedPeriodIds,
    overallDataStatus,
    packProvenance,
    periodSources,
    sourceCatalogView,
    t,
    toPeriod,
} from './tsx002.vm'
import {TSX_ROW_DEFS} from '@/views/tsx/tsxSeries'

const router = useRouter()

const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref<'success' | 'error' | 'info'>('success')

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function scaleOf(code: string): number {
    return TSX_ROW_DEFS.find(d => d.code === code)?.scale ?? 1
}

/** Lớp badge theo trạng thái dữ liệu — dùng shared class `tsx-shared-data-badge is-*`. */
function dataStatusBadgeClass(status: string | null): string {
    switch (status) {
        case 'real':
            return 'is-real'
        case 'fixture':
            return 'is-fixture'
        case 'partial':
            return 'is-partial'
        case 'empty':
            return 'is-empty'
        default:
            return ''
    }
}

function onFromChange(event: Event) {
    fromPeriod.value = (event.target as HTMLSelectElement).value
}

function onToChange(event: Event) {
    toPeriod.value = (event.target as HTMLSelectElement).value
}

function goBack() {
    router.push({name: 'TSX001A', query: {from: fromPeriod.value, to: toPeriod.value}})
}

function goVariance() {
    router.push({name: 'TSX002B', query: {from: fromPeriod.value, to: toPeriod.value}})
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx002.style.css"></style>