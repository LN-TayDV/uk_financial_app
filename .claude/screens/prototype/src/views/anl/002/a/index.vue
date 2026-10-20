<template>
    <screen-template :title="t('ANL002_1')" screen-id="ANL002A">
        <div :class="{ 'is-loading': screenState === 'LOADING' }" class="anl002">
            <div class="anl002-container">
                <!-- Command Bar -->
                <header class="cmd-bar">
                    <div class="cmd-bar__left">
                        <h1 class="cmd-bar__title">{{ t('ANL002_1') }}</h1>
                    </div>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="handleCancel">{{ t('ANL002_29') }}</button>
                        <button class="btn btn--outline" @click="onUpdateTarget">{{ t('ANL002_30') }}</button>
                        <button class="btn btn--success" @click="onExecute">{{ t('ANL002_31') }}</button>
                    </div>
                </header>

                <!-- Portfolio Selector -->
                <div class="portfolio-bar">
                    <span class="portfolio-bar__label">{{ t('ANL002_2') }}</span>
                    <select v-model="selectedPortfolio" class="form-select" @change="onPortfolioChange">
                        <option v-for="p in portfolios" :key="p.value" :value="p.value">{{ p.label }}</option>
                    </select>
                    <span v-if="currentPortfolioId" class="portfolio-bar__id">{{ currentPortfolioId }}</span>
                </div>

                <!-- KPI Strip -->
                <section id="anl002-kpi-strip" class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_5') }}</div>
                        <div class="kpi-card__value">{{ kpi?.currentDE ?? '-' }}%</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_6') }}</div>
                        <div class="kpi-card__value">{{ kpi?.targetDE ?? '-' }}%</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_7') }}</div>
                        <div :class="'kpi-card__value--' + (driftClass)" class="kpi-card__value">
                            {{ fmtPct(kpi?.drift ?? 0) }}
                        </div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_8') }}</div>
                        <div class="kpi-card__value">{{ kpi?.tradesNeeded ?? '-' }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('ANL002_9') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(kpi?.totalFee ?? 0) }}</div>
                    </div>
                </section>

                <!-- Error Banner -->
                <div v-if="screenState === 'ERROR'" class="error-banner" role="alert">
                    <span>{{ t('ANL002_49') }}</span>
                    <button class="btn btn--outline btn--icon" @click="onRetry">{{ t('ANL002_36') }}</button>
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
                    <!-- Step 1: Allocation Comparison -->
                    <div :class="{ active: currentStep === 1 }" class="workflow-panel">
                        <div class="card">
                            <div class="card__header">
                                <h2 class="card__title">{{ t('ANL002_37') }}</h2>
                            </div>
                            <div class="card__body">
                                <table class="data-table">
                                    <thead>
                                    <tr>
                                        <th>{{ t('ANL002_10') }}</th>
                                        <th style="text-align:right">{{ t('ANL002_11') }}</th>
                                        <th style="text-align:right">{{ t('ANL002_12') }}</th>
                                        <th>{{ t('ANL002_13') }}</th>
                                        <th style="text-align:center">{{ t('ANL002_14') }}</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr v-for="row in allocations" :key="row.sector">
                                        <td><strong>{{ row.sector }}</strong></td>
                                        <td style="text-align:right">{{ row.current }}%</td>
                                        <td style="text-align:right">{{ row.target }}%</td>
                                        <td>
                                            <div class="drift-bar">
                                                <div class="drift-bar__track">
                                                    <div
                                                        :class="'drift-bar__fill--' + (row.drift > 0 ? 'over' : row.drift < 0 ? 'under' : '')"
                                                        :style="{ width: Math.abs(row.drift) * 6 + '%', maxWidth: '60%' }"
                                                        class="drift-bar__fill"
                                                    ></div>
                                                </div>
                                                <span
                                                    :class="row.drift > 0 ? 'drift-value--positive' : row.drift < 0 ? 'drift-value--negative' : ''"
                                                    class="drift-value">
                                                        {{ fmtPct(row.drift) }}
                                                    </span>
                                            </div>
                                        </td>
                                        <td style="text-align:center">
                                            <span :class="getStatusClass(row.status)" class="badge">{{
                                                    row.status === 'over' ? t('ANL002_15') : row.status === 'under' ? t('ANL002_16') : t('ANL002_17')
                                                }}</span>
                                        </td>
                                    </tr>
                                    </tbody>
                                </table>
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
                                <table class="data-table">
                                    <thead>
                                    <tr>
                                        <th>{{ t('ANL002_18') }}</th>
                                        <th>{{ t('ANL002_22') }}</th>
                                        <th>{{ t('ANL002_28') }}</th>
                                        <th>{{ t('ANL002_10') }}</th>
                                        <th style="text-align:right">{{ t('ANL002_23') }}</th>
                                        <th style="text-align:right">{{ t('ANL002_24') }}</th>
                                        <th style="text-align:right">{{ t('ANL002_25') }}</th>
                                        <th style="text-align:right">{{ t('ANL002_26') }}</th>
                                        <th>{{ t('ANL002_27') }}</th>
                                    </tr>
                                    </thead>
                                    <tbody>
                                    <tr v-for="trade in trades" :key="trade.symbol">
                                        <td><span :class="trade.action === 'BUY' ? 'badge--buy' : 'badge--sell'"
                                                  class="badge">{{
                                                trade.action === 'BUY' ? t('ANL002_20') : t('ANL002_19')
                                            }}</span></td>
                                        <td><strong style="color:var(--uk-app-primary)">{{ trade.symbol }}</strong></td>
                                        <td>{{ trade.name }}</td>
                                        <td>{{ trade.sector }}</td>
                                        <td style="text-align:right">{{ trade.quantity }}</td>
                                        <td style="text-align:right">{{ fmtMoney(trade.price) }}</td>
                                        <td style="text-align:right">{{ fmtMoney(trade.value) }}</td>
                                        <td style="text-align:right">{{ fmtMoney(trade.fee) }}</td>
                                        <td>{{ trade.reason }}</td>
                                    </tr>
                                    </tbody>
                                </table>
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
            </div>

            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" aria-live="polite" class="toast" role="status">
                {{ toastMessage }}
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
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

// Watch for portfolioId changes (e.g., when coming from different portfolio)
watch(portfolioId, (newId) => {
    if (newId) {
        loadData(newId)
    }
})
</script>

<style scoped src="./anl002.style.css"></style>
