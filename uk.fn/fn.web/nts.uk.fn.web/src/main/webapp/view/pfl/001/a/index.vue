<script lang="ts" setup>
/**
 * PFL 001 — A: Danh sách danh mục đầu tư
 * Template only — mọi logic/binding nằm ở `./pfl001.a.vm.ts`.
 */
import {onMounted, onUnmounted} from 'vue';

import {t} from './pfl001.a.vm';

const vm = getModel('PFL001_A');

function handleCreatePortfolio() {
    vm.showToast(t('PFL001_8'), false);
}

function handleViewDetail(portfolioId: string) {
    vm.showToast(t('PFL001_9'), false);
}

function handleRetry() {
    vm.retry();
}

// ESC to close
function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op for dashboard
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
    <app-page-layout :max-width="1400" align="center" class="pfl001-a-page">
        <div class="pfl001-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('PFL001_2') }}</h1>
                    <p class="screen-subtitle">{{ t('PFL001_1') }}</p>
                </div>
            </header>

            <!-- Z-CMD: Command Bar — Actions -->
            <div class="pfl001-command-bar" role="toolbar" aria-label="Điều khiển danh mục">
                <nts-button
                    :text="t('PFL001_8')"
                    variant="primary"
                    type="button"
                    @click="handleCreatePortfolio"
                />
            </div>

            <!-- Z-SUB: KPI Strip -->
            <section class="z-sub pfl001-kpi-strip" role="region" aria-label="Chỉ số danh mục">
                <div class="pfl001-kpi-card">
                    <div class="pfl001-kpi__label">{{ t('PFL001_3') }}</div>
                    <div class="pfl001-kpi__value">{{ vm.kpis?.totalNav ? vm.formatCurrency(vm.kpis.totalNav) : '0' }} {{ t('PFL001_25') }}</div>
                    <div class="pfl001-kpi__delta">{{ vm.formatPct(vm.kpis?.dayChangePct ?? 0) }}</div>
                </div>
                <div class="pfl001-kpi-card">
                    <div class="pfl001-kpi__label">{{ t('PFL001_4') }}</div>
                    <div class="pfl001-kpi__value">{{ vm.kpis?.totalUnrealizedPnL ? vm.formatCurrency(vm.kpis.totalUnrealizedPnL) : '0' }} {{ t('PFL001_25') }}</div>
                    <div class="pfl001-kpi__delta" :class="vm.getPnLClass(vm.kpis?.totalUnrealizedPnL ?? 0)">{{ vm.formatPct(vm.kpis?.totalUnrealizedPnL ?? 0) }}</div>
                </div>
                <div class="pfl001-kpi-card">
                    <div class="pfl001-kpi__label">{{ t('PFL001_5') }}</div>
                    <div class="pfl001-kpi__value">{{ vm.kpis?.totalRealizedPnL ? vm.formatCurrency(vm.kpis.totalRealizedPnL) : '0' }} {{ t('PFL001_25') }}</div>
                    <div class="pfl001-kpi__delta">{{ vm.formatPct(vm.kpis?.totalRealizedPnL ?? 0) }}</div>
                </div>
                <div class="pfl001-kpi-card">
                    <div class="pfl001-kpi__label">{{ t('PFL001_6') }}</div>
                    <div class="pfl001-kpi__value">{{ vm.kpis?.portfolioCount ?? 0 }}</div>
                    <div class="pfl001-kpi__delta">danh mục</div>
                </div>
                <div class="pfl001-kpi-card">
                    <div class="pfl001-kpi__label">{{ t('PFL001_7') }}</div>
                    <div class="pfl001-kpi__value">{{ vm.kpis?.pendingOrderCount ?? 0 }}</div>
                    <div class="pfl001-kpi__delta">lệnh</div>
                </div>
            </section>

            <!-- Z-WORK: Portfolio List -->
            <section class="z-work pfl001-work" role="region" aria-label="Danh sách danh mục">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="pfl001-state pfl001-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="pfl001-state__title">{{ t('PFL001_21') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="pfl001-state pfl001-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="pfl001-state__title">{{ t('PFL001_23') }}</div>
                    <div class="pfl001-state__message">{{ vm.errorMessage }}</div>
                    <div class="pfl001-state__actions">
                        <nts-button
                            :text="t('PFL001_24')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="pfl001-state pfl001-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="pfl001-state__title">{{ t('PFL001_22') }}</div>
                    <div class="pfl001-state__hint">{{ t('PFL001_19') }}</div>
                    <div class="pfl001-state__actions">
                        <nts-button
                            :text="t('PFL001_20')"
                            variant="primary"
                            type="button"
                            @click="handleCreatePortfolio"
                        />
                    </div>
                </div>

                <!-- PORTFOLIO TABLE -->
                <div v-else class="pfl001-table-wrap">
                    <div class="pfl001-table-header">
                        <h2 class="pfl001-table__title">{{ t('PFL001_10') }}</h2>
                    </div>
                    <table class="pfl001-data-table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('PFL001_11') }}</th>
                                <th scope="col">{{ t('PFL001_12') }}</th>
                                <th scope="col">{{ t('PFL001_13') }}</th>
                                <th scope="col">{{ t('PFL001_14') }}</th>
                                <th scope="col">{{ t('PFL001_15') }}</th>
                                <th scope="col">{{ t('PFL001_16') }}</th>
                                <th scope="col">{{ t('PFL001_17') }}</th>
                                <th scope="col">{{ t('PFL001_18') }}</th>
                                <th scope="col"></th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="portfolio in vm.portfolios"
                                :key="portfolio.portfolioId"
                                :data-id="portfolio.portfolioId"
                                @click="handleViewDetail(portfolio.portfolioId)"
                            >
                                <td>{{ portfolio.portfolioId }}</td>
                                <td>{{ portfolio.tenDanhMuc }}</td>
                                <td>{{ vm.formatCurrency(portfolio.currentValue) }} {{ t('PFL001_25') }}</td>
                                <td :class="vm.getPnLClass(portfolio.unrealizedPnL)">{{ vm.formatCurrency(portfolio.unrealizedPnL) }} {{ t('PFL001_25') }}</td>
                                <td>{{ vm.formatPct(portfolio.totalReturnPct) }}</td>
                                <td>{{ portfolio.positionCount }}</td>
                                <td>{{ portfolio.pendingOrderCount }}</td>
                                <td>{{ portfolio.updatedAt }}</td>
                                <td class="pfl001-cell-actions">
                                    <nts-button
                                        :text="t('PFL001_9')"
                                        variant="transparent"
                                        size="small"
                                        type="button"
                                        @click="handleViewDetail(portfolio.portfolioId)"
                                    />
                                </td>
                            </tr>
                            <tr v-if="vm.portfolios.length === 0">
                                <td colspan="9">{{ t('PFL001_19') }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="pfl001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'pfl001-toast--error': toast.isError}"
                    class="pfl001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./pfl001.a.style.css"></style>