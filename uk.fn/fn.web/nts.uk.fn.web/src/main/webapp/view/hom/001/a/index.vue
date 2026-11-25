<script lang="ts" setup>
/**
 * HOM 001 — A: Trung tâm Ra quyết định Tài chính
 * Template only — mọi logic/binding nằm ở `./hom001.a.vm.ts`.
 */
import {onMounted, onUnmounted} from 'vue';

import {
    t,
    formatTemplate,
    type HomeDecisionCenterVM,
    type DecisionAlertVM,
    type FinancialKPIStripVM,
    type QuarterlyMetricVM,
    type CashTrendPoint,
    type NavigationShortcutVM,
} from './hom001.a.vm';

const vm = getModel('HOM001_A');

function onPeriodChange(periodId: string) {
    vm.changePeriod(periodId);
}

function handlePrimaryCta() {
    const shortfall = vm.cashShortfall;
    if (!shortfall) return;
    vm.navigateToTarget(shortfall.cfLocked ? 'CF002_A' : 'CF002_A');
}

function handleKpiCard(kpi: FinancialKPIStripVM) {
    const targetMap: Record<string, string> = {
        'kpi-cash': 'CF001_A',
        'kpi-ar-overdue': 'APAR001_A',
        'kpi-ap-7d': 'CF001_A',
        'kpi-current-ratio': 'CFO001_A',
        'kpi-ccc': 'CFO001_A',
        'kpi-headroom': 'CFO002_A',
    };
    vm.navigateToTarget(targetMap[kpi.id] ?? 'CFO001_A');
}

function handleAlert(alert: DecisionAlertVM) {
    vm.navigateToTarget(alert.targetScreen);
}

function handleShortcut(shortcut: NavigationShortcutVM) {
    vm.navigateToTarget(shortcut.targetScreen);
}

function handleRetry() {
    vm.retry();
}

// ESC to close toasts
function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op for dashboard (no modals)
    }
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});
</script>

<template>
    <app-page-layout :max-width="1400" align="center" class="hom001-a-page">
        <div class="hom001-container">
            <!-- Z-CMD: Header zone — Company · Period · Cert · User -->
            <header class="z-cmd" aria-label="Điều khiển">
                <div class="z-cmd__company">
                    <span class="z-cmd__label">{{ t('HOM001A_2') }}</span>
                    <span class="z-cmd__value">{{ vm.company?.displayName ?? t('HOM001A_16') }}</span>
                </div>
                <div class="z-cmd__period">
                    <label class="z-cmd__label">{{ t('HOM001A_38') }}</label>
                    <select
                        v-model="vm.selectedPeriodId"
                        class="z-cmd__select"
                        @change="onPeriodChange(vm.selectedPeriodId)"
                    >
                        <option
                            v-for="p in vm.availablePeriods"
                            :key="p"
                            :value="p"
                        >
                            {{ p }}
                        </option>
                    </select>
                </div>
                <div class="z-cmd__cert">
                    <span
                        :class="['z-cmd__badge', { 'z-cmd__badge--certified': vm.isPeriodCertified }]"
                    >
                        {{ vm.certification?.label ?? t('HOM001A_93') }}
                    </span>
                </div>
                <div class="z-cmd__user">
                    <span class="z-cmd__label">{{ t('HOM001A_60') }}</span>
                    <nts-button :text="t('HOM001A_71')" variant="transparent" type="button" />
                </div>
            </header>

            <!-- Z-SUB: Primary CTA banner + KPI strip -->
            <section class="z-sub">
                <!-- PRIMARY CTA Banner -->
                <div
                    v-if="vm.showPrimaryCta"
                    class="z-sub__cta-banner z-sub__cta-banner--critical"
                    role="alert"
                >
                    <div class="z-sub__cta__icon">⚠</div>
                    <div class="z-sub__cta__body">
                        <div class="z-sub__cta__title">{{ t('HOM001A_62') }}</div>
                        <div class="z-sub__cta__detail">
                            {{ t('HOM001A_63') }}
                        </div>
                    </div>
                    <nts-button
                        :text="t('HOM001A_11')"
                        variant="primary"
                        type="button"
                        @click="handlePrimaryCta"
                    />
                </div>

                <!-- KPI Strip (6 cards) -->
                <div class="z-sub__kpi-strip" role="region" aria-label="Chỉ số tài chính">
                    <div
                        v-for="kpi in vm.kpis"
                        :key="kpi.id"
                        class="z-sub__kpi-card"
                        :class="`z-sub__kpi-card--${kpi.status}`"
                        @click="handleKpiCard(kpi)"
                    >
                        <div class="z-sub__kpi__label">{{ kpi.label }}</div>
                        <div class="z-sub__kpi__value">{{ kpi.value }}</div>
                        <div class="z-sub__kpi__detail">{{ kpi.detail }}</div>
                        <div class="z-sub__kpi__sparkline">
                            <span
                                v-for="(pt, i) in kpi.trend"
                                :key="i"
                                class="z-sub__kpi__sparkline__point"
                                :style="{height: ((pt / Math.max(...kpi.trend)) * 100) + '%'}"
                            ></span>
                        </div>
                        <span
                            class="z-sub__kpi__badge"
                            :class="`z-sub__kpi__badge--${kpi.status}`"
                        >
                            {{ t(kpi.status === 'ok' ? 'HOM001A_40' : kpi.status === 'warn' ? 'HOM001A_41' : 'HOM001A_42') }}
                        </span>
                    </div>
                </div>
            </section>

            <!-- Z-WORK: Mini 12M table + Cash trend chart (LEFT) + Decision alerts (RIGHT) -->
            <section class="z-work">
                <div class="z-work__left">
                    <!-- Mini 12M Table -->
                    <div class="z-work__panel z-work__panel--table">
                        <h3 class="z-work__panel__title">{{ t('HOM001A_44') }}</h3>
                        <div class="z-work__panel__subtitle">{{ t('HOM001A_45') }}</div>

                        <div v-if="vm.screenState === 'LOADING'" class="z-work__skeleton">
                            <div v-for="i in 4" :key="i" class="z-work__skeleton__row"></div>
                        </div>

                        <div v-else-if="vm.screenState === 'ERROR'" class="z-work__state z-work__state--error">
                            <div class="z-work__state__title">{{ t('HOM001A_82') }}</div>
                            <nts-button :text="t('HOM001A_83')" variant="primary" type="button" @click="handleRetry" />
                        </div>

                        <table v-else class="z-work__data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('HOM001A_46') }}</th>
                                    <th scope="col">{{ t('HOM001A_47') }}</th>
                                    <th scope="col">{{ t('HOM001A_48') }}</th>
                                    <th scope="col">{{ t('HOM001A_50') }}</th>
                                    <th scope="col">{{ t('HOM001A_51') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="m in vm.quarterlyMetrics"
                                    :key="m.period"
                                    :class="{'is-current': m.isCurrent}"
                                >
                                    <td>{{ m.period }} {{ m.isForecast ? '(' + t('HOM001A_52') + ')' : '' }}</td>
                                    <td>{{ m.roePercentage }}%</td>
                                    <td>{{ m.dsoDays }}</td>
                                    <td>{{ m.cccDays }}</td>
                                    <td>{{ m.cashAmount }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Cash Trend Chart -->
                    <div class="z-work__panel z-work__panel--chart">
                        <h3 class="z-work__panel__title">{{ t('HOM001A_54') }}</h3>
                        <div class="z-work__panel__caption">{{ t('HOM001A_57') }}</div>

                        <div
                            v-if="vm.screenState === 'LOADING'"
                            class="z-work__skeleton z-work__skeleton--chart"
                        ></div>

                        <div
                            v-else
                            class="z-work__chart-placeholder"
                            role="img"
                            :aria-label="t('HOM001A_59')"
                        >
                            <div class="z-work__chart__series">
                                <span class="z-work__chart__legend">━━ {{ t('HOM001A_55') }}</span>
                                <span class="z-work__chart__legend">— — {{ t('HOM001A_56') }}</span>
                            </div>
                            <div class="z-work__chart__points">
                                <span
                                    v-for="(pt, i) in vm.cashTrend?.portfolio ?? []"
                                    :key="i"
                                    class="z-work__chart__point"
                                    :title="pt.period + ': ' + pt.value + ' tỷ'"
                                ></span>
                            </div>
                            <div class="z-work__chart__breach" v-if="vm.cashShortfall">
                                <span class="z-work__chart__breach__label">{{ t('HOM001A_86') }}</span>
                            </div>
                        </div>
                    </div>
                </div>

                <div class="z-work__right">
                    <!-- Decision Alerts (PRIMARY anchor) -->
                    <div class="z-work__panel z-work__panel--alerts">
                        <h3 class="z-work__panel__title">{{ t('HOM001A_61') }}</h3>

                        <div v-if="vm.alerts.length === 0" class="z-work__state z-work__state--empty">
                            <div class="z-work__state__title">{{ t('HOM001A_80') }}</div>
                            <div class="z-work__state__hint">{{ t('HOM001A_81') }}</div>
                        </div>

                        <div v-else class="z-work__alert-list">
                            <div
                                v-for="alert in vm.alertsBySeverity"
                                :key="alert.id"
                                class="z-work__alert-item"
                                :class="`z-work__alert-item--${alert.severity}`"
                                @click="handleAlert(alert)"
                            >
                                <span class="z-work__alert__severity">{{ alert.severity }}</span>
                                <div class="z-work__alert__body">
                                    <div class="z-work__alert__title">{{ alert.title }}</div>
                                    <div class="z-work__alert__detail">{{ alert.detail }}</div>
                                </div>
                                <nts-button
                                    :text="alert.actionLabel"
                                    variant="primary"
                                    size="small"
                                    type="button"
                                    @click="handleAlert(alert)"
                                />
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Z-AUX: Shortcuts strip (7 deep-links) -->
            <section class="z-aux">
                <div class="z-aux__label">{{ t('HOM001A_73') }}</div>
                <div class="z-aux__strip" role="navigation" aria-label="Lối tắt nhanh">
                    <nts-button
                        v-for="shortcut in vm.shortcuts"
                        :key="shortcut.id"
                        :text="shortcut.label"
                        variant="transparent"
                        type="button"
                        @click="handleShortcut(shortcut)"
                    />
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="hom001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'hom001-toast--error': toast.isError}"
                    class="hom001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./hom001.a.style.css"></style>
