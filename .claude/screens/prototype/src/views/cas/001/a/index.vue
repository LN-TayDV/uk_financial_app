<template>
    <screen-template :title="t('CAS001_1')" screen-id="CAS001A">
        <div class="cas001">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast" role="status">
                {{ toastMessage }}
            </div>

            <!-- Z-CMD: Command bar with period selector and account tabs -->
            <header class="cmd-bar">
                <div class="cmd-bar__left">
                    <button class="btn btn--outline" @click="goHome">{{ t('CAS001_23') }}</button>
                    <h1 class="cmd-bar__title">{{ t('CAS001_1') }}</h1>
                </div>
                <div class="cmd-bar__right">
                    <label class="cmd-bar__label">{{ t('CAS001_3') }}:</label>
                    <select v-model="period" class="cmd-bar__select" @change="reloadData">
                        <option value="Q2-2026">Q2-2026</option>
                        <option value="Q1-2026">Q1-2026</option>
                        <option value="Q4-2025">Q4-2025</option>
                    </select>
                    <div class="account-tabs">
                        <button
                            v-for="account in accounts"
                            :key="account.id"
                            class="tab"
                            :class="{ 'tab--active': activeAccount === account.id }"
                            @click="setActiveAccount(account.id)"
                        >
                            {{ account.name }}
                        </button>
                        <button class="tab tab--add" @click="onAdd">+ {{ t('CAS001_4') }}</button>
                    </div>
                </div>
            </header>

            <!-- Z-SUB: KPI Strip + Filters -->
            <section class="z-sub">
                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_5') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(totalBalance) }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_6') }}</div>
                        <div class="kpi-card__value" :class="{ 'text--danger': netCashFlow < 0 }">{{ fmtMoney(netCashFlow) }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_7') }}</div>
                        <div class="kpi-card__value">{{ quickRatio }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_8') }}</div>
                        <div class="kpi-card__value">{{ cashRatio }}</div>
                    </div>
                </div>

                <div class="shortfall-alert" v-if="netCashFlow < 0">
                    🔴 {{ t('CAS001_28') }}: {{ fmtMoney(Math.abs(netCashFlow)) }} — dưới ngưỡng an toàn
                </div>

                <div class="filter-bar">
                    <label class="filter-label">{{ t('CAS001_15') }}:</label>
                    <select v-model="currency" class="filter-select">
                        <option value="VND">VND</option>
                        <option value="USD">USD</option>
                    </select>
                    <label class="filter-label">{{ t('CAS001_16') }}:</label>
                    <input type="date" v-model="fromDate" class="filter-input" />
                    <label class="filter-label">{{ t('CAS001_17') }}:</label>
                    <input type="date" v-model="toDate" class="filter-input" />
                    <button class="btn btn--primary" @click="applyFilter">{{ t('CAS001_32') }}</button>
                    <button class="btn btn--outline" @click="onRefresh">{{ t('CAS001_11') }}</button>
                    <button class="btn btn--outline" @click="onExport">{{ t('CAS001_12') }}</button>
                    <button class="btn btn--outline" @click="openSource">{{ t('CAS001_13') }}</button>
                </div>
            </section>

            <!-- Z-WORK: Tabs -->
            <section class="z-work">
                <div class="tab-strip">
                    <button
                        class="tab-btn"
                        :class="{ 'tab-btn--active': activeTab === 'summary' }"
                        @click="activeTab = 'summary'"
                    >
                        {{ t('CAS001_33') }} Tóm tát
                    </button>
                    <button
                        class="tab-btn"
                        :class="{ 'tab-btn--active': activeTab === 'forecast' }"
                        @click="activeTab = 'forecast'"
                    >
                        {{ t('CAS001_14') }} 13 tuần
                    </button>
                    <button
                        class="tab-btn"
                        :class="{ 'tab-btn--active': activeTab === 'detail' }"
                        @click="activeTab = 'detail'"
                    >
                        {{ t('CAS001_24') }} Chi tiết
                    </button>
                </div>

                <!-- Tab: TÓM TẮT -->
                <div v-if="activeTab === 'summary'" class="tab-content">
                    <div class="summary-grid">
                        <!-- Waterfall Chart Placeholder -->
                        <div class="chart-card">
                            <div class="chart-card__header">
                                <h3 class="chart-card__title">Biến động thu/chi theo tuần</h3>
                            </div>
                            <div class="chart-card__body">
                                <div class="chart-placeholder">
                                    <svg class="waterfall-chart" viewBox="0 0 500 250">
                                        <!-- Opening balance -->
                                        <rect x="40" y="120" width="60" height="80" fill="#2563eb" />
                                        <text x="70" y="220" font-size="11" fill="#374151" text-anchor="middle">Đầu kỳ</text>
                                        <!-- Inflow -->
                                        <rect x="130" y="60" width="60" height="140" fill="#16a34a" />
                                        <text x="160" y="220" font-size="11" fill="#374151" text-anchor="middle">Thu</text>
                                        <!-- Outflow -->
                                        <rect x="220" y="100" width="60" height="100" fill="#dc2626" />
                                        <text x="250" y="220" font-size="11" fill="#374151" text-anchor="middle">Chi</text>
                                        <!-- Closing balance -->
                                        <rect x="310" y="80" width="60" height="120" fill="#2563eb" />
                                        <text x="340" y="220" font-size="11" fill="#374151" text-anchor="middle">Cuối kỳ</text>
                                        <!-- Connector lines -->
                                        <line x1="100" y1="120" x2="130" y2="120" stroke="#6b7280" stroke-width="1" />
                                        <line x1="190" y1="160" x2="220" y2="160" stroke="#6b7280" stroke-width="1" />
                                        <line x1="280" y1="160" x2="310" y2="160" stroke="#6b7280" stroke-width="1" />
                                    </svg>
                                    <div class="chart-caption">Opening → +Inflows → -Outflows → Closing</div>
                                </div>
                            </div>
                        </div>

                        <!-- Breakdown Table -->
                        <div class="breakdown-card">
                            <div class="breakdown-card__header">
                                <h3 class="breakdown-card__title">Chi tiết theo loại</h3>
                            </div>
                            <div class="breakdown-card__body">
                                <table class="data-table">
                                    <thead>
                                        <tr>
                                            <th>{{ t('CAS001_33') }}</th>
                                            <th class="cell-right">{{ t('CAS001_34') }}</th>
                                            <th class="cell-right">So với NT</th>
                                            <th class="cell-right">YoY</th>
                                            <th class="cell-center">Trạng thái</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr>
                                            <td>Tiền đầu kỳ</td>
                                            <td class="cell-right">{{ fmtMoney(154200000000) }}</td>
                                            <td class="cell-right">{{ fmtMoney(138000000000) }}</td>
                                            <td class="cell-right">+11.7%</td>
                                            <td class="cell-center"><span class="badge badge--ok">✅</span></td>
                                        </tr>
                                        <tr>
                                            <td>Thu tiền</td>
                                            <td class="cell-right">{{ fmtMoney(45500000000) }}</td>
                                            <td class="cell-right">{{ fmtMoney(42000000000) }}</td>
                                            <td class="cell-right">+8.3%</td>
                                            <td class="cell-center"><span class="badge badge--ok">✅</span></td>
                                        </tr>
                                        <tr>
                                            <td>Chi tiền</td>
                                            <td class="cell-right">{{ fmtMoney(12300000000) }}</td>
                                            <td class="cell-right">{{ fmtMoney(11500000000) }}</td>
                                            <td class="cell-right">+7.0%</td>
                                            <td class="cell-center"><span class="badge badge--warn">🟡</span></td>
                                        </tr>
                                        <tr>
                                            <td>Tiền cuối kỳ</td>
                                            <td class="cell-right">{{ fmtMoney(187400000000) }}</td>
                                            <td class="cell-right">{{ fmtMoney(168500000000) }}</td>
                                            <td class="cell-right">+11.2%</td>
                                            <td class="cell-center"><span class="badge badge--ok">✅</span></td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div class="table-caption">
                                    🔴 YoY < 0% · 🟡 YoY 0-5% · ✅ YoY > 5%
                                </div>
                            </div>
                        </div>

                        <!-- Action buttons -->
                        <div class="summary-actions">
                            <button class="btn btn--outline" @click="viewB03">{{ t('CAS001_13') }} B03 (CAS-003)</button>
                            <button class="btn btn--primary" @click="viewForecast">{{ t('CAS001_14') }} (CAS-002)</button>
                        </div>
                    </div>
                </div>

                <!-- Tab: DỰ BÁO 13 TUẦN (CAS-002 embedded) -->
                <div v-if="activeTab === 'forecast'" class="tab-content">
                    <div class="embedded-card">
                        <div class="embedded-card__header">
                            <h3 class="embedded-card__title">Dự báo dòng tiền 13 tuần</h3>
                            <span class="embedded-tag">CAS-002 — cùng grain</span>
                        </div>
                        <div class="embedded-card__body">
                            <div class="embedded-placeholder">
                                <p>Nhúng CAS-002 (13-week rolling forecast) tại đây.</p>
                                <p>Các giả định: tương lai thu/chi, ngày chạm ngưỡng, thiếu hụt tối đa.</p>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Tab: CHI TIẾT (drill into ACC-001) -->
                <div v-if="activeTab === 'detail'" class="tab-content">
                    <div class="detail-card">
                        <div class="detail-card__header">
                            <h3 class="detail-card__title">Chi tiết tài khoản ngân hàng</h3>
                        </div>
                        <div class="detail-card__body">
                            <table class="data-table">
                                <thead>
                                    <tr>
                                        <th>{{ t('CAS001_2') }}</th>
                                        <th class="cell-right">{{ t('CAS001_22') }}</th>
                                        <th class="cell-right">{{ t('CAS001_23') }}</th>
                                        <th class="cell-center">{{ t('CAS001_24') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="account in accounts" :key="account.id" @click="goToAcc001(account.id)">
                                        <td>{{ account.name }}</td>
                                        <td class="cell-right">{{ fmtMoney(account.balance) }}</td>
                                        <td class="cell-right">{{ account.currency }}</td>
                                        <td class="cell-center">
                                            <button class="btn btn--outline btn--small">Xem chi tiết →</button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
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
import { useNavigationContext } from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './cas001.style.css'
import {
    accounts,
    cashRatio,
    fmtMoney,
    loadData,
    netCashFlow,
    onAdd,
    onExport,
    onRefresh,
    quickRatio,
    screenState,
    showToast,
    showToastMsg,
    t,
    toastMessage,
    toastType,
    totalBalance,
    transactions,
} from './cas001.vm'

const route = useRoute()
const { updateCurrentParams: navUpdate } = useNavigationContext()

// State
const period = ref('Q2-2026')
const currency = ref('VND')
const fromDate = ref('')
const toDate = ref('')
const activeAccount = ref<string | null>(null)
const activeTab = ref<'summary' | 'forecast' | 'detail'>('summary')

// Initialize
watch(
    () => route.query,
    (q) => {
        if (q.period !== undefined) period.value = String(q.period)
    },
    { immediate: true }
)

watch([period, currency, fromDate, toDate], () => {
    navUpdate({ period: period.value, currency: currency.value, from: fromDate.value, to: toDate.value })
})

function reloadData() {
    loadData()
}

function setActiveAccount(id: string) {
    activeAccount.value = id
}

function goHome() {
    // Navigate to HOM-001
}

function viewB03() {
    showToastMsg('Mở chi tiết B03 (CAS-003).', 'info')
}

function viewForecast() {
    activeTab.value = 'forecast'
}

function goToAcc001(accountId: string) {
    activeTab.value = 'detail'
    showToastMsg(`Drill vào ACC-001 cho tài khoản ${accountId}.`, 'info')
}

function openSource() {
    showToastMsg('Mở nguồn dữ liệu (SET-CF-01).', 'info')
}

function applyFilter() {
    // Apply currency and date range filter
    navUpdate({ currency: currency.value, from: fromDate.value, to: toDate.value })
}

// Expose for template
const vm = {
    period,
    currency,
    fromDate,
    toDate,
    activeAccount,
    activeTab,
    reloadData,
    setActiveAccount,
    goHome,
    viewB03,
    viewForecast,
    goToAcc001,
    openSource,
    accounts,
    cashRatio,
    fmtMoney,
    netCashFlow,
    quickRatio,
    totalBalance,
    screenState,
    showToast,
    showToastMsg,
    t,
    toastMessage,
    toastType,
    onAdd,
    onExport,
    onRefresh,
    transactions,
}

defineExpose(vm)
</script>

<style scoped src="./cas001.style.css"></style>