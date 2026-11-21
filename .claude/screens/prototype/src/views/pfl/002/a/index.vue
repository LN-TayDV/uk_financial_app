<template>
    <screen-template>
        <div class="pfl002 pfl-root">
            <!-- ============================================================
                 Not found state (invalid/missing portfolioId)
                 ============================================================ -->
            <section v-if="notFound" class="error-state" role="alert" aria-live="polite">
                <div class="error-state__icon">⚠</div>
                <h2 class="error-state__title">{{ t('PFL002A_96') }}</h2>
                <p class="error-state__message">Không tìm thấy danh mục với ID: <strong>{{ portfolioId || '(không xác định)' }}</strong></p>
                <div class="error-state__actions">
                    <button class="btn btn--outline" @click="goBack()">{{ t('PFL002A_21') }}</button>
                </div>
            </section>

            <template v-else>
            <header class="screen-header">
                <div class="screen-header__left">
                    <button class="btn--back" @click="goBack()">
                        ← {{ t('PFL002A_21') }}
                    </button>
                    <h1 class="screen-title">{{ livePortfolio.name }}</h1>
                    <span class="screen-context">
                        {{ livePortfolio.currency }} · {{ livePortfolio.status === 'ACTIVE' ? 'Hoạt động' : 'Ngừng hoạt động' }}
                    </span>
                </div>
                <div class="screen-actions">
                    <button class="btn btn--outline" @click="handleEditPortfolio">{{ t('PFL002A_6') }}</button>
                    <button class="btn btn--danger" @click="openDeletePortfolio()">{{ t('PFL002A_7') }}</button>
                    <button :disabled="exporting" class="btn btn--outline" @click="exportExcel()">
                        <span v-if="exporting" class="spinner"></span>{{ t('PFL002A_50') }}
                    </button>
                </div>
            </header>

            <!-- Toast -->
            <div v-if="toast" :class="['toast', 'toast--' + toast.type]">{{ toast.message }}</div>

            <!-- ============================================================
                 Z-SUB : KPI strip
                 ============================================================ -->
            <section class="kpi-strip" role="region" :aria-label="t('PFL002A_ARIA_KPI')">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002A_2') }}</div>
                    <div class="kpi-card__value">{{ fmtMoney(livePortfolio.totalValue) }} {{ livePortfolio.currency }}</div>
                    <div class="kpi-card__detail"
                         :class="[
                             livePortfolio.gainPct >= 0 ? 'kpi-card__detail--positive' : 'kpi-card__detail--negative'
                         ]">
                        ▲ {{ livePortfolio.gainPct.toFixed(2) }}% {{ t('PFL002A_27').toLowerCase() }}
                    </div>
                    <div class="kpi-trend">
                        <div :style="{ width: Math.min(Math.abs(livePortfolio.gainPct) * 10, 100) + '%' }"
                             class="kpi-trend__fill"
                             :class="livePortfolio.gainPct >= 0 ? 'kpi-trend--up' : 'kpi-trend--down'"></div>
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002A_3') }}</div>
                    <div class="kpi-card__value"
                         :class="[
                             livePortfolio.totalGain >= 0 ? 'kpi-card__value--positive' : 'kpi-card__value--negative'
                         ]">
                        {{ livePortfolio.totalGain >= 0 ? '+' : '' }}{{ fmtMoney(livePortfolio.totalGain) }} {{ livePortfolio.currency }}
                    </div>
                    <div class="kpi-card__detail"
                         :class="[
                             livePortfolio.totalGain >= 0 ? 'kpi-card__detail--positive' : 'kpi-card__detail--negative'
                         ]">
                        {{ livePortfolio.totalGain >= 0 ? '+' : '' }}{{ livePortfolio.gainPct.toFixed(2) }}%
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002A_4') }}</div>
                    <div class="kpi-card__value"
                         :class="[
                             performance.metrics.totalReturn >= 0 ? 'kpi-card__value--positive' : 'kpi-card__value--negative'
                         ]">
                        {{ performance.metrics.totalReturn >= 0 ? '+' : '' }}{{ performance.metrics.totalReturn.toFixed(1) }}%
                    </div>
                    <div class="kpi-card__detail"
                         :class="[excess >= 0 ? 'kpi-card__detail--positive' : 'kpi-card__detail--negative']">
                        ▲ {{ excess.toFixed(1) }}% {{ t('PFL002A_29').toLowerCase() }} · {{ t('PFL002A_25') }}: {{ performance.metrics.ytd >= 0 ? '+' : '' }}{{ performance.metrics.ytd.toFixed(1) }}%
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('PFL002A_26') }}</div>
                    <div class="kpi-card__value">{{ livePortfolio.positionCount }}</div>
                    <div class="kpi-card__detail">{{ livePortfolio.positionCount }} {{ t('PFL002A_15').toLowerCase() }} · {{ fmtMoney(livePortfolio.cashBalance) }} {{ t('PFL002A_58').toLowerCase() }}</div>
                </div>
            </section>

            <!-- ============================================================
                 Z-WORK : Tab bar + panels
                 ============================================================ -->
            <div class="tabs" role="tablist" :aria-label="t('PFL002A_ARIA_TABS')">
                <button
                    v-for="def in tabDefs"
                    :key="def.id"
                    :class="[
                        'tab',
                        isTabActive(def.id) ? 'active' : '',
                        isNavTab(def.id) ? 'nav' : ''
                    ].filter(Boolean).join(' ')"
                    role="tab"
                    :aria-selected="isTabActive(def.id)"
                    @click="handleTabClick(def.id)"
                >{{ t(def.key) }}</button>
            </div>

            <!-- Overview tab (inline) -->
            <div v-if="activeTab === 'overview'" class="tab-panel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('PFL002A_24') }}</h2>
                    </div>
                    <div class="card__body">
                        <div class="chart-wrap">
                            <FinoraChart :option="overviewChartOption" />
                        </div>
                        <div class="metric-cards">
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.totalReturn >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.totalReturn >= 0 ? '+' : '' }}{{ performance.metrics.totalReturn.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_4') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.ytd >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.ytd >= 0 ? '+' : '' }}{{ performance.metrics.ytd.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_30') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.oneYear >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.oneYear >= 0 ? '+' : '' }}{{ performance.metrics.oneYear.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_31') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.cagr3y >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.cagr3y >= 0 ? '+' : '' }}{{ performance.metrics.cagr3y.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_87') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.alpha >= 0 ? '+' : '' }}{{ performance.metrics.alpha.toFixed(2) }}%</div>
                                <div class="metric-card__label">{{ t('PFL002A_88') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.beta.toFixed(2) }}</div>
                                <div class="metric-card__label">{{ t('PFL002A_89') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.sharpe.toFixed(2) }}</div>
                                <div class="metric-card__label">{{ t('PFL002A_90') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.maxDrawdown < 0 ? 'metric-card__value--negative' : ''">
                                    {{ performance.metrics.maxDrawdown.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_91') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.volatility.toFixed(1) }}%</div>
                                <div class="metric-card__label">{{ t('PFL002A_32') }}</div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('PFL002A_33') }}</h2>
                        <button class="btn btn--outline btn--sm" @click="handleTabClick('transactions')">
                            {{ t('PFL002A_34') }} →
                        </button>
                    </div>
                    <div class="card__body">
                        <div class="activity-list">
                            <div v-for="act in recentActivity" :key="act.date + act.symbol" class="activity-item">
                                <div class="activity-item__left">
                                    <span class="activity-item__date">{{ act.date }}</span>
                                    <span class="activity-item__desc">{{ act.type === 'BUY' ? t('PFL002A_79') : t('PFL002A_80') }} {{ act.symbol }}</span>
                                </div>
                                <span class="activity-item__amount"
                                      :class="act.type === 'BUY' ? 'amount--outflow' : 'amount--inflow'">
                                    {{ act.type === 'BUY' ? '-' : '+' }}{{ fmtMoney(act.amount) }}
                                </span>
                                <span :class="['activity-item__badge', 'activity-item__badge--' + act.status]">
                                    {{ act.status === 'filled' ? t('PFL002A_40') : t('PFL002A_41') }}
                                </span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Positions tab (PFL-002c embedded inline) -->
            <div v-if="activeTab === 'positions'" class="tab-panel">
                <Pfl002c embedded />
            </div>

            <!-- Transactions tab (PFL-002d embedded inline) -->
            <div v-if="activeTab === 'transactions'" class="tab-panel">
                <Pfl002d embedded />
            </div>

            <!-- Allocation tab (inline) -->
            <div v-if="activeTab === 'allocation'" class="tab-panel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('PFL002A_17') }} — {{ t('PFL002A_49') }}: {{ fmtMoney(livePortfolio.totalValue) }} {{ livePortfolio.currency }}</h2>
                    </div>
                    <div class="card__body">
                        <div class="alloc-list">
                            <div v-for="a in allocation" :key="a.symbol" class="alloc-item">
                                <div class="alloc-item__name">
                                    <strong>{{ a.symbol === 'CASH' ? t('PFL002A_58') : a.name }}</strong>
                                    <span class="alloc-item__sector">{{ a.sector }}</span>
                                </div>
                                <div class="alloc-item__right">
                                    <div class="alloc-item__value">{{ fmtMoney(a.value) }}</div>
                                    <div class="alloc-item__pct">{{ a.pct.toFixed(1) }}%</div>
                                    <div class="alloc-bar">
                                        <div :style="{ background: a.color, width: Math.min(a.pct * 2, 100) + '%' }" class="alloc-bar__fill"></div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('PFL002A_59') }}</h2>
                    </div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('PFL002A_60') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_61') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_62') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_63') }}</th>
                                    <th>{{ t('PFL002A_39') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="st in sectorTargets" :key="st.sector">
                                    <td>{{ st.sector }}</td>
                                    <td class="cell-right">{{ st.target.toFixed(1) }}%</td>
                                    <td class="cell-right">{{ st.actual.toFixed(1) }}%</td>
                                    <td class="cell-right">{{ st.actual - st.target >= 0 ? '+' : '' }}{{ (st.actual - st.target).toFixed(1) }}%</td>
                                    <td>
                                        <span :class="['status-tag', 'status-tag--' + st.status]">
                                            {{ st.status === 'overweight' ? t('PFL002A_64') : st.status === 'near' ? t('PFL002A_65') : t('PFL002A_66') }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <div class="rebalance-panel">
                    <h3>{{ t('PFL002A_67') }}</h3>
                    <div class="rebalance-summary">
                        <div class="rebalance-summary__item">
                            <span class="rebalance-summary__label">{{ t('PFL002A_71') }}</span>
                            <span class="rebalance-summary__value">{{ rebalance.totalTrades }}</span>
                        </div>
                        <div class="rebalance-summary__item">
                            <span class="rebalance-summary__label">{{ t('PFL002A_72') }}</span>
                            <span class="rebalance-summary__value">{{ fmtMoney(rebalance.net) }}</span>
                        </div>
                        <div class="rebalance-summary__item">
                            <span class="rebalance-summary__label">{{ t('PFL002A_73') }}</span>
                            <span class="rebalance-summary__value">{{ fmtMoney(rebalance.estFees) }}</span>
                        </div>
                    </div>
                    <div v-if="rebalance.trades.length > 0" class="trade-table">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('PFL002A_70') }}</th>
                                    <th class="cell-right">{{ t('PFL002A_69') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="tr in rebalance.trades" :key="tr.sourceTarget">
                                    <td>{{ tr.sourceTarget }}</td>
                                    <td class="cell-right">{{ fmtMoney(Math.abs(tr.amount)) }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <button class="btn btn--primary" @click="goToRebalance">{{ t('PFL002A_68') }}</button>
                </div>
            </div>

            <!-- Performance tab (inline) -->
            <div v-if="activeTab === 'performance'" class="tab-panel">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('PFL002A_92') }}</h2>
                    </div>
                    <div class="card__body">
                        <!-- Period chips -->
                        <div class="period-chips">
                            <button
                                v-for="p in periodDefs"
                                :key="p.id"
                                :class="['period-chip', activePeriod === p.id ? 'active' : '']"
                                @click="setPeriod(p.id)"
                            >{{ t(p.key) }}</button>
                        </div>

                        <!-- Chart -->
                        <div class="chart-wrap">
                            <FinoraChart :option="performanceChartOption" />
                        </div>

                        <!-- Metric cards -->
                        <div class="metric-cards">
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.totalReturn >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.totalReturn >= 0 ? '+' : '' }}{{ performance.metrics.totalReturn.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_4') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.ytd >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.ytd >= 0 ? '+' : '' }}{{ performance.metrics.ytd.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_30') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.oneYear >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.oneYear >= 0 ? '+' : '' }}{{ performance.metrics.oneYear.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_31') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.cagr3y >= 0 ? 'metric-card__value--positive' : ''">
                                    {{ performance.metrics.cagr3y >= 0 ? '+' : '' }}{{ performance.metrics.cagr3y.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_87') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.alpha >= 0 ? '+' : '' }}{{ performance.metrics.alpha.toFixed(2) }}%</div>
                                <div class="metric-card__label">{{ t('PFL002A_88') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.beta.toFixed(2) }}</div>
                                <div class="metric-card__label">{{ t('PFL002A_89') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.sharpe.toFixed(2) }}</div>
                                <div class="metric-card__label">{{ t('PFL002A_90') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value"
                                     :class="performance.metrics.maxDrawdown < 0 ? 'metric-card__value--negative' : ''">
                                    {{ performance.metrics.maxDrawdown.toFixed(1) }}%
                                </div>
                                <div class="metric-card__label">{{ t('PFL002A_91') }}</div>
                            </div>
                            <div class="metric-card">
                                <div class="metric-card__value">{{ performance.metrics.volatility.toFixed(1) }}%</div>
                                <div class="metric-card__label">{{ t('PFL002A_32') }}</div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- ============================================================
                 Delete confirm modal
                 ============================================================ -->
            <div :class="['modal-overlay', 'modal--danger', deleteConfirmOpen ? 'active' : '']" @click.self="closeDeleteConfirm">
                <div class="modal">
                    <div class="modal__header">
                        <h2 class="modal__title">{{ t('PFL002A_93') }}</h2>
                        <button class="modal__close" @click="closeDeleteConfirm">&times;</button>
                    </div>
                    <div class="modal__body">
                        <p>{{ t('PFL002A_95') }} <strong>{{ livePortfolio.name }}</strong> {{ t('PFL002A_94') }}</p>
                        <p class="modal-warning">{{ t('PFL002A_100') }}</p>
                    </div>
                    <div class="modal__footer">
                        <button class="btn btn--outline" @click="closeDeleteConfirm">{{ t('PFL002A_81') }}</button>
                        <button class="btn btn--danger" @click="handleConfirmDeletePortfolio">{{ t('PFL002A_7') }}</button>
                    </div>
                </div>
            </div>
            </template>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted, watch} from 'vue'
import type {EChartsOption} from 'echarts'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import {useModalHost} from '@/composables/useModalHost'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import Pfl002bModal from '@/views/pfl/002/b/index.vue'
import Pfl002c from '@/views/pfl/002/c/index.vue'
import Pfl002d from '@/views/pfl/002/d/index.vue'
import FinoraChart from '@/components/ui/FinoraChart.vue'
import './pfl002.style.css'
import {
    activePeriod,
    activeTab,
    allocation,
    closeDeleteConfirm,
    confirmDeletePortfolio,
    deleteConfirmOpen,
    exportExcel,
    exporting,
    fmtMoney,
    initPortfolioData,
    livePortfolio,
    notFound,
    openDeletePortfolio,
    performance,
    periodDefs,
    rebalance,
    recentActivity,
    sectorTargets,
    setPeriod,
    setTab,
    showToast,
    t,
    tabDefs,
    toast,
    updatePortfolio
} from './pfl002.vm'
import type {PortfolioEditVO} from '@/views/pfl/002/b/pfl002b.vm'

const {goBack, navigateToChild} = useNavigationContext()
const modalHost = useModalHost()

const route = useRoute()
const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : ''
})

// Khởi tạo dữ liệu danh mục theo portfolioId từ route query (PFL-001A → PFL-002A).
initPortfolioData(portfolioId.value)

// Đảm bảo modal xác nhận xóa luôn đóng ở lần render đầu (tránh trạng thái module-level
// singleton bị dính từ lần truy cập trước / HMR stale state).
deleteConfirmOpen.value = false

// Khi portfolioId thay đổi (quay lại màn con với ID khác), tải lại dữ liệu tương ứng.
watch(portfolioId, (newId) => {
    if (newId) {
        initPortfolioData(newId)
        // Reset delete modal state on navigation
        deleteConfirmOpen.value = false
    }
})

// Load inline tab data on mount
onMounted(() => {
    // Ensure delete modal is closed on fresh load (HMR state reset)
    deleteConfirmOpen.value = false
})

function isTabActive(tabId: string): boolean {
    return activeTab.value === tabId
}

// Tất cả tab render inline trong tab panel (PFL-002c và PFL-002d được embed nguyên màn).
// SPEC §4.2/§4.5 mô tả điều hướng sang child page; implementation hiện embed inline — mismatch ghi PFL_GAP_REGISTER/MISMATCH (không tự đổi kiến trúc).
function isNavTab(_tabId: string): boolean {
    return false
}

function handleTabClick(tabId: string): void {
    setTab(tabId as 'overview' | 'allocation' | 'performance' | 'positions' | 'transactions')
}

// Chart options (dữ liệu từ VM: performance.labels / .portfolio / .benchmark)
const overviewChartOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis', valueFormatter: (v) => (typeof v === 'number' ? `${v.toFixed(2)}%` : `${v}`) },
    grid: { left: 50, right: 20, bottom: 40, top: 36 },
    legend: { data: [t('PFL002A_28'), t('PFL002A_29')] },
    xAxis: { type: 'category', data: performance.value.labels, axisLabel: { fontSize: 10 } },
    yAxis: { type: 'value', name: '%', axisLabel: { formatter: (v: number) => `${v.toFixed(1)}%`, fontSize: 10 } },
    series: [
        { name: t('PFL002A_28'), type: 'line', smooth: true, data: performance.value.portfolio, itemStyle: { color: '#2563eb' }, lineStyle: { width: 2 }, areaStyle: { color: 'rgba(37,99,235,0.06)' } },
        { name: t('PFL002A_29'), type: 'line', smooth: true, data: performance.value.benchmark, itemStyle: { color: '#94a3b8' }, lineStyle: { width: 2, type: 'dashed' } },
    ],
}))

const performanceChartOption = computed<EChartsOption>(() => ({
    tooltip: { trigger: 'axis', valueFormatter: (v) => (typeof v === 'number' ? `${v.toFixed(2)}%` : `${v}`) },
    grid: { left: 56, right: 24, bottom: 48, top: 44 },
    legend: { data: [t('PFL002A_28'), t('PFL002A_29')] },
    xAxis: { type: 'category', data: performance.value.labels, axisLabel: { fontSize: 10 } },
    yAxis: { type: 'value', name: '%', axisLabel: { formatter: (v: number) => `${v.toFixed(1)}%`, fontSize: 10 } },
    series: [
        { name: t('PFL002A_28'), type: 'line', smooth: true, data: performance.value.portfolio, itemStyle: { color: '#2563eb' }, lineStyle: { width: 2 }, areaStyle: { color: 'rgba(37,99,235,0.06)' } },
        { name: t('PFL002A_29'), type: 'line', smooth: true, data: performance.value.benchmark, itemStyle: { color: '#94a3b8' }, lineStyle: { width: 2, type: 'dashed' } },
    ],
}))

/** [Chạy Rebalance] → workflow phân tích drift của ANL-002a (SPEC §4.5 rebalanceBtn). */
function goToRebalance(): void {
    const portfolioIdVal = portfolioId.value
    if (!portfolioIdVal) return
    navigateToChild('ANL002A', {portfolioId: portfolioIdVal})
}

// Benchmark excess return
const excess = computed(() => {
    const bench = performance.value.benchmark
    const benchReturn = (bench[bench.length - 1] / bench[0] - 1) * 100
    return performance.value.metrics.totalReturn - benchReturn
})

function handleConfirmDeletePortfolio() {
    confirmDeletePortfolio()
    goBack()
}

/**
 * Mở modal PFL-002b (EDIT). Payload `saved` được áp dụng trực tiếp lên danh mục đang xem
 * (chỉ các trường người dùng sửa: tên, mô tả, trạng thái).
 */
async function handleEditPortfolio() {
    if (!portfolioId.value) return
    try {
        await modalHost.openModal(
            Pfl002bModal,
            {mode: 'EDIT', portfolioId: portfolioId.value},
            {
                saved: (updated: PortfolioEditVO) => {
                    updatePortfolio({
                        name: updated.name,
                        status: updated.status
                    })
                    showToast(t('PFL002A_97'), 'success')
                },
                close: () => {
                    // Modal closed without saving
                }
            },
            'editPortfolio'
        )
    } catch (err) {
        console.error('Failed to open edit portfolio modal:', err)
    }
}
</script>

<style scoped src="./pfl002.style.css"></style>
