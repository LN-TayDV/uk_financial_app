<template>
    <screen-template>
        <div class="tsx-shared-page tsx002b">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX002B_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX002B_SUBTITLE') }}</p>
                </div>

                <div class="tsx-shared-header-right">
                    <div class="tsx-shared-filters">
                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX002B_FILTER_FROM') }}</span>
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
                            <span class="tsx-shared-field__label">{{ t('TSX002B_FILTER_TO') }}</span>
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
                            {{ t('TSX002B_BACK') }}
                        </button>
                    </div>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX002B_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX002B_RETRY') }}
                    </button>
                </div>

                <div v-else-if="isEmpty" class="tsx-shared-empty">
                    <p class="tsx-shared-empty__title">{{ t('TSX002B_EMPTY') }}</p>
                </div>

                <div v-else class="tsx-shared-content">
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002b-variance-heading">
                        <h2 id="tsx002b-variance-heading" class="tsx-shared-section-title">
                            {{ t('TSX002B_SECTION_VARIANCE') }}
                        </h2>

                        <div class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX002B_SECTION_VARIANCE') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX002B_SECTION_VARIANCE') }}</th>
                                        <th v-for="p in orderedPeriodIds" :key="p" scope="col">{{ p }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in varianceRows" :key="row.code">
                                        <th scope="row">
                                            <button
                                                class="tsx-shared-metric-code tsx-shared-code-link"
                                                type="button"
                                                :title="t('TSX002B_DETAIL_HINT')"
                                                @click="openMetricDetailFor(row.code)"
                                            >{{ row.code }}</button>
                                            <span class="tsx-shared-metric-label">{{ row.label }}</span>
                                        </th>
                                        <td
                                            v-for="(cell, idx) in row.cells"
                                            :key="`${row.code}-${orderedPeriodIds[idx]}`"
                                            :class="['tsx-shared-delta', deltaClass(cell.deltaPct), cell.missing ? 'is-missing' : '']"
                                            :title="cell.missing ? t('TSX002B_MISSING') : undefined"
                                        >
                                            {{ fmtDelta(cell.deltaPct) }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p class="tsx-shared-hint">{{ t('TSX002B_METHOD') }}</p>
                    </section>

                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx002b-highlight-heading">
                        <h2 id="tsx002b-highlight-heading" class="tsx-shared-section-title">
                            {{ t('TSX002B_SECTION_HIGHLIGHT') }}
                        </h2>

                        <p v-if="!highlights.length" class="tsx-shared-muted">
                            {{ t('TSX002B_HIGHLIGHT_EMPTY') }}
                        </p>

                        <div v-else class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX002B_SECTION_HIGHLIGHT') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX002B_HIGHLIGHT_RANK') }}</th>
                                        <th scope="col">{{ t('TSX002B_HIGHLIGHT_METRIC') }}</th>
                                        <th scope="col">{{ t('TSX002B_HIGHLIGHT_PERIOD') }}</th>
                                        <th scope="col">{{ t('TSX002B_HIGHLIGHT_DELTA') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="(item, index) in highlights" :key="`${item.code}-${item.periodId}`">
                                        <th scope="row">{{ index + 1 }}</th>
                                        <td>
                                            <button
                                                class="tsx-shared-code-link"
                                                type="button"
                                                :title="t('TSX002B_DETAIL_HINT')"
                                                @click="openMetricDetailFor(item.code, item.periodId)"
                                            >{{ item.label }}</button>
                                        </td>
                                        <td>{{ item.periodId }}</td>
                                        <td :class="deltaClass(item.deltaPct)">{{ fmtDelta(item.deltaPct) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">{{ t('TSX002B_ACTION_HINT') }}</p>
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX002B_MOCK_NOTICE') }}</span>
                <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                    {{ t('TSX002B_BACK') }}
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
    availablePeriods,
    deltaClass,
    fmtDelta,
    fromPeriod,
    getStateLabel,
    highlights,
    isEmpty,
    isError,
    isLoading,
    isMock,
    loadData,
    onRetry,
    openMetricDetailFor,
    orderedPeriodIds,
    t,
    toPeriod,
    varianceRows,
} from './tsx002b.vm'

const router = useRouter()

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onFromChange(event: Event) {
    fromPeriod.value = (event.target as HTMLSelectElement).value
}

function onToChange(event: Event) {
    toPeriod.value = (event.target as HTMLSelectElement).value
}

function goBack() {
    router.push({name: 'TSX002A', query: {from: fromPeriod.value, to: toPeriod.value}})
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx002b.style.css"></style>
