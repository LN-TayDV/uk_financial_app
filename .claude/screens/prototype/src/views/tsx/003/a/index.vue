<template>
    <screen-template>
        <div class="tsx-shared-page tsx003">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX003_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX003_SUBTITLE') }}</p>
                </div>

                <div class="tsx-shared-header-right">
                    <div class="tsx-shared-filters">
                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX003_FIELD_BASE') }}</span>
                            <select
                                id="tsx003-base"
                                class="tsx-shared-select"
                                :value="basePeriod"
                                :disabled="isLoading"
                                @change="onBaseChange"
                            >
                                <option v-for="p in allPeriodIds" :key="`base-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>

                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX003_FIELD_COMPARE') }}</span>
                            <select
                                id="tsx003-compare"
                                class="tsx-shared-select"
                                :value="comparePeriod"
                                :disabled="isLoading"
                                @change="onCompareChange"
                            >
                                <option v-for="p in allPeriodIds" :key="`compare-${p}`" :value="p">{{ p }}</option>
                            </select>
                        </label>
                    </div>

                    <div class="tsx-shared-actions">
                        <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                            {{ t('TSX003_BACK') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX003_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX003_RETRY') }}
                    </button>
                </div>

                <div v-else-if="isEmpty" class="tsx-shared-empty">
                    <p class="tsx-shared-empty__title">{{ t('TSX003_EMPTY') }}</p>
                </div>

                <div v-else class="tsx-shared-content">
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx003-table-heading">
                        <h2 id="tsx003-table-heading" class="tsx-shared-section-title">
                            {{ t('TSX003_SECTION_TABLE') }}
                        </h2>

                        <div class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX003_SECTION_TABLE') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX003_COL_METRIC') }}</th>
                                        <th scope="col">{{ t('TSX003_COL_BASE') }}</th>
                                        <th scope="col">{{ t('TSX003_COL_COMPARE') }}</th>
                                        <th scope="col">{{ t('TSX003_COL_DELTA') }}</th>
                                        <th scope="col">{{ t('TSX003_COL_YOY') }}</th>
                                        <th scope="col">{{ t('TSX003_COL_TTM') }}</th>
                                        <th scope="col">{{ t('TSX003_COL_CAGR') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in comparisonRows" :key="row.code">
                                        <th scope="row">
                                            <button
                                                class="tsx-shared-metric-code tsx-shared-code-link"
                                                type="button"
                                                :title="t('TSX003_DETAIL_HINT')"
                                                @click="openMetricDetailFor(row.code, basePeriod)"
                                            >{{ row.code }}</button>
                                            <span class="tsx-shared-metric-label">{{ row.label }}</span>
                                        </th>
                                        <td :title="row.base.reason">
                                            {{ fmtValue(row.base.value, row.unit, row.scale) }}
                                        </td>
                                        <td :title="row.compare.reason">
                                            {{ fmtValue(row.compare.value, row.unit, row.scale) }}
                                        </td>
                                        <td :title="row.delta.reason">{{ fmtDelta(row.delta.value) }}</td>
                                        <td :title="row.yoy.reason">{{ fmtDelta(row.yoy.value) }}</td>
                                        <td :title="row.ttm.reason">
                                            {{ fmtValue(row.ttm.value, row.unit, row.scale) }}
                                        </td>
                                        <td :title="row.cagr.reason">{{ fmtDelta(row.cagr.value) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p class="tsx-shared-hint">{{ t('TSX003_NOTE') }}</p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">{{ t('TSX003_ACTION_HINT') }}</p>
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX003_MOCK_NOTICE') }}</span>
                <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                    {{ t('TSX003_BACK') }}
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
    allPeriodIds,
    basePeriod,
    comparePeriod,
    comparisonRows,
    fmtDelta,
    fmtValue,
    getStateLabel,
    isEmpty,
    isError,
    isLoading,
    isMock,
    loadData,
    onRetry,
    openMetricDetailFor,
    t,
} from './tsx003.vm'

const router = useRouter()

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onBaseChange(event: Event) {
    basePeriod.value = (event.target as HTMLSelectElement).value
}

function onCompareChange(event: Event) {
    comparePeriod.value = (event.target as HTMLSelectElement).value
}

function goBack() {
    router.push({name: 'TSX001A'})
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx003.style.css"></style>
