<template>
    <screen-template :title="t('PFL004A_1')" screen-id="PFL004A">
        <div class="pfl004a pfl-root">
            <!-- Toast -->
            <div v-if="toast" :class="['toast', 'toast--' + toast.type]" role="alert" aria-live="polite">
                {{ toast.message }}
            </div>

            <!-- Provenance Notice -->
            <p class="provenance-notice">{{ t('PFL004A_PROV_NOTICE') }}</p>

            <!-- Z-CMD: Action Toolbar -->
            <div class="pfl004a__toolbar" role="toolbar" :aria-label="t('PFL004A_ARIA_TOOLBAR')">
                <div class="pfl004a__toolbar-left">
                    <button class="pfl004a__back" type="button" @click="goBack()">
                        ← {{ t('PFL004A_2') }}
                    </button>
                    <strong>{{ t('PFL004A_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('PFL004A_3') }}: {{ portfolioId }}</span>
                </div>
                <div class="pfl004a__toolbar-right">
                    <button
                        class="pfl004a__btn pfl004a__btn--primary"
                        type="button"
                        @click="refreshData"
                    >
                        {{ t('PFL004A_4') }}
                    </button>
                    <button
                        class="pfl004a__btn"
                        type="button"
                        @click="exportAnalytics"
                    >
                        {{ t('PFL004A_5') }}
                    </button>
                </div>
            </div>

            <!-- Z-SUB: KPI Strip (Pattern E - Portfolio KPIs) -->
            <section v-if="screenState === 'LOADED'" aria-live="polite" class="kpi-strip" role="region" :aria-label="t('PFL004A_ARIA_KPI')">
                <div class="kpi-card kpi-card--value">
                    <div class="kpi-card__label">{{ t('PFL004A_6') }}</div>
                    <div class="kpi-card__value">{{ fmtVND(kpi.totalValue) }}</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL004A_7') }}</div>
                </div>
                <div class="kpi-card kpi-card--pl">
                    <div class="kpi-card__label">{{ t('PFL004A_8') }}</div>
                    <div :class="kpi.totalPL >= 0 ? 'amount--positive' : 'amount--negative'" class="kpi-card__value">
                        {{ kpi.totalPL >= 0 ? '+' : '' }}{{ fmtVND(kpi.totalPL) }}
                    </div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL004A_9') }}</div>
                </div>
                <div class="kpi-card kpi-card--return">
                    <div class="kpi-card__label">{{ t('PFL004A_10') }}</div>
                    <div :class="kpi.returnPct >= 0 ? 'amount--positive' : 'amount--negative'" class="kpi-card__value">
                        {{ kpi.returnPct >= 0 ? '+' : '' }}{{ kpi.returnPct.toFixed(2) }}%
                    </div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL004A_11') }}</div>
                </div>
                <div class="kpi-card kpi-card--risk">
                    <div class="kpi-card__label">{{ t('PFL004A_12') }}</div>
                    <div class="kpi-card__value">{{ kpi.volatilityPct.toFixed(2) }}%</div>
                    <div class="kpi-card__change kpi-card__change--positive">{{ t('PFL004A_13') }}</div>
                </div>
            </section>

            <!-- Z-WORK: Asset Allocation + Portfolio Composition (Pattern E) -->
            <div v-if="screenState === 'LOADED'" class="pfl004a__work">
                <!-- Left: Asset Allocation Donut -->
                <div class="pfl004a__panel pfl004a__panel--allocation">
                    <div class="panel__header">
                        <h3 class="panel__title">{{ t('PFL004A_14') }}</h3>
                        <span class="panel__subtitle">{{ t('PFL004A_15') }}</span>
                    </div>
                    <div class="panel__body">
                        <div class="donut-wrap">
                            <svg class="donut" viewBox="0 0 100 100">
                                <circle class="donut__track" cx="50" cy="50" r="40" />
                                <circle class="donut__progress" cx="50" cy="50" r="40"
                                        :style="{ strokeDasharray: donutDasharray, strokeDashoffset: donutDashoffset }" />
                            </svg>
                            <div class="donut__center">
                                <div class="donut__main">{{ allocation.primaryPct.toFixed(0) }}%</div>
                                <div class="donut__sub">{{ t('PFL004A_16') }}</div>
                            </div>
                        </div>
                        <div class="allocation-legend">
                            <div v-for="item in allocation.items" :key="item.label" class="legend-item">
                                <span class="legend-color" :style="{ background: item.color }"></span>
                                <span class="legend-label">{{ item.label }}</span>
                                <span class="legend-value cell-right">{{ item.pct.toFixed(1) }}%</span>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Right: Portfolio Composition Table -->
                <div class="pfl004a__panel pfl004a__panel--composition">
                    <div class="panel__header">
                        <h3 class="panel__title">{{ t('PFL004A_17') }}</h3>
                        <span class="panel__subtitle">{{ t('PFL004A_18') }}</span>
                    </div>
                    <div class="panel__body">
                        <table class="data-table composition-table">
                            <thead>
                                <tr>
                                    <th>{{ t('PFL004A_19') }}</th>
                                    <th class="cell-right">{{ t('PFL004A_20') }}</th>
                                    <th class="cell-right">{{ t('PFL004A_21') }}</th>
                                    <th class="cell-right">{{ t('PFL004A_22') }}</th>
                                    <th class="cell-right">{{ t('PFL004A_23') }}</th>
                                    <th class="cell-right">{{ t('PFL004A_24') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="pos in composition" :key="pos.symbol" class="composition-row">
                                    <td class="asset-cell">
                                        <div class="ticker-badge" :style="{ background: tickerColor(pos.sector) }">{{ pos.symbol }}</div>
                                        <div>
                                            <b>{{ pos.securityName }}</b>
                                            <small>{{ pos.sector }}</small>
                                        </div>
                                    </td>
                                    <td class="cell-right num">{{ fmtVND(pos.marketValue) }}</td>
                                    <td class="cell-right num weight-cell">{{ pos.weightPct.toFixed(1) }}%</td>
                                    <td class="cell-right num">{{ fmtVND(pos.costBasis) }}</td>
                                    <td class="cell-right num" :class="pos.unrealizedGain >= 0 ? 'delta--positive' : 'delta--negative'">
                                        {{ pos.unrealizedGain >= 0 ? '+' : '' }}{{ fmtVND(pos.unrealizedGain) }}
                                    </td>
                                    <td class="cell-right num pct-cell" :class="pos.unrealizedGainPct >= 0 ? 'delta--positive' : 'delta--negative'">
                                        {{ pos.unrealizedGainPct >= 0 ? '+' : '' }}{{ pos.unrealizedGainPct.toFixed(2) }}%
                                    </td>
                                </tr>
                            </tbody>
                            <tfoot>
                                <tr class="composition-total">
                                    <td><strong>{{ t('PFL004A_25') }}</strong></td>
                                    <td class="cell-right num">{{ fmtVND(totalComposition.marketValue) }}</td>
                                    <td class="cell-right num weight-cell">100.0%</td>
                                    <td class="cell-right num">{{ fmtVND(totalComposition.costBasis) }}</td>
                                    <td class="cell-right num" :class="totalComposition.unrealizedGain >= 0 ? 'delta--positive' : 'delta--negative'">
                                        {{ totalComposition.unrealizedGain >= 0 ? '+' : '' }}{{ fmtVND(totalComposition.unrealizedGain) }}
                                    </td>
                                    <td class="cell-right num pct-cell" :class="totalComposition.returnPct >= 0 ? 'delta--positive' : 'delta--negative'">
                                        {{ totalComposition.returnPct >= 0 ? '+' : '' }}{{ totalComposition.returnPct.toFixed(2) }}%
                                    </td>
                                </tr>
                            </tfoot>
                        </table>
                    </div>
                </div>
            </div>

            <!-- Loading -->
            <div v-else-if="screenState === 'LOADING'" class="pfl004a__loading">
                <div class="skeleton-kpi-row">
                    <div v-for="i in 4" :key="i" class="skeleton-kpi"></div>
                </div>
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="pfl004a__error">
                <p>{{ t('PFL004A_26') }}</p>
                <button class="btn btn--outline" @click="loadAnalytics">{{ t('PFL004A_27') }}</button>
            </div>

            <!-- Empty -->
            <div v-else-if="hasData && composition.length === 0" class="pfl004a__empty">
                <p>{{ t('PFL004A_28') }}</p>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {t, fmtVND, tickerColor, MOCK_POSITIONS, ALLOCATION_ITEMS} from './pfl004a.vm'

// Ensure vm import has side effects/type exports used in template
void t; void fmtVND; void tickerColor; void MOCK_POSITIONS; void ALLOCATION_ITEMS


const route = useRoute()
const {goBack} = useNavigationContext()

const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : 'pf-001'
})

type ScreenState = 'INITIAL' | 'LOADING' | 'LOADED' | 'ERROR'
const screenState = ref<ScreenState>('INITIAL')
const toast = ref<{ message: string; type: 'success' | 'error' } | null>(null)
const hasData = computed(() => screenState.value === 'LOADED')

function showToast(message: string, type: 'success' | 'error' = 'success') {
    toast.value = {message, type}
    setTimeout(() => { toast.value = null }, 4000)
}

const kpi = computed(() => ({
    totalValue: MOCK_POSITIONS.reduce((s, p) => s + p.marketValue, 0),
    totalPL: MOCK_POSITIONS.reduce((s, p) => s + p.unrealizedGain, 0),
    returnPct: 0,
    volatilityPct: 0
}))

const composition = computed(() => MOCK_POSITIONS.map(p => ({
    symbol: p.symbol,
    securityName: p.name,
    sector: p.sector,
    marketValue: p.marketValue,
    weightPct: p.weightPct,
    costBasis: p.costBasis,
    unrealizedGain: p.unrealizedGain,
    unrealizedGainPct: p.unrealizedGainPct
})))

const totalComposition = computed(() => ({
    marketValue: composition.value.reduce((s, p) => s + p.marketValue, 0),
    costBasis: composition.value.reduce((s, p) => s + p.costBasis, 0),
    unrealizedGain: composition.value.reduce((s, p) => s + p.unrealizedGain, 0),
    returnPct: 0
}))

// compute returnPct and volatilityPct reactively
void totalComposition
const kpi2 = computed(() => {
    const totalValue = MOCK_POSITIONS.reduce((s, p) => s + p.marketValue, 0)
    const totalCost = MOCK_POSITIONS.reduce((s, p) => s + p.costBasis, 0)
    const totalPL = totalValue - totalCost
    const returnPct = totalCost > 0 ? (totalPL / totalCost) * 100 : 0
    const volatilityPct = 12.5 // MOCK
    return { totalValue, totalPL, returnPct, volatilityPct, totalCost }
})

const allocation = computed(() => {
    const items = ALLOCATION_ITEMS
    const primary = items[0]
    return { items, primaryPct: primary.pct }
})

const donutDasharray = computed(() => {
    const circumference = 2 * Math.PI * 40
    return `${circumference} ${circumference}`
})
const donutDashoffset = computed(() => {
    const pct = allocation.value.primaryPct / 100
    const circumference = 2 * Math.PI * 40
    return circumference * (1 - pct)
})

function loadAnalytics() {
    screenState.value = 'LOADING'
    setTimeout(() => { screenState.value = 'LOADED' }, 400)
}

function refreshData() {
    loadAnalytics()
    showToast(t('PFL004A_4') + ' thành công', 'success')
}

function exportAnalytics() {
    const rows = composition.value
    if (!rows.length) {
        showToast('Không có dữ liệu phân tích để xuất.', 'error')
        return
    }
    const headers = ['Mã', 'Tên', 'Ngành', 'Giá trị thị trường', 'Tỷ trọng', 'Chi phí vốn', 'Lãi/lỗ chưa thực hiện', 'Lãi/lỗ %']
    const csvRows = rows.map(r => [
        r.symbol,
        r.securityName,
        r.sector,
        r.marketValue,
        r.weightPct.toFixed(1),
        r.costBasis,
        r.unrealizedGain,
        r.unrealizedGainPct.toFixed(2)
    ])
    const totals = totalComposition.value
    const totalRow = ['TỔNG', '', '',
        totals.marketValue,
        '100.0',
        totals.costBasis,
        totals.unrealizedGain,
        totals.returnPct.toFixed(2)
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
    link.setAttribute('download', `phan-tich-danh-muc-${new Date().toISOString().slice(0, 10)}.csv`)
    link.style.visibility = 'hidden'
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    URL.revokeObjectURL(url)
    showToast('Đã xuất phân tích danh mục ra file CSV.', 'success')
}

onMounted(() => {
    loadAnalytics()
})

// Expose
void kpi
void kpi2
</script>

<style scoped src="./pfl004a.style.css"></style>