<script lang="ts" setup>
/**
 * TSX 001 — A: Workspace đa kỳ
 * Template only — mọi logic/binding nằm ở `./tsx001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './tsx001.a.vm';

const vm = getModel('TSX001_A');

function handleSetRange(from: string, to: string) {
    vm.setRange(from, to);
}

function handleToggleCertified() {
    vm.toggleCertifiedOnly();
}

function handleSetTab(tab: 'overview' | 'matrix' | 'variance') {
    vm.setTab(tab);
}

function handleOpenExplain(formulaCode: string) {
    void vm.openExplain(formulaCode, null);
}

function handleCloseExplain() {
    vm.closeExplain();
}

function handleOpenMetricDetail(code: string, periodId: string) {
    vm.showToast(t('TSX001A_DETAIL_HINT'), false);
}

function handleRetry() {
    void vm.retry();
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        vm.closeExplain();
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
    <app-page-layout :max-width="1600" align="center" class="tsx001a-page">
        <div class="tsx001a-container">
            <!-- Z-CMD: Header + Filters + Actions -->
            <header class="z-cmd tsx001a-cmd">
                <div class="tsx001a-header">
                    <h1 class="tsx001a-title">{{ t('TSX001A_TITLE') }}</h1>
                    <p class="tsx001a-subtitle">{{ t('TSX001A_SUBTITLE') }}</p>
                </div>
                <div class="tsx001a-filters">
                    <label class="tsx001a-filter-label">{{ t('TSX001A_FILTER_FROM') }}</label>
                    <select
                        class="tsx001a-filter-select"
                        :value="vm.fromPeriod"
                        @change="(e: Event) => handleSetRange((e.target as HTMLSelectElement).value, vm.toPeriod)"
                    >
                        <option v-for="p of ['2024-Q4','2025-Q1','2025-Q2','2025-Q3','2025-Q4','2026-Q1','2026-Q2']" :key="p" :value="p">{{ p }}</option>
                    </select>
                    <label class="tsx001a-filter-label">{{ t('TSX001A_FILTER_TO') }}</label>
                    <select
                        class="tsx001a-filter-select"
                        :value="vm.toPeriod"
                        @change="(e: Event) => handleSetRange(vm.fromPeriod, (e.target as HTMLSelectElement).value)"
                    >
                        <option v-for="p of ['2024-Q4','2025-Q1','2025-Q2','2025-Q3','2025-Q4','2026-Q1','2026-Q2']" :key="p" :value="p">{{ p }}</option>
                    </select>
                    <nts-checkbox
                        :checked="vm.certifiedOnly"
                        @change="(_checked: unknown) => vm.toggleCertifiedOnly()"
                    >
                        {{ t('TSX001A_FILTER_CERTIFIED_ONLY') }}
                    </nts-checkbox>
                </div>
                <div class="tsx001a-actions">
                    <nts-button
                        :text="t('TSX001A_ACTION_MATRIX')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleSetTab('matrix')"
                    />
                    <nts-button
                        :text="t('TSX001A_ACTION_COMPARE')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleSetTab('variance')"
                    />
                    <nts-button
                        :text="t('TSX001A_ACTION_EXPORT')"
                        variant="primary"
                        type="button"
                        @click="vm.showToast(t('TSX001A_ACTION_EXPORT'), false)"
                    />
                </div>
            </header>

            <!-- Z-WORK: KPI + Chart + Table -->
            <section class="z-work tsx001a-work" role="region" aria-label="Chuỗi chỉ tiêu theo kỳ">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx001a-state tsx001a-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx001a-state__title">{{ t('TSX001A_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx001a-state tsx001a-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx001a-state__title">{{ t('TSX001A_ERROR') }}</div>
                    <div class="tsx001a-state__actions">
                        <nts-button
                            :text="t('TSX001A_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="tsx001a-state tsx001a-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx001a-state__title">{{ t('TSX001A_EMPTY') }}</div>
                    <div class="tsx001a-state__message">{{ t('TSX001A_EMPTY_HINT') }}</div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx001a-content-wrap">
                    <!-- KPI Section -->
                    <div class="tsx001a-section tsx001a-section--kpi">
                        <h2 class="tsx001a-section__title">{{ t('TSX001A_SECTION_KPI') }}</h2>
                        <div class="tsx001a-kpi-row">
                            <div class="tsx001a-kpi-tile">
                                <div class="tsx001a-kpi__label">{{ t('TSX001A_KPI_ROE') }}</div>
                                <div class="tsx001a-kpi__value">{{ vm.latestDupont ? vm.formatPct(vm.latestDupont.roe ?? null) : t('TSX001A_NO_VALUE') }}</div>
                                <div class="tsx001a-kpi__cert">{{ vm.latestDupont ? vm.getCertLabel(vm.latestDupont.certStatus) : '—' }}</div>
                                <nts-button
                                    :text="t('TSX001A_EXPLAIN_OPEN')"
                                    variant="transparent"
                                    size="small"
                                    type="button"
                                    @click="handleOpenExplain('30')"
                                />
                            </div>
                            <div class="tsx001a-kpi-tile">
                                <div class="tsx001a-kpi__label">{{ t('TSX001A_KPI_ROIC') }}</div>
                                <div class="tsx001a-kpi__value">{{ vm.latestRoic ? vm.formatPct(vm.latestRoic.roicPct ?? null) : t('TSX001A_NO_VALUE') }}</div>
                                <div class="tsx001a-kpi__cert">{{ vm.latestRoic ? vm.getCertLabel(vm.latestRoic.certStatus) : '—' }}</div>
                                <nts-button
                                    :text="t('TSX001A_EXPLAIN_OPEN')"
                                    variant="transparent"
                                    size="small"
                                    type="button"
                                    @click="handleOpenExplain('234')"
                                />
                            </div>
                            <div class="tsx001a-kpi-tile">
                                <div class="tsx001a-kpi__label">{{ t('TSX001A_KPI_SPREAD') }}</div>
                                <div class="tsx001a-kpi__value">{{ vm.latestRoic ? vm.formatPct(vm.latestRoic.spreadPct ?? null) : t('TSX001A_NO_VALUE') }}</div>
                                <div class="tsx001a-kpi__cert">{{ vm.latestRoic ? vm.getCertLabel(vm.latestRoic.certStatus) : '—' }}</div>
                            </div>
                            <div class="tsx001a-kpi-tile">
                                <div class="tsx001a-kpi__label">{{ t('TSX001A_KPI_ZSCORE') }}</div>
                                <div class="tsx001a-kpi__value">{{ vm.latestZScore ? (vm.latestZScore.z ?? t('TSX001A_NO_VALUE')).toString() : t('TSX001A_NO_VALUE') }}</div>
                                <div class="tsx001a-kpi__cert">{{ vm.latestZScore ? vm.getCertLabel(vm.latestZScore.certStatus) : '—' }}</div>
                            </div>
                        </div>
                    </div>

                    <!-- Chart + Explain Section -->
                    <div class="tsx001a-section tsx001a-section--chart-explain">
                        <div class="tsx001a-chart-wrap">
                            <h2 class="tsx001a-section__title">{{ t('TSX001A_SECTION_CHART') }}</h2>
                            <div class="tsx001a-chart-placeholder">
                                <svg class="tsx001a-chart-svg" viewBox="0 0 400 200">
                                    <polyline
                                        points="20,150 100,120 180,100 260,140 340,160"
                                        fill="none"
                                        stroke="var(--uk-app-primary)"
                                        stroke-width="2"
                                    />
                                </svg>
                                <div class="tsx001a-chart-legend">
                                    <span class="tsx001a-chart-legend-item">{{ t('TSX001A_CHART_ROE') }}</span>
                                    <span class="tsx001a-chart-legend-item">{{ t('TSX001A_CHART_ROIC') }}</span>
                                    <span class="tsx001a-chart-legend-item">{{ t('TSX001A_CHART_WACC') }}</span>
                                </div>
                            </div>
                        </div>
                        <div class="tsx001a-explain-wrap">
                            <h2 class="tsx001a-section__title">{{ t('TSX001A_SECTION_EXPLAIN') }}</h2>
                            <div
                                v-if="vm.explainCard"
                                class="tsx001a-explain-card"
                            >
                                <div class="tsx001a-explain__header">
                                    <span class="tsx001a-explain__formula">{{ t('TSX001A_EXPLAIN_FORMULA') }}</span>
                                    <nts-button
                                        :text="t('TSX001A_EXPLAIN_CLOSE')"
                                        variant="transparent"
                                        size="small"
                                        type="button"
                                        @click="handleCloseExplain"
                                    />
                                </div>
                                <div class="tsx001a-explain__content">
                                    <div class="tsx001a-explain__title">{{ vm.explainCard.title }}</div>
                                    <div class="tsx001a-explain__formula-text">{{ vm.explainCard.formula }}</div>
                                    <div class="tsx001a-explain__decision">{{ vm.explainCard.decisionLine }}</div>
                                    <div class="tsx001a-explain__inputs">
                                        <span class="tsx001a-explain__inputs-label">{{ t('TSX001A_EXPLAIN_INPUTS') }}</span>
                                        <ul class="tsx001a-explain__inputs-list">
                                            <li
                                                v-for="input of vm.explainCard.inputs"
                                                :key="input.code"
                                            >
                                                {{ input.label }}: {{ input.value }}
                                            </li>
                                        </ul>
                                    </div>
                                    <div class="tsx001a-explain__note">{{ vm.explainCard.note }}</div>
                                    <div class="tsx001a-explain__stub">{{ t('TSX001A_EXPLAIN_STUB') }}</div>
                                </div>
                            </div>
                            <div v-else-if="vm.explainLoading" class="tsx001a-explain-loading">
                                {{ t('TSX001A_EXPLAIN_LOADING') }}
                            </div>
                            <div v-else-if="vm.explainError" class="tsx001a-explain-error">
                                {{ vm.explainError }}
                            </div>
                            <div v-else class="tsx001a-explain-empty">
                                {{ t('TSX001A_NO_VALUE') }}
                            </div>
                        </div>
                    </div>

                    <!-- Table Section -->
                    <div class="tsx001a-section tsx001a-section--table">
                        <h2 class="tsx001a-section__title">{{ t('TSX001A_SECTION_TABLE') }}</h2>
                        <div class="tsx001a-table-wrap">
                            <table class="tsx001a-data-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">Chỉ tiêu khả dụng</th>
                                        <th
                                            v-for="p of vm.visiblePeriods"
                                            :key="p"
                                            scope="col"
                                        >
                                            {{ p }}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr>
                                        <td>{{ t('TSX001A_ROW_ROE') }}</td>
                                        <td
                                            v-for="p of vm.visiblePeriods"
                                            :key="p"
                                        >
                                            {{ vm.getDupontRoe(p) }}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>{{ t('TSX001A_ROW_ROIC') }}</td>
                                        <td
                                            v-for="p of vm.visiblePeriods"
                                            :key="p"
                                        >
                                            {{ vm.getDupontRoic(p) }}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>{{ t('TSX001A_ROW_SPREAD') }}</td>
                                        <td
                                            v-for="p of vm.visiblePeriods"
                                            :key="p"
                                        >
                                            {{ vm.getDupontSpread(p) }}
                                        </td>
                                    </tr>
                                    <tr>
                                        <td>{{ t('TSX001A_ROW_ZSCORE') }}</td>
                                        <td
                                            v-for="p of vm.visiblePeriods"
                                            :key="p"
                                        >
                                            {{ vm.getDupontZScore(p) }}
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Z-ACTION: Hint + FX -->
            <footer class="z-action tsx001a-action">
                <span class="tsx001a-hint">{{ t('TSX001A_ACTION_HINT') }}</span>
                <nts-button
                    :text="t('TSX001A_ACTION_FX')"
                    variant="transparent"
                    type="button"
                />
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx001a-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx001a-toast--error': toast.isError}"
                    class="tsx001a-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx001.a.style.css"></style>