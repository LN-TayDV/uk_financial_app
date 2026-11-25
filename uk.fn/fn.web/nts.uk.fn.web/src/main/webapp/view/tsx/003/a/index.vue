<script lang="ts" setup>
/**
 * TSX 003 — A: So sánh kỳ (YoY · TTM · CAGR)
 * Template only — mọi logic/binding nằm ở `./tsx003.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './tsx003.a.vm';

const vm = getModel('TSX003_A');

function handleBack() {
    vm.goBack();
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
    <app-page-layout :max-width="1400" align="center" class="tsx003a-page">
        <div class="tsx003a-container">
            <!-- Z-CMD: Header + Actions -->
            <header class="z-cmd tsx003a-cmd">
                <div class="tsx003a-header">
                    <h1 class="tsx003a-title">{{ t('TSX003A_TITLE') }}</h1>
                    <p class="tsx003a-subtitle">{{ t('TSX003A_SUBTITLE') }}</p>
                </div>
                <div class="tsx003a-actions">
                    <nts-select
                        :label="t('TSX003A_FIELD_BASE')"
                        :value="vm.basePeriod"
                        :options="vm.visiblePeriods"
                        size="small"
                        @change="vm.setBasePeriod"
                    />
                    <nts-select
                        :label="t('TSX003A_FIELD_COMPARE')"
                        :value="vm.comparePeriod"
                        :options="vm.visiblePeriods"
                        size="small"
                        @change="vm.setComparePeriod"
                    />
                    <nts-button
                        :text="t('TSX003A_BACK')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleBack"
                    />
                </div>
            </header>

            <!-- Z-WORK: Comparison Table -->
            <section class="z-work tsx003a-work" role="region" aria-label="Bảng so sánh kỳ">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx003a-state tsx003a-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx003a-state__title">{{ t('TSX003A_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx003a-state tsx003a-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx003a-state__title">{{ t('TSX003A_ERROR') }}</div>
                    <div class="tsx003a-state__actions">
                        <nts-button
                            :text="t('TSX003A_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx003a-content-wrap">
                    <div v-if="!vm.hasData" class="tsx003a-empty">
                        {{ t('TSX003A_EMPTY') }}
                    </div>

                    <div v-else class="tsx003a-section">
                        <h2 class="tsx003a-section__title">{{ t('TSX003A_SECTION_TABLE') }}</h2>
                        <div class="tsx003a-table-wrap">
                            <table class="tsx003a-comparison-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col" class="tsx003a-metric-header">{{ t('TSX003A_COL_METRIC') }}</th>
                                        <th scope="col" class="tsx003a-period-header">{{ vm.baseLabel }}</th>
                                        <th scope="col" class="tsx003a-period-header">{{ vm.compareLabel }}</th>
                                        <th scope="col">{{ t('TSX003A_COL_DELTA') }}</th>
                                        <th scope="col">{{ t('TSX003A_COL_YOY') }}</th>
                                        <th scope="col">{{ t('TSX003A_COL_TTM') }}</th>
                                        <th scope="col">{{ t('TSX003A_COL_CAGR') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="row of vm.comparisonRows"
                                        :key="row.code"
                                        class="tsx003a-comparison-row"
                                    >
                                        <td class="tsx003a-metric-cell">
                                            <span class="tsx003a-metric-label">{{ row.label }}</span>
                                            <span class="tsx003a-metric-unit">{{ row.unit }}</span>
                                        </td>
                                        <td class="tsx003a-value-cell">
                                            <span class="tsx003a-value">{{ vm.formatValue(row.baseCell.value, row.unit) }}</span>
                                            <span v-if="row.baseCell.reason" class="tsx003a-reason" :title="row.baseCell.reason">{{ t('TSX003A_NO_VALUE') }}</span>
                                        </td>
                                        <td class="tsx003a-value-cell">
                                            <span class="tsx003a-value">{{ vm.formatValue(row.compareCell.value, row.unit) }}</span>
                                            <span v-if="row.compareCell.reason" class="tsx003a-reason" :title="row.compareCell.reason">{{ t('TSX003A_NO_VALUE') }}</span>
                                        </td>
                                        <td class="tsx003a-delta-cell">
                                            <span class="tsx003a-delta">{{ vm.formatValue(row.deltaCell.value, 'pct') }}</span>
                                            <span v-if="row.deltaCell.reason" class="tsx003a-reason" :title="row.deltaCell.reason">{{ t('TSX003A_NO_VALUE') }}</span>
                                        </td>
                                        <td class="tsx003a-delta-cell">
                                            <span class="tsx003a-delta">{{ vm.formatValue(row.yoyCell.value, 'pct') }}</span>
                                            <span v-if="row.yoyCell.reason" class="tsx003a-reason" :title="row.yoyCell.reason">{{ t('TSX003A_NO_VALUE') }}</span>
                                        </td>
                                        <td class="tsx003a-delta-cell">
                                            <span class="tsx003a-delta">{{ vm.formatValue(row.ttmCell.value, row.unit) }}</span>
                                            <span v-if="row.ttmCell.reason" class="tsx003a-reason" :title="row.ttmCell.reason">{{ t('TSX003A_NO_VALUE') }}</span>
                                        </td>
                                        <td class="tsx003a-delta-cell">
                                            <span class="tsx003a-delta">{{ vm.formatValue(row.cagrCell.value, 'pct') }}</span>
                                            <span v-if="row.cagrCell.reason" class="tsx003a-reason" :title="row.cagrCell.reason">{{ t('TSX003A_NO_VALUE') }}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p class="tsx003a-note">{{ t('TSX003A_NOTE') }}</p>
                    </div>
                </div>
            </section>

            <!-- Z-ACTION: Hint -->
            <footer class="z-action tsx003a-action">
                <span class="tsx003a-hint">{{ t('TSX003A_ACTION_HINT') }}</span>
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx003a-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx003a-toast--error': toast.isError}"
                    class="tsx003a-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx003.a.style.css"></style>
