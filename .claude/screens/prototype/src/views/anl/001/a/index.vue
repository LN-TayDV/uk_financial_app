<template>
    <screen-template screen-id="ANL001A" :title="t('ANL001_1')">
        <div class="anl001" :class="{ 'is-loading': screenState === 'LOADING' }">
            <div class="anl001-container">
                <!-- Command Bar -->
                <div class="cmd-bar">
                    <div class="cmd-bar__left">
                        <h1 class="cmd-bar__title">{{ t('ANL001_1') }}</h1>
                        <select class="form-select" :aria-label="t('ANL001_2')" v-model="selectedPortfolio" @change="selectPortfolio(selectedPortfolio)">
                            <option v-for="p in portfolios" :key="p.value" :value="p.value">{{ p.label }}</option>
                        </select>
                    </div>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline btn--icon" :aria-label="t('ANL001_4')" @click="onRefresh">
                            🔄 {{ t('ANL001_4') }}
                        </button>
                        <button class="btn btn--outline btn--icon" :aria-label="t('ANL001_5')" @click="onExport">
                            📥 {{ t('ANL001_5') }}
                        </button>
                        <button class="btn btn--primary" @click="onRebalance">
                            {{ t('ANL001_47') }}
                        </button>
                    </div>
                </div>

                <!-- KPI Strip -->
                <div class="kpi-strip">
                    <div class="kpi-card" :class="'kpi-card--' + alphaClass" id="kpi-alpha-card">
                        <div class="kpi-card__label">{{ t('ANL001_20') }}</div>
                        <div class="kpi-card__value" :class="'kpi-card__value--' + alphaClass" id="anl001-kpi-alpha">{{ alphaValue }}</div>
                    </div>
                    <div class="kpi-card kpi-card--neutral" id="kpi-beta-card">
                        <div class="kpi-card__label">{{ t('ANL001_21') }}</div>
                        <div class="kpi-card__value kpi-card__value--neutral" id="anl001-kpi-beta">{{ betaValue }}</div>
                    </div>
                    <div class="kpi-card" :class="'kpi-card--' + totalReturnClass" id="kpi-total-return-card">
                        <div class="kpi-card__label">{{ t('ANL001_10') }}</div>
                        <div class="kpi-card__value" :class="'kpi-card__value--' + totalReturnClass" id="anl001-kpi-total-return">{{ totalReturnValue }}</div>
                    </div>
                    <div class="kpi-card" :class="'kpi-card--' + ytdClass" id="kpi-ytd-card">
                        <div class="kpi-card__label">{{ t('ANL001_22') }}</div>
                        <div class="kpi-card__value" :class="'kpi-card__value--' + ytdClass" id="anl001-kpi-ytd">{{ ytdValue }}</div>
                    </div>
                </div>

                <!-- Tab Container -->
                <div class="tab-container">
                    <div class="tab-strip" role="tablist">
                        <button
                            class="tab"
                            :class="{ active: currentTab === 'performance' }"
                            role="tab"
                            :aria-selected="currentTab === 'performance'"
                            @click="switchTab('performance')"
                        >{{ t('ANL001_6') }}</button>
                        <button
                            class="tab"
                            :class="{ active: currentTab === 'allocation' }"
                            role="tab"
                            :aria-selected="currentTab === 'allocation'"
                            @click="switchTab('allocation')"
                        >{{ t('ANL001_7') }}</button>
                        <button
                            class="tab"
                            :class="{ active: currentTab === 'risk' }"
                            role="tab"
                            :aria-selected="currentTab === 'risk'"
                            @click="switchTab('risk')"
                        >{{ t('ANL001_8') }}</button>
                        <button
                            class="tab"
                            :class="{ active: currentTab === 'rebalance' }"
                            role="tab"
                            :aria-selected="currentTab === 'rebalance'"
                            @click="switchTab('rebalance')"
                        >{{ t('ANL001_9') }}</button>
                    </div>

                    <!-- Performance Tab -->
                    <div class="tab-content" :class="{ active: currentTab === 'performance' }" role="tabpanel" id="tab-performance">
                        <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:16px;">
                            <h3>{{ t('ANL001_13') }}</h3>
                            <div class="period-selector">
                                <button
                                    v-for="p in periods"
                                    :key="p"
                                    class="period-btn"
                                    :class="{ active: currentPeriod === p }"
                                    @click="changePeriod(p)"
                                >{{ t(periodLabels[p]) }}</button>
                            </div>
                        </div>
                        <div class="chart-placeholder">{{ t('ANL001_53') }}</div>

                        <h3 style="margin-top:24px;margin-bottom:12px;">{{ t('ANL001_37') }}</h3>
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('ANL001_15') }}</th>
                                    <th>{{ t('ANL001_55') }}</th>
                                    <th>{{ t('ANL001_38') }}</th>
                                    <th>{{ t('ANL001_16') }}</th>
                                    <th>{{ t('ANL001_17') }}</th>
                                    <th>{{ t('ANL001_18') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="h in holdings" :key="h.symbol">
                                    <td class="symbol-cell">{{ h.symbol }}</td>
                                    <td>{{ h.name }}</td>
                                    <td>{{ h.sector }}</td>
                                    <td>{{ h.percentage }}%</td>
                                    <td>{{ fmtMoney(h.value) }}</td>
                                    <td :class="h.gainLoss >= 0 ? 'text-success' : 'text-danger'">
                                        {{ h.gainLoss >= 0 ? '+' : '' }}{{ fmtMoney(Math.abs(h.gainLoss)) }} ({{ h.gainLoss >= 0 ? '+' : '' }}{{ h.gainLossPct.toFixed(1) }}%)
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Allocation Tab -->
                    <div class="tab-content" :class="{ active: currentTab === 'allocation' }" role="tabpanel" id="tab-allocation">
                        <h3 style="margin-bottom:16px;">{{ t('ANL001_7') }}</h3>
                        <table class="data-table allocation-table">
                            <thead>
                                <tr>
                                    <th>{{ t('ANL001_14') }}</th>
                                    <th>{{ t('ANL001_49') }}</th>
                                    <th>{{ t('ANL001_50') }}</th>
                                    <th>{{ t('ANL001_51') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="a in allocations" :key="a.sector">
                                    <td>{{ a.sector }}</td>
                                    <td>{{ a.current.toFixed(1) }}%</td>
                                    <td>{{ a.target.toFixed(1) }}%</td>
                                    <td :class="a.drift > 0 ? 'text-success' : a.drift < 0 ? 'text-danger' : ''">
                                        {{ a.drift > 0 ? '+' : '' }}{{ a.drift.toFixed(1) }}%
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Risk Tab -->
                    <div class="tab-content" :class="{ active: currentTab === 'risk' }" role="tabpanel" id="tab-risk">
                        <h3 style="margin-bottom:16px;">{{ t('ANL001_39') }}</h3>
                        <div class="risk-grid">
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_23') }}</div>
                                <div class="risk-metric__value">{{ risk?.volatility ?? '-' }}%</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_27') }}</div>
                                <div class="risk-metric__value">{{ risk?.var95 ?? '-' }}%</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_24') }}</div>
                                <div class="risk-metric__value">{{ risk?.sharpe ?? '-' }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_26') }}</div>
                                <div class="risk-metric__value">{{ risk?.maxDrawdown ?? '-' }}%</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_25') }}</div>
                                <div class="risk-metric__value">{{ risk?.sortino ?? '-' }}</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_29') }}</div>
                                <div class="risk-metric__value">{{ risk?.trackingError ?? '-' }}%</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_28') }}</div>
                                <div class="risk-metric__value">{{ risk?.cvar ?? '-' }}%</div>
                            </div>
                            <div class="risk-metric">
                                <div class="risk-metric__label">{{ t('ANL001_30') }}</div>
                                <div class="risk-metric__value">{{ risk?.infoRatio ?? '-' }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Rebalance Tab -->
                    <div class="tab-content" :class="{ active: currentTab === 'rebalance' }" role="tabpanel" id="tab-rebalance">
                        <div style="text-align:center;padding:40px;">
                            <p class="text-muted">{{ t('ANL001_40') }}</p>
                            <p class="text-muted" style="margin-top:8px;">{{ t('ANL001_53') }}</p>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Toast -->
            <div v-if="showToast" class="toast" :class="'toast--' + toastType" role="status" aria-live="polite">
                {{ toastMessage }}
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    screenState,
    currentTab,
    currentPeriod,
    selectedPortfolio,
    holdings,
    allocations,
    risk,
    toastMessage,
    toastType,
    showToast,
    alphaClass,
    totalReturnClass,
    ytdClass,
    alphaValue,
    betaValue,
    totalReturnValue,
    ytdValue,
    PORTFOLIOS as portfolios,
    periods,
    periodLabels,
    fmtMoney,
    switchTab,
    changePeriod,
    selectPortfolio,
    onRefresh,
    onExport,
    onRebalance,
    loadData,
} from './anl001.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./anl001.style.css"></style>
