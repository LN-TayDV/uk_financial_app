<template>
    <screen-template :title="t('GOV001_1')" screen-id="GOV001A">
        <div class="gov001">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- ===== Z-CMD: Tabs + Export ===== -->
            <header class="z-cmd">
                <div class="tab-strip">
                    <button
                        class="tab"
                        :class="{ 'tab--active': mode === 'single' }"
                        @click="setMode('single')"
                    >
                        {{ t('GOV001_2') }}
                    </button>
                    <button
                        class="tab"
                        :class="{ 'tab--active': mode === 'wizard' }"
                        @click="setMode('wizard')"
                    >
                        {{ t('GOV001_3') }}
                    </button>
                </div>
                <div class="cmd-actions">
                    <button class="cmd-btn cmd-btn--outline" @click="onExport">{{ t('GOV001_7') }}</button>
                </div>
            </header>

            <!-- ===== Z-SUB: Period chips ===== -->
            <section class="z-sub">
                <div class="chip-group">
                    <span class="chip-label">{{ t('GOV001_11') }}</span>
                    <button
                        v-for="chip in periodChips"
                        :key="chip.id"
                        class="period-chip"
                        :class="{
                            'period-chip--selected': chip.selected,
                            'period-chip--certified': chip.certified,
                        }"
                        @click="selectPeriod(chip)"
                    >
                        {{ chip.label }}
                    </button>
                </div>
            </section>

            <!-- ===== Z-WORK ===== -->
            <section class="z-work">

                <!-- Single Mode -->
                <div v-if="mode === 'single'" class="single-mode">

                    <!-- Readiness Checklist -->
                    <div class="readiness-card">
                        <div class="readiness-header">
                            <h3 class="readiness-title">Readiness Checklist (VAS compliance)</h3>
                            <span class="readiness-summary" :class="allOK ? 'summary--ok' : 'summary--blocker'">
                                {{ allOK ? t('GOV001_17') : t('GOV001_16') }} ({{ blockers.length }} blocker{{ blockers.length > 1 ? 's' : '' }})
                            </span>
                        </div>
                        <div class="readiness-list">
                            <div
                                v-for="item in readinessItems"
                                :key="item.id"
                                class="readiness-item"
                            >
                                <span class="readiness-icon">{{ getReadinessIcon(item.status) }}</span>
                                <span class="readiness-label">{{ item.label }}</span>
                                <span class="readiness-detail">{{ item.detail }}</span>
                                <span class="readiness-status" :class="getStatusClass(item.status)">
                                    {{ getReadinessLabel(item.status) }}
                                </span>
                                <a
                                    v-if="item.relatedScreen"
                                    class="readiness-link"
                                    @click.prevent="goToRelated(item.relatedScreen)"
                                >
                                    →
                                </a>
                            </div>
                        </div>
                        <div class="readiness-legend">
                            <span>✅ = OK · ⏳ = Warning · 🔴 = Blocker (cannot certify)</span>
                        </div>
                    </div>

                    <!-- Certification Panel -->
                    <div class="cert-panel">
                        <div class="cert-header">
                            <h3 class="cert-title">Certification Panel</h3>
                            <span class="cert-badge" :class="certStatusClass">{{ certificationPanel.status }}</span>
                        </div>
                        <div class="cert-body">
                            <div class="cert-row">
                                <span class="cert-label">Certification ID:</span>
                                <span class="cert-value">{{ certificationPanel.certificationId || '—' }}</span>
                            </div>
                            <div class="cert-row">
                                <span class="cert-label">Period:</span>
                                <span class="cert-value">{{ certificationPanel.periodId || selectedPeriodId }}</span>
                            </div>
                            <div class="cert-row">
                                <span class="cert-label">DN:</span>
                                <span class="cert-value">{{ certificationPanel.companyName }}</span>
                            </div>
                            <div class="cert-row">
                                <span class="cert-label">Chế độ:</span>
                                <span class="cert-value">{{ certificationPanel.accountingStandard }}</span>
                            </div>
                            <div class="cert-row">
                                <span class="cert-label">Certified at:</span>
                                <span class="cert-value">{{ certificationPanel.certifiedAt || '—' }}</span>
                            </div>
                            <div class="cert-row">
                                <span class="cert-label">Certified by:</span>
                                <span class="cert-value">{{ certificationPanel.certifiedBy || '—' }}</span>
                            </div>
                            <div class="cert-row">
                                <span class="cert-label">paramHash:</span>
                                <span class="cert-value cert-hash">{{ certificationPanel.paramHash || '—' }}</span>
                            </div>
                        </div>
                        <div class="cert-actions">
                            <button
                                class="cert-btn cert-btn--primary"
                                :disabled="!canCertify || screenState === 'CERTIFYING'"
                                @click="certifySingle"
                            >
                                {{ screenState === 'CERTIFYING' ? t('GOV001_12') : t('GOV001_4') }}
                            </button>
                            <button
                                class="cert-btn cert-btn--secondary"
                                :disabled="certificationPanel.status !== 'CERTIFIED'"
                                @click="reopenSingle"
                            >
                                {{ t('GOV001_5') }}
                            </button>
                            <button
                                class="cert-btn cert-btn--outline"
                                @click="onExport"
                            >
                                {{ t('GOV001_7') }}
                            </button>
                        </div>
                    </div>

                    <!-- Blocker state -->
                    <div v-if="screenState === 'BLOCKED'" class="blocker-state">
                        <span class="blocker-icon">🔴</span>
                        <span>{{ t('GOV001_19') }}</span>
                        <ul class="blocker-list">
                            <li v-for="item in blockers" :key="item.id">{{ item.label }} — {{ item.detail }}</li>
                        </ul>
                    </div>

                </div>

                <!-- Wizard Mode -->
                <div v-if="mode === 'wizard'" class="wizard-mode">
                    <div class="wizard-stepper">
                        <div
                            v-for="(stepLabel, idx) in ['Chọn dải kỳ', 'Xem readiness', 'Xác nhận']"
                            :key="idx"
                            class="wizard-step"
                            :class="{
                                'wizard-step--active': wizardStep === idx + 1,
                                'wizard-step--done': wizardStep > idx + 1,
                            }"
                        >
                            <span class="wizard-step-num">{{ idx + 1 }}</span>
                            <span class="wizard-step-label">{{ stepLabel }}</span>
                        </div>
                    </div>

                    <!-- Step 1: Select range -->
                    <div v-if="wizardStep === 1" class="wizard-step-content">
                        <div class="wizard-card">
                            <div class="wizard-card__body">
                                <label class="wizard-label">Chọn dải kỳ</label>
                                <div class="wizard-range-select">
                                    <select v-model="wizardFrom" class="wizard-select">
                                        <option v-for="p in wizardPeriods" :key="p" :value="p">{{ p }}</option>
                                    </select>
                                    <span class="wizard-arrow">→</span>
                                    <select v-model="wizardTo" class="wizard-select">
                                        <option v-for="p in wizardPeriods" :key="p" :value="p">{{ p }}</option>
                                    </select>
                                </div>
                                <span v-if="!wizardRange.valid && wizardFrom && wizardTo" class="wizard-error">
                                    {{ t('GOV001_23') }}
                                </span>
                            </div>
                            <div class="wizard-card__actions">
                                <button class="wizard-btn wizard-btn--primary" @click="wizardNext" :disabled="!wizardRange.valid">
                                    {{ t('GOV001_9') }}
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Step 2: Readiness -->
                    <div v-if="wizardStep === 2" class="wizard-step-content">
                        <div class="wizard-card">
                            <div class="wizard-card__body">
                                <label class="wizard-label">Xem readiness checklist</label>
                                <div class="readiness-list compact">
                                    <div v-for="item in readinessItems" :key="item.id" class="readiness-item">
                                        <span class="readiness-icon">{{ getReadinessIcon(item.status) }}</span>
                                        <span class="readiness-label">{{ item.label }}</span>
                                        <span class="readiness-status" :class="getStatusClass(item.status)">
                                            {{ getReadinessLabel(item.status) }}
                                        </span>
                                    </div>
                                </div>
                                <span v-if="hasBlocker" class="wizard-error">
                                    Có blocker — không thể chốt dải
                                </span>
                            </div>
                            <div class="wizard-card__actions">
                                <button class="wizard-btn wizard-btn--outline" @click="wizardPrev">Quay lại</button>
                                <button class="wizard-btn wizard-btn--primary" @click="wizardNext" :disabled="hasBlocker">
                                    Tiếp tục
                                </button>
                            </div>
                        </div>
                    </div>

                    <!-- Step 3: Confirm -->
                    <div v-if="wizardStep === 3" class="wizard-step-content">
                        <div class="wizard-card">
                            <div class="wizard-card__body">
                                <label class="wizard-label">Xác nhận chốt dải kỳ</label>
                                <div class="wizard-confirm-summary">
                                    <span class="confirm-range">{{ wizardFrom }} → {{ wizardTo }}</span>
                                    <span class="confirm-status">{{ hasBlocker ? 'CÓ BLOCKER' : 'TẤT CẢ OK' }}</span>
                                </div>
                            </div>
                            <div class="wizard-card__actions">
                                <button class="wizard-btn wizard-btn--outline" @click="wizardPrev">Quay lại</button>
                                <button class="wizard-btn wizard-btn--primary" @click="certifyWizard" :disabled="hasBlocker || !wizardRange.valid">
                                    {{ t('GOV001_9') }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

            </section>

            <!-- ===== States ===== -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                <div class="loading-spinner"></div>
                <span>{{ t('GOV001_12') }}</span>
            </div>
            <div v-if="screenState === 'ERROR'" class="state-error">
                {{ errorMessage || t('GOV001_24') }}
                <button class="cmd-btn cmd-btn--outline" @click="loadData">{{ t('GOV001_25') }}</button>
            </div>
            <div v-if="screenState === 'CERTIFIED'" class="state-certified">
                <span class="certified-icon">✅</span>
                <span class="certified-msg">{{ t('GOV001_14') }}</span>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './gov001.style.css'
import {
    allOK,
    blockers,
    canCertify,
    certificationPanel,
    certifySingle,
    certifyWizard,
    errorMessage,
    getReadinessIcon,
    getReadinessLabel,
    getStatusClass,
    hasBlocker,
    loadData,
    mode,
    periodChips,
    readinessItems,
    reopenSingle,
    reopenWizard,
    screenState,
    selectPeriod,
    setMode,
    setWizardRange,
    setWizardStep,
    selectedPeriodId,
    wizardRange,
    wizardStep,
    wizardPeriods,
    t,
} from './gov001.vm'

// Local UI state
const showToast = ref(false)
const toastMessage = ref('')
const toastType = ref<'success' | 'error'>('success')

// Wizard range form state (two-way bound to selects)
const wizardFrom = ref(wizardRange.value.fromPeriod || '')
const wizardTo = ref(wizardRange.value.toPeriod || '')

// Watch wizard range changes
watch(
    () => wizardFrom.value,
    (val) => setWizardRange(val, wizardTo.value)
)
watch(
    () => wizardTo.value,
    (val) => setWizardRange(wizardFrom.value, val)
)

// Navigation actions
function wizardNext() {
    if (wizardStep.value < 3) setWizardStep((wizardStep.value + 1) as 1 | 2 | 3)
}

function wizardPrev() {
    if (wizardStep.value > 1) setWizardStep((wizardStep.value - 1) as 1 | 2 | 3)
}

function onExport() {
    showLocalToast('Export báo cáo đang được chuẩn bị...', 'success')
}

function goToRelated(url: string) {
    showLocalToast(`Điều hướng: ${url}`, 'success')
}

function showLocalToast(msg: string, type: 'success' | 'error' = 'success') {
    toastMessage.value = msg
    toastType.value = type
    showToast.value = true
    setTimeout(() => {
        showToast.value = false
    }, 3000)
}

function certStatusClass(): string {
    return `cert-badge--${certificationPanel.value.status.toLowerCase()}`
}

// Expose
defineExpose({
    mode,
    periodChips,
    readinessItems,
    certificationPanel,
    screenState,
    allOK,
    blockers,
    canCertify,
    hasBlocker,
    selectedPeriodId,
    wizardStep,
    wizardRange,
    wizardFrom,
    wizardTo,
    wizardPeriods,
    loadData,
    selectPeriod,
    setMode,
    setWizardStep,
    setWizardRange,
    certifySingle,
    reopenSingle,
    certifyWizard,
    reopenWizard,
    onExport,
    goToRelated,
    showToast,
    toastMessage,
    toastType,
    getReadinessIcon,
    getReadinessLabel,
    getStatusClass,
    certStatusClass,
    t,
})
</script>

<style scoped src="./gov001.style.css"></style>