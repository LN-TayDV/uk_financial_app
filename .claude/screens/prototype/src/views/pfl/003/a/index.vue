<template>
    <screen-template :title="t('PFL003A_1')" screen-id="PFL003A">
        <div class="pfl003a pfl-root">
            <!-- Toast -->
            <div v-if="toast" :class="['toast', 'toast--' + toast.type]" role="alert" aria-live="polite">
                {{ toast.message }}
            </div>

        <!-- Provenance Notice -->
        <p class="provenance-notice">{{ t('PFL003A_PROV_NOTICE') }} <span v-if="errorMessage" class="text-danger">{{ errorMessage }}</span></p>

            <!-- Z-CMD: Action Toolbar -->
            <div class="pfl003a__toolbar" role="toolbar" :aria-label="t('PFL003A_ARIA_TOOLBAR')">
                <div class="pfl003a__toolbar-left">
                    <button class="pfl003a__back" type="button" @click="goBack()">
                        ← {{ t('PFL003A_2') }}
                    </button>
                    <strong>{{ t('PFL003A_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('PFL003A_3') }}: {{ portfolioId }}</span>
                </div>
                <div class="pfl003a__toolbar-right">
                    <button
                        class="pfl003a__btn pfl003a__btn--primary"
                        type="button"
                        @click="refreshData"
                    >
                        {{ t('PFL003A_4') }}
                    </button>
                    <button
                        class="pfl003a__btn"
                        type="button"
                        @click="exportHistory"
                    >
                        {{ t('PFL003A_5') }}
                    </button>
                </div>
            </div>

            <!-- Z-AUX: Period & Mode Filter -->
            <div class="pfl003a__filters" role="search" :aria-label="t('PFL003A_ARIA_FILTER')">
                <div class="pfl003a__filter">
                    <label for="pfl003a-period">{{ t('PFL003A_6') }}</label>
                    <select id="pfl003a-period" v-model="period" class="filter-input" @change="applyPeriod">
                        <option value="1M">{{ t('PFL003A_7') }}</option>
                        <option value="3M">{{ t('PFL003A_8') }}</option>
                        <option value="6M">{{ t('PFL003A_9') }}</option>
                        <option value="1Y">{{ t('PFL003A_10') }}</option>
                        <option value="YTD">{{ t('PFL003A_11') }}</option>
                    </select>
                </div>
                <div class="pfl003a__filter">
                    <label for="pfl003a-mode">{{ t('PFL003A_12') }}</label>
                    <select id="pfl003a-mode" v-model="mode" class="filter-input" @change="applyMode">
                        <option value="ACTUAL">{{ t('PFL003A_13') }}</option>
                        <option value="BUDGET">{{ t('PFL003A_14') }}</option>
                        <option value="FORECAST">{{ t('PFL003A_15') }}</option>
                    </select>
                </div>
                <div class="pfl003a__filter pfl003a__filter--compare">
                    <label class="filter-label">{{ t('PFL003A_16') }}</label>
                    <select v-model="compareWith" class="filter-input" @change="applyCompare">
                        <option value="NONE">{{ t('PFL003A_17') }}</option>
                        <option value="PREV">{{ t('PFL003A_18') }}</option>
                        <option value="YEAR">{{ t('PFL003A_19') }}</option>
                    </select>
                </div>
                <button
                    class="btn btn--outline btn--sm"
                    type="button"
                    @click="resetFilters"
                >
                    {{ t('PFL003A_20') }}
                </button>
            </div>

            <!-- Z-WORK: Period Matrix (Pattern C) -->
            <div class="pfl003a__matrix-wrap" role="region" :aria-label="t('PFL003A_ARIA_MATRIX')">
                <!-- Loading -->
                <div v-if="screenState === 'LOADING'" class="pfl003a__loading">
                    <div class="skeleton-matrix">
                        <div v-for="i in 6" :key="i" class="skeleton-row"></div>
                    </div>
                </div>

                <!-- Error -->
                <div v-else-if="screenState === 'ERROR'" class="pfl003a__error">
                    <p>{{ t('PFL003A_21') }}</p>
                    <button class="btn btn--outline" @click="loadHistory">{{ t('PFL003A_22') }}</button>
                </div>

                <!-- Empty -->
                <div v-else-if="screenState === 'LOADED' && matrixRows.length === 0" class="pfl003a__empty">
                    <p>{{ t('PFL003A_23') }}</p>
                </div>

                <!-- Matrix Table -->
                <div v-else class="pfl003a__table-wrap">
                    <table class="data-table matrix-table">
                        <thead>
                            <tr>
                                <th>{{ t('PFL003A_24') }}</th>
                                <th v-for="col in matrixColumns" :key="col.key" class="cell-right">
                                    {{ col.label }}
                                    <span v-if="col.variance" class="variance-badge">{{ col.variance }}</span>
                                </th>
                                <th class="cell-right">{{ t('PFL003A_25') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="row in matrixRows" :key="row.symbol" class="matrix-row">
                                <td class="asset-cell">
                                    <div class="ticker-badge" :style="{ background: tickerColor(row.sector) }">
                                        {{ row.symbol }}
                                    </div>
                                    <div>
                                        <b>{{ row.securityName }}</b>
                                        <small>{{ row.sector || t('PFL003A_ARIA_SECTOR_NONE') }}</small>
                                    </div>
                                </td>
                                <td v-for="col in matrixColumns" :key="col.key" class="cell-right num">
                                    <span
                                        v-if="row.values[col.key] !== undefined"
                                        :class="valueClass(row.values[col.key])"
                                    >
                                        {{ row.values[col.key] >= 0 ? '+' : '' }}{{ fmtVND(row.values[col.key]) }}
                                    </span>
                                    <span v-else class="num dash">—</span>
                                </td>
                                <td class="cell-right num weight-cell">
                                    {{ row.weightPct.toFixed(1) }}%
                                </td>
                            </tr>
                        </tbody>
                        <tfoot v-if="matrixRows.length > 0">
                            <tr class="matrix-total">
                                <td><strong>{{ t('PFL003A_26') }}</strong></td>
                                <td v-for="col in matrixColumns" :key="col.key" class="cell-right num total-cell">
                                    <span :class="valueClass(totalValues[col.key])">
                                        {{ totalValues[col.key] >= 0 ? '+' : '' }}{{ fmtVND(totalValues[col.key]) }}
                                    </span>
                                </td>
                                <td class="cell-right num weight-cell">100.0%</td>
                            </tr>
                        </tfoot>
                    </table>
                </div>
            </div>

            <!-- Z-SUB: KPI Strip (summary) -->
            <section v-if="screenState === 'LOADED'" class="kpi-strip" role="region" :aria-label="t('PFL003A_ARIA_KPI')">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL003A_27') }}</div>
                    <div class="kpi-card__value">{{ fmtVND(summary.totalCurrentValue) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL003A_28') }}</div>
                    <div :class="summary.totalChange >= 0 ? 'amount--positive' : 'amount--negative'" class="kpi-card__value">
                        {{ summary.totalChange >= 0 ? '+' : '' }}{{ fmtVND(summary.totalChange) }}
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL003A_29') }}</div>
                    <div :class="summary.totalChangePct >= 0 ? 'amount--positive' : 'amount--negative'" class="kpi-card__value">
                        {{ summary.totalChangePct >= 0 ? '+' : '' }}{{ summary.totalChangePct.toFixed(2) }}%
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL003A_30') }}</div>
                    <div class="kpi-card__value">{{ matrixRows.length }}</div>
                </div>
            </section>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'

// ============================================================
// LAYER 1: I18N — pattern PFL003A_{N}
// ============================================================
const i18n = {
    vi: {
        'PFL003A_1': 'Lịch sử vị thế',
        'PFL003A_2': 'Quay lại',
        'PFL003A_3': 'Danh mục',
        'PFL003A_4': 'Làm mới',
        'PFL003A_5': 'Xuất CSV',
        'PFL003A_6': 'Kỳ',
        'PFL003A_7': '1 tháng',
        'PFL003A_8': '3 tháng',
        'PFL003A_9': '6 tháng',
        'PFL003A_10': '1 năm',
        'PFL003A_11': 'YTD',
        'PFL003A_12': 'Chế độ',
        'PFL003A_13': 'Thực tế',
        'PFL003A_14': 'Kế hoạch',
        'PFL003A_15': 'Dự báo',
        'PFL003A_16': 'So sánh với',
        'PFL003A_17': 'Không so sánh',
        'PFL003A_18': 'Kỳ trước',
        'PFL003A_19': 'Cùng kỳ năm trước',
        'PFL003A_20': 'Xóa bộ lọc',
        'PFL003A_21': 'Không thể tải lịch sử vị thế',
        'PFL003A_22': 'Thử lại',
        'PFL003A_23': 'Chưa có dữ liệu lịch sử',
        'PFL003A_24': 'Chứng khoán',
        'PFL003A_25': 'Trọng số',
        'PFL003A_26': 'Tổng cộng',
        'PFL003A_27': 'Giá trị hiện tại',
        'PFL003A_28': 'Thay đổi',
        'PFL003A_29': 'Thay đổi %',
        'PFL003A_30': 'Số vị thế',
        'PFL003A_PROV_NOTICE': 'Dữ liệu tham chiếu (MOCK/DERIVED) — chưa phản ánh thực tế. Dùng cho prototype.',
        'PFL003A_ARIA_TOOLBAR': 'Thanh công cụ lịch sử vị thế',
        'PFL003A_ARIA_FILTER': 'Lọc kỳ và chế độ dữ liệu',
        'PFL003A_ARIA_MATRIX': 'Ma trận lịch sử vị thế',
        'PFL003A_ARIA_KPI': 'Tóm tắt KPI lịch sử',
        'PFL003A_ARIA_SECTOR_NONE': 'Chưa phân loại'
    },
    en: {
        'PFL003A_1': 'Position History',
        'PFL003A_2': 'Back',
        'PFL003A_3': 'Portfolio',
        'PFL003A_4': 'Refresh',
        'PFL003A_5': 'Export CSV',
        'PFL003A_6': 'Period',
        'PFL003A_7': '1 Month',
        'PFL003A_8': '3 Months',
        'PFL003A_9': '6 Months',
        'PFL003A_10': '1 Year',
        'PFL003A_11': 'YTD',
        'PFL003A_12': 'Mode',
        'PFL003A_13': 'Actual',
        'PFL003A_14': 'Budget',
        'PFL003A_15': 'Forecast',
        'PFL003A_16': 'Compare with',
        'PFL003A_17': 'None',
        'PFL003A_18': 'Previous Period',
        'PFL003A_19': 'Same Period Last Year',
        'PFL003A_20': 'Clear Filters',
        'PFL003A_21': 'Failed to load position history',
        'PFL003A_22': 'Retry',
        'PFL003A_23': 'No history data available',
        'PFL003A_24': 'Security',
        'PFL003A_25': 'Weight',
        'PFL003A_26': 'Total',
        'PFL003A_27': 'Current Value',
        'PFL003A_28': 'Change',
        'PFL003A_29': 'Change %',
        'PFL003A_30': 'Positions',
        'PFL003A_PROV_NOTICE': 'Reference data (MOCK/DERIVED) — not reflecting reality. For prototype use.',
        'PFL003A_ARIA_TOOLBAR': 'Position History Toolbar',
        'PFL003A_ARIA_FILTER': 'Period and Mode Filter',
        'PFL003A_ARIA_MATRIX': 'Position History Matrix',
        'PFL003A_ARIA_KPI': 'History KPI Summary',
        'PFL003A_ARIA_SECTOR_NONE': 'Unclassified'
    }
}

function t(key: string): string {
    const langData = i18n[currentLang.value]
    return langData?.[key as keyof typeof langData] || key
}

// ============================================================
// LAYER 2: DOMAIN TYPES
// ============================================================
type Period = '1M' | '3M' | '6M' | '1Y' | 'YTD'
type Mode = 'ACTUAL' | 'BUDGET' | 'FORECAST'
type Compare = 'NONE' | 'PREV' | 'YEAR'

interface PositionHistoryPoint {
    period: string
    marketValue: number
    costBasis: number
    unrealizedGain: number
}

interface PositionHistoryRow {
    symbol: string
    securityName: string
    sector?: string
    values: Record<string, number>
    weightPct: number
}

interface HistorySummary {
    totalCurrentValue: number
    totalChange: number
    totalChangePct: number
}

// ============================================================
// LAYER 3: MOCK DATA (per KB_UI_UX_REDESIGN §C)
// ============================================================
const MOCK_HISTORY: Record<string, PositionHistoryPoint[]> = {
    'VNM': [
        { period: '2026-04', marketValue: 7800000, costBasis: 8000000, unrealizedGain: -200000 },
        { period: '2026-05', marketValue: 8100000, costBasis: 8000000, unrealizedGain: 100000 },
        { period: '2026-06', marketValue: 7950000, costBasis: 8000000, unrealizedGain: -50000 },
        { period: '2026-07', marketValue: 8200000, costBasis: 8000000, unrealizedGain: 200000 },
        { period: '2026-08', marketValue: 8400000, costBasis: 8000000, unrealizedGain: 400000 },
        { period: '2026-09', marketValue: 8500000, costBasis: 8000000, unrealizedGain: 500000 }
    ],
    'FPT': [
        { period: '2026-04', marketValue: 13000000, costBasis: 13500000, unrealizedGain: -500000 },
        { period: '2026-05', marketValue: 13200000, costBasis: 13500000, unrealizedGain: -300000 },
        { period: '2026-06', marketValue: 13400000, costBasis: 13500000, unrealizedGain: -100000 },
        { period: '2026-07', marketValue: 13600000, costBasis: 13500000, unrealizedGain: 100000 },
        { period: '2026-08', marketValue: 13800000, costBasis: 13500000, unrealizedGain: 300000 },
        { period: '2026-09', marketValue: 13800000, costBasis: 13500000, unrealizedGain: 300000 }
    ],
    'VIC': [
        { period: '2026-04', marketValue: 5800000, costBasis: 6000000, unrealizedGain: -200000 },
        { period: '2026-05', marketValue: 6100000, costBasis: 6000000, unrealizedGain: 100000 },
        { period: '2026-06', marketValue: 5900000, costBasis: 6000000, unrealizedGain: -100000 },
        { period: '2026-07', marketValue: 6050000, costBasis: 6000000, unrealizedGain: 50000 },
        { period: '2026-08', marketValue: 6200000, costBasis: 6000000, unrealizedGain: 200000 },
        { period: '2026-09', marketValue: 6250000, costBasis: 6000000, unrealizedGain: 250000 }
    ],
    'HPG': [
        { period: '2026-04', marketValue: 5500000, costBasis: 5700000, unrealizedGain: -200000 },
        { period: '2026-05', marketValue: 5600000, costBasis: 5700000, unrealizedGain: -100000 },
        { period: '2026-06', marketValue: 5750000, costBasis: 5700000, unrealizedGain: 50000 },
        { period: '2026-07', marketValue: 5650000, costBasis: 5700000, unrealizedGain: -50000 },
        { period: '2026-08', marketValue: 5800000, costBasis: 5700000, unrealizedGain: 100000 },
        { period: '2026-09', marketValue: 5700000, costBasis: 5700000, unrealizedGain: 0 }
    ],
    'MSN': [
        { period: '2026-04', marketValue: 5900000, costBasis: 6000000, unrealizedGain: -100000 },
        { period: '2026-05', marketValue: 5700000, costBasis: 6000000, unrealizedGain: -300000 },
        { period: '2026-06', marketValue: 5800000, costBasis: 6000000, unrealizedGain: -200000 },
        { period: '2026-07', marketValue: 5850000, costBasis: 6000000, unrealizedGain: -150000 },
        { period: '2026-08', marketValue: 5800000, costBasis: 6000000, unrealizedGain: -200000 },
        { period: '2026-09', marketValue: 5760000, costBasis: 6000000, unrealizedGain: -240000 }
    ]
}

const POSITIONS_META: Record<string, { name: string; sector: string }> = {
    VNM: { name: 'Vinamilk', sector: 'Tiêu dùng' },
    FPT: { name: 'FPT Corp', sector: 'Công nghệ' },
    VIC: { name: 'Vingroup', sector: 'Bất động sản' },
    HPG: { name: 'Hòa Phát', sector: 'Tài chính' },
    MSN: { name: 'Masan Group', sector: 'Tiêu dùng' }
}

// ============================================================
// LAYER 4: STATE
// ============================================================
import {currentLang} from '@/composables/useLanguage'

const route = useRoute()
const {goBack} = useNavigationContext()

const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : 'pf-001'
})

const screenState = ref<'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'>('INITIAL')
const period = ref<Period>('6M')
const mode = ref<Mode>('ACTUAL')
const compareWith = ref<Compare>('NONE')
const errorMessage = ref('')
const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)

function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => { toast.value = null }, 4000)
}

// ============================================================
// LAYER 5: COMPUTED
// ============================================================
const matrixColumns = computed(() => {
    const cols: Array<{ key: string; label: string; variance?: string }> = []
    const points = MOCK_HISTORY['VNM'] // reference for periods
    points.forEach(p => {
        cols.push({ key: p.period, label: p.period })
    })
    if (compareWith.value === 'PREV') {
        cols.push({ key: 'vs_prev', label: 'vs Kỳ trước', variance: 'Δ' })
    }
    if (compareWith.value === 'YEAR') {
        cols.push({ key: 'vs_year', label: 'vs Năm trước', variance: 'Δ%' })
    }
    return cols
})

const matrixRows = computed((): PositionHistoryRow[] => {
    const rows: PositionHistoryRow[] = []
    const symbols = Object.keys(MOCK_HISTORY)
    symbols.forEach(symbol => {
        const points = MOCK_HISTORY[symbol]
        const meta = POSITIONS_META[symbol]
        const values: Record<string, number> = {}
        points.forEach(p => {
            values[p.period] = mode.value === 'ACTUAL' ? p.marketValue :
                mode.value === 'BUDGET' ? p.marketValue * 1.05 : p.marketValue * 0.98
        })
        rows.push({
            symbol,
            securityName: meta.name,
            sector: meta.sector,
            values,
            weightPct: 100 / symbols.length
        })
    })
    return rows
})

const totalValues = computed((): Record<string, number> => {
    const totals: Record<string, number> = {}
    matrixColumns.value.forEach(col => {
        totals[col.key] = matrixRows.value.reduce((s, r) => s + (r.values[col.key] || 0), 0)
    })
    return totals
})

const summary = computed((): HistorySummary => {
    const current = totalValues.value[matrixColumns.value[matrixColumns.value.length - 1].key] ?? 0
    const prev = matrixColumns.value.length > 1 ? totalValues.value[matrixColumns.value[matrixColumns.value.length - 2].key] ?? 0 : current
    const change = current - prev
    const changePct = prev > 0 ? (change / prev) * 100 : 0
    return { totalCurrentValue: current, totalChange: change, totalChangePct: changePct }
})

// ============================================================
// LAYER 6: ACTIONS
// ============================================================
function loadHistory() {
    screenState.value = 'LOADING'
    errorMessage.value = ''
    setTimeout(() => {
        screenState.value = 'LOADED'
    }, 400)
}

function applyPeriod() {
    screenState.value = 'LOADING'
    setTimeout(() => { screenState.value = 'LOADED' }, 300)
}

function applyMode() {
    screenState.value = 'LOADING'
    setTimeout(() => { screenState.value = 'LOADED' }, 300)
}

function applyCompare() {
    screenState.value = 'LOADING'
    setTimeout(() => { screenState.value = 'LOADED' }, 300)
}

function resetFilters() {
    period.value = '6M'
    mode.value = 'ACTUAL'
    compareWith.value = 'NONE'
    screenState.value = 'LOADED'
}

function refreshData() {
    loadHistory()
    showToast(t('PFL003A_4') + ' thành công', 'success')
}

function exportHistory() {
    const rows = matrixRows.value
    if (!rows.length) {
        showToast('Không có dữ liệu lịch sử để xuất.', 'error')
        return
    }
    const cols = matrixColumns.value
    const headers = ['Mã', 'Tên', 'Ngành', ...cols.map(c => c.label), 'Tổng']
    const csvRows = rows.map(r => {
        const vals = cols.map(c => r.values[c.key] ?? 0)
        const rowTotal = vals.reduce((s, v) => s + v, 0)
        return [
            r.symbol,
            r.securityName,
            r.sector,
            ...vals,
            rowTotal
        ]
    })
    const totalRow = ['TỔNG', '', '',
        ...cols.map(c => totalValues.value[c.key] ?? 0),
        ...cols.map(() => 0)
    ]
    const csvContent = [
        headers.join(','),
        ...csvRows.map(r => r.map(v => (typeof v === 'string' && v.includes(',')) ? `"${v}"` : v).join(',')),
        totalRow.map(v => (typeof v === 'string' && v.includes(',')) ? `"${v}"` : v).join(',')
    ].join('\n')
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.setAttribute('href', url)
    link.setAttribute('download', `lich-su-vi-the-${new Date().toISOString().slice(0, 10)}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    showToast('Đã xuất lịch sử vị thế ra file CSV.', 'success')
}

function tickerColor(sector?: string): string {
    const colors: Record<string, string> = {
        'Tài chính': '#2563eb',
        'Bất động sản': '#10b981',
        'Tiêu dùng': '#8b5cf6',
        'Công nghệ': '#ec4899',
        'Tiền mặt': '#94a3b8'
    }
    return sector ? (colors[sector] ?? '#64748b') : '#64748b'
}

function valueClass(value: number): string {
    if (value > 0) return 'delta--positive'
    if (value < 0) return 'delta--negative'
    return 'delta--flat'
}

function fmtVND(value: number): string {
    return new Intl.NumberFormat('vi-VN').format(value)
}

onMounted(() => {
    loadHistory()
})

// Expose for template
void fmtVND
void tickerColor
void loadHistory
void applyPeriod
void applyMode
void applyCompare
void resetFilters
void refreshData
void exportHistory
void valueClass
void errorMessage

</script>

<style scoped src="./pfl003a.style.css"></style>