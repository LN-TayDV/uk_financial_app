<template>
    <screen-template :title="t('ANL002_1')" screen-id="ANL002A">
        <div :class="{ 'is-loading': screenState === 'LOADING' }" class="anl002">
            <div class="anl002-container">
                <!-- Command Bar -->
                <header class="cmd-bar">
                    <div class="cmd-bar__left">
                        <button class="btn btn--outline" type="button" @click="handleCancel">
                            ← {{ t('ANL002_29') }}
                        </button>
                        <h1 class="cmd-bar__title">{{ t('ANL002_1') }}</h1>
                    </div>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" type="button" @click="onUpdateTarget">{{ t('ANL002_30') }}</button>
                        <button class="btn btn--success" type="button" @click="onExecute">{{ t('ANL002_31') }}</button>
                    </div>
                </header>

                <!-- Portfolio Selector -->
                <div class="portfolio-bar" role="group" :aria-label="t('ANL002_2')">
                    <label class="portfolio-bar__label" for="anl002-portfolio">{{ t('ANL002_2') }}</label>
                    <select id="anl002-portfolio" v-model="selectedPortfolio" class="form-select" @change="onPortfolioChange">
                        <option v-for="p in portfolios" :key="p.value" :value="p.value">{{ p.label }}</option>
                    </select>
                    <span v-if="currentPortfolioId" class="portfolio-bar__id">{{ currentPortfolioId }}</span>
                </div>

                <!-- Mock note -->
                <p class="mock-note">{{ t('ANL002_50') }}</p>

                <!-- Error Banner -->
                <div v-if="screenState === 'ERROR'" class="error-banner" role="alert">
                    <span>{{ t('ANL002_49') }}</span>
                    <button class="btn btn--outline btn--icon" @click="onRetry">{{ t('ANL002_36') }}</button>
                </div>

                <!-- KPI Strip -->
                <section id="anl002-kpi-strip" class="kpi-strip" role="region" :aria-label="t('ANL002_ARIA_KPI')">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_5') }}</div>
                        <div class="kpi-card__value">{{ kpi?.currentDE ?? '-' }}%</div>
                        <div class="kpi-card__sub">{{ t('ANL002_ARIA_KPI_CURRENT') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_6') }}</div>
                        <div class="kpi-card__value">{{ kpi?.targetDE ?? '-' }}%</div>
                        <div class="kpi-card__sub">{{ t('ANL002_ARIA_KPI_TARGET') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_7') }}</div>
                        <div :class="'kpi-card__value--' + (driftClass)" class="kpi-card__value">
                            {{ fmtPct(kpi?.drift ?? 0) }}
                        </div>
                        <div class="kpi-card__sub">{{ t('ANL002_52') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_8') }}</div>
                        <div class="kpi-card__value">{{ kpi?.tradesNeeded ?? '-' }}</div>
                        <div class="kpi-card__sub">{{ t('ANL002_ARIA_KPI_TRADES') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_9') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(kpi?.totalFee ?? 0) }}</div>
                        <div class="kpi-card__sub">{{ t('ANL002_51') }}</div>
                    </div>
                </section>

                <!-- Sensitivity Toggle (Cost/Slippage) -->
                <div class="sensitivity-panel" role="region" :aria-label="t('ANL002_ARIA_SENSITIVITY')">
                    <label class="sensitivity-label">{{ t('ANL002_52') }}</label>
                    <div class="sensitivity-toggle">
                        <button
                            class="sensitivity-btn"
                            :class="{ active: costSensitivity }"
                            @click="costSensitivity = !costSensitivity"
                            :aria-pressed="costSensitivity"
                        >
                            {{ costSensitivity ? 'Bật' : 'Tắt' }}
                        </button>
                    </div>
                    <span class="sensitivity-hint">{{ t('ANL002_ARIA_SENSITIVITY_HINT') }}</span>
                </div>

                <!-- Stepper -->
                <div class="stepper">
                    <button
                        :class="{ 'step--active': currentStep === 1, 'step--done': currentStep > 1 }"
                        class="step"
                        @click="goToStep(1)"
                    >
                        <span class="step__number">{{ currentStep > 1 ? '✓' : '1' }}</span>
                        <span>{{ t('ANL002_44') }}</span>
                    </button>
                    <div class="step__connector"></div>
                    <button
                        :class="{ 'step--active': currentStep === 2, 'step--done': currentStep > 2 }"
                        class="step"
                        @click="goToStep(2)"
                    >
                        <span class="step__number">{{ currentStep > 2 ? '✓' : '2' }}</span>
                        <span>{{ t('ANL002_45') }}</span>
                    </button>
                    <div class="step__connector"></div>
                    <button
                        :class="{ 'step--active': currentStep === 3 }"
                        class="step"
                        @click="goToStep(3)"
                    >
                        <span class="step__number">3</span>
                        <span>{{ t('ANL002_46') }}</span>
                    </button>
                </div>

                <!-- Workflow Content -->
                <div class="workflow-content">
                    <!-- Step 1: Allocation Comparison + Drift Matrix -->
                    <div :class="{ active: currentStep === 1 }" class="workflow-panel">
                        <div class="card">
                            <div class="card__header">
                                <h2 class="card__title">{{ t('ANL002_37') }}</h2>
                                <span class="drift-threshold">
                                    Ngưỡng drift: ±{{ driftThreshold }}%
                                </span>
                            </div>
                            <div class="card__body">
                                <!-- Drift Heat Matrix (FinoraMatrix) -->
                                <div class="matrix-section">
                                    <h3 class="matrix-title">Ma trận độ lệch theo ngành</h3>
                                    <FinoraMatrix
                                        :columns="driftMatrixColumns"
                                        :rows="driftMatrixRows"
                                        :corner-label="'Ngành'"
                                        :matrix-label="t('ANL002_ARIA_ALLOC')"
                                        :heat="true"
                                        :heat-bands="4"
                                        :currency="'VND'"
                                        :select="matrixSelection"
                                        @update:select="matrixSelection = $event"
                                        @cell-click="onMatrixCellClick"
                                    />
                                    <div class="matrix-legend">
                                        <span class="legend-item"><span class="swatch swatch--low"></span>Unter</span>
                                        <span class="legend-item"><span class="swatch swatch--mid"></span>OK</span>
                                        <span class="legend-item"><span class="swatch swatch--high"></span>Over</span>
                                    </div>
                                </div>

                                <!-- Allocation Comparison Table (FinoraTable) -->
                                <div class="table-section" role="region" :aria-label="t('ANL002_ARIA_ALLOC')">
                                    <FinoraTable
                                        :columns="allocationTableColumns"
                                        :data="allocations"
                                        :loading="false"
                                        :striped="true"
                                        :rowClickable="false"
                                        :showSearch="false"
                                        :showFilters="false"
                                        :showPagination="false"
                                        :emptyMessage="t('ANL002_33')"
                                        :itemLabel="'ngành'"
                                        :pageSize="20"
                                    >
                                        <!-- Sector cell -->
                                        <template #cell-sector="{ row }">
                                            <div class="sector-cell">
                                                <strong>{{ row.sector }}</strong>
                                                <span class="sector-badge" :class="'badge--' + row.status">
                                                    {{ row.status === 'over' ? t('ANL002_15') : row.status === 'under' ? t('ANL002_16') : t('ANL002_17') }}
                                                </span>
                                            </div>
                                        </template>

                                        <!-- Current: percent -->
                                        <template #cell-current="{ value }">
                                            <span class="num">{{ value.toFixed(1) }}%</span>
                                        </template>

                                        <!-- Target: percent -->
                                        <template #cell-target="{ value }">
                                            <span class="num">{{ value.toFixed(1) }}%</span>
                                        </template>

                                        <!-- Drift: delta -->
                                        <template #cell-drift="{ row }">
                                            <span
                                                :class="[
                                                    'delta-cell',
                                                    Math.abs(row.drift) >= driftThreshold ? 'delta--breach' : (row.drift > 0 ? 'delta--positive' : row.drift < 0 ? 'delta--negative' : 'delta--flat')
                                                ]"
                                            >
                                                {{ row.drift > 0 ? '+' : '' }}{{ row.drift.toFixed(1) }}%
                                            </span>
                                        </template>

                                        <!-- Status: badge -->
                                        <template #cell-status="{ row }">
                                            <span :class="['status-badge', 'status-badge--' + row.status]" class="status-badge">
                                                {{ row.status === 'over' ? t('ANL002_15') : row.status === 'under' ? t('ANL002_16') : t('ANL002_17') }}
                                            </span>
                                        </template>
                                    </FinoraTable>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Step 2: Proposed Trades -->
                    <div :class="{ active: currentStep === 2 }" class="workflow-panel">
                        <div class="card">
                            <div class="card__header">
                                <h2 class="card__title">{{ t('ANL002_38') }}</h2>
                            </div>
                            <div class="card__body">
                                <div class="table-section" role="region" :aria-label="t('ANL002_ARIA_TRADES')">
                                    <FinoraTable
                                        :columns="tradesTableColumns"
                                        :data="trades"
                                        :loading="false"
                                        :striped="true"
                                        :rowClickable="false"
                                        :showSearch="false"
                                        :showFilters="false"
                                        :showPagination="false"
                                        :emptyMessage="t('ANL002_33')"
                                        :itemLabel="'lệnh'"
                                        :pageSize="20"
                                    >
                                        <!-- Action: badge -->
                                        <template #cell-action="{ row }">
                                            <span
                                                :class="['trade-badge', row.action === 'BUY' ? 'trade-badge--buy' : 'trade-badge--sell']"
                                            >
                                                {{ row.action === 'BUY' ? t('ANL002_20') : t('ANL002_19') }}
                                            </span>
                                        </template>

                                        <!-- Symbol -->
                                        <template #cell-symbol="{ row }">
                                            <strong class="symbol-cell">{{ row.symbol }}</strong>
                                        </template>

                                        <!-- Name -->
                                        <template #cell-name="{ row }">
                                            <span>{{ row.name }}</span>
                                        </template>

                                        <!-- Sector -->
                                        <template #cell-sector="{ row }">
                                            <span class="sector-text">{{ row.sector }}</span>
                                        </template>

                                        <!-- Qty -->
                                        <template #cell-quantity="{ value }">
                                            <span class="num">{{ value.toLocaleString('vi-VN') }}</span>
                                        </template>

                                        <!-- Price -->
                                        <template #cell-price="{ value }">
                                            <span class="num">{{ fmtMoney(value) }}</span>
                                        </template>

                                        <!-- Value -->
                                        <template #cell-value="{ row }">
                                            <span class="num">{{ fmtMoney(row.value) }}</span>
                                        </template>

                                        <!-- Fee -->
                                        <template #cell-fee="{ row }">
                                            <span class="num">{{ fmtMoney(row.fee) }}</span>
                                        </template>

                                        <!-- Reason -->
                                        <template #cell-reason="{ row }">
                                            <span class="reason-text">{{ row.reason }}</span>
                                        </template>
                                    </FinoraTable>
                                </div>

                                <!-- Trade summary -->
                                <div class="trade-summary">
                                    <div class="summary-item">
                                        <span class="summary-label">Tổng mua</span>
                                        <span class="summary-value">{{ fmtMoney(buyTotal) }}</span>
                                    </div>
                                    <div class="summary-item">
                                        <span class="summary-label">Tổng bán</span>
                                        <span class="summary-value">{{ fmtMoney(sellTotal) }}</span>
                                    </div>
                                    <div class="summary-item">
                                        <span class="summary-label">Tổng phí</span>
                                        <span class="summary-value">{{ fmtMoney(tradeFeeTotal) }}</span>
                                    </div>
                                    <div class="summary-item">
                                        <span class="summary-label">Net</span>
                                        <span class="summary-value">{{ netTradeValue >= 0 ? '+' : '' }}{{ fmtMoney(netTradeValue) }}</span>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <!-- Step 3: Confirmation -->
                    <div :class="{ active: currentStep === 3 }" class="workflow-panel">
                        <div class="confirm-panel">
                            <p class="confirm-panel__text">
                                {{ t('ANL002_35').replace('{n}', String(trades.length)) }}
                            </p>
                            <div class="confirm-panel__actions">
                                <button class="btn btn--outline" @click="onCancel">{{ t('ANL002_29') }}</button>
                                <button class="btn btn--success" @click="onConfirmExecute">{{ t('ANL002_40') }}</button>
                            </div>
                        </div>
                    </div>
                </div>

                <!-- Toast -->
                <div v-if="showToast" :class="'toast--' + toastType" aria-live="polite" class="toast" role="status">
                    {{ toastMessage }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import FinoraMatrix from '@/components/ui/FinoraMatrix.vue'
import {
    allocations,
    currentPortfolioId,
    currentStep,
    driftClass,
    fmtMoney,
    fmtPct,
    getStatusClass,
    goToStep,
    kpi,
    loadData,
    onCancel,
    onConfirmExecute,
    onExecute,
    onPortfolioChange,
    onRetry,
    onUpdateTarget,
    portfolios,
    screenState,
    selectedPortfolio,
    showToast,
    t,
    toastMessage,
    toastType,
    trades,
} from './anl002.vm'

const {goBack} = useNavigationContext()
const route = useRoute()

const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : ''
})

// Wrapper to call both VM onCancel and navigation goBack
function handleCancel() {
    onCancel()
    goBack()
}

onMounted(() => {
    loadData(portfolioId.value)
})

// Watch for portfolioId changes
watch(portfolioId, (newId) => {
    if (newId) {
        loadData(newId)
    }
})

// ============ Sensitivity Analysis ============
const costSensitivity = ref(false)

// Drift threshold (configurable for sensitivity analysis)
const driftThreshold = ref(2)

// ============ Drift Matrix (FinoraMatrix) ============
// Matrix: rows = sectors, columns = [Current, Target, Drift]
const driftMatrixColumns = [
    { key: 'current', label: 'Hiện tại', format: 'percent' as const, digits: 1 },
    { key: 'target', label: 'Mục tiêu', format: 'percent' as const, digits: 1 },
    { key: 'drift', label: 'Chênh lệch', format: 'percent' as const, digits: 1 },
]

const driftMatrixRows = computed(() =>
    allocations.value.map((row, i) => ({
        id: `sector-${i}`,
        label: row.sector,
        values: {
            current: row.current / 100,
            target: row.target / 100,
            drift: row.drift / 100,
        }
    }))
)

const matrixSelection = ref<{ rowId: string; colKey: string } | null>(null)

function onMatrixCellClick(_row: any, _col: any, _value: number | null) {
    // Cell click highlights — handled by matrix selection
}

// ============ Allocation Table Columns (FinoraTable) ============
const allocationTableColumns = [
    { key: 'sector', label: 'Ngành', align: 'left' as const },
    { key: 'current', label: 'Hiện tại', align: 'right' as const, width: '100px' },
    { key: 'target', label: 'Mục tiêu', align: 'right' as const, width: '100px' },
    { key: 'drift', label: 'Chênh lệch', align: 'right' as const, width: '110px' },
    { key: 'status', label: 'Trạng thái', align: 'center' as const, width: '110px', format: 'status' as const },
]

// ============ Trades Table Columns (FinoraTable) ============
const tradesTableColumns = [
    { key: 'action', label: 'Hành động', align: 'center' as const, width: '90px' },
    { key: 'symbol', label: 'Mã CK', align: 'left' as const, width: '90px' },
    { key: 'name', label: 'Tên chứng khoán', align: 'left' as const },
    { key: 'sector', label: 'Ngành', align: 'left' as const, width: '120px' },
    { key: 'quantity', label: 'Khối lượng', align: 'right' as const, width: '100px' },
    { key: 'price', label: 'Giá', align: 'right' as const, width: '110px' },
    { key: 'value', label: 'Giá trị', align: 'right' as const, width: '120px' },
    { key: 'fee', label: t('ANL002_26'), align: 'right' as const, width: '100px' },
    { key: 'reason', label: 'Lý do', align: 'left' as const },
]

// ============ Trade Summary Computed ============
const buyTotal = computed(() =>
    trades.value.filter(t => t.action === 'BUY').reduce((s, t) => s + t.value, 0)
)

const sellTotal = computed(() =>
    trades.value.filter(t => t.action === 'SELL').reduce((s, t) => s + t.value, 0)
)

const tradeFeeTotal = computed(() =>
    trades.value.reduce((s, t) => s + t.fee, 0)
)

const netTradeValue = computed(() => buyTotal.value - sellTotal.value)

// ============ Template-bound refs ============
void getStatusClass
void driftClass
</script>

<style scoped src="./anl002.style.css"></style>

<style>
/* ANL002 — Rebalance redesign additions */
.sensitivity-panel {
    display: flex;
    align-items: center;
    gap: 10px;
    padding: 10px 16px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    margin-bottom: 16px;
    font-size: 13px;
}

.sensitivity-label {
    font-weight: 600;
    color: #475569;
    text-transform: uppercase;
    letter-spacing: 0.05em;
    font-size: 11px;
}

.sensitivity-toggle {
    display: flex;
    gap: 6px;
}

.sensitivity-btn {
    padding: 4px 10px;
    border-radius: 6px;
    border: 1px solid #cbd5e1;
    background: #fff;
    color: #475569;
    font-size: 12px;
    font-weight: 600;
    cursor: pointer;
    transition: all 0.15s;
}

.sensitivity-btn:hover {
    border-color: #2563eb;
    color: #2563eb;
}

.sensitivity-btn.active {
    background: #2563eb;
    color: #fff;
    border-color: #2563eb;
}

.sensitivity-hint {
    font-size: 11px;
    color: #64748b;
    font-style: italic;
}

.matrix-section {
    margin-bottom: 20px;
}

.matrix-title {
    font-size: 13px;
    font-weight: 600;
    text-transform: uppercase;
    letter-spacing: 0.06em;
    color: #64748b;
    margin: 0 0 8px 0;
}

.table-section {
    margin-top: 16px;
}

.sector-cell {
    display: flex;
    align-items: center;
    gap: 8px;
}

.sector-cell strong {
    color: #1e293b;
}

.sector-badge {
    font-size: 10px;
    font-weight: 600;
    padding: 2px 6px;
    border-radius: 4px;
}

.sector-badge.badge--over {
    background: #fee2e2;
    color: #b91c1c;
}

.sector-badge.badge--under {
    background: #fef3c7;
    color: #854d0e;
}

.sector-badge.badge--ok {
    background: #dcfce7;
    color: #15803d;
}

.status-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    display: inline-block;
}

.status-badge.status-badge--over {
    background: #fee2e2;
    color: #b91c1c;
}

.status-badge.status-badge--under {
    background: #fef3c7;
    color: #854d0e;
}

.status-badge.status-badge--ok {
    background: #dcfce7;
    color: #15803d;
}

.delta-cell {
    font-variant-numeric: tabular-nums;
    font-weight: 600;
}

.delta--breach {
    color: #b91c1c;
    font-weight: 700;
}

.delta--positive { color: #15803d; }
.delta--negative { color: #b91c1c; }
.delta--flat { color: #64748b; }

.trade-badge {
    font-size: 11px;
    font-weight: 600;
    padding: 2px 8px;
    border-radius: 999px;
    display: inline-block;
}

.trade-badge--buy {
    background: rgba(22, 163, 74, 0.12);
    color: #15803d;
}

.trade-badge--sell {
    background: rgba(220, 38, 38, 0.12);
    color: #b91c1c;
}

.symbol-cell {
    font-weight: 600;
    color: #2563eb;
}

.sector-text {
    font-size: 12px;
    color: #64748b;
}

.reason-text {
    font-size: 11px;
    color: #64748b;
    font-style: italic;
}

.trade-summary {
    display: flex;
    gap: 16px;
    padding: 16px;
    background: #f8fafc;
    border: 1px solid #e2e8f0;
    border-radius: 8px;
    margin-top: 16px;
    font-size: 13px;
}

.summary-item {
    display: flex;
    flex-direction: column;
    gap: 4px;
}

.summary-label {
    font-size: 11px;
    color: #64748b;
    text-transform: uppercase;
    letter-spacing: 0.05em;
}

.summary-value {
    font-size: 14px;
    font-weight: 600;
    font-variant-numeric: tabular-nums;
    color: #1e293b;
}

.matrix-legend {
    display: flex;
    gap: 12px;
    padding: 8px 16px;
    font-size: 11px;
    color: #64748b;
    border-top: 1px solid #e2e8f0;
}

.legend-item {
    display: flex;
    align-items: center;
    gap: 4px;
}

.swatch {
    width: 10px;
    height: 10px;
    border-radius: 2px;
    border: 1px solid #cbd5e1;
}

.swatch--low { background: #dcfce7; }
.swatch--mid { background: #f1f5f9; }
.swatch--high { background: #fee2e2; }

.drift-threshold {
    font-size: 11px;
    color: #64748b;
    padding: 4px 10px;
    border: 1px dashed #cbd5e1;
    border-radius: 4px;
    margin-left: 12px;
}
</style>
