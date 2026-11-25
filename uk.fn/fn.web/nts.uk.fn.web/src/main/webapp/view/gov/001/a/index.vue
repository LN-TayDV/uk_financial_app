<script lang="ts" setup>
/**
 * GOV 001 — A: Chốt kỳ báo cáo
 * Template only — mọi logic/binding nằm ở `./gov001.a.vm.ts`.
 */

import {onMounted, onUnmounted} from 'vue';

import {t} from './gov001.a.vm';

const vm = getModel('GOV001_A');

function handleSelectMode(mode: 'SINGLE' | 'WIZARD') {
    vm.setMode(mode);
}

function handleSelectPeriod(periodId: string) {
    vm.selectPeriod(periodId);
}

function handleCertify() {
    void vm.certifySingle();
}

function handleReopen() {
    void vm.reopenSingle();
}

function handleExportReport() {
    vm.showToast(t('GOV001_7'), false);
}

function handleWizardNext() {
    vm.nextWizardStep();
}

function handleWizardPrev() {
    vm.prevWizardStep();
}

function handleWizardCertify() {
    void vm.certifyWizard();
}

function handleSetWizardRange(from: string, to: string) {
    vm.setWizardRange(from, to);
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
    <app-page-layout :max-width="1200" align="center" class="gov001-a-page">
        <div class="gov001-container">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <h1 class="screen-title">{{ t('GOV001_1') }}</h1>
                    <p class="screen-subtitle">Xác minh đủ nguồn VAS-compliant trước khi chốt kỳ</p>
                </div>
            </header>

            <!-- Z-CMD: Mode Tabs + Export -->
            <div class="gov001-command-bar" role="toolbar" aria-label="Chọn chế độ chốt kỳ">
                <div class="gov001-mode-tabs">
                    <nts-button
                        :text="t('GOV001_2')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'gov001-tab--active': vm.mode === 'SINGLE'}"
                        @click="handleSelectMode('SINGLE')"
                    />
                    <nts-button
                        :text="t('GOV001_3')"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{'gov001-tab--active': vm.mode === 'WIZARD'}"
                        @click="handleSelectMode('WIZARD')"
                    />
                </div>
                <nts-button
                    :text="t('GOV001_7')"
                    variant="default"
                    type="button"
                    @click="handleExportReport"
                />
            </div>

            <!-- Z-SUB: Period Chips + Readiness Checklist -->
            <section class="z-sub gov001-sub" role="region" aria-label="Chọn kỳ và checklist sẵn sàng">
                <div class="gov001-period-chips">
                    <span class="gov001-label">{{ t('GOV001_11') }}</span>
                    <nts-button
                        v-for="p in vm.periods"
                        :key="p.id"
                        :text="p.label"
                        variant="transparent"
                        size="small"
                        type="button"
                        :class="{
                            'gov001-chip--active': vm.selectedPeriod === p.id,
                            'gov001-chip--certified': vm.isCertified && vm.selectedPeriod === p.id,
                        }"
                        @click="handleSelectPeriod(p.id)"
                    />
                </div>

                <div class="gov001-readiness-card">
                    <h2 class="gov001-readiness__title">Readiness Checklist — VAS Compliance</h2>
                    <ul class="gov001-readiness__list">
                        <li
                            v-for="item in vm.readiness?.items || []"
                            :key="item.id"
                            class="gov001-readiness__item"
                        >
                            <span class="gov001-readiness__icon">{{ vm.getReadinessIcon(item.status) }}</span>
                            <span class="gov001-readiness__label">{{ item.label }}</span>
                            <span class="gov001-readiness__detail">{{ item.detail }}</span>
                            <a
                                v-if="item.relatedScreen"
                                :href="'#' + item.relatedScreen"
                                class="gov001-readiness__link"
                            >
                                → {{ item.relatedScreen }}
                            </a>
                        </li>
                    </ul>
                    <div class="gov001-readiness__summary">
                        <span
                            :class="{
                                'gov001-summary--ok': vm.allOK,
                                'gov001-summary--blocker': !vm.allOK && vm.blockers.length > 0,
                            }"
                        >
                            {{ vm.allOK ? t('GOV001_17') : t('GOV001_16') }} ({{ vm.blockers.length }} blocker)
                        </span>
                    </div>
                </div>
            </section>

            <!-- Z-WORK: Certification Panel + Wizard -->
            <section class="z-work gov001-work" role="region" aria-label="Chứng thực kỳ báo cáo">

                <!-- LOADING -->
                <div
                    v-if="vm.screenState === 'LOADING'"
                    class="gov001-state gov001-state--loading"
                    role="status"
                    aria-live="polite"
                >
                    <div class="gov001-state__title">{{ t('GOV001_12') }}</div>
                </div>

                <!-- ERROR -->
                <div
                    v-else-if="vm.screenState === 'ERROR'"
                    class="gov001-state gov001-state--error"
                    role="alert"
                    aria-live="assertive"
                >
                    <div class="gov001-state__title">{{ t('GOV001_24') }}</div>
                    <div class="gov001-state__message">{{ vm.errorMessage }}</div>
                    <div class="gov001-state__actions">
                        <nts-button
                            :text="t('GOV001_25')"
                            variant="primary"
                            type="button"
                            @click="handleRetry"
                        />
                    </div>
                </div>

                <!-- BLOCKED -->
                <div
                    v-else-if="vm.screenState === 'BLOCKED'"
                    class="gov001-state gov001-state--blocked"
                    role="status"
                    aria-live="polite"
                >
                    <div class="gov001-state__title">{{ t('GOV001_19') }}</div>
                    <ul class="gov001-blocker-list">
                        <li v-for="b in vm.blockers" :key="b.id">{{ b.label }}: {{ b.detail }}</li>
                    </ul>
                </div>

                <!-- SINGLE MODE: Certification Panel -->
                <div
                    v-else-if="vm.mode === 'SINGLE'"
                    class="gov001-cert-panel"
                >
                    <div class="gov001-cert-card">
                        <div class="gov001-cert-header">
                            <h2 class="gov001-cert__title">Certification Panel</h2>
                            <span
                                class="gov001-cert__badge"
                                :class="{'gov001-cert-badge--certified': vm.isCertified}"
                            >
                                {{ vm.isCertified ? t('GOV001_14') : 'Draft' }}
                            </span>
                        </div>

                        <div class="gov001-cert-body">
                            <div class="gov001-cert__row">
                                <span class="gov001-cert__label">Certification ID:</span>
                                <span class="gov001-cert__value">{{ vm.certification?.certificationId || '—' }}</span>
                            </div>
                            <div class="gov001-cert__row">
                                <span class="gov001-cert__label">Period:</span>
                                <span class="gov001-cert__value">{{ vm.selectedPeriod }}</span>
                            </div>
                            <div class="gov001-cert__row">
                                <span class="gov001-cert__label">Company:</span>
                                <span class="gov001-cert__value">Cty TNHH ABC</span>
                            </div>
                            <div class="gov001-cert__row">
                                <span class="gov001-cert__label">Standard:</span>
                                <span class="gov001-cert__value">TT 99/2025</span>
                            </div>
                            <div class="gov001-cert__row">
                                <span class="gov001-cert__label">Certified at:</span>
                                <span class="gov001-cert__value">{{ vm.certification?.certifiedAt || '—' }}</span>
                            </div>
                            <div class="gov001-cert__row">
                                <span class="gov001-cert__label">Certified by:</span>
                                <span class="gov001-cert__value">{{ vm.certification?.certifiedBy || '—' }}</span>
                            </div>
                            <div class="gov001-cert__row">
                                <span class="gov001-cert__label">paramHash:</span>
                                <span class="gov001-cert__value">{{ vm.certification?.paramHash || '—' }}</span>
                            </div>
                        </div>

                        <div class="gov001-cert-actions">
                            <nts-button
                                :text="t('GOV001_4')"
                                variant="primary"
                                type="button"
                                :disabled="!vm.canCertify || vm.isCertified"
                                @click="handleCertify"
                            />
                            <nts-button
                                :text="t('GOV001_5')"
                                variant="transparent"
                                type="button"
                                :disabled="!vm.canReopen"
                                @click="handleReopen"
                            />
                        </div>
                    </div>
                </div>

                <!-- WIZARD MODE -->
                <div
                    v-else-if="vm.mode === 'WIZARD'"
                    class="gov001-wizard"
                >
                    <div class="gov001-wizard-stepper">
                        <div
                            v-for="(step, idx) in [1, 2, 3]"
                            :key="step"
                            class="gov001-wizard-step"
                            :class="{
                                'gov001-wizard-step--active': vm.wizardStep === step,
                                'gov001-wizard-step--done': vm.wizardStep > step,
                            }"
                        >
                            {{ step }}
                        </div>
                    </div>

                    <!-- Step 1: Select Range -->
                    <div v-if="vm.wizardStep === 1" class="gov001-wizard-step-content">
                        <h2 class="gov001-wizard__title">Chọn dải kỳ</h2>
                        <div class="gov001-wizard__range">
                            <label class="gov001-wizard__label">Từ kỳ:</label>
                            <select
                                class="gov001-wizard__select"
                                :value="vm.wizardFrom"
                                @change="(e: Event) => vm.setWizardRange((e.target as HTMLSelectElement).value, vm.wizardTo)"
                            >
                                <option v-for="p in vm.periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                            </select>
                            <label class="gov001-wizard__label">Đến kỳ:</label>
                            <select
                                class="gov001-wizard__select"
                                :value="vm.wizardTo"
                                @change="(e: Event) => vm.setWizardRange(vm.wizardFrom, (e.target as HTMLSelectElement).value)"
                            >
                                <option v-for="p in vm.periods" :key="p.id" :value="p.id">{{ p.label }}</option>
                            </select>
                        </div>
                        <div class="gov001-wizard__actions">
                            <nts-button
                                :text="t('GOV001_26')"
                                variant="transparent"
                                type="button"
                                :disabled="vm.wizardStep <= 1"
                                @click="handleWizardPrev"
                            />
                            <nts-button
                                :text="'Tiếp tục'"
                                variant="primary"
                                type="button"
                                @click="handleWizardNext"
                            />
                        </div>
                    </div>

                    <!-- Step 2: Readiness -->
                    <div v-if="vm.wizardStep === 2" class="gov001-wizard-step-content">
                        <h2 class="gov001-wizard__title">Xem checklist readiness</h2>
                        <div class="gov001-readiness-summary">
                            <span>{{ vm.allOK ? t('GOV001_17') : t('GOV001_16') }}</span>
                            <span>({{ vm.blockers.length }} blocker)</span>
                        </div>
                        <div class="gov001-wizard__actions">
                            <nts-button
                                :text="t('GOV001_26')"
                                variant="transparent"
                                type="button"
                                :disabled="vm.wizardStep <= 1"
                                @click="handleWizardPrev"
                            />
                            <nts-button
                                :text="'Tiếp tục'"
                                variant="primary"
                                type="button"
                                :disabled="vm.wizardStep >= 3"
                                @click="handleWizardNext"
                            />
                        </div>
                    </div>

                    <!-- Step 3: Confirm -->
                    <div v-if="vm.wizardStep === 3" class="gov001-wizard-step-content">
                        <h2 class="gov001-wizard__title">Xác nhận chốt dải kỳ</h2>
                        <div class="gov001-wizard__confirm">
                            <p>Chốt kỳ từ {{ vm.wizardFrom }} đến {{ vm.wizardTo }}</p>
                            <p v-if="!vm.allOK" class="gov001-wizard__warning">{{ t('GOV001_22') }}</p>
                        </div>
                        <div class="gov001-wizard__actions">
                            <nts-button
                                :text="t('GOV001_26')"
                                variant="transparent"
                                type="button"
                                :disabled="vm.wizardStep <= 1"
                                @click="handleWizardPrev"
                            />
                            <nts-button
                                :text="t('GOV001_9')"
                                variant="primary"
                                type="button"
                                :disabled="!vm.allOK || vm.screenState === 'CERTIFYING'"
                                @click="handleWizardCertify"
                            />
                        </div>
                    </div>
                </div>

                <!-- Empty state -->
                <div v-else class="gov001-empty">
                    <div class="gov001-state__title">{{ t('GOV001_13') }}</div>
                </div>
            </section>

            <!-- Toast Region -->
            <div aria-live="polite" class="gov001-toast-region" role="status">
                <div
                    v-for="toast in vm.toastList"
                    :key="toast.id"
                    :class="{'gov001-toast--error': toast.isError}"
                    class="gov001-toast"
                >
                    {{ toast.message }}
                </div>
            </div>
        </div>
    </app-page-layout>
</template>

<style scoped src="./gov001.a.style.css"></style>