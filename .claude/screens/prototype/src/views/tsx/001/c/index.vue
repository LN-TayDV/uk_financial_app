<template>
    <screen-template>
        <div class="tsx-shared-page tsx001c">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX001C_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX001C_SUBTITLE') }}</p>
                </div>
                <div class="tsx-shared-actions">
                    <button
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        :title="t('TSX001C_DETAIL_HINT')"
                        @click="openMetricPicker"
                    >
                        {{ t('TSX001C_DETAIL_OPEN') }}
                    </button>
                    <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                        {{ t('TSX001C_BACK') }}
                    </button>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX001C_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError && !exportRows.length" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX001C_RETRY') }}
                    </button>
                </div>

                <div v-else class="tsx-shared-content">
                    <div class="tsx-shared-grid-2">
                        <!-- Form -->
                        <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001c-form-heading">
                            <h2 id="tsx001c-form-heading" class="tsx-shared-section-title">
                                {{ t('TSX001C_SECTION_FORM') }}
                            </h2>

                            <label class="tsx-shared-field">
                                <span class="tsx-shared-field__label">{{ t('TSX001C_FIELD_FORMAT') }}</span>
                                <select
                                    id="tsx001c-format"
                                    class="tsx-shared-select"
                                    :value="exportFormat"
                                    @change="onFormatChange"
                                >
                                    <option value="csv">{{ t('TSX001C_FORMAT_CSV') }}</option>
                                </select>
                            </label>

                            <fieldset class="tsx-shared-fieldset">
                                <legend class="tsx-shared-field__label">{{ t('TSX001C_FIELD_COLUMNS') }}</legend>
                                <label
                                    v-for="col in exportColumns"
                                    :key="col.code"
                                    class="tsx-shared-checkbox"
                                >
                                    <input
                                        type="checkbox"
                                        :checked="selectedColumns.includes(col.code)"
                                        @change="toggleColumn(col.code)"
                                    />
                                    <span>{{ col.label }}</span>
                                </label>
                            </fieldset>
                            <p v-if="errorFor('columns')" class="tsx-shared-form-error" role="alert">
                                {{ errorFor('columns') }}
                            </p>

                            <div class="tsx-shared-range">
                                <label class="tsx-shared-field">
                                    <span class="tsx-shared-field__label">{{ t('TSX001C_FIELD_FROM') }}</span>
                                    <select
                                        id="tsx001c-from"
                                        class="tsx-shared-select"
                                        :value="fromPeriod"
                                        @change="onFromChange"
                                    >
                                        <option v-for="p in availablePeriods" :key="`from-${p}`" :value="p">
                                            {{ p }}
                                        </option>
                                    </select>
                                </label>

                                <label class="tsx-shared-field">
                                    <span class="tsx-shared-field__label">{{ t('TSX001C_FIELD_TO') }}</span>
                                    <select
                                        id="tsx001c-to"
                                        class="tsx-shared-select"
                                        :value="toPeriod"
                                        @change="onToChange"
                                    >
                                        <option v-for="p in availablePeriods" :key="`to-${p}`" :value="p">
                                            {{ p }}
                                        </option>
                                    </select>
                                </label>
                            </div>
                            <p v-if="errorFor('range')" class="tsx-shared-form-error" role="alert">
                                {{ errorFor('range') }}
                            </p>
                        </section>

                        <!-- Job status -->
                        <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001c-job-heading">
                            <h2 id="tsx001c-job-heading" class="tsx-shared-section-title">
                                {{ t('TSX001C_SECTION_JOB') }}
                            </h2>

                            <p v-if="!job" class="tsx-shared-muted">{{ t('TSX001C_NO_VALUE') }}</p>

                            <template v-else>
                                <dl class="tsx-shared-deflist">
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX001C_JOB_ID') }}</dt>
                                        <dd>{{ job.id }}</dd>
                                    </div>
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX001C_JOB_STATUS') }}</dt>
                                        <dd>
                                            <span
                                                class="tsx-shared-badge"
                                                :class="isJobDone ? 'tsx-shared-badge--ok' : isJobFailed ? 'tsx-shared-badge--error' : 'tsx-shared-badge--info'"
                                            >
                                                {{ job.status }}
                                            </span>
                                        </dd>
                                    </div>
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX001C_JOB_PROGRESS') }}</dt>
                                        <dd>{{ fmtProgress(job.progress) }}</dd>
                                    </div>
                                    <div class="tsx-shared-deflist__row">
                                        <dt>{{ t('TSX001C_JOB_CREATED') }}</dt>
                                        <dd>{{ job.createdAt ?? t('TSX001C_NO_VALUE') }}</dd>
                                    </div>
                                </dl>

                                <div
                                    class="tsx-shared-progress"
                                    role="progressbar"
                                    :aria-valuenow="job.progress"
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                >
                                    <span class="tsx-shared-progress__bar" :style="{width: `${job.progress}%`}"></span>
                                </div>

                                <p v-if="isPolling" class="tsx-shared-muted" role="status">
                                    {{ t('TSX001C_JOB_POLLING') }}
                                </p>
                                <p v-if="isJobDone" class="tsx-shared-muted">{{ t('TSX001C_JOB_DONE') }}</p>
                                <p v-if="isJobFailed" class="tsx-shared-form-error" role="alert">
                                    {{ t('TSX001C_JOB_FAILED') }} — {{ job.error ?? t('TSX001C_NO_VALUE') }}
                                </p>
                            </template>
                        </section>
                    </div>

                    <!-- History -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001c-history-heading">
                        <h2 id="tsx001c-history-heading" class="tsx-shared-section-title">
                            {{ t('TSX001C_SECTION_HISTORY') }}
                        </h2>

                        <p v-if="!history.length" class="tsx-shared-muted">{{ t('TSX001C_HISTORY_EMPTY') }}</p>

                        <div v-else class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX001C_SECTION_HISTORY') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX001C_HISTORY_JOB') }}</th>
                                        <th scope="col">{{ t('TSX001C_HISTORY_STATUS') }}</th>
                                        <th scope="col">{{ t('TSX001C_HISTORY_RANGE') }}</th>
                                        <th scope="col">{{ t('TSX001C_HISTORY_CREATED') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="entry in history" :key="entry.jobId">
                                        <th scope="row">{{ entry.jobId }}</th>
                                        <td>{{ entry.status }}</td>
                                        <td>{{ entry.from }} → {{ entry.to }}</td>
                                        <td>{{ entry.createdAt ?? t('TSX001C_NO_VALUE') }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">{{ t('TSX001C_ACTION_HINT') }}</p>
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX001C_MOCK_NOTICE') }}</span>
                <div class="tsx-shared-actions">
                    <button
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        :disabled="!canDownload"
                        @click="onDownload"
                    >
                        {{ t('TSX001C_ACTION_DOWNLOAD') }}
                    </button>
                    <button
                        class="tsx-shared-btn tsx-shared-btn--primary"
                        type="button"
                        :disabled="!canCreate"
                        @click="onCreate"
                    >
                        <span v-if="isSaving" class="tsx-shared-btn-spinner"></span>
                        {{ isSaving ? t('TSX001C_LOADING') : t('TSX001C_ACTION_CREATE') }}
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
import {onMounted, onUnmounted} from 'vue'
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
    canCreate,
    canDownload,
    downloadExport,
    errorFor,
    exportColumns,
    exportFormat,
    exportRows,
    fmtProgress,
    fromPeriod,
    getStateLabel,
    history,
    isError,
    isJobDone,
    isJobFailed,
    isLoading,
    isMock,
    isPolling,
    isSaving,
    job,
    loadData,
    onCreateJob,
    onFieldChange,
    onRetry,
    openMetricPicker,
    selectedColumns,
    stopPolling,
    t,
    toPeriod,
    toggleColumn,
} from './tsx001c.vm'

const router = useRouter()

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onFormatChange(event: Event) {
    exportFormat.value = (event.target as HTMLSelectElement).value as 'csv'
    onFieldChange()
}

function onFromChange(event: Event) {
    fromPeriod.value = (event.target as HTMLSelectElement).value
    onFieldChange()
}

function onToChange(event: Event) {
    toPeriod.value = (event.target as HTMLSelectElement).value
    onFieldChange()
}

async function onCreate() {
    await onCreateJob()
}

function onDownload() {
    downloadExport()
}

function goBack() {
    router.push({name: 'TSX001A'})
}

onMounted(() => {
    loadData()
})

onUnmounted(() => {
    stopPolling()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx001c.style.css"></style>
