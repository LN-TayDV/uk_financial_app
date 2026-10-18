<template>
    <screen-template>
        <div class="hom001">
            <!-- Toast Container -->
            <div v-if="showToast" :class="['toast', `toast--${toastType}`]" class="toast-container" @click="dismissToast">
                <span>{{ toastMessage }}</span>
            </div>

            <!-- Z-CMD: Top Command Zone -->
            <header class="hom001__header" role="banner">
                <div class="hom001__header-left">
                    <span class="hom001__company">{{ companyDisplay }}</span>
                    <span class="hom001__separator" aria-hidden="true">|</span>
                    <div class="hom001__period-selector">
                        <label for="period-select" class="sr-only">{{ t('HOM001_5') }}</label>
                        <select
                            id="period-select"
                            v-model="selectedPeriod"
                            @change="onPeriodChange"
                            class="hom001__select"
                            :disabled="screenState === 'LOADING'"
                        >
                            <option v-for="p in availablePeriods" :key="p.id" :value="p.id">
                                {{ p.label }}
                            </option>
                        </select>
                    </div>
                </div>
                <div class="hom001__header-center">
                    <span class="hom001__cert-badge" :class="['cert-badge--' + certification.status]">
                        {{ t('HOM001_85') }} {{ certification.certDate ? `(${certification.certDate})` : '' }}
                    </span>
                </div>
                <div class="hom001__header-right">
                    <button
                        class="hom001__btn hom001__btn--ghost"
                        type="button"
                        @click="openUserMenu"
                        aria-label="{{ t('HOM001_7') }}"
                    >
                        <span class="hom001__user-avatar">{{ userInitials }}</span>
                        <span class="hom001__user-name">{{ t('HOM001_6') }}</span>
                        <svg aria-hidden="true" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M6 9l6 6 6-6"/>
                        </svg>
                    </button>
                </div>
            </header>

            <!-- Z-SUB: Sub Command Zone -->
            <section class="hom001__sub" aria-live="polite">
                <!-- Primary CTA Banner -->
                <div v-if="cashShortfall" class="hom001__cta-banner" role="alert">
                    <div class="hom001__cta-content">
                        <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                        </svg>
                        <div class="hom001__cta-text">
                            <strong>{{ t('HOM001_10') }} {{ t('HOM001_11') }} {{ cashShortfall.breachDate }} — {{ t('HOM001_12') }} {{ cashShortfall.shortfallAmount }} {{ t('HOM001_13') }} {{ t('HOM001_14') }}</strong>
                        </div>
                    </div>
                    <button
                        class="hom001__btn hom001__btn--primary hom001__cta-btn"
                        type="button"
                        @click="navigateToCf002"
                        :disabled="screenState === 'LOADING'"
                    >
                        {{ t('HOM001_15') }} {{ cashShortfall.breachDate }}
                    </button>
                </div>

                <!-- KPI Strip (6 cards) -->
                <div class="hom001__kpi-strip" role="region" aria-label="{{ t('HOM001_18') }}">
                    <article
                        v-for="kpi in kpiCards"
                        :key="kpi.id"
                        :class="['hom001__kpi-card', `hom001__kpi-card--${kpi.variant}`]"
                    >
                        <div class="hom001__kpi-content">
                            <p class="hom001__kpi-label">{{ t(kpi.labelKey) }}</p>
                            <p :class="['hom001__kpi-value', kpi.valueClass || '']">{{ kpi.value }}</p>
                            <p v-if="kpi.detailKey" class="hom001__kpi-detail">{{ t(kpi.detailKey) }}</p>
                            <p v-if="kpi.footerKey" class="hom001__kpi-trend">{{ t(kpi.footerKey) }}</p>
                        </div>
                        <div class="hom001__kpi-icon" :class="kpi.iconClass">
                            <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                <path :d="kpi.iconPath"/>
                            </svg>
                        </div>
                    </article>
                </div>
            </section>

            <!-- Z-WORK: Main Work Zone -->
            <main class="hom001__work" role="main">
                <!-- LEFT PANE: Mini 12M Table + Cash Trend Chart -->
                <div class="hom001__work-left">
                    <!-- Mini 12M Table -->
                    <section class="hom001__mini-table-section" aria-labelledby="mini-table-title">
                        <h2 id="mini-table-title" class="sr-only">{{ t('HOM001_45') }}</h2>
                        <div v-if="screenState === 'LOADING'" class="hom001__skeleton hom001__skeleton--table">
                            <div class="skeleton-header"></div>
                            <div v-for="i in 5" :key="i" class="skeleton-row"></div>
                        </div>
                        <div v-else-if="screenState === 'ERROR'" class="hom001__error-inline">
                            {{ t('HOM001_82') }}
                            <button class="hom001__btn hom001__btn--ghost hom001__btn--sm" @click="loadData">{{ t('HOM001_83') }}</button>
                        </div>
                        <div v-else class="hom001__table-wrap">
                            <table class="hom001__table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('HOM001_47') }}</th>
                                        <th scope="col">{{ t('HOM001_48') }}</th>
                                        <th scope="col">{{ t('HOM001_49') }}</th>
                                        <th scope="col">{{ t('HOM001_50') }}</th>
                                        <th scope="col" class="cell-right">{{ t('HOM001_51') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="row in quarterlyMetrics"
                                        :key="row.period"
                                        :class="['hom001__table-row', { 'hom001__table-row--current': row.isCurrent }]"
                                    >
                                        <td>
                                            <span v-if="row.isForecast" class="hom001__forecast-badge">{{ t('HOM001_52') }}</span>
                                            {{ row.period }}
                                        </td>
                                        <td class="cell-right">{{ row.roePercentage.toFixed(1) }}%</td>
                                        <td class="cell-right">{{ row.dsoDays }}</td>
                                        <td class="cell-right">{{ row.cccDays }}</td>
                                        <td class="cell-right">{{ formatCashAmount(row.cashAmount) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <!-- Cash Trend Chart -->
                    <section class="hom001__chart-section" aria-labelledby="chart-title">
                        <h2 id="chart-title" class="sr-only">{{ t('HOM001_54') }}</h2>
                        <div v-if="screenState === 'LOADING'" class="hom001__skeleton hom001__skeleton--chart"></div>
                        <div v-else class="hom001__chart-container">
                            <!-- SVG Chart placeholder - in production use ECharts/Chart.js -->
                            <div class="hom001__chart-placeholder">
                                <svg class="hom001__chart-svg" viewBox="0 0 400 200" aria-label="{{ t('HOM001_59') }}">
                                    <!-- Grid lines -->
                                    <g stroke="var(--border)" stroke-width="0.5">
                                        <line v-for="i in 5" :key="i" :x1="0" :y1="i * 40" :x2="400" :y2="i * 40"/>
                                        <line v-for="i in 8" :key="'v'+i" :x1="i * 50" :y1="0" :x2="i * 50" :y2="200"/>
                                    </g>
                                    <!-- Benchmark line (dashed) -->
                                    <polyline
                                        fill="none"
                                        stroke="var(--text-muted)"
                                        stroke-width="1.5"
                                        stroke-dasharray="6,4"
                                        :points="benchmarkPoints"
                                    />
                                    <!-- Portfolio line (solid) -->
                                    <polyline
                                        fill="none"
                                        stroke="var(--primary)"
                                        stroke-width="2.5"
                                        :points="portfolioPoints"
                                    />
                                    <!-- Breach marker -->
                                    <line v-if="cashShortfall" x1="160" y1="0" x2="160" y2="200" stroke="var(--danger)" stroke-width="1" stroke-dasharray="4,4"/>
                                </svg>
                                <div class="hom001__chart-legend">
                                    <span class="legend-item">
                                        <span class="legend-color" style="background: var(--primary)"></span>
                                        {{ t('HOM001_55') }}
                                    </span>
                                    <span class="legend-item">
                                        <span class="legend-color" style="background: var(--text-muted)"></span>
                                        {{ t('HOM001_56') }}
                                    </span>
                                    <span v-if="cashShortfall" class="legend-item legend-breach">
                                        <span class="legend-color" style="background: var(--danger)"></span>
                                        {{ t('HOM001_58') }}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </section>
                </div>

                <!-- RIGHT PANE: Decision Alerts (PRIMARY) -->
                <aside class="hom001__work-right" aria-labelledby="alerts-title">
                    <h2 id="alerts-title" class="hom001__section-title">{{ t('HOM001_61') }}</h2>
                    <div v-if="screenState === 'LOADING'" class="hom001__skeleton hom001__skeleton--alerts">
                        <div v-for="i in 3" :key="i" class="skeleton-alert"></div>
                    </div>
                    <div v-else-if="screenState === 'ERROR'" class="hom001__error-inline">
                        {{ t('HOM001_82') }}
                        <button class="hom001__btn hom001__btn--ghost hom001__btn--sm" @click="loadData">{{ t('HOM001_83') }}</button>
                    </div>
                    <div v-else-if="alerts.length === 0" class="hom001__empty-alerts">
                        <svg aria-hidden="true" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M9 12l2 2 4-4M7 8h14M7 16h14"/>
                        </svg>
                        <p>{{ t('HOM001_67') }}</p>
                        <p class="hom001__empty-sub">{{ t('HOM001_68') }}</p>
                    </div>
                    <div v-else class="hom001__alerts-list">
                        <article
                            v-for="alert in alerts"
                            :key="alert.id"
                            :class="['hom001__alert', `hom001__alert--${alert.severity}`]"
                        >
                            <div class="hom001__alert-icon" :class="`hom001__alert-icon--${alert.severity}`">
                                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                                    <path v-if="alert.severity === 'critical'" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    <path v-else-if="alert.severity === 'warn'" d="M12 9v2m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"/>
                                    <path v-else d="M9 12l2 2 4-4M7 8h14M7 16h14"/>
                                </svg>
                            </div>
                            <div class="hom001__alert-content">
                                <p class="hom001__alert-title">{{ t(alert.titleKey) }}</p>
                                <p class="hom001__alert-message">{{ t(alert.messageKey) }}</p>
                                <p v-if="alert.sourceKey" class="hom001__alert-source">{{ t(alert.sourceKey) }}</p>
                            </div>
                            <button
                                v-if="alert.actionKey"
                                class="hom001__btn hom001__btn--primary hom001__btn--sm hom001__alert-action"
                                type="button"
                                @click="navigateTo(alert.targetScreen)"
                                :disabled="screenState === 'LOADING'"
                            >
                                {{ t(alert.actionKey) }}
                            </button>
                        </article>
                    </div>
                </aside>
            </main>

            <!-- Z-AUX: Auxiliary Zone -->
            <footer class="hom001__aux" role="navigation" aria-label="{{ t('HOM001_71') }}">
                <div class="hom001__shortcuts">
                    <button
                        v-for="shortcut in shortcuts"
                        :key="shortcut.id"
                        class="hom001__shortcut"
                        type="button"
                        @click="navigateTo(shortcut.targetScreen)"
                        :disabled="screenState === 'LOADING'"
                    >
                        <span class="hom001__shortcut-icon">{{ shortcut.icon }}</span>
                        <span class="hom001__shortcut-label">{{ t(shortcut.labelKey) }}</span>
                    </button>
                </div>
            </footer>

            <!-- User Menu Dropdown -->
            <div v-if="showUserMenu" class="hom001__user-menu-overlay" @click.self="closeUserMenu">
                <div class="hom001__user-menu">
                    <div class="hom001__user-menu-header">
                        <span class="hom001__user-avatar">{{ userInitials }}</span>
                        <div>
                            <p class="hom001__user-menu-name">{{ t('HOM001_6') }}</p>
                            <p class="hom001__user-menu-role">CFO</p>
                        </div>
                    </div>
                    <div class="hom001__user-menu-divider"></div>
                    <button class="hom001__user-menu-item" type="button">{{ t('HOM001_105') }}</button>
                    <button class="hom001__user-menu-item" type="button">{{ t('HOM001_106') }}</button>
                    <button class="hom001__user-menu-item" type="button">{{ t('HOM001_107') }}</button>
                    <div class="hom001__user-menu-divider"></div>
                    <button class="hom001__user-menu-item hom001__user-menu-item--danger" type="button">{{ t('HOM001_108') }}</button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {onMounted, ref, computed, watch} from 'vue'
import {useRouter} from 'vue-router'
import {
    t,
    screenState,
    selectedPeriod,
    availablePeriods,
    companyDisplay,
    certification,
    cashShortfall,
    kpiCards,
    quarterlyMetrics,
    alerts,
    shortcuts,
    loadData,
    onPeriodChange,
    navigateTo,
    navigateToCf002,
    formatCashAmount,
    portfolioPoints,
    benchmarkPoints,
    userInitials,
    showUserMenu,
    openUserMenu,
    closeUserMenu,
    showToast,
    toastMessage,
    toastType,
    dismissToast
} from './hom001.vm'

const router = useRouter()

onMounted(() => {
    loadData()
})

// Expose for potential parent access
defineExpose({
    screenState,
    selectedPeriod,
    loadData,
    navigateTo
})
</script>

<style scoped src="./hom001.style.css"></style>