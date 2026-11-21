<template>
    <screen-template :title="t('APA001_1')" screen-id="APA001A">
        <div class="apa001">
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Z-CMD: Function bar per SPEC §4.3 -->
            <header class="z-cmd">
                <button class="z-cmd__btn z-cmd__btn--primary" @click="exportExcel">{{ t('APA001_31') }}</button>
                <button class="z-cmd__btn" @click="filterOverdue">{{ t('APA001_32') }}</button>
                <button class="z-cmd__btn" @click="explainDso">{{ t('APA001_45') }}</button>
                <button class="z-cmd__btn" @click="openSource">{{ t('APA001_33') }}</button>
                <button class="z-cmd__btn" @click="goToCashFlow">{{ t('APA001_48') }}</button>
            </header>

            <!-- Z-WORK L0: Context + KPI Strip per SPEC §4.3 -->
            <section class="z-work-l0">
                <div class="context-row">
                    <label class="context-label">{{ t('APA001_2') }}:</label>
                    <select v-model="asOfDate" class="context-select" @change="reloadData">
                        <option v-for="d in asOfOptions" :key="d" :value="d">{{ d }}</option>
                    </select>
                    <label class="context-label">{{ t('APA001_3') }}:</label>
                    <select v-model="dsoRange" class="context-select" @change="reloadData">
                        <option value="12m">12 tháng</option>
                        <option value="24m">24 tháng</option>
                    </select>
                    <button class="z-cmd__btn z-cmd__btn--secondary" @click="refreshData">{{ t('APA001_46') }}</button>
                    <span
                        v-if="dataFreshness === 'STALE'"
                        class="stale-badge stale-badge--stale"
                    >
                        ⚠ {{ t('APA001_36') }}
                    </span>
                    <span v-else-if="dataFreshness === 'FRESH'" class="stale-badge stale-badge--fresh">
                        ✓ {{ t('APA001_49') }}
                    </span>
                </div>

                <div class="kpi-strip" role="region" aria-label="Tóm tắt APAR">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA001_5') }}</div>
                        <div class="kpi-card__value">{{ formatCurrency(summary.totalReceivables) }} {{ t('APA001_9') }}</div>
                        <div class="kpi-card__subtitle">{{ t('APA001_12') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA001_6') }}</div>
                        <div class="kpi-card__value">{{ summary.overdueRate.toFixed(1) }} {{ t('APA001_10') }}</div>
                        <div class="kpi-card__subtitle">{{ t('APA001_37') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA001_7') }}</div>
                        <div class="kpi-card__value">{{ summary.dsoDays }} {{ t('APA001_11') }}</div>
                        <div class="kpi-card__subtitle">{{ t('APA001_52') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA001_8') }}</div>
                        <div class="kpi-card__value">{{ summary.cccDays }} {{ t('APA001_11') }}</div>
                        <div class="kpi-card__subtitle">{{ t('APA001_44') }}</div>
                    </div>
                </div>
            </section>

            <!-- Z-WORK L1: Bucket chips per SPEC §4.3 -->
            <section class="z-work-l1" role="region" aria-label="Bộ lọc bucket tuổi nợ">
                <button
                    v-for="bucket in buckets"
                    :key="bucket.id"
                    class="chip"
                    :class="{ 'chip--active': isBucketSelected(bucket.id) }"
                    :aria-pressed="isBucketSelected(bucket.id)"
                    @click="toggleBucket(bucket.id)"
                >
                    {{ t(bucket.labelKey) }} ({{ bucketCount(bucket.id) }})
                </button>
            </section>

            <!-- Loading state -->
            <div v-if="screenState === 'LOADING'" class="loading-overlay">
                <div class="loading-spinner"></div>
                <span>{{ t('APA001_35') }}</span>
            </div>

            <!-- Error state -->
            <div v-if="screenState === 'ERROR'" class="error-banner">
                {{ t('APA001_36') }}
                <button class="z-cmd__btn z-cmd__btn--secondary" @click="reloadData">{{ t('APA001_47') }}</button>
            </div>

            <!-- Empty state -->
            <div v-if="screenState === 'EMPTY'" class="empty-state">
                <span>{{ t('APA001_37') }}</span>
            </div>

            <!-- Z-WORK L2 + L3: Primary grid + Secondary table+chart per SPEC §4.3 -->
            <div v-if="screenState === 'LOADED'" class="z-work-l23">
                <!-- L2: Aging Grid (Primary) -->
                <section class="apa001__table-wrap" role="region" aria-label="Bảng tuổi công nợ phải thu">
                    <table class="apa001__table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('APA001_18') }}</th>
                                <th scope="col">{{ t('APA001_19') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_20') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_21') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_22') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_23') }}</th>
                                <th class="cell-center" scope="col">{{ t('APA001_24') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_25') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="inv in filteredInvoices"
                                :key="inv.id"
                                :class="{
                                    'is-selected': selectedInvoiceId === inv.id,
                                    'row--over-limit': inv.creditLimitStatus === 'OVER_LIMIT'
                                }"
                                @click="openDetail(inv.id)"
                            >
                                <td>{{ inv.customerName }}</td>
                                <td><strong class="invoice-no">{{ inv.invoiceNumber }}</strong></td>
                                <td class="cell-right">{{ inv.issueDate }}</td>
                                <td class="cell-right">{{ inv.dueDate }}</td>
                                <td class="cell-right">{{ formatCurrency(inv.openAmount) }}</td>
                                <td class="cell-right">{{ inv.daysPastDue > 0 ? inv.daysPastDue : '—' }}</td>
                                <td class="cell-center">
                                    <span
                                        :class="[
                                            'badge',
                                            inv.bucket === 'CURRENT' ? 'badge--current' :
                                            inv.bucket === 'PD1_30' ? 'badge--pd1-30' :
                                            inv.bucket === 'PD31_60' ? 'badge--pd31-60' :
                                            inv.bucket === 'PD61_90' ? 'badge--pd61-90' :
                                            'badge--pd90p'
                                        ]"
                                    >
                                        {{ bucketLabel(inv.bucket) }}
                                    </span>
                                </td>
                                <td class="cell-right">{{ inv.creditLimitUtilizationPct != null ? inv.creditLimitUtilizationPct.toFixed(0) : '—' }}%</td>
                            </tr>
                            <tr v-if="filteredInvoices.length === 0">
                                <td colspan="8" class="apa001__empty">{{ t('APA001_37') }}</td>
                            </tr>
                        </tbody>
                    </table>
                </section>

                <!-- L3: DSO Table + Stacked Aging Chart (Secondary) -->
                <section class="z-work-l3">
                    <div class="dso-table-wrap">
                        <table class="apa001__table dso-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('APA001_26') }}</th>
                                    <th class="cell-right" scope="col">{{ t('APA001_27') }}</th>
                                    <th class="cell-right" scope="col">{{ t('APA001_28') }}</th>
                                    <th class="cell-right" scope="col">{{ t('APA001_29') }}</th>
                                    <th class="cell-center" scope="col">{{ t('APA001_30') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="d in dsoTrend" :key="d.period">
                                    <td>{{ d.period }}</td>
                                    <td class="cell-right">{{ d.dsoDays }} {{ t('APA001_11') }}</td>
                                    <td class="cell-right">{{ d.deltaVsPrevMonth }}</td>
                                    <td class="cell-right">{{ d.deltaVsLastYear }}</td>
                                    <td class="cell-center">
                                        <span :class="[ 'cert-badge', d.certStatus === 'VERIFIED' ? 'cert-badge--ok' : 'cert-badge--pending' ]">
                                            {{ d.certStatus === 'VERIFIED' ? t('APA001_30') : '—' }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="aging-chart-wrap" role="region" aria-label="Cơ cấu tuổi nợ 5 bucket">
                        <FinoraChart :option="agingChartOption" />
                        <div class="chart-caption">{{ t('APA001_43') }}</div>
                    </div>
                </section>

                <!-- Detail Panel (read-only, no edit/delete per SPEC) -->
                <aside v-if="selectedInvoice" class="apa001__detail" aria-label="Chi tiết hóa đơn">
                    <div class="apa001__detail-header">
                        <h3 class="apa001__detail-title">{{ selectedInvoice.invoiceNumber }}</h3>
                        <button class="apa001__btn" type="button" @click="closeDetail">{{ t('APA001_91') }}</button>
                    </div>
                    <div class="apa001__detail-grid">
                        <div class="apa001__detail-label">{{ t('APA001_18') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.customerName }}</div>
                        <div class="apa001__detail-label">{{ t('APA001_19') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.invoiceNumber }}</div>
                        <div class="apa001__detail-label">{{ t('APA001_20') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.issueDate }}</div>
                        <div class="apa001__detail-label">{{ t('APA001_21') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.dueDate }}</div>
                        <div class="apa001__detail-label">{{ t('APA001_22') }}</div>
                        <div class="apa001__detail-value">{{ formatCurrency(selectedInvoice.openAmount) }}</div>
                        <div class="apa001__detail-label">{{ t('APA001_23') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.daysPastDue > 0 ? selectedInvoice.daysPastDue : '—' }} {{ t('APA001_11') }}</div>
                        <div class="apa001__detail-label">{{ t('APA001_24') }}</div>
                        <div class="apa001__detail-value">{{ bucketLabel(selectedInvoice.bucket) }}</div>
                        <div class="apa001__detail-label">{{ t('APA001_25') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.creditLimitUtilizationPct != null ? selectedInvoice.creditLimitUtilizationPct.toFixed(0) : '—' }}%</div>
                    </div>
                </aside>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { watch, computed } from 'vue'
import type {EChartsOption} from 'echarts'
import { useRoute } from 'vue-router'
import { useNavigationContext } from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import './apa001.style.css'
import {
    bucketLabel,
    filteredInvoices,
    formatCurrency,
    summary,
    dsoTrend,
    agingDistribution,
    dataFreshness,
    asOfDate,
    dsoRange,
    buckets,
    selectedBuckets,
    screenState,
    selectedInvoice,
    selectedInvoiceId,
    toast,
    openDetail,
    closeDetail,
    exportExcel,
    filterOverdue,
    toggleBucket,
    isBucketSelected,
    reloadData,
    refreshData,
    explainDso,
    openSource,
    goToCashFlow,
    t,
    bucketCount,
    asOfOptions,
} from './apa001.vm'

// Aging chart: stacked bar — amount by aging bucket
const agingChartOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
    grid: { left: 50, right: 30, bottom: 70, top: 40 },
    legend: { data: ['Trong hạn', '1–30 ngày', '31–60 ngày', '61–90 ngày', 'Trên 90 ngày'] },
    xAxis: {
        type: 'category',
        data: agingDistribution.value.map(a => a.label),
        axisLabel: { fontSize: 12 },
    },
    yAxis: {
        type: 'value',
        axisLabel: { formatter: (v: number) => (v / 1e9).toFixed(1) + ' tỷ', fontSize: 12 },
    },
    series: [
        {
            name: 'Tỷ giá',
            type: 'bar',
            stack: 'aging',
            data: agingDistribution.value.map(a => a.amount),
            itemStyle: { color: '#2563eb' },
        },
    ],
}))

const route = useRoute()
const { updateCurrentParams: navUpdate } = useNavigationContext()

watch(
    () => route.query,
    (q) => {
        if (q.asOf !== undefined) asOfDate.value = String(q.asOf)
        if (q.range !== undefined) dsoRange.value = String(q.range)
        if (q.bucket !== undefined) {
            // Multi-select: "PD1_30,PD31_60" hoặc cũ "PD1_30" (1 giá trị) → mảng
            const raw = String(q.bucket)
            selectedBuckets.value = raw.length > 0 ? raw.split(',').filter((b) => b !== '') : []
        }
    },
    { immediate: true }
)

watch([asOfDate, dsoRange, selectedBuckets], () => {
    navUpdate({
        asOf: asOfDate.value,
        range: dsoRange.value,
        bucket: selectedBuckets.value.join(','),
    })
    reloadData()
})
</script>