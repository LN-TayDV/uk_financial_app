<script lang="ts" setup>
/**
 * TSX 002 — A: Ma trận chỉ tiêu × kỳ
 * Template only — mọi logic/binding nằm ở `./tsx002.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './tsx002.a.vm';

const vm = getModel('TSX002_A');

function handleBack() {
    vm.goBack();
}

function handleRetry() {
    void vm.retry();
}

function handleOpenVariance() {
    vm.openVariance();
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
    <app-page-layout :max-width="1400" align="center" class="tsx002a-page">
        <div class="tsx002a-container">
            <!-- Z-CMD: Header + Actions -->
            <header class="z-cmd tsx002a-cmd">
                <div class="tsx002a-header">
                    <h1 class="tsx002a-title">{{ t('TSX002A_TITLE') }}</h1>
                    <p class="tsx002a-subtitle">{{ t('TSX002A_SUBTITLE') }}</p>
                </div>
                <div class="tsx002a-actions">
                    <nts-button
                        :text="t('TSX002A_ACTION_OVERVIEW')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleOpenOverview"
                    />
                    <nts-button
                        :text="t('TSX002A_ACTION_VARIANCE')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleOpenVariance"
                    />
                    <nts-button
                        :text="t('TSX002A_ACTION_BACK')"
                        variant="transparent"
                        type="button"
                        @click="handleBack"
                    />
                </div>
            </header>

            <!-- Z-WORK: Heatmap Matrix -->
            <section class="z-work tsx002a-work" role="region" aria-label="Ma trận chỉ tiêu × kỳ">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx002a-state tsx002a-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx002a-state__title">{{ t('TSX002A_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx002a-state tsx002a-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx002a-state__title">{{ t('TSX002A_ERROR') }}</div>
                    <div class="tsx002a-state__actions">
                        <nts-button
                            :text="t('TSX002A_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx002a-content-wrap">
                    <div class="tsx002a-section">
                        <h2 class="tsx002a-section__title">{{ t('TSX002A_SECTION_MATRIX') }}</h2>
                        <div class="tsx002a-matrix-wrap">
                            <table class="tsx002a-matrix-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col" class="tsx002a-metric-header">{{ t('TSX002A_LEGEND_TITLE') }}</th>
                                        <th
                                            v-for="p of vm.visiblePeriods"
                                            :key="p"
                                            scope="col"
                                            class="tsx002a-period-header"
                                        >
                                            <div class="tsx002a-period-cell">
                                                <span class="tsx002a-period-label">{{ p }}</span>
                                                <span
                                                    class="tsx002a-cert-badge"
                                                    :class="{'tsx002a-cert--final': vm.getCertLabel(p) === t('TSX002A_CERT_FINAL')}"
                                                >
                                                    {{ vm.getCertLabel(p) }}
                                                </span>
                                            </div>
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="row of vm.heatmapRows"
                                        :key="row.code"
                                        class="tsx002a-matrix-row"
                                    >
                                        <td class="tsx002a-metric-cell">
                                            <span class="tsx002a-metric-label">{{ row.label }}</span>
                                            <span class="tsx002a-metric-unit">{{ row.unit }}</span>
                                        </td>
                                        <td
                                            v-for="cell of row.values"
                                            :key="cell.periodId"
                                            class="tsx002a-value-cell"
                                            :style="{backgroundColor: vm.getLevelColor(cell.level)}"
                                        >
                                            <span class="tsx002a-value">{{ vm.formatValue(cell.value, row.unit) }}</span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <div class="tsx002a-legend">
                            <span class="tsx002a-legend__title">{{ t('TSX002A_LEGEND_TITLE') }}:</span>
                            <span class="tsx002a-legend__item">{{ t('TSX002A_LEVEL_0') }} — {{ t('TSX002A_LEVEL_3') }}</span>
                            <span class="tsx002a-legend__item">{{ t('TSX002A_LEVEL_MISSING') }}</span>
                            <span class="tsx002a-legend__item">{{ t('TSX002A_COL_CERT') }}: {{ t('TSX002A_CERT_DRAFT') }} / {{ t('TSX002A_CERT_FINAL') }}</span>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Z-ACTION: Hint -->
            <footer class="z-action tsx002a-action">
                <span class="tsx002a-hint">{{ t('TSX002A_HINT') }}</span>
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx002a-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx002a-toast--error': toast.isError}"
                    class="tsx002a-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx002.a.style.css"></style>