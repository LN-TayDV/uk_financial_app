<template>
    <screen-template>
        <div class="tsx-shared-page tsx001b">
            <!-- Z-CMD -->
            <header class="tsx-shared-cmd">
                <div class="tsx-shared-header-left">
                    <h1 class="tsx-shared-title">{{ t('TSX001B_TITLE') }}</h1>
                    <p class="tsx-shared-subtitle">{{ t('TSX001B_SUBTITLE') }}</p>
                </div>
                <div class="tsx-shared-actions">
                    <button
                        class="tsx-shared-btn tsx-shared-btn--outline"
                        type="button"
                        :title="t('TSX001B_DETAIL_HINT')"
                        @click="openMetricPicker"
                    >
                        {{ t('TSX001B_DETAIL_OPEN') }}
                    </button>
                    <button class="tsx-shared-btn tsx-shared-btn--outline" type="button" @click="goBack">
                        {{ t('TSX001B_BACK') }}
                    </button>
                </div>
            </header>

            <!-- Z-WORK -->
            <main class="tsx-shared-work tsx-shared-work--narrow">
                <div v-if="isLoading" class="tsx-shared-loading" role="status" :aria-label="t('TSX001B_LOADING')">
                    <div class="tsx-shared-skeleton"></div>
                </div>

                <div v-else-if="isError" class="tsx-shared-error-state" role="alert">
                    <span class="tsx-shared-error-icon" aria-hidden="true">⚠</span>
                    <p class="tsx-shared-error-message">{{ getStateLabel }}</p>
                    <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" @click="onRetry">
                        {{ t('TSX001B_RETRY') }}
                    </button>
                </div>

                <div v-else class="tsx-shared-content">
                    <div class="tsx-shared-grid-2">
                        <!-- Form -->
                        <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001b-form-heading">
                            <h2 id="tsx001b-form-heading" class="tsx-shared-section-title">
                                {{ t('TSX001B_SECTION_FORM') }}
                            </h2>

                            <label class="tsx-shared-field">
                                <span class="tsx-shared-field__label">{{ t('TSX001B_FIELD_AMOUNT') }}</span>
                                <input
                                    id="tsx001b-amount"
                                    class="tsx-shared-input"
                                    type="number"
                                    min="0"
                                    step="1000"
                                    :value="amountVnd ?? ''"
                                    :aria-invalid="Boolean(errorFor('amount'))"
                                    aria-describedby="tsx001b-amount-error"
                                    @input="onAmountInput"
                                />
                            </label>
                            <p v-if="errorFor('amount')" id="tsx001b-amount-error" class="tsx-shared-form-error" role="alert">
                                {{ errorFor('amount') }}
                            </p>

                            <label class="tsx-shared-field">
                                <span class="tsx-shared-field__label">{{ t('TSX001B_FIELD_PAIR') }}</span>
                                <select
                                    id="tsx001b-pair"
                                    class="tsx-shared-select"
                                    :value="targetPair"
                                    @change="onPairChange"
                                >
                                    <option v-for="pair in SUPPORTED_PAIRS" :key="pair" :value="pair">
                                        {{ pair }}
                                    </option>
                                </select>
                            </label>

                            <label class="tsx-shared-field">
                                <span class="tsx-shared-field__label">{{ t('TSX001B_FIELD_APPLY_DATE') }}</span>
                                <input
                                    id="tsx001b-apply-date"
                                    class="tsx-shared-input"
                                    type="date"
                                    :value="applyDate"
                                    :aria-invalid="Boolean(errorFor('applyDate'))"
                                    aria-describedby="tsx001b-date-error"
                                    @input="onDateInput"
                                />
                            </label>
                            <p v-if="errorFor('applyDate')" id="tsx001b-date-error" class="tsx-shared-form-error" role="alert">
                                {{ errorFor('applyDate') }}
                            </p>
                        </section>

                        <!-- Result -->
                        <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001b-result-heading">
                            <h2 id="tsx001b-result-heading" class="tsx-shared-section-title">
                                {{ t('TSX001B_SECTION_RESULT') }}
                            </h2>

                            <dl class="tsx-shared-deflist">
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t('TSX001B_RESULT_AMOUNT_VND') }}</dt>
                                    <dd>{{ fmtMoney(amountVnd, 'VND') }}</dd>
                                </div>
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t('TSX001B_RESULT_AMOUNT_USD') }}</dt>
                                    <dd>{{ fmtMoney(convertedUsd, 'USD') }}</dd>
                                </div>
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t('TSX001B_RESULT_RATE') }}</dt>
                                    <dd>{{ fmtRate(midRate) }}</dd>
                                </div>
                                <div class="tsx-shared-deflist__row">
                                    <dt>{{ t('TSX001B_RESULT_ASOF') }}</dt>
                                    <dd>{{ policy?.fxMidRate.asOf ?? '—' }}</dd>
                                </div>
                            </dl>

                            <p v-if="isRateStale" class="tsx-shared-warn" role="status">
                                ⚠ {{ t('TSX001B_WARN_STALE') }}
                            </p>
                            <p v-if="!isPairSupported" class="tsx-shared-warn" role="status">
                                ⚠ {{ t('TSX001B_WARN_ONLY_PAIR') }}
                            </p>
                        </section>
                    </div>

                    <!-- Reference rate table -->
                    <section class="tsx-shared-section tsx-shared-card" aria-labelledby="tsx001b-ref-heading">
                        <h2 id="tsx001b-ref-heading" class="tsx-shared-section-title">
                            {{ t('TSX001B_SECTION_REFERENCE') }}
                        </h2>

                        <div class="tsx-shared-table-scroll">
                            <table class="tsx-shared-table">
                                <caption class="tsx-shared-sr-only">{{ t('TSX001B_SECTION_REFERENCE') }}</caption>
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX001B_TABLE_PAIR') }}</th>
                                        <th scope="col">{{ t('TSX001B_TABLE_MID') }}</th>
                                        <th scope="col">{{ t('TSX001B_TABLE_ASOF') }}</th>
                                        <th scope="col">{{ t('TSX001B_TABLE_QUALITY') }}</th>
                                        <th scope="col">{{ t('TSX001B_TABLE_SOURCE') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in referenceRows" :key="row.pair">
                                        <th scope="row">{{ row.pair }}</th>
                                        <td>{{ fmtRate(row.mid) }}</td>
                                        <td>{{ row.asOf }}</td>
                                        <td>{{ row.quality }}</td>
                                        <td class="tsx-shared-source-cell">{{ row.source }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p class="tsx-shared-hint">⚠ {{ t('TSX001B_WARN_NO_SERIES') }}</p>
                    </section>
                </div>
            </main>

            <!-- Z-ACTION -->
            <footer v-if="!isLoading && !isError" class="tsx-shared-action-bar">
                <p class="tsx-shared-hint">
                    {{ t('TSX001B_ACTION_DISABLED') }}
                    <span v-if="isMock" class="tsx-shared-mock-notice"> · {{ t('TSX001B_MOCK_NOTICE') }}</span>
                </p>
                <button class="tsx-shared-btn tsx-shared-btn--primary" type="button" :disabled="!canApplyRate">
                    {{ t('TSX001B_ACTION_APPLY') }}
                </button>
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
    SUPPORTED_PAIRS,
    amountVnd,
    applyDate,
    canApplyRate,
    convertedUsd,
    errorFor,
    fmtMoney,
    fmtRate,
    getStateLabel,
    isError,
    isLoading,
    isMock,
    isPairSupported,
    isRateStale,
    loadData,
    midRate,
    onFieldChange,
    onRetry,
    openMetricPicker,
    policy,
    referenceRows,
    t,
    targetPair,
} from './tsx001b.vm'

const router = useRouter()

function onDetailTabChange(tab: TsxDetailTab) {
    detailTab.value = tab
}

function onAmountInput(event: Event) {
    const raw = (event.target as HTMLInputElement).value
    amountVnd.value = raw === '' ? null : Number(raw)
    onFieldChange()
}

function onPairChange(event: Event) {
    targetPair.value = (event.target as HTMLSelectElement).value
    onFieldChange()
}

function onDateInput(event: Event) {
    applyDate.value = (event.target as HTMLInputElement).value
    onFieldChange()
}

function goBack() {
    router.push({name: 'TSX001A'})
}

onMounted(() => {
    loadData()
})
</script>

<style src="../../tsx.shared.css"></style>
<style scoped src="./tsx001b.style.css"></style>
