<script lang="ts" setup>
/**
 * TSX 002 — B: Biến động theo kỳ (Period-over-Period Variance)
 * Template only — mọi logic/binding nằm ở `./tsx002.b.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './tsx002.b.vm';

const vm = getModel('TSX002_B');

function handleBack() {
    vm.goBack();
}

function handleRetry() {
    void vm.retry();
}

function handleOpenOverview() {
    vm.openOverview();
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
    <app-page-layout :max-width="1400" align="center" class="tsx002b-page">
        <div class="tsx002b-container">
            <!-- Z-CMD: Header + Actions -->
            <header class="z-cmd tsx002b-cmd">
                <div class="tsx002b-header">
                    <h1 class="tsx002b-title">{{ t('TSX002B_TITLE') }}</h1>
                    <p class="tsx002b-subtitle">{{ t('TSX002B_SUBTITLE') }}</p>
                </div>
                <div class="tsx002b-actions">
                    <nts-button
                        :text="t('TSX002B_ACTION_OVERVIEW')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleOpenOverview"
                    />
                    <nts-button
                        :text="t('TSX002B_ACTION_BACK')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleBack"
                    />
                </div>
            </header>

            <!-- Z-WORK: Variance Table -->
            <section class="z-work tsx002b-work" role="region" aria-label="Biến động theo kỳ">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx002b-state tsx002b-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx002b-state__title">{{ t('TSX002B_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx002b-state tsx002b-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx002b-state__title">{{ t('TSX002B_ERROR') }}</div>
                    <div class="tsx002b-state__actions">
                        <nts-button
                            :text="t('TSX002B_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx002b-content-wrap">
                    <!-- Section: Variance Table -->
                    <div class="tsx002b-section">
                        <h2 class="tsx002b-section__title">{{ t('TSX002B_SECTION_VARIANCE') }}</h2>
                        <div class="tsx002b-table-wrap">
                            <table class="tsx002b-variance-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col" class="tsx002b-metric-header">{{ t('TSX002B_TOP_METRIC') }}</th>
                                        <th scope="col" class="tsx002b-unit-header">ĐVT</th>
                                        <th
                                            v-for="p of vm.visiblePeriods"
                                            :key="p"
                                            scope="col"
                                            class="tsx002b-period-header"
                                        >
                                            <span class="tsx002b-period-label">{{ p }}</span>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="row of vm.varianceRows"
                                        :key="row.code"
                                        class="tsx002b-variance-row"
                                    >
                                        <td class="tsx002b-metric-cell">
                                            <span class="tsx002b-metric-label">{{ row.label }}</span>
                                            <span class="tsx002b-metric-unit">{{ row.unit }}</span>
                                        </td>
                                        <td class="tsx002b-unit-cell">{{ row.unit }}</td>
                                        <td
                                            v-for="cell of row.cells"
                                            :key="cell.periodId"
                                            class="tsx002b-delta-cell"
                                            :class="vm.directionClass(cell.direction)"
                                        >
                                            <span class="tsx002b-delta">{{ vm.formatDelta(cell.deltaPct) }}</span>
                                            <span class="tsx002b-dir-badge">{{ vm.directionLabel(cell.direction) }}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p class="tsx002b-note">{{ t('TSX002B_HINT') }}</p>
                    </div>

                    <!-- Section: Top Variances -->
                    <div class="tsx002b-section">
                        <h2 class="tsx002b-section__title">{{ t('TSX002B_SECTION_TOP') }}</h2>
                        <div class="tsx002b-table-wrap">
                            <table class="tsx002b-top-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col" class="tsx002b-rank-header">{{ t('TSX002B_TOP_RANK') }}</th>
                                        <th scope="col">{{ t('TSX002B_TOP_METRIC') }}</th>
                                        <th scope="col">{{ t('TSX002B_TOP_PERIOD') }}</th>
                                        <th scope="col">{{ t('TSX002B_TOP_DELTA') }}</th>
                                        <th scope="col">Hướng</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="(tv, idx) of vm.topVariances"
                                        :key="tv.code + tv.periodId"
                                        class="tsx002b-top-row"
                                    >
                                        <td class="tsx002b-rank-cell">{{ vm.rankLabel(idx) }}</td>
                                        <td class="tsx002b-metric-cell">{{ tv.label }}</td>
                                        <td class="tsx002b-period-cell">{{ tv.periodId }}</td>
                                        <td class="tsx002b-delta-cell :class="vm.directionClass(tv.direction)">
                                            <span class="tsx002b-delta">{{ vm.formatDelta(tv.deltaPct) }}</span>
                                        </td>
                                        <td class="tsx002b-dir-cell">{{ vm.directionLabel(tv.direction) }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <div v-if="!vm.hasData" class="tsx002b-empty">
                        {{ t('TSX002B_NO_DATA') }}
                    </div>
                </div>
            </section>

            <!-- Z-ACTION: Hint -->
            <footer class="z-action tsx002b-action">
                <span class="tsx002b-hint">{{ t('TSX002B_HINT') }}</span>
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx002b-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx002b-toast--error': toast.isError}"
                    class="tsx002b-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx002.b.style.css"></style>
