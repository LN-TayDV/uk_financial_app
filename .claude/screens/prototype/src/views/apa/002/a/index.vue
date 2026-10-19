<template>
    <screen-template :title="t('APA002_1')" screen-id="APA002A">
        <div class="apa002">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- ===== Z-CMD: Action bar ===== -->
            <header class="z-cmd">
                <div class="cmd-actions">
                    <button class="cmd-btn cmd-btn--primary" @click="onExport">{{ t('APA002_31') }}</button>
                    <button class="cmd-btn cmd-btn--secondary" @click="onFeedCashFlow">{{ t('APA002_32') }}</button>
                    <button class="cmd-btn cmd-btn--outline" @click="onDPOExplain">{{ t('APA002_49') }}</button>
                    <button class="cmd-btn cmd-btn--outline" @click="onOpenDataSource">{{ t('APA002_34') }}</button>
                </div>
            </header>

            <!-- ===== Z-WORK L0: Snapshot + Period Range + KPI Strip + Stale Badge ===== -->
            <section class="z-work-l0">
                <div class="context-row">
                    <div class="snapshot-group">
                        <label class="context-label">{{ t('APA002_2') }}</label>
                        <select v-model="snapshotDate" class="context-select" @change="onSnapshotChange">
                            <option value="30/06/2026">30/06/2026</option>
                            <option value="31/05/2026">31/05/2026</option>
                            <option value="30/04/2026">30/04/2026</option>
                        </select>
                        <span class="freshness-badge" :class="getFreshnessBadge(snapshotInfo.dataFreshness)">
                            {{ snapshotInfo.dataFreshness === 'STALE' ? t('APA002_44') : snapshotInfo.dataFreshness === 'WARNING' ? t('APA002_43') : t('APA002_42') }}
                        </span>
                    </div>
                    <div class="period-group">
                        <label class="context-label">{{ t('APA002_3') }}</label>
                        <select v-model="selectedPeriodRange" class="context-select" @change="onPeriodChange">
                            <option value="24 tháng">{{ t('APA002_4') }}</option>
                            <option value="12 tháng">{{ t('APA002_5') }}</option>
                        </select>
                    </div>
                </div>

                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA002_6') }}</div>
                        <div class="kpi-card__value">{{ totalPayablesFormatted }}</div>
                        <div class="kpi-card__sub">{{ t('APA002_59') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA002_7') }}</div>
                        <div class="kpi-card__value">{{ kpis.dpo }} {{ t('APA002_10') }}</div>
                        <div class="kpi-card__sub">24 tháng</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA002_8') }}</div>
                        <div class="kpi-card__value">{{ earlySavingsFormatted }}</div>
                        <div class="kpi-card__sub">{{ t('APA002_59') }}</div>
                    </div>
                    <div class="kpi-card kpi-card--alert">
                        <div class="kpi-card__label">{{ t('APA002_9') }}</div>
                        <div class="kpi-card__value kpi-card__value--danger">{{ dueIn7Formatted }}</div>
                        <div class="kpi-card__sub">{{ t('APA002_59') }}</div>
                    </div>
                </div>
            </section>

            <!-- ===== Z-WORK L1: Aging Bucket Chips ===== -->
            <section class="z-work-l1">
                <div class="chip-group">
                    <label class="chip-group-label">{{ t('APA002_52') }}</label>
                    <button
                        class="chip chip--all"
                        :class="{ 'chip--active': selectedBucket === null }"
                        @click="selectBucket(null)"
                    >
                        {{ t('APA002_11') }}
                    </button>
                    <button
                        v-for="(label, bucket) in agingChipLabels"
                        :key="bucket"
                        class="chip"
                        :class="{
                            'chip--active': selectedBucket === bucket,
                            'chip--current': bucket === 'CURRENT',
                            'chip--pd1': bucket === 'PD1_30',
                            'chip--pd2': bucket === 'PD31_60',
                            'chip--pd3': bucket === 'PD61_90',
                            'chip--pd4': bucket === 'PD90P',
                        }"
                        @click="selectBucket(bucket)"
                    >
                        {{ label }}
                    </button>
                </div>
            </section>

            <!-- ===== States ===== -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                <div class="loading-skeleton-grid">
                    <div class="skeleton kpi-skeleton" v-for="i in 4" :key="i"></div>
                    <div class="skeleton table-skeleton" v-for="i in 3" :key="i"></div>
                    <div class="skeleton chart-skeleton"></div>
                </div>
            </div>
            <div v-if="screenState === 'ERROR'" class="state-error">
                {{ errorMessage || t('APA002_36') }}
                <button class="cmd-btn cmd-btn--outline" @click="retry">{{ t('APA002_37') }}</button>
            </div>
            <div v-if="screenState === 'EMPTY'" class="state-empty">
                <span class="empty-icon">📭</span>
                <div class="empty-text">
                    <strong>{{ t('APA002_39') }}</strong>
                    <div>{{ t('APA002_40') }}</div>
                </div>
            </div>

            <!-- ===== Z-WORK L2: Payment Schedule Table (Primary) ===== -->
            <section v-if="screenState === 'LOADED' || screenState === 'STALE'" class="z-work-l2">
                <div class="section-header">
                    <h3 class="section-title">{{ t('APA002_23') }}</h3>
                    <span class="section-sub">{{ filteredSchedule.length }} khoản</span>
                </div>
                <div class="table-wrap">
                    <table class="schedule-table">
                        <thead>
                            <tr>
                                <th class="cell-left">{{ t('APA002_17') }}</th>
                                <th class="cell-left">{{ t('APA002_18') }}</th>
                                <th class="cell-center">{{ t('APA002_48') }}</th>
                                <th class="cell-right">{{ t('APA002_20') }}</th>
                                <th class="cell-right">{{ t('APA002_21') }}</th>
                                <th class="cell-right">{{ t('APA002_22') }}</th>
                                <th class="cell-center">Tuổi nợ</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="item in filteredSchedule" :key="item.id" class="schedule-row">
                                <td class="supplier-name">{{ item.supplierName }}</td>
                                <td class="contract-id">{{ item.contractId || '—' }}</td>
                                <td class="cell-center">{{ item.dueDate }}</td>
                                <td class="cell-right money">{{ fmtMoney(item.amount) }}</td>
                                <td class="cell-right">
                                    <span v-if="item.earlyDiscountPct !== null">{{ item.earlyDiscountPct }}%</span>
                                    <span v-else>—</span>
                                </td>
                                <td class="cell-right money">
                                    <span v-if="item.savingAmount !== null">{{ fmtMoney(item.savingAmount) }}</span>
                                    <span v-else>—</span>
                                </td>
                                <td class="cell-center">
                                    <span
                                        class="bucket-badge"
                                        :class="`bucket-badge--${item.bucket.toLowerCase().replace('_', '-')}`"
                                    >
                                        {{ item.bucket }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- ===== Z-WORK L3: DPO Table + Aging Chart ===== -->
            <section v-if="screenState === 'LOADED' || screenState === 'STALE'" class="z-work-l3">
                <div class="l3-split">
                    <!-- DPO Table -->
                    <div class="dpo-card">
                        <div class="section-header">
                            <h3 class="section-title">{{ t('APA002_29') }}</h3>
                        </div>
                        <div class="table-wrap">
                            <table class="dpo-table">
                                <thead>
                                    <tr>
                                        <th class="cell-left">{{ t('APA002_24') }}</th>
                                        <th class="cell-right">{{ t('APA002_25') }}</th>
                                        <th class="cell-right">{{ t('APA002_26') }}</th>
                                        <th class="cell-right">{{ t('APA002_27') }}</th>
                                        <th class="cell-center">{{ t('APA002_28') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in dpoSeries" :key="row.period" class="dpo-row">
                                        <td>{{ row.period }}</td>
                                        <td class="cell-right">{{ row.dpoDays }}</td>
                                        <td class="cell-right" :class="row.deltaVsPreviousMonth !== null ? (row.deltaVsPreviousMonth > 0 ? 'delta-up' : 'delta-down') : 'delta-neutral'">
                                            {{ row.deltaVsPreviousMonth !== null ? (row.deltaVsPreviousMonth > 0 ? '+' : '') + row.deltaVsPreviousMonth : '—' }}
                                        </td>
                                        <td class="cell-right" :class="row.deltaVsSameMonthLastYear !== null ? (row.deltaVsSameMonthLastYear > 0 ? 'delta-up' : 'delta-down') : 'delta-neutral'">
                                            {{ row.deltaVsSameMonthLastYear !== null ? (row.deltaVsSameMonthLastYear > 0 ? '+' : '') + row.deltaVsSameMonthLastYear + '%' : '—' }}
                                        </td>
                                        <td class="cell-center">
                                            <span class="cert-badge" :class="`cert-badge--${row.certStatus.toLowerCase()}`">
                                                {{ row.certStatus }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Aging Chart + DPO Line -->
                    <div class="chart-card">
                        <div class="section-header">
                            <h3 class="section-title">{{ t('APA002_30') }}</h3>
                        </div>
                        <div class="chart-wrap">
                            <div class="aging-chart">
                                <svg class="aging-svg" viewBox="0 0 500 220">
                                    <!-- Aging bars (stacked) -->
                                    <rect x="50" y="170" width="120" height="30" fill="#16a34a" />
                                    <rect x="50" y="150" width="100" height="20" fill="#d97706" />
                                    <rect x="50" y="130" width="70" height="20" fill="#d97706" opacity="0.7" />
                                    <rect x="50" y="110" width="40" height="20" fill="#dc2626" />
                                    <rect x="50" y="90" width="25" height="20" fill="#dc2626" opacity="0.7" />
                                    <!-- Labels -->
                                    <text x="50" y="205" font-size="11" fill="#6b7280">CURRENT</text>
                                    <text x="170" y="205" font-size="11" fill="#6b7280">PD1-30</text>
                                    <text x="220" y="205" font-size="11" fill="#6b7280">PD31-60</text>
                                    <text x="290" y="205" font-size="11" fill="#6b7280">PD61-90</text>
                                    <text x="350" y="205" font-size="11" fill="#6b7280">PD90P</text>
                                </svg>
                            </div>
                            <div class="dpo-line-chart">
                                <svg class="dpo-svg" viewBox="0 0 500 160">
                                    <polyline points="50,140 130,125 210,135 290,110 370,95 450,105 530,115" fill="none" stroke="#2563eb" stroke-width="2" />
                                    <text x="50" y="155" font-size="11" fill="#6b7280">06</text>
                                    <text x="130" y="155" font-size="11" fill="#6b7280">07</text>
                                    <text x="210" y="155" font-size="11" fill="#6b7280">08</text>
                                    <text x="290" y="155" font-size="11" fill="#6b7280">09</text>
                                    <text x="370" y="155" font-size="11" fill="#6b7280">10</text>
                                    <text x="450" y="155" font-size="11" fill="#6b7280">11</text>
                                    <text x="530" y="155" font-size="11" fill="#6b7280">12</text>
                                </svg>
                                <div class="dpo-line-label">DPO Line</div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './apa002.style.css'
import {
    agingBuckets,
    agingChipLabels,
    dpoSeries,
    earlySavingsFormatted,
    filteredSchedule,
    getBucketColor,
    getBucketLabel,
    getFreshnessBadge,
    errorMessage,
    kpis,
    loadData,
    onDPOExplain,
    onExport,
    onFeedCashFlow,
    onOpenDataSource,
    periodRanges,
    retry,
    scheduleItems,
    selectBucket,
    selectPeriodRange,
    setSnapshotDate,
    snapshotDate,
    snapshotInfo,
    screenState,
    totalPayablesFormatted,
    dueIn7Formatted,
    t,
} from './apa002.vm'

// Local UI state
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref<'success' | 'error'>('success')

// Route query sync
const route = useRoute()
watch(
    () => route.query,
    (q) => {
        if (q.bucket !== undefined) {
            const b = q.bucket as any
            if (b && agingBuckets.value.hasOwnProperty(b)) selectBucket(b)
        }
    },
    { immediate: true }
)

// Format money helper for template
function fmtMoney(n: number) {
    if (n >= 1e9) return `${(n / 1e9).toFixed(1)} Tỷ`
    if (n >= 1e6) return `${(n / 1e6).toFixed(0)} triệu`
    return n.toString()
}

function showToastMsg(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

function onSnapshotChange(event: Event) {
    const target = event.target as HTMLSelectElement
    setSnapshotDate(target.value)
}

function onPeriodChange(event: Event) {
    const target = event.target as HTMLSelectElement
    selectPeriodRange(target.value)
}

// Expose
defineExpose({
    screenState,
    errorMessage,
    loading,
    selectedBucket,
    selectedPeriodRange,
    snapshotDate,
    snapshotInfo,
    kpis,
    agingBuckets,
    scheduleItems,
    dpoSeries,
    periodRanges,
    agingChipLabels,
    filteredSchedule,
    totalPayablesFormatted,
    dueIn7Formatted,
    earlySavingsFormatted,
    loadData,
    selectBucket,
    selectPeriodRange,
    setSnapshotDate,
    onExport,
    onFeedCashFlow,
    onDPOExplain,
    onOpenDataSource,
    retry,
    getBucketColor,
    getBucketLabel,
    getFreshnessBadge,
    fmtMoney,
    showToast,
    toastMessage,
    toastType,
    t,
})
</script>

<style scoped src="./apa002.style.css"></style>