<template>
    <screen-template :title="t('APA101_1')" screen-id="APA101A">
        <div class="apa101">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- Delete confirmation -->
            <div v-if="deleteConfirmOpen" class="modal-overlay" @click.self="closeDeleteConfirm">
                <div class="modal">
                    <div class="modal-header">{{ t('APA101_49') }}</div>
                    <div class="modal-body">
                        <p>{{ t('APA101_50') }} <strong>{{ deleteTargetName }}</strong>?</p>
                    </div>
                    <div class="modal-actions">
                        <button class="cmd-btn cmd-btn--outline" @click="closeDeleteConfirm">{{ t('APA101_26') }}</button>
                        <button class="cmd-btn cmd-btn--primary" @click="deletePartner">{{ t('APA101_49') }}</button>
                    </div>
                </div>
            </div>

            <!-- ===== Z-CMD: Action bar ===== -->
            <header class="z-cmd">
                <div class="cmd-actions">
                    <button class="cmd-btn cmd-btn--primary" @click="savePartner" :disabled="screenState !== 'FORM_OPEN'">
                        {{ t('APA101_25') }}
                    </button>
                    <button class="cmd-btn cmd-btn--outline" @click="cancelForm">{{ t('APA101_26') }}</button>
                    <button class="cmd-btn cmd-btn--primary" @click="openAddForm">
                        + {{ t('APA101_2') }}
                    </button>
                    <button class="cmd-btn cmd-btn--outline" @click="onImportMaster">
                        {{ t('APA101_3') }}
                    </button>
                    <button class="cmd-btn cmd-btn--outline" @click="onExportMaster">
                        {{ t('APA101_17') }}
                    </button>
                </div>
                <div class="cmd-selectors">
                    <div class="selector-group">
                        <label class="selector-label">{{ t('APA101_4') }}</label>
                        <select class="selector" disabled>
                            <option>Q2-2026</option>
                        </select>
                    </div>
                    <div class="selector-group">
                        <label class="selector-label">DN</label>
                        <select class="selector" disabled>
                            <option>Cty TNHH ABC</option>
                        </select>
                    </div>
                    <div class="selector-group">
                        <label class="selector-label">Mode</label>
                        <select class="selector" disabled>
                            <option>Sửa</option>
                        </select>
                    </div>
                </div>
            </header>

            <!-- ===== Z-AUX: Criteria strip ===== -->
            <section class="z-aux">
                <div class="search-wrap">
                    <input
                        v-model="searchQuery"
                        :placeholder="t('APA101_6')"
                        class="search-input"
                        type="search"
                        aria-label="Tìm kiếm đối tác"
                    />
                </div>
            </section>

            <!-- ===== Tabs ===== -->
            <nav class="z-work-tabs">
                <button
                    v-for="tab in tabs"
                    :key="tab.value"
                    :class="{ 'tab--active': activeTab === tab.value }"
                    class="tab"
                    @click="setTab(tab.value)"
                >
                    {{ tab.label }}
                </button>
            </nav>

            <!-- ===== States ===== -->
            <div v-if="screenState === 'INITIAL'" class="state-initial">
                <span class="empty-icon">⏳</span>
                <div class="empty-text">{{ t('APA101_38') }}</div>
            </div>
            <div v-if="screenState === 'LOADING'" class="state-loading">
                <div class="loading-skeleton-grid">
                    <div class="skeleton kpi-skeleton" v-for="i in 3" :key="i"></div>
                    <div class="skeleton table-skeleton"></div>
                </div>
            </div>
            <div v-if="screenState === 'ERROR'" class="state-error">
                {{ errorMessage || t('APA101_48') }}
                <button class="cmd-btn cmd-btn--outline" @click="retry">{{ t('APA101_38') }}</button>
            </div>

            <!-- ===== Z-WORK Tab 1: Hạn mức đối tác ===== -->
            <section v-else-if="activeTab === 'CREDIT_LIMITS'" class="z-work tab-credit-limits">
                <div v-if="filteredPartners.length === 0" class="state-empty">
                    <span class="empty-icon">📭</span>
                    <div class="empty-text">{{ t('APA101_36') }}</div>
                </div>
                <table v-else class="partners-table">
                    <thead>
                        <tr>
                            <th class="cell-left">{{ t('APA101_8') }}</th>
                            <th class="cell-left">{{ t('APA101_9') }}</th>
                            <th class="cell-left">{{ t('APA101_10') }}</th>
                            <th class="cell-center">{{ t('APA101_11') }}</th>
                            <th class="cell-right">{{ t('APA101_13') }}</th>
                            <th class="cell-center">{{ t('APA101_12') }}</th>
                            <th class="cell-center">{{ t('APA101_15') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="p in filteredPartners"
                            :key="p.id"
                            class="partners-row"
                            :class="{ 'row--over': p.utilizationPct >= 100 }"
                        >
                            <td class="cell-left partner-name">{{ p.name }}</td>
                            <td class="cell-left partner-code">{{ p.partnerCode }}</td>
                            <td class="cell-left partner-type">
                                <span :class="'badge badge--' + partnerTypeColor(p.partnerType)">
                                    {{ partnerTypeLabel(p.partnerType) }}
                                </span>
                            </td>
                            <td class="cell-right money">{{ formatVND(p.creditLimit) }}</td>
                            <td class="cell-center">{{ p.paymentDays }} {{ t('APA101_12') }}</td>
                            <td class="cell-right">{{ p.earlyDiscountRate }}%</td>
                            <td class="cell-center expiry-date">{{ p.expiryDate || '—' }}</td>
                            <td class="cell-center action-col">
                                <span :class="`badge ${utilizationBadgeClass(p)}`">{{ utilizationBadgeText(p) }}</span>
                            </td>
                            <td class="cell-center action-col">
                                <button class="cmd-btn cmd-btn--sm cmd-btn--outline" @click.stop="openEditForm(p)">
                                    {{ t('APA101_16') }}
                                </button>
                                <button class="cmd-btn cmd-btn--sm cmd-btn--outline" @click.stop="openDeleteConfirm(p)">
                                    {{ t('APA101_49') }}
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <!-- ===== Z-WORK Tab 2: Chuẩn Aging ===== -->
            <section v-else-if="activeTab === 'AGING_STANDARD'" class="z-work tab-aging">
                <div class="readonly-banner">{{ t('APA101_35') }} — {{ t('APA101_5') }}</div>
                <table class="aging-table">
                    <thead>
                        <tr>
                            <th class="cell-left">{{ t('APA101_32') }}</th>
                            <th class="cell-left">{{ t('APA101_33') }}</th>
                            <th class="cell-right">{{ t('APA101_34') }}</th>
                            <th class="cell-right">{{ t('APA101_34') }}</th>
                            <th class="cell-center">{{ t('APA101_14') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="b in agingBuckets" :key="b.bucketId" class="aging-row">
                            <td class="cell-left">{{ b.bucketId }}</td>
                            <td class="cell-left">{{ b.label }}</td>
                            <td class="cell-right">{{ b.minDays === -1 ? '—' : b.minDays }}</td>
                            <td class="cell-right">{{ b.maxDays === -1 ? '∞' : b.maxDays }}</td>
                            <td class="cell-center">
                                <span :class="`warning-badge warning-badge--${b.warningPct >= 100 ? 'over' : b.warningPct >= 70 ? 'warn' : 'ok'}`">
                                    {{ b.warningPct }}%
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <!-- ===== Z-WORK Tab 3: Cổ cảnh báo (Warning Thresholds) ===== -->
            <section v-else-if="activeTab === 'WARNING_THRESHOLDS'" class="z-work tab-warnings">
                <table class="warnings-table">
                    <thead>
                        <tr>
                            <th class="cell-left">{{ t('APA101_8') }}</th>
                            <th class="cell-left">{{ t('APA101_32') }}</th>
                            <th class="cell-center">{{ t('APA101_14') }}</th>
                            <th class="cell-left">{{ t('APA101_53') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="w in warningThresholds" :key="w.partnerId + '-' + w.bucketId" class="warning-row">
                            <td class="cell-left">{{ w.partnerName }}</td>
                            <td class="cell-left">{{ w.bucketId }}</td>
                            <td class="cell-center">{{ w.warningPct }}%</td>
                            <td class="cell-left">{{ w.overLimitAction }}</td>
                        </tr>
                    </tbody>
                </table>
                <div v-if="warningThresholds.length === 0" class="state-empty">
                    {{ t('APA101_53') }}
                </div>
            </section>

            <!-- ===== Form Card (FORM_OPEN / FORM_SUBMITTING / FORM_ERROR) ===== -->
            <div v-if="screenState === 'FORM_OPEN' || screenState === 'FORM_SUBMITTING' || screenState === 'FORM_ERROR'" class="form-card">
                <div class="card-title">
                    {{ formMode === 'CREATE' ? t('APA101_2') : t('APA101_18') }}
                </div>

                <div v-if="Object.keys(formErrors).length > 0" class="form-error">
                    <ul>
                        <li v-for="(msg, field) in formErrors" :key="field">{{ msg }}</li>
                    </ul>
                </div>

                <div class="form-grid">
                    <div class="form-field">
                        <label>{{ t('APA101_19') }} *</label>
                        <input v-model="partnerForm.name" class="form-input" type="text"/>
                        <span v-if="formErrors.name" class="error-text">{{ formErrors.name }}</span>
                    </div>
                    <div class="form-field">
                        <label>{{ t('APA101_20') }} *</label>
                        <select v-model="partnerForm.partnerType" class="form-select">
                            <option value="CUSTOMER">{{ t('APA101_46') }}</option>
                            <option value="SUPPLIER">{{ t('APA101_47') }}</option>
                        </select>
                    </div>
                    <div class="form-field">
                        <label>{{ t('APA101_21') }} *</label>
                        <input v-model.number="partnerForm.creditLimit" class="form-input" type="number"/>
                        <span v-if="formErrors.creditLimit" class="error-text">{{ formErrors.creditLimit }}</span>
                    </div>
                    <div class="form-field">
                        <label>{{ t('APA101_22') }}</label>
                        <input v-model.number="partnerForm.paymentDays" class="form-input" type="number"/>
                        <span v-if="formErrors.paymentDays" class="error-text">{{ formErrors.paymentDays }}</span>
                    </div>
                    <div class="form-field">
                        <label>{{ t('APA101_23') }}</label>
                        <input v-model.number="partnerForm.earlyDiscountRate" class="form-input" type="number"/>
                        <span v-if="formErrors.earlyDiscountRate" class="error-text">{{ formErrors.earlyDiscountRate }}</span>
                    </div>
                    <div class="form-field">
                        <label>{{ t('APA101_24') }}</label>
                        <input v-model.number="partnerForm.warningPct" class="form-input" type="number"/>
                        <span v-if="formErrors.warningPct" class="error-text">{{ formErrors.warningPct }}</span>
                    </div>
                </div>

                <div class="form-actions">
                    <button class="cmd-btn cmd-btn--outline" @click="cancelForm">{{ t('APA101_26') }}</button>
                    <button
                        class="cmd-btn cmd-btn--primary"
                        :disabled="screenState === 'FORM_SUBMITTING'"
                        @click="savePartner"
                    >
                        {{ screenState === 'FORM_SUBMITTING' ? t('APA101_53') : t('APA101_25') }}
                    </button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './apa101.style.css'
import {
    activeTab,
    cancelForm,
    closeDeleteConfirm,
    deletePartner,
    deleteConfirmOpen,
    deleteTargetId,
    deleteTargetName,
    errorMessage,
    filteredPartners,
    formErrors,
    formMode,
    loadData,
    partnerForm,
    partners,
    agingBuckets,
    warningThresholds,
    savePartner,
    screenState,
    searchQuery,
    setTab,
    showToast,
    showToastMsg,
    toastMessage,
    toastType,
    tabs,
    t,
    partnerTypeLabel,
    partnerTypeColor,
    openAddForm,
    openEditForm,
    openDeleteConfirm,
    retry,
    formatVND,
    utilizationBadgeClass,
    utilizationBadgeText,
    utilizationStatus,
} from './apa101.vm'

import {onMounted} from 'vue'

const tabs = [
    {value: 'CREDIT_LIMITS' as const, label: t('APA101_4')},
    {value: 'AGING_STANDARD' as const, label: t('APA101_5')},
    {value: 'WARNING_THRESHOLDS' as const, label: 'Cổ cảnh báo'},
]

const route = useRoute()
const {updateCurrentParams} = useNavigationContext()

watch(
    () => route.query,
    (q) => {
        if (q.tab !== undefined) setTab(q.tab as any)
    },
    {immediate: true},
)

watch(activeTab, (tab) => {
    updateCurrentParams({tab})
})

onMounted(() => {
    loadData()
})

function onImportMaster(): void {
    // Import master - navigate to import flow (P1 per SPEC)
    showToastMsg(t('APA101_53'), 'error')
}

function onExportMaster(): void {
    showToastMsg(t('APA101_53'), 'error')
}

// Expose
defineExpose({
    screenState,
    activeTab,
    tabs,
    partners,
    agingBuckets,
    warningThresholds,
    searchQuery,
    formMode,
    partnerForm,
    formErrors,
    deleteConfirmOpen,
    deleteTargetId,
    deleteTargetName,
    showToast,
    toastMessage,
    toastType,
    filteredPartners,
    loadData,
    setTab,
    openAddForm,
    openEditForm,
    openDeleteConfirm,
    closeDeleteConfirm,
    cancelForm,
    savePartner,
    deletePartner,
    retry,
    showToastMsg,
    formatVND,
    partnerTypeLabel,
    partnerTypeColor,
    utilizationBadgeClass,
    utilizationBadgeText,
    utilizationStatus,
    t,
})
</script>

<style scoped src="./apa101.style.css"></style>