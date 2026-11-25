<script lang="ts" setup>
/**
 * FRM 102 — A: Môi trường kiểm tra Công thức
 * Template only — mọi logic/binding nằm ở `./frm102.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import type {TheLoai} from './frm102.a.vm';

import {t} from './frm102.a.vm';

const vm = getModel('FRM102_A');

function handleBack() {
    vm.showToast(t('FRM102_27'), false);
}

function handleRunAll() {
    void vm.runAllTests();
}

function handleRunTest(testCase: any) {
    void vm.runSelectedTest(testCase);
}

function handleSelectTest(testCase: any) {
    vm.selectTest(testCase);
}

function handleSearch(e: Event) {
    const input = e.target as HTMLInputElement;
    vm.setSearch(input.value);
}

function handleGroupChange(group: string) {
    vm.setGroupFilter(group as TheLoai);
}

function handleStatusChange(status: string) {
    vm.setStatusFilter(status);
}

function handleClearFilters() {
    vm.clearFilters();
}

function handleRetry() {
    void vm.retry();
}

function onKeyDown(e: KeyboardEvent) {
    if (e.key === 'Escape') {
        vm.selectTest(null as any);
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
    <app-page-layout :max-width="1400" align="center" class="frm102-a-page">
        <div class="frm102-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <nts-button
                        :text="t('FRM102_27')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleBack"
                    />
                    <h1 class="screen-title">{{ t('FRM102_1') }}</h1>
                    <p class="screen-subtitle">Chạy kiểm tra công thức, so sánh kết quả thực tế vs kỳ vọng</p>
                </div>
                <div class="screen-header__right">
                    <nts-button
                        :text="t('FRM102_2')"
                        variant="primary"
                        size="small"
                        type="button"
                        :disabled="vm.isRunningTests"
                        @click="handleRunAll"
                    />
                </div>
            </header>

            <!-- Z-SUB: Search + Filter -->
            <section class="z-sub frm102-sub" role="region" aria-label="Bộ lọc kiểm tra công thức">
                <div class="frm102-search-filter">
                    <nts-input
                        :placeholder="t('FRM001_7')"
                        @input="handleSearch"
                    />
                    <nts-select
                        :value="vm.query.group || ''"
                        @change="handleGroupChange"
                    >
                        <option value="">{{ t('FRM102_9') }}</option>
                        <option value="RATIO">{{ t('FRM001_3') }}</option>
                        <option value="GROWTH">{{ t('FRM102_28') }}</option>
                        <option value="LEVERAGE">{{ t('FRM102_29') }}</option>
                        <option value="CASH_FLOW">{{ t('FRM102_30') }}</option>
                        <option value="CUSTOM">{{ t('FRM001_6') }}</option>
                    </nts-select>
                    <nts-select
                        :value="vm.query.status || ''"
                        @change="handleStatusChange"
                    >
                        <option value="">{{ t('FRM102_10') }}</option>
                        <option value="PENDING">{{ t('FRM102_22') }}</option>
                        <option value="PASSED">{{ t('FRM102_23') }}</option>
                        <option value="FAILED">{{ t('FRM102_24') }}</option>
                        <option value="ERROR">{{ t('FRM102_25') }}</option>
                    </nts-select>
                    <nts-button
                        :text="t('FRM001_2')"
                        variant="transparent"
                        size="small"
                        type="button"
                        @click="handleClearFilters"
                    />
                </div>
            </section>

            <!-- Z-WORK: Test Results -->
            <section class="z-work frm102-work" role="region" aria-label="Kết quả kiểm tra công thức">

                <!-- Summary -->
                <div class="frm102-summary">
                    <div class="frm102-summary__card">
                        <div class="frm102-summary__value">{{ vm.testCases.length }}</div>
                        <div class="frm102-summary__label">{{ t('FRM102_7') }}</div>
                    </div>
                    <div class="frm102-summary__card frm102-summary__card--passed">
                        <div class="frm102-summary__value">{{ vm.passedCount }}</div>
                        <div class="frm102-summary__label">{{ t('FRM102_23') }}</div>
                    </div>
                    <div class="frm102-summary__card frm102-summary__card--failed">
                        <div class="frm102-summary__value">{{ vm.failedCount }}</div>
                        <div class="frm102-summary__label">{{ t('FRM102_24') }}</div>
                    </div>
                    <div class="frm102-summary__card frm102-summary__card--error">
                        <div class="frm102-summary__value">{{ vm.errorCount }}</div>
                        <div class="frm102-summary__label">{{ t('FRM102_25') }}</div>
                    </div>
                </div>

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="frm102-state frm102-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm102-state__title">{{ t('FRM102_17') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="frm102-state frm102-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="frm102-state__title">{{ t('FRM102_16') }}</div>
                    <div class="frm102-state__message">{{ vm.errorMessage }}</div>
                    <div class="frm102-state__actions">
                        <nts-button
                            :text="t('FRM102_26')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- EMPTY -->
                <div
                    v-else-if="vm.screenState === 'EMPTY'"
                    class="frm102-state frm102-state--empty"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm102-state__title">{{ t('FRM102_16') }}</div>
                </div>

                <!-- RUNNING -->
                <div
                    v-else-if="vm.isRunningTests"
                    class="frm102-state frm102-state--running"
                    role="status"
                    aria-live="polite"
                >
                    <div class="frm102-state__title>{{ t('FRM102_18') }}</div>
                </div>

                <!-- LOADED: Test Table -->
                <div v-else class="frm102-content-wrap">
                    <div class="frm102-table-wrap">
                        <table class="frm102-data-table" role="grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ t('FRM102_7') }}</th>
                                    <th scope="col">{{ t('FRM102_8') }}</th>
                                    <th scope="col">{{ t('FRM102_9') }}</th>
                                    <th scope="col">{{ t('FRM102_10') }}</th>
                                    <th scope="col">{{ t('FRM102_11') }}</th>
                                    <th scope="col">{{ t('FRM102_12') }}</th>
                                    <th scope="col">{{ t('FRM102_13') }}</th>
                                    <th scope="col"></th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="testCase in vm.testCases"
                                    :key="testCase.id"
                                    :class="{'frm102-row--selected': vm.selectedTest?.id === testCase.id}"
                                    @click="handleSelectTest(testCase)"
                                >
                                    <td>{{ testCase.maCongThuc }}</td>
                                    <td>{{ testCase.tenCongThuc }}</td>
                                    <td>{{ vm.getTypeLabel(testCase.theLoai) }}</td>
                                    <td>
                                        <span
                                            :class="[
                                                'frm102-status-badge',
                                                'frm102-status--' + testCase.status.toLowerCase(),
                                            ]"
                                        >
                                            {{ vm.getStatusLabel(testCase.status) }}
                                        </span>
                                    </td>
                                    <td>{{ vm.formatNumber(testCase.expectedResult) }}</td>
                                    <td>{{ vm.formatNumber(testCase.actualResult) }}</td>
                                    <td>{{ testCase.tolerance }}</td>
                                    <td class="frm102-cell-actions">
                                        <nts-button
                                            :text="testCase.status === 'PENDING' ? t('FRM102_2') : t('FRM102_26')"
                                            variant="primary"
                                            size="small"
                                            type="button"
                                            :disabled="vm.isRunningTests"
                                            @click.stop="handleRunTest(testCase)"
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <!-- Detail Panel -->
                    <div
                        v-if="vm.selectedTest"
                        class="frm102-detail-panel"
                    >
                        <div class="frm102-detail-header">
                            <h2 class="frm102-detail__title">
                                {{ vm.selectedTest.tenCongThuc }} ({{ vm.selectedTest.maCongThuc }})
                            </h2>
                            <nts-button
                                :text="t('FRM102_27')"
                                variant="transparent"
                                size="small"
                                type="button"
                                @click="() => vm.selectTest(null as any)"
                            />
                        </div>

                        <div class="frm102-detail-body">
                            <div class="frm102-detail-section">
                                <h3 class="frm102-detail__section-title">{{ t('FRM102_15') }}</h3>
                                <div class="frm102-detail__expression">{{ vm.selectedTest.bieuThuc }}</div>
                            </div>

                            <div class="frm102-detail-section">
                                <h3 class="frm102-detail__section-title">{{ t('FRM102_14') }}</h3>
                                <ul class="frm102-detail__variables">
                                    <li
                                        v-for="variable in vm.selectedTest.bienSo"
                                        :key="variable"
                                    >
                                        {{ variable }} = {{ vm.selectedTest.inputs[variable] ?? '—' }}
                                    </li>
                                </ul>
                            </div>

                            <div class="frm102-detail-section">
                                <h3 class="frm102-detail__section-title">{{ t('FRM102_11') }}</h3>
                                <div class="frm102-detail__result">{{ vm.formatNumber(vm.selectedTest.expectedResult) }}</div>
                            </div>

                            <div class="frm102-detail-section">
                                <h3 class="frm102-detail__section-title">{{ t('FRM102_12') }}</h3>
                                <div
                                    :class="['frm102-detail__result', 'frm102-detail__result--' + vm.selectedTest.status.toLowerCase()]"
                                >
                                    {{ vm.formatNumber(vm.selectedTest.actualResult) }}
                                </div>
                            </div>

                            <div class="frm102-detail-section">
                                <h3 class="frm102-detail__section-title">{{ t('FRM102_10') }}</h3>
                                <div
                                    :class="['frm102-status-badge', 'frm102-status--' + vm.selectedTest.status.toLowerCase()]"
                                >
                                    {{ vm.getStatusLabel(vm.selectedTest.status) }}
                                </div>
                            </div>
                        </div>

                        <div class="frm102-detail-actions">
                            <nts-button
                                :text="vm.selectedTest.status === 'PENDING' ? t('FRM102_2') : t('FRM102_26')"
                                variant="primary"
                                type="button"
                                :disabled="vm.isRunningTests"
                                @click.stop="handleRunTest(vm.selectedTest)"
                            />
                        </div>
                    </div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="frm102-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'frm102-toast--error': toast.isError}"
                    class="frm102-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./frm102.a.style.css"></style>
