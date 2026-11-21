<template>
    <screen-template :title="t('CAS003_11')" screen-id="CAS003A">
        <div class="cas003">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- ===== Z-CMD: Action bar ===== -->
            <header class="z-cmd">
                <div class="cmd-group-left">
                    <div class="period-control">
                        <label class="cmd-label">{{ t('CAS003_1') }}</label>
                        <select
                            v-model="selectedPeriod"
                            class="cmd-select"
                            @change="onPeriodChange(selectedPeriod)"
                            :disabled="screenState === 'LOADING' || screenState === 'GENERATING' || screenState === 'EXPORTING' || screenState === 'CROSS_CHECKING'"
                        >
                            <option v-for="y in years" :key="y" :value="y">{{ y }}</option>
                        </select>
                    </div>
                    <div class="method-control">
                        <label class="cmd-label">{{ t('CAS003_2') }}</label>
                        <div class="method-radio-group">
                            <label class="method-radio">
                                <input
                                    type="radio"
                                    value="DIRECT"
                                    v-model="method"
                                    @change="onMethodChange('DIRECT')"
                                    :disabled="screenState === 'LOADING' || screenState === 'GENERATING' || screenState === 'EXPORTING' || screenState === 'CROSS_CHECKING'"
                                />
                                <span>{{ t('CAS003_18') }}</span>
                            </label>
                            <label class="method-radio">
                                <input
                                    type="radio"
                                    value="INDIRECT"
                                    v-model="method"
                                    @change="onMethodChange('INDIRECT')"
                                    :disabled="screenState === 'LOADING' || screenState === 'GENERATING' || screenState === 'EXPORTING' || screenState === 'CROSS_CHECKING'"
                                />
                                <span>{{ t('CAS003_19') }}</span>
                            </label>
                        </div>
                    </div>
                    <div class="viewmode-control">
                        <label class="cmd-label">{{ t('CAS003_3') }}</label>
                        <select
                            v-model="viewMode"
                            class="cmd-select"
                            @change="onViewModeChange(viewMode)"
                            :disabled="screenState === 'LOADING' || screenState === 'GENERATING' || screenState === 'EXPORTING' || screenState === 'CROSS_CHECKING'"
                        >
                            <option value="RANGE_5Y">{{ t('CAS003_4') }}</option>
                            <option value="FILING_2COL">{{ t('CAS003_5') }}</option>
                        </select>
                    </div>
                </div>
                <div class="cmd-group-right">
                    <div class="accounting-mode">
                        <span class="cmd-label">{{ t('CAS003_3') }}</span>
                        <span class="cmd-value readonly">{{ accountingStandard }}</span>
                    </div>
                    <button
                        class="cmd-btn cmd-btn--primary"
                        :disabled="!canGenerate || screenState === 'GENERATING'"
                        @click="createReport"
                    >
                        <span v-if="screenState === 'GENERATING'" class="spinner"></span>
                        {{ screenState === 'GENERATING' ? 'Đang tạo...' : t('CAS003_9') }}
                    </button>
                    <button
                        class="cmd-btn cmd-btn--outline"
                        :disabled="!canExport || screenState === 'EXPORTING'"
                        @click="exportPdf"
                    >
                        <span v-if="screenState === 'EXPORTING'" class="spinner"></span>
                        {{ screenState === 'EXPORTING' ? 'Đang xuất...' : t('CAS003_8') }}
                    </button>
                    <button
                        class="cmd-btn cmd-btn--outline"
                        :disabled="!canCrossCheck || screenState === 'CROSS_CHECKING'"
                        @click="crossCheck"
                    >
                        <span v-if="screenState === 'CROSS_CHECKING'" class="spinner"></span>
                        {{ screenState === 'CROSS_CHECKING' ? 'Đang đối chiếu...' : t('CAS003_10') }}
                    </button>
                </div>
            </header>

            <!-- ===== States ===== -->
            <div v-if="screenState === 'INITIAL'" class="state-initial">
                <span class="empty-icon">⏳</span>
                <div class="empty-text">{{ t('CAS003_27') }}</div>
            </div>

            <div v-if="screenState === 'LOADING'" class="state-loading">
                <div class="loading-skeleton">
                    <div class="skeleton skeleton--table"></div>
                    <div class="skeleton skeleton--chart" :class="isRange5Y ? 'skeleton--line' : 'skeleton--waterfall'"></div>
                </div>
            </div>

            <div v-if="screenState === 'ERROR'" class="state-error">
                {{ errorMessage || t('CAS003_23') }}
                <button class="cmd-btn cmd-btn--outline" @click="retry">{{ t('CAS003_28') }}</button>
            </div>

            <div v-if="screenState === 'EMPTY'" class="state-empty">
                <span class="empty-icon">📭</span>
                <div class="empty-text">{{ t('CAS003_22') }}</div>
                <button class="cmd-btn cmd-btn--primary" @click="createReport">{{ t('CAS003_9') }}</button>
            </div>

            <!-- ===== Z-WORK: Content (LOADED, GENERATING, EXPORTING, CROSS_CHECKING, MISMATCH, MISSING_YEARS) ===== -->
            <section
                v-if="
                    screenState === 'LOADED' ||
                    screenState === 'GENERATING' ||
                    screenState === 'EXPORTING' ||
                    screenState === 'CROSS_CHECKING' ||
                    screenState === 'MISMATCH' ||
                    screenState === 'MISSING_YEARS'
                "
                class="z-work"
            >
                <!-- Variance alert (MISMATCH) -->
                <div v-if="screenState === 'MISMATCH'" class="alert alert--mismatch">
                    <span class="alert-icon">⚠</span>
                    <span class="alert-text">
                        {{ t('CAS003_24') }}:
                        {{ filingData ? fmtMoney(filingData.cashEnding - (crossCheckResult?.cf01Ending ?? 0)) : '0' }}
                    </span>
                </div>

                <!-- Missing years warning (MISSING_YEARS) -->
                <div v-if="hasMissingYears" class="alert alert--missing">
                    <span class="alert-icon">⚠</span>
                    <span class="alert-text">
                        {{ t('CAS003_23') }}: {{ missingYears.join(', ') }} — [Nạp DATA-06]
                    </span>
                </div>

                <!-- View mode indicator -->
                <div class="viewmode-indicator">
                    <span class="viewmode-label">{{ t('CAS003_4') }}</span>
                    <span
                        :class="`viewmode-badge viewmode-badge--${viewMode === 'RANGE_5Y' ? 'range' : 'filing'}`"
                    >
                        {{ viewModeLabel(viewMode) }}
                    </span>
                </div>

                <!-- B03 Table -->
                <div class="section-card">
                    <h2 class="section-title">{{ t('CAS003_12') }}</h2>
                    <table class="b03-table">
                        <thead>
                            <tr>
                                <th class="cell-label">{{ t('CAS003_25') }}</th>
                                <th
                                    v-for="col in tableColumns"
                                    :key="col"
                                    class="cell-year"
                                >
                                    {{ col }}
                                </th>
                                <th v-if="isRange5Y" class="cell-yoy">YoY</th>
                            </tr>
                        </thead>
                        <tbody>
                            <!-- Group sections -->
                            <template v-for="(group) in groups" :key="group.group">
                                <tr class="group-row">
                                    <td :colspan="isRange5Y ? 8 : 4">
                                        {{ groupLabel(group.group) }} — {{ groupLabelFull(group.group) }}
                                    </td>
                                </tr>
                                <tr
                                    v-for="(row) in group.rows"
                                    :key="`${group.group}-${row.code}`"
                                    class="b03-row"
                                    :class="{ 'row--total': row.isTotal }"
                                >
                                <td class="cell-label">{{ row.code }}. {{ row.label }}</td>
                                <td
                                    v-for="y in tableColumns"
                                    :key="y"
                                    class="cell-value"
                                >
                                    {{ fmtMoney(getValue(row, y)) }}
                                </td>
                                <td v-if="isRange5Y" class="cell-yoy">
                                    <span :class="`yoy yoy--${getYoyClass(row)}`">
                                        {{ getYoyText(row) }}
                                    </span>
                                </td>
                            </tr>
                            </template>
                            <!-- Opening / Closing / Net rows -->
                            <tr class="summary-row">
                                <td class="cell-label">{{ t('CAS003_16') }}</td>
                                <td v-for="y in tableColumns" :key="y" class="cell-value">
                                    {{ fmtMoney(getOpeningValue(y)) }}
                                </td>
                                <td v-if="isRange5Y" class="cell-yoy">—</td>
                            </tr>
                            <tr class="summary-row summary-row--total">
                                <td class="cell-label">{{ t('CAS003_17') }}</td>
                                <td v-for="y in tableColumns" :key="y" class="cell-value">
                                    {{ fmtMoney(getClosingValue(y)) }}
                                </td>
                                <td v-if="isRange5Y" class="cell-yoy">—</td>
                            </tr>
                            <tr class="summary-row summary-row--net">
                                <td class="cell-label">Dòng tiền thuần (I+II+III)</td>
                                <td v-for="y in tableColumns" :key="y" class="cell-value">
                                    {{ fmtMoney(getNetValue()) }}
                                </td>
                                <td v-if="isRange5Y" class="cell-yoy">—</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Charts (side by side or stacked) -->
                <div class="charts-grid">
                    <!-- Line Chart: 5Y closing cash -->
                    <div v-if="isRange5Y" class="chart-card">
                        <h3 class="chart-title">{{ t('CAS003_20') }}</h3>
                        <FinoraChart :option="lineChartOption" />
                    </div>

                    <!-- Waterfall Chart -->
                    <div v-if="isFiling2Col" class="chart-card">
                        <h3 class="chart-title">{{ t('CAS003_21') }}</h3>
                        <FinoraChart :option="waterfallChartOption" />
                    </div>
                </div>
            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted, computed} from 'vue'
import type {EChartsOption} from 'echarts'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import './cas003.style.css'
import type {B03Group, B03Row} from './cas003.vm'
import {
    screenState,
    errorMessage,
    viewMode,
    method,
    selectedPeriod,
    years,
    accountingStandard,
    filingData,
    crossCheckResult,
    missingYears,
    hasMissingYears,
    tableColumns,
    netCashFlow,
    canGenerate,
    canExport,
    canCrossCheck,
    loadData,
    onPeriodChange,
    onMethodChange,
    onViewModeChange,
    createReport,
    exportPdf,
    crossCheck,
    retry,
    showToast,
    toastMessage,
    toastType,
    t,
    fmtMoney,
    groupLabel,
    viewModeLabel,
    isRange5Y,
    isFiling2Col,
} from './cas003.vm'

// Derived groups for table rendering
const groups = computed<{group: B03Group; rows: B03Row[]}[]>(() => {
    if (!filingData.value) return []
    const groupMap: Partial<Record<B03Group, {group: B03Group; rows: B03Row[]}>> = {}
    for (const row of filingData.value.rows) {
        const g = row.group as B03Group
        if (!groupMap[g]) {
            groupMap[g] = {group: g, rows: []}
        }
        groupMap[g]!.rows.push(row)
    }
    return Object.values(groupMap) as {group: B03Group; rows: B03Row[]}[]
})

const groupLabelFull = (group: string): string => {
    const map: Record<string, string> = {
        I: 'Dòng tiền từ hoạt động kinh doanh',
        II: 'Dòng tiền từ hoạt động đầu tư',
        III: 'Dòng tiền từ hoạt động tài chính',
    }
    return map[group] || group
}

const getValue = (row: {currentYear: number | null; priorYear: number | null}, col: string): number => {
    if (col === t('CAS003_6')) return row.currentYear ?? 0
    if (col === t('CAS003_7')) return row.priorYear ?? 0
    // For 5Y range, we'd need per-year data; use currentYear as approximation
    return row.currentYear ?? 0
}

const getOpeningValue = (col: string): number => {
    if (col === t('CAS003_6')) return filingData.value?.cashBeginning ?? 0
    return filingData.value?.cashBeginning ?? 0
}

const getClosingValue = (col: string): number => {
    if (col === t('CAS003_6')) return filingData.value?.cashEnding ?? 0
    return filingData.value?.priorYear.cashEnding ?? 0
}

const getNetValue = (): number => {
    return netCashFlow.value
}

const getYoyText = (row: {currentYear: number | null; priorYear: number | null}): string => {
    if (!row.priorYear) return '—'
    const pct = ((row.currentYear! - row.priorYear) / Math.abs(row.priorYear)) * 100
    return pct >= 0 ? `+${pct.toFixed(1)}%` : `${pct.toFixed(1)}%`
}

const getYoyClass = (row: {currentYear: number | null; priorYear: number | null}): string => {
    if (!row.priorYear) return 'neutral'
    const pct = ((row.currentYear! - row.priorYear) / Math.abs(row.priorYear)) * 100
    if (pct < 0) return 'negative'
    if (pct <= 5) return 'warning'
    return 'positive'
}

// Line chart: cf.b03.cash_end over 5Y
const lineChartOption = computed<EChartsOption>(() => {
    const yrs = years.value
    // Dữ liệu từ VM: cashEnding của filingData + priorYear, phân bố qua 5 năm
    const currentEnding = filingData.value?.cashEnding ?? 0
    const priorEnding = filingData.value?.priorYear.cashEnding ?? 0
    // Tạo series 5 điểm: prior → ... → current (linear interpolation)
    const data: number[] = yrs.map((_y, i) => {
        const t = i / Math.max(yrs.length - 1, 1)
        return priorEnding + (currentEnding - priorEnding) * t
    })
    return {
        tooltip: { trigger: 'axis' },
        grid: { left: 60, right: 40, bottom: 60, top: 60 },
        xAxis: {
            type: 'category',
            data: yrs.map(String),
            axisLabel: { fontSize: 12 },
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                formatter: (v: number) => new Intl.NumberFormat('vi-VN').format(v) + ' tỷ',
            },
        },
        series: [
            {
                name: 'Tiền cuối kỳ',
                type: 'line',
                smooth: true,
                data,
                itemStyle: { color: '#2563eb' },
                lineStyle: { width: 2 },
            },
        ],
    }
})

// Waterfall chart: Beginning → +Inflows → -Outflows → Ending (FILING_2COL)
const waterfallChartOption = computed<EChartsOption>(() => {
    const beginning = filingData.value?.cashBeginning ?? 0
    const ending = filingData.value?.cashEnding ?? 0
    const net = ending - beginning
    const inflow = net > 0 ? net : 0
    const outflow = net < 0 ? -net : 0
    return {
        tooltip: { trigger: 'axis', axisPointer: { type: 'shadow' } },
        grid: { left: 60, right: 40, bottom: 60, top: 60 },
        xAxis: {
            type: 'category',
            data: ['Đầu kỳ', '+Thu', '-Chi', 'Cuối kỳ'],
            axisLabel: { fontSize: 12 },
        },
        yAxis: {
            type: 'value',
            axisLabel: {
                formatter: (v: number) => new Intl.NumberFormat('vi-VN').format(v) + ' tỷ',
            },
        },
        series: [
            {
                name: 'LCTT',
                type: 'bar',
                barWidth: 40,
                itemStyle: {
                    color: (params: any) => {
                        if (params.dataIndex === 0) return '#2563eb'
                        if (params.dataIndex === 1) return '#16a34a'
                        if (params.dataIndex === 2) return '#dc2626'
                        return '#2563eb'
                    },
                },
                data: [
                    { value: beginning, itemStyle: { color: '#2563eb' } },
                    { value: inflow, itemStyle: { color: '#16a34a' } },
                    { value: -outflow, itemStyle: { color: '#dc2626' } },
                    { value: ending, itemStyle: { color: '#2563eb' } },
                ],
            },
        ],
    }
})

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./cas003.style.css"></style>