<script lang="ts" setup>
/**
 * TSX 102 — A: Period spine & horizon
 * Template only — mọi logic/binding nằm ở `./tsx102.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './tsx102.a.vm';

const vm = getModel('TSX102_A');

function handleGrainChange(val: string) {
    vm.setGrain(val);
}

function handleSpanChange(val: string) {
    vm.setCompareSpan(val);
}

function handleSave() {
    void vm.save();
}

function handleCancel() {
    vm.cancel();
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
    <app-page-layout :max-width="1400" align="center" class="tsx102a-page">
        <div class="tsx102a-container">
            <!-- Z-CMD: Header -->
            <header class="z-cmd tsx102a-cmd">
                <div class="tsx102a-header">
                    <h1 class="tsx102a-title">{{ t('TSX102A_TITLE') }}</h1>
                    <p class="tsx102a-subtitle">{{ t('TSX102A_SUBTITLE') }}</p>
                </div>
            </header>

            <!-- Z-WORK -->
            <section class="z-work tsx102a-work">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="tsx102a-state tsx102a-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="tsx102a-state__title">{{ t('TSX102A_LOADING') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="tsx102a-state tsx102a-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="tsx102a-state__title">{{ t('TSX102A_ERROR') }}</div>
                    <div v-if="vm.saveError" class="tsx102a-state__subtitle">{{ vm.saveError }}</div>
                    <div class="tsx102a-state__actions">
                        <nts-button
                            :text="t('TSX102A_RETRY')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- LOADED -->
                <div v-else class="tsx102a-content-wrap">

                    <!-- Section: Horizon (grain + compareSpan) -->
                    <div class="tsx102a-section">
                        <h2 class="tsx102a-section__title">{{ t('TSX102A_SECTION_HORIZON') }}</h2>
                        <div class="tsx102a-form-row">
                            <nts-select
                                :label="t('TSX102A_FIELD_GRAIN')"
                                :value="vm.grain"
                                :options="vm.grainOptions"
                                option-label="labelKey"
                                option-value="value"
                                size="small"
                                @change="handleGrainChange"
                            />
                            <nts-select
                                :label="t('TSX102A_FIELD_COMPARE_SPAN')"
                                :value="vm.compareSpan"
                                :options="vm.spanOptions"
                                option-label="labelKey"
                                option-value="value"
                                size="small"
                                @change="handleSpanChange"
                            />
                        </div>
                        <div v-if="!vm.validateGrain(vm.grain)" class="tsx102a-field-error" role="alert">
                            {{ t('TSX102A_ERROR_GRAIN') }}
                        </div>
                        <div v-if="!vm.validateSpan(vm.compareSpan)" class="tsx102a-field-error" role="alert">
                            {{ t('TSX102A_ERROR_SPAN') }}
                        </div>
                    </div>

                    <!-- Section: Kỳ hiện hành (read-only, SYS-105) -->
                    <div class="tsx102a-section tsx102a-section--readonly">
                        <h2 class="tsx102a-section__title">{{ t('TSX102A_SECTION_CURRENT') }}</h2>
                        <dl class="tsx102a-def-list">
                            <dt>{{ t('TSX102A_COL_PERIOD') }}</dt>
                            <dd>{{ vm.currentPeriodId }}</dd>
                            <dt>Kỳ hiện hành</dt>
                            <dd>{{ vm.currentPeriodLabel }}</dd>
                        </dl>
                        <p class="tsx102a-readonly-note">{{ t('TSX102A_OWNERSHIP_NOTE') }}</p>
                    </div>

                    <!-- Section: Các kỳ hiện có -->
                    <div class="tsx102a-section">
                        <h2 class="tsx102a-section__title">{{ t('TSX102A_SECTION_AVAILABLE') }}</h2>
                        <div v-if="vm.hasPeriodListMismatch" class="tsx102a-mismatch-warning" role="status">
                            {{ t('TSX102A_SPINE_MISMATCH') }}
                        </div>
                        <div class="tsx102a-table-wrap">
                            <table class="tsx102a-periods-table" role="grid">
                                <thead>
                                    <tr>
                                        <th scope="col">{{ t('TSX102A_COL_PERIOD') }}</th>
                                        <th scope="col">{{ t('TSX102A_COL_READINESS') }}</th>
                                        <th scope="col">{{ t('TSX102A_COL_CERT') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="p of vm.insightPeriods"
                                        :key="p.periodId"
                                        class="tsx102a-period-row"
                                    >
                                        <td class="tsx102a-period-cell">{{ p.periodId }}</td>
                                        <td class="tsx102a-readiness-cell">{{ p.readiness }}</td>
                                        <td class="tsx102a-cert-cell">
                                            <span class="tsx102a-cert-badge" :class="'tsx102a-cert--' + p.certStatus.toLowerCase()">
                                                {{ p.certStatus }}
                                            </span>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </div>

                    <!-- Section: Phạm vi sở hữu -->
                    <div class="tsx102a-section tsx102a-section--ownership">
                        <h2 class="tsx102a-section__title">{{ t('TSX102A_SECTION_OWNERSHIP') }}</h2>
                        <p class="tsx102a-ownership-warn">{{ t('TSX102A_OWNERSHIP_WARN') }}</p>
                    </div>

                </div>
            </section>

            <!-- Z-ACTION -->
            <footer class="z-action tsx102a-action">
                <div class="tsx102a-action-group">
                    <nts-button
                        :text="t('TSX102A_ACTION_CANCEL')"
                        variant="transparent"
                        type="button"
                        :disabled="!vm.hasChanges"
                        @click="handleCancel"
                    />
                    <nts-button
                        :text="t('TSX102A_ACTION_SAVE')"
                        variant="primary"
                        type="button"
                        :disabled="!vm.canSave"
                        @click="handleSave"
                    />
                </div>
                <div class="tsx102a-mock-notice">{{ t('TSX102A_MOCK_NOTICE') }}</div>
            </footer>

            <!-- Toast Region -->
            <div aria-live="polite" class="tsx102a-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'tsx102a-toast--error': toast.isError}"
                    class="tsx102a-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./tsx102.a.style.css"></style>
