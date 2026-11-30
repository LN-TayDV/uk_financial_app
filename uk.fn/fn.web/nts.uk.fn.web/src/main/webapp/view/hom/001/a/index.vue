<script lang="ts" setup>
/**
 * HOM 001 — A: Trung tâm Ra quyết định Tài chính
 * Template only — mọi logic/binding nằm ở `./hom001a.a.vm.ts`.
 */
import {onMounted, onUnmounted} from 'vue';

import {getModel} from '@common/screen';
import {t} from './hom001a.a.vm';

const vm = getModel('HOM001_A');

vm.setupView();

function kpiColor(status: string): string {
    return {
        ok: 'var(--uk-app-success, #16a34a)',
        warn: 'var(--uk-app-warning, #d97706)',
        danger: 'var(--uk-app-danger, #dc2626)',
        neutral: 'var(--uk-app-text-muted, #64748b)',
    }[status] ?? 'var(--uk-app-text-muted, #64748b)';
}

function alertIcon(severity: string): string {
    return {
        CRITICAL: '🔴',
        WARNING: '🟠',
        INFO: '🔵',
    }[severity] ?? '⚪';
}

function onRetry() {
    void vm.retry();
}

function onNavigate(screenId: string) {
    void vm.navigateTo(screenId);
}

onMounted(() => {
    document.addEventListener('keydown', onKeyDown);
});

onUnmounted(() => {
    document.removeEventListener('keydown', onKeyDown);
});

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op on hub
    }
}
</script>

<template>
    <app-page-layout
        :title="t('HOM001A_1')"
        subtitle="Tổng hợp tín hiệu quyết định then chốt và điều hướng màn hình chuyên sâu"
        align="start"
    >
        <!-- Error / loading -->
        <div v-if="vm.state === 'ERROR'" class="hom-error">
            <div class="error-icon">!</div>
            <div class="error-message">{{ vm.errorMessage }}</div>
            <NtsButton variant="transparent" @click="onRetry">{{ t('HOM001A_28') }}</NtsButton>
        </div>

        <div v-if="vm.state === 'LOADING'" class="hom-loading">
            <div class="spinner"></div>
            <span>{{ t('HOM001A_26') }}</span>
        </div>

        <!-- Dashboard content -->
        <div v-if="vm.state === 'LOADED'" class="hom-dashboard">
            <!-- Company + period strip -->
            <div class="hom-strip">
                <div class="hom-company">
                    <div class="hom-company-name">{{ vm.company?.name }}</div>
                    <div class="hom-company-ind">{{ vm.company?.industry }})</div>
                </div>
                <div class="hom-period">
                    <div class="hom-period-label">{{ t('HOM001A_3') }}</div>
                    <div class="hom-period-value">{{ vm.currentPeriod?.label }}</div>
                    <div class="hom-cert">
                        <span class="cert-dot" :class="{ certified: vm.certification?.status === 'certified' }"></span>
                        {{ vm.certification?.label }}
                    </div>
                </div>
            </div>

            <!-- KPI strip -->
            <div class="hom-section">
                <div class="hom-section-title">{{ t('HOM001A_7') }}</div>
                <div class="hom-kpi-grid">
                    <div
                        v-for="kpi in vm.kpis"
                        :key="kpi.id"
                        class="hom-kpi-card"
                    >
                        <div class="hom-kpi-label">{{ kpi.label }}</div>
                        <div class="hom-kpi-value">{{ kpi.value }}</div>
                        <div class="hom-kpi-detail">{{ kpi.detail }}</div>
                        <div
                            class="hom-kpi-status"
                            :style="{ color: kpiColor(kpi.status) }"
                        >
                            {{ kpi.status }}
                        </div>
                        <div class="hom-kpi-tooltip">{{ kpi.tooltip }}</div>
                    </div>
                </div>
            </div>

            <!-- Cash position + shortfall -->
            <div class="hom-section">
                <div class="hom-section-title">{{ t('HOM001A_5') }}</div>
                <div class="hom-cash-row">
                    <div class="hom-cash-card">
                        <div class="hom-cash-label">{{ t('HOM001A_12') }}</div>
                        <div class="hom-cash-value">{{ vm.cashPosition?.liquidityAmount }} tỷ</div>
                        <div class="hom-cash-threshold">
                            {{ t('HOM001A_13') }}: {{ vm.cashPosition?.safetyThreshold }} tỷ
                        </div>
                        <div
                            class="hom-cash-safe"
                            :class="{ safe: vm.isCashSafe }"
                        >
                            {{ vm.isCashSafe ? t('HOM001A_14') : t('HOM001A_15') }}
                        </div>
                    </div>
                    <div
                        v-if="vm.cashShortfall"
                        class="hom-shortfall-card"
                    >
                        <div class="hom-shortfall-label">{{ t('HOM001A_6') }}</div>
                        <div class="hom-shortfall-value">{{ vm.cashShortfall.shortfallAmount }} tỷ</div>
                        <div class="hom-shortfall-meta">
                            {{ t('HOM001A_17') }}: {{ vm.cashShortfall.breachDate }} ·
                            {{ t('HOM001A_18') }}: {{ vm.cashShortfall.scenario }} ·
                            {{ t('HOM001A_19') }}: {{ vm.cashShortfall.cfLocked }}
                        </div>
                        <NtsButton variant="danger" @click="onNavigate(vm.cashShortfall.targetScreenId ?? 'cf-02')">
                            {{ t('HOM001A_31') }}
                        </NtsButton>
                    </div>
                </div>
            </div>

            <!-- Alerts -->
            <div class="hom-section">
                <div class="hom-section-title">{{ t('HOM001A_10') }}</div>
                <div class="hom-alerts">
                    <div
                        v-for="alert in vm.alerts"
                        :key="alert.alertId"
                        class="hom-alert"
                    >
                        <span class="hom-alert-icon">{{ alertIcon(alert.severity) }}</span>
                        <div class="hom-alert-body">
                            <div class="hom-alert-title">{{ alert.title }}</div>
                            <div class="hom-alert-detail">{{ alert.detail }}</div>
                        </div>
                        <NtsButton variant="transparent" @click="onNavigate(alert.targetScreenId)">
                            {{ t('HOM001A_32') }}
                        </NtsButton>
                    </div>
                </div>
            </div>

            <!-- Shortcuts -->
            <div class="hom-section">
                <div class="hom-section-title">{{ t('HOM001A_11') }}</div>
                <div class="hom-shortcuts">
                    <NtsButton
                        v-for="sc in vm.shortcuts"
                        :key="sc.shortcutId"
                        variant="primary"
                        @click="onNavigate(sc.targetScreenId)"
                    >
                        {{ sc.label }}
                    </NtsButton>
                </div>
            </div>
        </div>
    </app-page-layout>
</template>
