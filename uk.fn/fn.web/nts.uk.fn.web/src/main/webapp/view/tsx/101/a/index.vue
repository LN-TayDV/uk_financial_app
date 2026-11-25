<script lang="ts" setup>
/**
 * TSX 101 — A: Metric yêu thích & dải kỳ mặc định
 * Template only — mọi logic/binding nằm ở `./tsx101.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './tsx101.a.vm';

const vm = getModel('TSX101_A');

function handleToggle(code: string, checked: boolean) {
    vm.toggleMetric(code, checked);
}

function handleFromChange(pid: string) {
    vm.setFromPeriod(pid);
}

function handleToChange(pid: string) {
    vm.setToPeriod(pid);
}

function handleSave() {
    void vm.save();
}

function handleCancel() {
    vm.cancel();
}

function handleReset() {
    vm.reset();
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
    <app-page-layout :max-width="1400" align="center" class="tsx101a-page">
        <div class="tsx101a-container">
            <!-- Z-CMD: Header -->
            <header class="z-cmd tsx101a-cmd">
                <div class="tsx101a-header">
                    <h1 class="tsx101a-title">{{ t('TSX101A_TITLE') }}</h1>
                    <p class="tsx101a-subtitle">{{ t('TSX101A_SUBTITLE') }}</p>
                </div>
            </header>

            <!-- Z-WORK -->
            <section class="z-work tsx101a-work">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx101a-state tsx101a-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx101a-state__title">{{ t('TSX101A_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx101a-state tsx101a-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx101a-state__title">{{ t('TSX101A_ERROR') }}</div>
                    <div class="tsx101a-state__actions">
                        <nts-button
                            :text="t('TSX101A_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx101a-content-wrap">

                    <!-- Section: Chỉ tiêu khả dụng -->
                    <div class="tsx101a-section">
                        <h2 class="tsx101a-section__title">{{ t('TSX101A_SECTION_METRICS') }}</h2>
                        <div class="tsx101a-count">{{ vm.countLabel }}</div>
                        <div class="tsx101a-table-wrap">
                            <table class="tsx101a-metrics-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col" style="width:40px"></th>
                                        <th scope="col">{{ t('TSX101A_COL_CODE') }}</th>
                                        <th scope="col">{{ t('TSX101A_COL_NAME') }}</th>
                                        <th scope="col">{{ t('TSX101A_COL_GROUP') }}</th>
                                        <th scope="col">{{ t('TSX101A_COL_PHASE') }}</th>
                                        <th scope="col">{{ t('TSX101A_COL_STATUS') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="m of vm.activeMetrics"
                                        :key="m.code"
                                        class="tsx101a-metric-row"
                                    >
                                        <td class="tsx101a-checkbox-cell">
                                            <nts-checkbox
                                                :checked="vm.isSelected(m.code)"
                                                :disabled="vm.isDisabled(m)"
                                                :title="vm.statusReason(m) || undefined"
                                                @change="(checked: unknown) => handleToggle(m.code, checked as boolean)"
                                            />
                                        </td>
                                        <td class="tsx101a-code-cell">{{ m.code }}</td>
                                        <td class="tsx101a-name-cell">{{ m.name }}</td>
                                        <td class="tsx101a-group-cell">{{ m.group }}</td>
                                        <td class="tsx101a-phase-cell">{{ m.phase }}</td>
                                        <td class="tsx101a-status-cell">
                                            <span class="tsx101a-status-badge" :class="'tsx101a-status--' + m.status">
                                                {{ vm.statusBadge(m) }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Section: Dải kỳ mặc định -->
                    <div class="tsx101a-section">
                        <h2 class="tsx101a-section__title">{{ t('TSX101A_SECTION_RANGE') }}</h2>
                        <div class="tsx101a-range-row">
                            <nts-select
                                :label="t('TSX101A_FIELD_FROM')"
                                :value="vm.fromPeriod"
                                :options="vm.spine?.availablePeriods ?? []"
                                size="small"
                                @change="handleFromChange"
                            />
                            <nts-select
                                :label="t('TSX101A_FIELD_TO')"
                                :value="vm.toPeriod"
                                :options="vm.spine?.availablePeriods ?? []"
                                size="small"
                                @change="handleToChange"
                            />
                        </div>
                        <div v-if="!vm.rangeValid()" class="tsx101a-range-error" role="alert">
                            {{ t('TSX101A_ERROR_RANGE') }}
                        </div>
                    </div>

                    <!-- Section: Nơi lưu -->
                    <div class="tsx101a-section tsx101a-section--storage">
                        <h2 class="tsx101a-section__title">{{ t('TSX101A_SECTION_STORAGE') }}</h2>
                        <p class="tsx101a-storage-note">{{ t('TSX101A_STORAGE_NOTE') }}</p>
                        <p class="tsx101a-storage-key">{{ t('TSX101A_STORAGE_KEY') }}</p>
                    </div>

                </div>
            </section>

            <!-- Z-ACTION -->
            <footer class="z-action tsx101a-action">
                <div class="tsx101a-action-group">
                    <nts-button
                        :text="t('TSX101A_ACTION_RESET')"
                        variant="transparent"
                        type="button"
                        @click="handleReset"
                    />
                    <nts-button
                        :text="t('TSX101A_ACTION_CANCEL')"
                        variant="transparent"
                        type="button"
                        :disabled="!vm.hasChanges"
                        @click="handleCancel"
                    />
                    <nts-button
                        :text="t('TSX101A_ACTION_SAVE')"
                        variant="primary"
                        type="button"
                        :disabled="!vm.canSave"
                        @click="handleSave"
                    />
                </div>
                <div class="tsx101a-mock-notice">{{ t('TSX101A_MOCK_NOTICE') }}</div>
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx101a-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx101a-toast--error': toast.isError}"
                    class="tsx101a-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx101.a.style.css"></style>
