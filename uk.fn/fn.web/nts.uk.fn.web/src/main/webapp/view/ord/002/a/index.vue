<script lang="ts" setup>
/**
 * ORD 002 — A: Chi tiết lệnh
 * Template only — mọi logic/binding nằm ở `./ord002.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './ord002.a.vm';

const vm = getModel('ORD002_A');

function handleCancel() {
    void vm.cancel();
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
    <app-page-layout :max-width="1000" align="center" class="ord002-a-page">
        <div class="ord002-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <nts-button
                        :text="t('ORD002_32')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleGoBack"
                    />
                    <h1 class="screen-title">{{ vm.orderId || t('ORD002_1') }}</h1>
                    <p class="screen-subtitle">{{ vm.maCK }} — {{ vm.tenCK }}</p>
                </div>
            </header>

            <!-- Z-SUB: Order Header + Key Metrics -->
            <section class="z-sub ord002-header-metrics" role="region" aria-label="Thông tin chi tiết lệnh">
                <div class="ord002-order-info">
                    <div class="ord002-info-row">
                        <span class="ord002-info-label">{{ t('ORD002_3') }}</span>
                        <span class="ord002-info-value">{{ vm.orderId }}</span>
                    </div>
                    <div class="ord002-info-row">
                        <span class="ord002-info-label">{{ t('ORD002_4') }}</span>
                        <span class="ord002-info-value">{{ vm.maCK }}</span>
                    </div>
                    <div class="ord002-info-row">
                        <span class="ord002-info-label">{{ t('ORD002_5') }}</span>
                        <span class="ord002-info-value">{{ vm.tenCK }}</span>
                    </div>
                    <div class="ord002-info-row">
                        <span class="ord002-info-label">{{ t('ORD002_6') }}</span>
                        <span class="ord002-info-value">{{ vm.side === 'BUY' ? t('ORD002_21') : t('ORD002_22') }}</span>
                    </div>
                    <div class="ord002-info-row">
                        <span class="ord002-info-label">{{ t('ORD002_7') }}</span>
                        <span class="ord002-info-value">{{ vm.orderType === 'LIMIT' ? t('ORD002_23') : t('ORD002_24') }}</span>
                    </div>
                </div>

                <div class="ord002-metrics-grid">
                    <div class="ord002-metric-card">
                        <div class="ord002-metric__label">{{ t('ORD002_8') }}</div>
                        <div class="ord002-metric__value">{{ vm.quantity }}</div>
                    </div>
                    <div class="ord002-metric-card">
                        <div class="ord002-metric__label">{{ t('ORD002_9') }}</div>
                        <div class="ord002-metric__value">{{ vm.filledQuantity }}</div>
                    </div>
                    <div class="ord002-metric-card">
                        <div class="ord002-metric__label">{{ t('ORD002_10') }}</div>
                        <div class="ord002-metric__value">{{ vm.remainingQuantity }}</div>
                    </div>
                    <div class="ord002-metric-card">
                        <div class="ord002-metric__label">{{ t('ORD002_12') }}</div>
                        <div class="ord002-metric__value">{{ vm.formatCurrency(vm.totalValue) }} {{ t('ORD002_30') }}</div>
                    </div>
                    <div class="ord002-metric-card ord002-metric-card--status">
                        <div class="ord002-metric__label">{{ t('ORD002_13') }}</div>
                        <div
                            class="ord002-metric__value ord002-metric__value--status"
                            :class="vm.statusClass(vm.status)"
                        >
                            {{ vm.statusLabel(vm.status) }}
                        </div>
                    </div>
                </div>
            </section>

            <!-- Z-WORK: Actions + Execution History -->
            <section class="z-work ord002-work" role="region" aria-label="Chi tiết lệnh">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="ord002-state ord002-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="ord002-state__title">{{ t('ORD002_33') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="ord002-state ord002-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="ord002-state__title">{{ t('ORD002_35') }}</div>
                    <div class="ord002-state__message">{{ vm.errorMessage }}</div>
                    <div class="ord002-state__actions">
                        <nts-button
                            :text="t('ORD002_36')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="ord002-state ord002-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="ord002-state__title">{{ t('ORD002_34') }}</div>
                </div>

                <!-- LOADED: Actions + History -->
                <div v-else class="ord002-content-wrap">
                    <div class="ord002-actions">
                        <nts-button
                            :text="t('ORD002_31')"
                            variant="danger"
                            type="button"
                            :disabled="vm.status !== 'PENDING'"
                            @click="handleCancel"
                        />
                    </div>

                    <div class="ord002-history-wrap">
                        <h2 class="ord002-history__title">{{ t('ORD002_14') }}</h2>
                        <table class="ord002-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('ORD002_15') }}</th>
                                    <th scope="col">{{ t('ORD002_16') }}</th>
                                    <th scope="col">{{ t('ORD002_17') }}</th>
                                    <th scope="col">{{ t('ORD002_18') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="exec in vm.executions" :key="exec.executionId">
                                    <td>{{ exec.executionId }}</td>
                                    <td>{{ exec.quantity }}</td>
                                    <td>{{ vm.formatCurrency(exec.price) }} {{ t('ORD002_30') }}</td>
                                    <td>{{ exec.executedAt }}</td>
                                </tr>
                                <tr v-if="vm.executions.length === 0">
                                    <td colspan="4">Chưa có khớp lệnh</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="ord002-timestamps">
                        <div class="ord002-timestamp-row">
                            <span class="ord002-timestamp__label">{{ t('ORD002_19') }}</span>
                            <span class="ord002-timestamp__value">{{ vm.createdAt }}</span>
                        </div>
                        <div class="ord002-timestamp-row">
                            <span class="ord002-timestamp__label">{{ t('ORD002_20') }}</span>
                            <span class="ord002-timestamp__value">{{ vm.updatedAt }}</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="ord002-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'ord002-toast--error': toast.isError}"
                    class="ord002-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./ord002.a.style.css"></style>