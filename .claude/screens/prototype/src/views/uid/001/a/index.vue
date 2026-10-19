<template>
    <screen-template :title="t('UID001_TITLE')" screen-id="UID001A">
        <div class="uid001">

            <!-- Backdrop -->
            <div
                v-if="isOpen"
                class="backdrop"
                @click="closePanel"
            ></div>

            <!-- Panel / Drawer -->
            <div
                v-if="isOpen"
                class="panel"
                :class="{ 'panel--mobile': isMobile }"
            >
                <!-- Z-HEADER: Panel title + close -->
                <header class="z-header">
                    <div class="header-title">{{ t('UID001_TITLE') }}</div>
                    <button class="close-btn" @click="closePanel" @keydown.esc="closePanel">✕</button>
                </header>

                <!-- Z-IDENTITY: KPI identity block -->
                <section v-if="screenState === 'LOADED'" class="z-identity">
                    <div class="identity-grid">
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_KPI_NAME') }}</label>
                            <div class="field-value kpi-name">{{ identity.kpiName }}</div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_KPI_CODE') }}</label>
                            <div class="field-value kpi-code">{{ identity.kpiCode }}</div>
                        </div>
                        <div class="identity-field full">
                            <label class="field-label">{{ t('UID001_FORMULA') }}</label>
                            <div class="field-value formula">{{ identity.formula }}</div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_VALUE') }}</label>
                            <div class="field-value kpi-value">{{ identity.value }} {{ identity.unit }}</div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_UNIT') }}</label>
                            <div class="field-value">{{ identity.unit }}</div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_CATEGORY') }}</label>
                            <div class="field-value">{{ identity.category }}</div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_SOURCE') }}</label>
                            <div class="field-value">{{ identity.source }}</div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_PERIOD') }}</label>
                            <div class="field-value">{{ identity.period }}</div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_CERTIFICATION') }}</label>
                            <div class="field-value cert-badge" :class="getCertBadgeClass(identity.certStatus)">
                                {{ tCert(identity.certStatus) }}
                                <span v-if="identity.certificationId" class="cert-id">{{ identity.certificationId }}</span>
                            </div>
                        </div>
                        <div class="identity-field">
                            <label class="field-label">{{ t('UID001_UPDATED_AT') }}</label>
                            <div class="field-value">{{ identity.updatedAt }}</div>
                        </div>
                        <div class="identity-field full">
                            <label class="field-label">{{ t('UID001_PARAM_HASH') }}</label>
                            <div class="field-value param-hash">{{ identity.paramHash || '—' }}</div>
                        </div>
                    </div>
                </section>

                <!-- Z-INPUTS: Input Breakdown -->
                <section v-if="screenState === 'LOADED'" class="z-inputs">
                    <div class="section-header">
                        <h3 class="section-title">{{ t('UID001_INPUT_BREAKDOWN') }}</h3>
                        <span class="section-sub">{{ inputs.length }} thành phần</span>
                    </div>
                    <table class="inputs-table">
                        <thead>
                            <tr>
                                <th>{{ t('UID001_COMPONENT') }}</th>
                                <th class="cell-right">{{ t('UID001_INPUT_VALUE') }}</th>
                                <th>{{ t('UID001_INPUT_SOURCE') }}</th>
                                <th class="cell-center">{{ t('UID001_INPUT_PERIOD') }}</th>
                                <th class="cell-center">{{ t('UID001_INPUT_FORMULA') }}</th>
                                <th class="cell-center">{{ t('UID001_DRILL_DETAIL') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="input in inputs"
                                :key="input.id"
                                class="input-row"
                                @click="input.deepLink ? drillToDetail(input.deepLink) : null"
                                :class="input.deepLink ? 'row--clickable' : ''"
                            >
                                <td class="component-name">{{ input.name }}</td>
                                <td class="cell-right">{{ input.value }}</td>
                                <td>{{ input.source }}</td>
                                <td class="cell-center">{{ input.period }}</td>
                                <td class="cell-center formula-ref">{{ input.formulaRef }}</td>
                                <td class="cell-center">
                                    <span v-if="input.deepLink" class="drill-icon">→</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </section>

                <!-- Z-LINEAGE: Calculation Lineage -->
                <section v-if="screenState === 'LOADED'" class="z-lineage">
                    <div class="section-header">
                        <h3 class="section-title">{{ t('UID001_CALCULATION_LINEAGE') }}</h3>
                    </div>
                    <div class="lineage-steps">
                        <div
                            v-for="step in lineage"
                            :key="step.id"
                            class="lineage-step"
                        >
                            <div class="step-header">
                                <span class="step-num">{{ t('UID001_STEP') }} {{ step.step }}</span>
                                <span class="step-desc">{{ step.description }}</span>
                            </div>
                            <div class="step-formula">
                                <span class="formula-label">Công thức:</span>
                                <span class="formula-value">{{ step.formula || '—' }}</span>
                            </div>
                            <div class="step-result">
                                <span class="result-label">Kết quả:</span>
                                <span class="result-value">{{ step.result }}</span>
                            </div>
                            <div v-if="step.id !== lineage[lineage.length - 1]?.id" class="step-divider"></div>
                        </div>
                    </div>
                    <div class="lineage-actions">
                        <button class="lineage-btn" @click="copyFormula">{{ t('UID001_COPY_FORMULA') }}</button>
                    </div>
                </section>

            </div>

            <!-- Loading state -->
            <div v-if="isOpen && screenState === 'LOADING'" class="panel-state loading-state">
                <div class="loading-spinner"></div>
                <span>{{ t('UID001_LOADING') }}</span>
            </div>

            <!-- Error state -->
            <div v-if="isOpen && screenState === 'ERROR'" class="panel-state error-state">
                <span class="error-icon">⚠</span>
                <span>{{ errorMessage || t('UID001_ERROR') }}</span>
                <button class="retry-btn" @click="retry">{{ t('UID001_RETRY') }}</button>
            </div>

            <!-- Not found state -->
            <div v-if="isOpen && screenState === 'NOT_FOUND'" class="panel-state not-found-state">
                <span class="error-icon">🔍</span>
                <span>{{ t('UID001_KPI_NOT_FOUND') }}</span>
            </div>

        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { ref, watch } from 'vue'
import { useRoute } from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './uid001.style.css'
import {
    copyFormula,
    drillToDetail,
    getCertBadgeClass,
    identity,
    inputs,
    isOpen,
    kpiCode,
    lineage,
    loadExplain,
    openPanel,
    periodId,
    screenState,
    selectedKpi: _unused,
    setError,
    t,
    tCert,
} from './uid001.vm'

import { scenario, errorMessage, allLineageSteps, certifiedCount, retry, closePanel as vmClosePanel } from './uid001.vm'

// Local UI state
export const showToast = ref(false)
export const toastMessage = ref('')
export const toastType = ref<'success' | 'error'>('success')

// Detect mobile
export const isMobile = ref(false)

// Expose panel control to parent
const openPanelExposed = (kpi: string, period: string, scen: string = 'Actual') => {
    openPanel(kpi, period, scen as any)
    loadExplain()
}

const closePanelExposed = () => {
    vmClosePanel()
}

// Watch for route hash params (deep-link support)
const route = useRoute()
watch(
    () => route.hash,
    (hash) => {
        if (hash && hash.includes('kpi=')) {
            const params = new URLSearchParams(hash.replace('#', ''))
            const k = params.get('kpi')
            const p = params.get('period')
            const s = params.get('scenario')
            if (k && p) {
                openPanelExposed(k, p, s || 'Actual')
            }
        }
    }
)

// Expose
defineExpose({
    isOpen,
    screenState,
    identity,
    inputs,
    lineage,
    allLineageSteps,
    certifiedCount,
    errorMessage,
    kpiCode,
    periodId,
    scenario,
    tCert,
    openPanel: openPanelExposed,
    closePanel: closePanelExposed,
    loadExplain,
    retry,
    copyFormula,
    drillToDetail,
    isMobile,
    showToast,
    toastMessage,
    toastType,
    t,
})
</script>

<style scoped src="./uid001.style.css"></style>