<template>
    <screen-template>
        <div class="tsx-shared-page tsx102">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX102_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX102_SUBTITLE') }}</p>
                </div>
                <div class="tsx-shared-actions">
                    <button
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        :title="t('TSX102_DETAIL_HINT')"
                        @click="openMetricPicker"
                    >
                        {{ t('TSX102_DETAIL_OPEN') }}
                    </button>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work tsx-shared-work--narrow">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX102_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError && !spine" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX102_RETRY') }}
                    </button>
                </div>

                <div v-else class="tsx-shared-content">
                    <!-- Horizon -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx102-horizon-heading">
                        <h2 id="tsx102-horizon-heading" class="tsx-shared-section-title">
                            {{ t('TSX102_SECTION_HORIZON') }}
                        </h2>

                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX102_FIELD_GRAIN') }}</span>
                            <select
                                id="tsx102-grain"
                                class="tsx-shared-select"
                                :value="grain"
                                :disabled="isSaving"
                                @change="onGrainChange"
                            >
                                <option value="M">{{ t('TSX102_GRAIN_M') }}</option>
                                <option value="Q">{{ t('TSX102_GRAIN_Q') }}</option>
                                <option value="Y">{{ t('TSX102_GRAIN_Y') }}</option>
                            </select>
                        </label>
                        <p v-if="errorFor('grain')" class="tsx-shared-form-error" role="alert">
                            {{ errorFor('grain') }}
                        </p>

                        <label class="tsx-shared-field">
                            <span class="tsx-shared-field__label">{{ t('TSX102_FIELD_COMPARE_SPAN') }}</span>
                            <select
                                id="tsx102-compare-span"
                                class="tsx-shared-select"
                                :value="compareSpan"
                                :disabled="isSaving"
                                @change="onCompareSpanChange"
                            >
                                <option value="qoq">{{ t('TSX102_SPAN_QOQ') }}</option>
                                <option value="yoy">{{ t('TSX102_SPAN_YOY') }}</option>
                                <option value="none">{{ t('TSX102_SPAN_NONE') }}</option>
                            </select>
                        </label>
                        <p v-if="errorFor('compareSpan')" class="tsx-shared-form-error" role="alert">
                            {{ errorFor('compareSpan') }}
                        </p>
                    </section>

                    <!-- Current period (read-only, SYS-105) -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx102-current-heading">
                        <h2 id="tsx102-current-heading" class="tsx-shared-section-title">
                            {{ t('TSX102_SECTION_CURRENT') }}
                        </h2>

                        <dl class="tsx-shared-deflist">
                            <div class="tsx-shared-deflist__row">
                                <dt>{{ t('TSX102_COL_PERIOD') }}</dt>
                                <dd>{{ spine?.periodId ?? t('TSX102_NO_VALUE') }}</dd>
                            </div>
                            <div class="tsx-shared-deflist__row">
                                <dt>{{ t('TSX102_SECTION_CURRENT') }}</dt>
                                <dd>{{ spine?.periodLabel ?? t('TSX102_NO_VALUE') }}</dd>
                            </div>
                        </dl>

                        <p class="tsx-shared-hint">{{ t('TSX102_OWNERSHIP_NOTE') }}</p>
                    </section>

                    <!-- Available periods -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx102-available-heading">
                        <h2 id="tsx102-available-heading" class="tsx-shared-section-title">
                            {{ t('TSX102_SECTION_AVAILABLE') }}
                        </h2>

                        <div class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX102_SECTION_AVAILABLE') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX102_COL_PERIOD') }}</th>
                                        <th scope="col">{{ t('TSX102_COL_READINESS') }}</th>
                                        <th scope="col">{{ t('TSX102_COL_CERT') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in spinePeriodRows" :key="row.periodId">
                                        <th scope="row">{{ row.periodId }}</th>
                                        <td>{{ row.readiness }}</td>
                                        <td>
                                            <span
                                                class="tsx-shared-badge"
                                                :class="row.certStatus === 'Đã chốt' ? 'tsx-shared-badge--ok' : 'tsx-shared-badge--warn'"
                                            >
                                                {{ row.certStatus }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p v-if="hasPeriodListMismatch" class="tsx-shared-warn" role="status">
                            ⚠ {{ t('TSX102_SPINE_MISMATCH') }}
                        </p>
                    </section>

                    <!-- Ownership -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx102-ownership-heading">
                        <h2 id="tsx102-ownership-heading" class="tsx-shared-section-title">
                            {{ t('TSX102_SECTION_OWNERSHIP') }}
                        </h2>
                        <p class="tsx-shared-warn" role="status">⚠ {{ t('TSX102_OWNERSHIP_WARN') }}</p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">{{ getStateLabel }}</p>
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX102_MOCK_NOTICE') }}</span>
                <div class="tsx-shared-actions">
                    <button
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        :disabled="isSaving || !hasChanges"
                        @click="onCancel"
                    >
                        {{ t('TSX102_ACTION_CANCEL') }}
                    </button>
                    <button
                        class="tsx-shared-btn tsx-shared-btn--primary"
                        type="button"
                        :disabled="isSaving || !canSave"
                        @click="onSave"
                    >
                        <span v-if="isSaving" class="tsx-shared-btn-spinner"></span>
                        {{ isSaving ? t('TSX102_LOADING') : t('TSX102_ACTION_SAVE') }}
                    </button>
                </div>
            </footer>

            <!-- Metric Detail Workspace — dùng chung 8 màn TSX (chế độ chọn chỉ tiêu) -->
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
    canSave,
    compareSpan,
    errorFor,
    getStateLabel,
    grain,
    hasChanges,
    hasPeriodListMismatch,
    isError,
    isLoading,
    isMock,
    isSaving,
    loadData,
    onCancel,
    onFieldChange,
    onRetry,
    onSave,
    openMetricPicker,
    spine,
    spinePeriodRows,
    t,
} from './tsx102.vm'

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onGrainChange(event: Event) {
    grain.value = (event.target as HTMLSelectElement).value as 'M' | 'Q' | 'Y'
    onFieldChange()
}

function onCompareSpanChange(event: Event) {
    compareSpan.value = (event.target as HTMLSelectElement).value as 'qoq' | 'yoy' | 'none'
    onFieldChange()
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx102.style.css"></style>
