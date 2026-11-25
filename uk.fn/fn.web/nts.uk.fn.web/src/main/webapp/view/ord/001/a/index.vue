<script lang="ts" setup>
/**
 * ORD 001 — A: Đặt lệnh mua/bán
 * Template only — mọi logic/binding nằm ở `./ord001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './ord001.a.vm';

const vm = getModel('ORD001_A');

function handleSideChange(side: 'BUY' | 'SELL') {
    void vm.onSideChange(side);
}

function handleOrderTypeChange(type: 'LIMIT' | 'MARKET') {
    void vm.onOrderTypeChange(type);
}

function handleQuantityChange(v: string) {
    void vm.onQuantityChange(Number(v) || 0);
}

function handlePriceChange(v: string) {
    void vm.onPriceChange(v === '' ? null : Number(v));
}

function handleSecurityChange(v: string) {
    void vm.onSecurityChange(v);
}

function handleSubmit() {
    void vm.submit();
}

function handleRetry() {
    void vm.retry();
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
    <app-page-layout :max-width="1000" align="center" class="ord001-a-page">
        <div class="ord001-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('ORD001_2') }}</h1>
                    <p class="screen-subtitle">{{ t('ORD001_1') }}</p>
                </div>
            </header>

            <!-- Z-SUB: Order Entry Form -->
            <section class="z-sub ord001-form-panel" role="region" aria-label="Đặt lệnh">
                <div class="ord001-form">
                    <div class="ord001-form-row">
                        <label class="ord001-form-label">{{ t('ORD001_3') }}</label>
                        <nts-input
                            :modelValue="vm.maCK"
                            @update:modelValue="handleSecurityChange"
                            :placeholder="t('ORD001_3')"
                            class="ord001-form-input"
                        />
                    </div>

                    <div class="ord001-form-row">
                        <label class="ord001-form-label">{{ t('ORD001_4') }}</label>
                        <nts-select
                            :modelValue="vm.side"
                            @update:modelValue="handleSideChange"
                            :options="[
                                {value: 'BUY', text: t('ORD001_15')},
                                {value: 'SELL', text: t('ORD001_16')},
                            ]"
                            class="ord001-form-select"
                        />
                    </div>

                    <div class="ord001-form-row">
                        <label class="ord001-form-label">{{ t('ORD001_5') }}</label>
                        <nts-select
                            :modelValue="vm.orderType"
                            @update:modelValue="handleOrderTypeChange"
                            :options="[
                                {value: 'LIMIT', text: t('ORD001_17')},
                                {value: 'MARKET', text: t('ORD001_18')},
                            ]"
                            class="ord001-form-select"
                        />
                    </div>

                    <div class="ord001-form-row">
                        <label class="ord001-form-label">{{ t('ORD001_6') }}</label>
                        <nts-input
                            :modelValue="vm.quantity"
                            @update:modelValue="handleQuantityChange"
                            type="number"
                            :placeholder="0"
                            class="ord001-form-input"
                        />
                    </div>

                    <div class="ord001-form-row">
                        <label class="ord001-form-label">{{ t('ORD001_7') }}</label>
                        <nts-input
                            :modelValue="vm.price ?? ''"
                            @update:modelValue="handlePriceChange"
                            type="number"
                            :placeholder="0"
                            class="ord001-form-input"
                            :disabled="vm.orderType === 'MARKET'"
                        />
                    </div>

                    <div class="ord001-form-row ord001-form-row--total">
                        <label class="ord001-form-label">{{ t('ORD001_8') }}</label>
                        <div class="ord001-form-total">{{ vm.totalValue }} {{ t('ORD001_19') }}</div>
                    </div>

                    <div class="ord001-form-actions">
                        <nts-button
                            :text="t('ORD001_9')"
                            variant="primary"
                            type="button"
                            :disabled="!vm.isValid"
                            @click="handleSubmit"
                        />
                        <nts-button
                            :text="t('ORD001_10')"
                            variant="transparent"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>

                    <div class="ord001-balance">
                        <span>{{ t('ORD001_30') }}:</span>
                        <strong>{{ vm.availableBalance }} {{ t('ORD001_19') }}</strong>
                    </div>
                </div>
            </section>

            <!-- Z-WORK: Order History -->
            <section class="z-work ord001-work" role="region" aria-label="Lịch sử lệnh">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="ord001-state ord001-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="ord001-state__title">{{ t('ORD001_21') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="ord001-state ord001-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="ord001-state__title">{{ t('ORD001_23') }}</div>
                    <div class="ord001-state__message">{{ vm.errorMessage }}</div>
                    <div class="ord001-state__actions">
                        <nts-button
                            :text="t('ORD001_24')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="ord001-state ord001-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="ord001-state__title">{{ t('ORD001_25') }}</div>
                </div>

                <!-- LOADED: History Table -->
                <div v-else class="ord001-table-wrap">
                    <div class="ord001-table-header">
                        <h2 class="ord001-table__title">{{ t('ORD001_11') }}</h2>
                        <div class="ord001-table__stats">
                            <span class="stat pending">{{ vm.pendingCount }} {{ t('ORD001_27') }}</span>
                            <span class="stat filled">{{ vm.filledCount }} {{ t('ORD001_28') }}</span>
                            <span class="stat rejected">{{ vm.rejectedCount }} {{ t('ORD001_29') }}</span>
                        </div>
                    </div>
                    <table class="ord001-data-table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('ORD001_12') }}</th>
                                <th scope="col">{{ t('ORD001_3') }}</th>
                                <th scope="col">{{ t('ORD001_4') }}</th>
                                <th scope="col">{{ t('ORD001_5') }}</th>
                                <th scope="col">{{ t('ORD001_6') }}</th>
                                <th scope="col">{{ t('ORD001_7') }}</th>
                                <th scope="col">{{ t('ORD001_8') }}</th>
                                <th scope="col">{{ t('ORD001_13') }}</th>
                                <th scope="col">{{ t('ORD001_14') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="ord in vm.orderHistory" :key="ord.orderId">
                                <td>{{ ord.orderId }}</td>
                                <td>{{ ord.maCK }}</td>
                                <td>{{ ord.side === 'BUY' ? t('ORD001_15') : t('ORD001_16') }}</td>
                                <td>{{ ord.orderType === 'LIMIT' ? t('ORD001_17') : t('ORD001_18') }}</td>
                                <td>{{ ord.quantity }}</td>
                                <td>{{ ord.price !== null ? vm.formatCurrency(ord.price) : '—' }} {{ t('ORD001_19') }}</td>
                                <td>{{ vm.formatCurrency(ord.totalValue) }} {{ t('ORD001_19') }}</td>
                                <td :class="vm.statusClass(ord.status)">{{ ord.status }}</td>
                                <td>{{ ord.createdAt }}</td>
                            </tr>
                            <tr v-if="vm.orderHistory.length === 0">
                                <td colspan="9">{{ t('ORD001_25') }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- SUCCESS -->
                <div
                    v-if="vm.screenState === 'SUCCESS'"
                    class="ord001-state ord001-state--success"
                    role="status"
                    aria-live="polite"
                >
                    <div class="ord001-state__title">{{ t('ORD001_22') }}</div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="ord001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'ord001-toast--error': toast.isError}"
                    class="ord001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./ord001.a.style.css"></style>