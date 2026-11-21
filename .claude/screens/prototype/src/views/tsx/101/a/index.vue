<template>
    <screen-template>
        <div class="tsx-shared-page tsx101">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX101_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX101_SUBTITLE') }}</p>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work tsx-shared-work--narrow">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX101_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError && !metrics.length" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX101_RETRY') }}
                    </button>
                </div>

                <div v-else class="tsx-shared-content">
                    <!-- Metrics -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx101-metrics-heading">
                        <h2 id="tsx101-metrics-heading" class="tsx-shared-section-title">
                            {{ t('TSX101_SECTION_METRICS') }}
                        </h2>
                        <p class="tsx-shared-hint">{{ selectedCountLabel }}</p>

                        <div class="tsx-shared-table-scroll">
                                            <table class="tsx-shared-table tsx-shared-table--left">
                                <caption class="tsx-shared-sr-only">{{ t('TSX101_SECTION_METRICS') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col"><span class="tsx-shared-sr-only">—</span></th>
                                        <th scope="col">{{ t('TSX101_COL_CODE') }}</th>
                                        <th scope="col">{{ t('TSX101_COL_NAME') }}</th>
                                        <th scope="col">{{ t('TSX101_COL_GROUP') }}</th>
                                        <th scope="col">{{ t('TSX101_COL_PHASE') }}</th>
                                        <th scope="col">{{ t('TSX101_COL_STATUS') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="metric in metrics" :key="metric.code">
                                        <td>
                                            <input
                                                type="checkbox"
                                                :checked="selectedCodes.includes(metric.code)"
                                                :disabled="!isMetricSelectable(metric)"
                                                :title="statusReason(metric)"
                                                :aria-label="metric.name"
                                                @change="toggleMetric(metric.code)"
                                            />
                                        </td>
                                        <th scope="row">
                                            <button
                                                v-if="hasMetricDetail(metric.code)"
                                                class="tsx-shared-metric-code tsx-shared-code-link"
                                                type="button"
                                                :title="t('TSX101_DETAIL_HINT')"
                                                @click="openMetricDetailFor(metric.code)"
                                            >{{ metric.code }}</button>
                                            <span v-else class="tsx101-code">{{ metric.code }}</span>
                                        </th>
                                        <td>{{ metric.name }}</td>
                                        <td>{{ metric.group }}</td>
                                        <td>{{ metric.phase }}</td>
                                        <td>
                                            <span
                                                class="tsx-shared-badge"
                                                :class="metric.status === 'active' ? 'tsx-shared-badge--ok' : 'tsx-shared-badge--warn'"
                                            >
                                                {{ statusLabel(metric) }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p v-if="errorFor('metrics')" class="tsx-shared-form-error" role="alert">
                            {{ errorFor('metrics') }}
                        </p>
                    </section>

                    <!-- Default range -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx101-range-heading">
                        <h2 id="tsx101-range-heading" class="tsx-shared-section-title">
                            {{ t('TSX101_SECTION_RANGE') }}
                        </h2>

                        <div class="tsx101-range">
                            <label class="tsx-shared-field">
                                <span class="tsx-shared-field__label">{{ t('TSX101_FIELD_FROM') }}</span>
                                <select
                                    id="tsx101-from"
                                    class="tsx-shared-select"
                                    :value="fromPeriod"
                                    @change="onFromChange"
                                >
                                    <option v-for="p in availablePeriods" :key="`from-${p}`" :value="p">{{ p }}</option>
                                </select>
                            </label>

                            <label class="tsx-shared-field">
                                <span class="tsx-shared-field__label">{{ t('TSX101_FIELD_TO') }}</span>
                                <select
                                    id="tsx101-to"
                                    class="tsx-shared-select"
                                    :value="toPeriod"
                                    @change="onToChange"
                                >
                                    <option v-for="p in availablePeriods" :key="`to-${p}`" :value="p">{{ p }}</option>
                                </select>
                            </label>
                        </div>

                        <p v-if="errorFor('range')" class="tsx-shared-form-error" role="alert">
                            {{ errorFor('range') }}
                        </p>
                    </section>

                    <!-- Storage notice -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx101-storage-heading">
                        <h2 id="tsx101-storage-heading" class="tsx-shared-section-title">
                            {{ t('TSX101_SECTION_STORAGE') }}
                        </h2>
                        <p class="tsx-shared-muted">{{ t('TSX101_STORAGE_NOTE') }}</p>
                        <p class="tsx-shared-hint">{{ t('TSX101_STORAGE_KEY') }}</p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">{{ getStateLabel }}</p>
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX101_MOCK_NOTICE') }}</span>
                <div class="tsx-shared-actions">
                    <button class="tsx-shared-btn tsx-shared-btn--ghost" type="button" @click="onReset">
                        {{ t('TSX101_ACTION_RESET') }}
                    </button>
                    <button
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        :disabled="isSaving || !hasChanges"
                        @click="onCancel"
                    >
                        {{ t('TSX101_ACTION_CANCEL') }}
                    </button>
                    <button
                        class="tsx-shared-btn tsx-shared-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="onSave"
                    >
                        <span v-if="isSaving" class="tsx-shared-btn-spinner"></span>
                        {{ isSaving ? t('TSX101_LOADING') : t('TSX101_ACTION_SAVE') }}
                    </button>
                </div>
            </footer>

            <transition name="tsx-shared-toast">
                <div
                    v-if="showToast"
                    class="tsx-shared-toast"
                    :class="toastType === 'error' ? 'tsx-shared-toast--error' : ''"
                    role="status"
                >
                    {{ toastMessage }}
                </div>
            </transition>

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
    canSave,
    errorFor,
    fromPeriod,
    getStateLabel,
    hasChanges,
    hasMetricDetail,
    isError,
    isLoading,
    isMetricSelectable,
    isMock,
    isSaving,
    loadData,
    metrics,
    onCancel,
    onFieldChange,
    onReset,
    onRetry,
    onSave,
    openMetricDetailFor,
    selectedCodes,
    selectedCountLabel,
    showToast,
    statusLabel,
    statusReason,
    t,
    toPeriod,
    toastMessage,
    toastType,
    toggleMetric,
} from './tsx101.vm'

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onFromChange(event: Event) {
    fromPeriod.value = (event.target as HTMLSelectElement).value
    onFieldChange()
}

function onToChange(event: Event) {
    toPeriod.value = (event.target as HTMLSelectElement).value
    onFieldChange()
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx101.style.css"></style>
