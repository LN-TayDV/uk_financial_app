<script lang="ts" setup>
/**
 * SEC 002 — A: Chi tiết chứng khoán
 * Template only — mọi logic/binding nằm ở `./sec002.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './sec002.a.vm';

const vm = getModel('SEC002_A');

function handleTabChange(tab: 'chart' | 'stats') {
    void vm.onTabChange(tab);
}

function handleRetry() {
    void vm.retry();
}

function handleGoBack() {
    void vm.goBack();
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op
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
    <app-page-layout :max-width="1400" align="center" class="sec002-a-page">
        <div class="sec002-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <nts-button
                        :text="t('SEC002_22')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleGoBack"
                    />
                    <h1 class="screen-title">{{ vm.maCK || t('SEC002_1') }}</h1>
                    <p class="screen-subtitle">{{ vm.tenCK }} — {{ vm.sanGD }}</p>
                </div>
            </header>

            <!-- Z-SUB: Security Header + Key Metrics -->
            <section class="z-sub sec002-header-metrics" role="region" aria-label="Thông tin chứng khoán">
                <div class="sec002-security-info">
                    <div class="sec002-info-row">
                        <span class="sec002-info-label">{{ t('SEC002_3') }}</span>
                        <span class="sec002-info-value">{{ vm.maCK }}</span>
                    </div>
                    <div class="sec002-info-row">
                        <span class="sec002-info-label">{{ t('SEC002_4') }}</span>
                        <span class="sec002-info-value">{{ vm.tenCK }}</span>
                    </div>
                    <div class="sec002-info-row">
                        <span class="sec002-info-label">{{ t('SEC002_5') }}</span>
                        <span class="sec002-info-value">{{ vm.sanGD }}</span>
                    </div>
                    <div class="sec002-info-row">
                        <span class="sec002-info-label">{{ t('SEC002_6') }}</span>
                        <span class="sec002-info-value">{{ vm.loaiCK }}</span>
                    </div>
                </div>

                <div class="sec002-metrics-grid">
                    <div class="sec002-metric-card">
                        <div class="sec002-metric__label">{{ t('SEC002_7') }}</div>
                        <div class="sec002-metric__value">{{ vm.formatCurrency(vm.giaHienTai) }} {{ t('SEC002_27') }}</div>
                    </div>
                    <div class="sec002-metric-card">
                        <div class="sec002-metric__label">{{ t('SEC002_8') }}</div>
                        <div class="sec002-metric__value">{{ vm.formatCurrency(vm.thamChieu) }} {{ t('SEC002_27') }}</div>
                    </div>
                    <div class="sec002-metric-card">
                        <div class="sec002-metric__label">{{ t('SEC002_9') }}</div>
                        <div class="sec002-metric__value">{{ vm.formatCurrency(vm.plafond) }} {{ t('SEC002_27') }}</div>
                    </div>
                    <div class="sec002-metric-card">
                        <div class="sec002-metric__label">{{ t('SEC002_12') }}</div>
                        <div class="sec002-metric__value">{{ vm.formatLarge(vm.vonHoa) }}</div>
                    </div>
                </div>
            </section>

            <!-- Z-WORK: Tabs + Content -->
            <section class="z-work sec002-work" role="region" aria-label="Chi tiết chứng khoán">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="sec002-state sec002-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="sec002-state__title">{{ t('SEC002_23') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="sec002-state sec002-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="sec002-state__title">{{ t('SEC002_25') }}</div>
                    <div class="sec002-state__message">{{ vm.errorMessage }}</div>
                    <div class="sec002-state__actions">
                        <nts-button
                            :text="t('SEC002_26')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="sec002-state sec002-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="sec002-state__title">{{ t('SEC002_24') }}</div>
                </div>

                <!-- LOADED: Tabs -->
                <div v-else class="sec002-tabs-wrap">
                    <div class="sec002-tabs">
                        <nts-button
                            :text="t('SEC002_20')"
                            variant="transparent"
                            size="small"
                            type="button"
                            :class="{'sec002-tab--active': vm.activeTab === 'chart'}"
                            @click="handleTabChange('chart')"
                        />
                        <nts-button
                            :text="t('SEC002_21')"
                            variant="transparent"
                            size="small"
                            type="button"
                            :class="{'sec002-tab--active': vm.activeTab === 'stats'}"
                            @click="handleTabChange('stats')"
                        />
                    </div>

                    <!-- Chart Tab -->
                    <div
                        v-if="vm.activeTab === 'chart'"
                        class="sec002-tab-panel sec002-tab-panel--chart"
                    >
                        <div class="sec002-chart-placeholder">
                            <div class="sec002-chart__title">Biểu đồ giá {{ vm.maCK }}</div>
                            <div class="sec002-chart__canvas"></div>
                        </div>
                    </div>

                    <!-- Stats Tab -->
                    <div
                        v-else-if="vm.activeTab === 'stats'"
                        class="sec002-tab-panel sec002-tab-panel--stats"
                    >
                        <table class="sec002-stats-table">
                            <thead>
                                <tr>
                                    <th>{{ t('SEC002_13') }}</th>
                                    <th>{{ t('SEC002_14') }}</th>
                                    <th>{{ t('SEC002_15') }}</th>
                                    <th>{{ t('SEC002_16') }}</th>
                                    <th>{{ t('SEC002_17') }}</th>
                                    <th>{{ t('SEC002_18') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{{ vm.peRatio !== null ? vm.peRatio.toFixed(2) : '—' }}</td>
                                    <td>{{ vm.pbRatio !== null ? vm.pbRatio.toFixed(2) : '—' }}</td>
                                    <td>{{ vm.eps !== null ? vm.formatCurrency(vm.eps) : '—' }} {{ t('SEC002_27') }}</td>
                                    <td>{{ vm.beta !== null ? vm.beta.toFixed(2) : '—' }}</td>
                                    <td>{{ vm.formatCurrency(vm.week52High) }} {{ t('SEC002_27') }}</td>
                                    <td>{{ vm.formatCurrency(vm.week52Low) }} {{ t('SEC002_27') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="sec002-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'sec002-toast--error': toast.isError}"
                    class="sec002-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./sec002.a.style.css"></style>