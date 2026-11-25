<script lang="ts" setup>
/**
 * TSX 001 — B: Quy đổi đa tiền tệ
 * Template only — mọi logic/binding nằm ở `./tsx001.b.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t, SUPPORTED_PAIRS} from './tsx001.b.vm';

const vm = getModel('TSX001_B');

function handleBack() {
    vm.goBack();
}

function handleRetry() {
    void vm.retry();
}

function handleSetAmount(e: Event) {
    const target = e.target as HTMLInputElement;
    vm.setAmount(target.value);
}

function handleSetPair(e: Event) {
    const target = e.target as HTMLSelectElement;
    vm.setPair(target.value);
}

function handleSetApplyDate(e: Event) {
    const target = e.target as HTMLInputElement;
    vm.setApplyDate(target.value);
}

function handleOpenDetail() {
    vm.showToast(t('TSX001B_ACTION_DETAIL'), false);
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        // no-op: no modal on this screen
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
    <app-page-layout :max-width="1200" align="center" class="tsx001b-page">
        <div class="tsx001b-container">
            <!-- Z-CMD: Header + Back -->
            <header class="z-cmd tsx001b-cmd">
                <div class="tsx001b-header">
                    <h1 class="tsx001b-title">{{ t('TSX001B_TITLE') }}</h1>
                    <p class="tsx001b-subtitle">{{ t('TSX001B_SUBTITLE') }}</p>
                </div>
                <div class="tsx001b-actions">
                    <nts-button
                        :text="t('TSX001B_ACTION_BACK')"
                        variant="transparent"
                        type="button"
                        @click="handleBack"
                    />
                </div>
            </header>

            <!-- Z-WORK: Form + Result + Reference -->
            <section class="z-work tsx001b-work" role="region" aria-label="Quy đổi đa tiền tệ">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx001b-state tsx001b-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx001b-state__title">{{ t('TSX001B_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx001b-state tsx001b-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx001b-state__title">{{ t('TSX001B_ERROR') }}</div>
                    <div class="tsx001b-state__actions">
                        <nts-button
                            :text="t('TSX001B_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx001b-content-wrap">
                    <!-- Form Section -->
                    <div class="tsx001b-section tsx001b-section--form">
                        <h2 class="tsx001b-section__title">{{ t('TSX001B_SECTION_FORM') }}</h2>
                        <div class="tsx001b-field">
                            <label class="tsx001b-field__label">{{ t('TSX001B_LABEL_AMOUNT') }}</label>
                            <input
                                class="tsx001b-field__input"
                                type="text"
                                :value="vm.amountVnd ?? ''"
                                @input="handleSetAmount"
                                placeholder="1,000,000,000"
                            />
                            <span
                                v-if="vm.errors.amount"
                                class="tsx001b-field__error"
                                role="alert"
                            >
                                {{ vm.errors.amount }}
                            </span>
                        </div>
                        <div class="tsx001b-field">
                            <label class="tsx001b-field__label">{{ t('TSX001B_LABEL_PAIR') }}</label>
                            <select
                                class="tsx001b-field__select"
                                :value="vm.pair"
                                @change="handleSetPair"
                            >
                                <option v-for="pair of SUPPORTED_PAIRS" :key="pair" :value="pair">{{ pair }}</option>
                            </select>
                            <span
                                v-if="!vm.isPairSupported"
                                class="tsx001b-field__warn"
                                role="status"
                            >
                                {{ t('TSX001B_WARN_ONLY_PAIR') }}
                            </span>
                        </div>
                        <div class="tsx001b-field">
                            <label class="tsx001b-field__label">{{ t('TSX001B_LABEL_APPLY_DATE') }}</label>
                            <input
                                class="tsx001b-field__input"
                                type="text"
                                :value="vm.applyDate"
                                @input="handleSetApplyDate"
                                placeholder="2026-07-15"
                            />
                            <span
                                v-if="vm.errors.date"
                                class="tsx001b-field__error"
                                role="alert"
                            >
                                {{ vm.errors.date }}
                            </span>
                            <span
                                v-else-if="vm.isStale"
                                class="tsx001b-field__warn"
                                role="status"
                            >
                                {{ t('TSX001B_WARN_STALE') }}
                            </span>
                        </div>
                    </div>

                    <!-- Result Section -->
                    <div class="tsx001b-section tsx001b-section--result">
                        <h2 class="tsx001b-section__title">{{ t('TSX001B_SECTION_RESULT') }}</h2>
                        <dl class="tsx001b-def-list">
                            <dt>{{ t('TSX001B_RESULT_VND') }}</dt>
                            <dd>{{ vm.formatVnd(vm.amountVnd) }}</dd>
                            <dt>{{ t('TSX001B_RESULT_USD') }}</dt>
                            <dd>{{ vm.formatUsd(vm.convertedUsd) }}</dd>
                            <dt>{{ t('TSX001B_RESULT_RATE') }}</dt>
                            <dd>{{ vm.formatRate(vm.fxMidRate?.value ?? null) }}</dd>
                            <dt>{{ t('TSX001B_RESULT_ASOF') }}</dt>
                            <dd>{{ vm.fxMidRate?.asOf ?? t('TSX001B_NO_VALUE') }}</dd>
                        </dl>
                    </div>

                    <!-- Reference Section -->
                    <div class="tsx001b-section tsx001b-section--reference">
                        <h2 class="tsx001b-section__title">{{ t('TSX001B_SECTION_REFERENCE') }}</h2>
                        <table class="tsx001b-ref-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('TSX001B_TABLE_PAIR') }}</th>
                                    <th scope="col">{{ t('TSX001B_TABLE_RATE') }}</th>
                                    <th scope="col">{{ t('TSX001B_TABLE_ASOF') }}</th>
                                    <th scope="col">{{ t('TSX001B_TABLE_QUALITY') }}</th>
                                    <th scope="col">{{ t('TSX001B_TABLE_SOURCE') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr>
                                    <td>{{ vm.fxMidRate?.pair ?? t('TSX001B_NO_VALUE') }}</td>
                                    <td>{{ vm.formatRate(vm.fxMidRate?.value ?? null) }}</td>
                                    <td>{{ vm.fxMidRate?.asOf ?? t('TSX001B_NO_VALUE') }}</td>
                                    <td>{{ vm.fxMidRate?.quality ?? t('TSX001B_NO_VALUE') }}</td>
                                    <td>{{ vm.fxMidRate?.source ?? t('TSX001B_NO_VALUE') }}</td>
                                </tr>
                            </tbody>
                        </table>
                        <div class="tsx001b-warn-no-series">
                            {{ t('TSX001B_WARN_NO_SERIES') }}
                        </div>
                    </div>
                </div>
            </section>

            <!-- Z-ACTION: Hint + Apply (disabled) -->
            <footer class="z-action tsx001b-action">
                <span class="tsx001b-hint">{{ t('TSX001B_ACTION_APPLY_DISABLED') }}</span>
                <nts-button
                    :text="t('TSX001B_ACTION_APPLY')"
                    variant="primary"
                    type="button"
                    disabled
                />
                <nts-button
                    :text="t('TSX001B_ACTION_DETAIL')"
                    variant="transparent"
                    type="button"
                    @click="handleOpenDetail"
                />
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx001b-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx001b-toast--error': toast.isError}"
                    class="tsx001b-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx001.b.style.css"></style>