<script lang="ts" setup>
/**
 * GOV 002 — A: Trạng thái Hợp nhất (Consolidation Status)
 * Template only — mọi logic/binding nằm ở `./gov002.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './gov002.a.vm';

const vm = getModel('GOV002_A');

function handleBack() {
    vm.goBack();
}

function handleRefresh() {
    void vm.retry();
}

function handleExport() {
    void vm.exportExcel();
}

function handleUnitFilter(val: string) {
    vm.setUnitFilter(val);
}

function handleStatusFilter(val: string) {
    vm.setStatusFilter(val);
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
    <app-page-layout :max-width="1400" align="center" class="gov002a-page">
        <div class="gov002a-container">
            <!-- Z-CMD: Header + Actions -->
            <header class="z-cmd gov002a-cmd">
                <div class="gov002a-header">
                    <h1 class="gov002a-title">{{ t('GOV002_1') }}</h1>
                    <p class="gov002a-subtitle">{{ t('GOV002_20') }}</p>
                </div>
                <div class="gov002a-actions">
                    <nts-button
                        :text="t('GOV002_2')"
                        variant="primary"
                        type="button"
                        @click="handleRefresh"
                    />
                    <nts-button
                        :text="t('GOV002_3')"
                        variant="transparent"
                        type="button"
                        @click="handleExport"
                    />
                    <nts-button
                        :text="t('GOV002_4')"
                        variant="transparent"
                        type="button"
                        @click="handleBack"
                    />
                </div>
            </header>

            <!-- Z-WORK: Consolidation Status Table -->
            <section class="z-work gov002a-work" role="region" aria-label="Bảng trạng thái hợp nhất">

                <!-- FILTER BAR -->
                <div class="gov002a-filter-bar">
                    <nts-select
                        :label="t('GOV002_5')"
                        :value="vm.unitFilter"
                        :options="vm.items.map((i) => i.unitName)"
                        size="small"
                        @change="handleUnitFilter"
                    />
                    <nts-select
                        :label="t('GOV002_8')"
                        :value="vm.statusFilter"
                        :options="['DONE', 'PROCESSING', 'PENDING']"
                        size="small"
                        @change="handleStatusFilter"
                    />
                </div>

                <!-- SUMMARY STRIP -->
                <div class="gov002a-summary-strip">
                    <div class="gov002a-summary-card">
                        <div class="gov002a-summary__label">{{ t('GOV002_21') }}</div>
                        <div class="gov002a-summary__value">{{ vm.summary.total }}</div>
                    </div>
                    <div class="gov002a-summary-card gov002a-summary--done">
                        <div class="gov002a-summary__label">{{ t('GOV002_11') }}</div>
                        <div class="gov002a-summary__value">{{ vm.summary.done }}</div>
                    </div>
                    <div class="gov002a-summary-card gov002a-summary--processing">
                        <div class="gov002a-summary__label">{{ t('GOV002_12') }}</div>
                        <div class="gov002a-summary__value">{{ vm.summary.processing }}</div>
                    </div>
                    <div class="gov002a-summary-card gov002a-summary--pending">
                        <div class="gov002a-summary__label">{{ t('GOV002_13') }}</div>
                        <div class="gov002a-summary__value">{{ vm.summary.pending }}</div>
                    </div>
                </div>

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="gov002a-state gov002a-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="gov002a-state__title">{{ t('GOV002_17') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="gov002a-state gov002a-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="gov002a-state__title">{{ t('GOV002_18') }}</div>
                    <div class="gov002a-state__actions">
                        <nts-button
                            :text="t('GOV002_19')"
                            variant="primary"
                            type="button"
                            @click="handleRefresh"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="gov002a-content-wrap">
                    <div v-if="!vm.hasItems" class="gov002a-empty">
                        {{ t('GOV002_16') }}
                    </div>

                    <div v-else class="gov002a-section">
                        <h2 class="gov002a-section__title">{{ t('GOV002_22') }}</h2>
                        <div class="gov002a-table-wrap">
                            <table class="gov002a-consolidation-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('GOV002_5') }}</th>
                                        <th scope="col">{{ t('GOV002_6') }}</th>
                                        <th scope="col">{{ t('GOV002_7') }}</th>
                                        <th scope="col">{{ t('GOV002_8') }}</th>
                                        <th scope="col">{{ t('GOV002_9') }}</th>
                                        <th scope="col">{{ t('GOV002_10') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="item of vm.items"
                                        :key="item.unitId"
                                        class="gov002a-consolidation-row"
                                    >
                                        <td class="gov002a-unit-cell">{{ item.unitName }}</td>
                                        <td class="gov002a-code-cell">{{ item.unitCode }}</td>
                                        <td class="gov002a-period-cell">{{ item.period }}</td>
                                        <td class="gov002a-status-cell">
                                            <span
                                                class="gov002a-status-badge"
                                                :class="vm.statusClass(item.status)"
                                            >
                                                {{ vm.statusLabel(item.status) }}
                                            </span>
                                        </td>
                                        <td class="gov002a-progress-cell">
                                            <div class="gov002a-progress-bar">
                                                <div
                                                    class="gov002a-progress-fill"
                                                    :style="{width: Math.min(100, Math.max(0, item.progress)) + '%'}"
                                                ></div>
                                            </div>
                                            <span class="gov002a-progress-text">{{ item.progress }}%</span>
                                        </td>
                                        <td class="gov002a-updated-cell">{{ item.lastUpdated }}</td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                        <p class="gov002a-note">
                            🟢 = {{ t('GOV002_11') }} · 🟡 = {{ t('GOV002_12') }} · 🟠 = {{ t('GOV002_13') }}
                        </p>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="gov002a-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'gov002a-toast--error': toast.isError}"
                    class="gov002a-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./gov002.a.style.css"></style>
