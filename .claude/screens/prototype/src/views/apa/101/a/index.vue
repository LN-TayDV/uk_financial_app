<template>
    <screen-template :title="t('APA101_1')" screen-id="APA101A">
        <div class="apa101">

            <!-- Z-CMD — action bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <button class="btn btn--outline" @click="goBack">
                        ← Quay lại
                    </button>
                </div>
                <div class="cmd-bar__right">
                    <button class="btn btn--outline" @click="importMaster">
                        {{ t('APA101_3') }}
                    </button>
                    <button class="btn btn--primary" @click="openAddForm">
                        + {{ t('APA101_2') }}
                    </button>
                </div>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('APA101_38') }}...
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ t('APA101_37') }}</p>
                <button class="btn btn--primary" @click="retry">
                    {{ t('APA101_38') }}
                </button>
            </div>

            <!-- Z-WORK — main content -->
            <div v-else class="apa101__content">

                <!-- Tabs -->
                <div class="cmd-tabs">
                    <button
                        v-for="tab in tabs"
                        :key="tab.value"
                        class="tab"
                        :class="{ 'tab--active': activeTab === tab.value }"
                        @click="setTab(tab.value)"
                    >
                        {{ tab.label }}
                    </button>
                </div>

                <!-- TAB 1 — Partner Limits -->
                <div v-if="activeTab === 'CREDIT_LIMITS'" class="card work-card">
                    <div class="card__title">{{ t('APA101_7') }}</div>
                    <div class="filter-bar">
                        <input
                            v-model="searchQuery"
                            type="text"
                            class="filter-input"
                            :placeholder="t('APA101_6')"
                        />
                    </div>

                    <div v-if="screenState === 'EMPTY'" class="empty-state">
                        {{ t('APA101_36') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('APA101_8') }}</th>
                                <th>{{ t('APA101_9') }}</th>
                                <th class="text-right">{{ t('APA101_10') }}</th>
                                <th class="text-right">{{ t('APA101_11') }}</th>
                                <th class="text-right">{{ t('APA101_13') }}</th>
                                <th class="text-right">{{ t('APA101_14') }}</th>
                                <th>{{ t('APA101_15') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="p in filteredPartners" :key="p.id">
                                <td>{{ p.name }}</td>
                                <td>
                                    <span :class="'badge badge--' + partnerTypeColor(p.partnerType)">
                                        {{ partnerTypeLabel(p.partnerType) }}
                                    </span>
                                </td>
                                <td class="text-right">{{ formatVND(p.creditLimit) }}</td>
                                <td class="text-right">{{ p.paymentDays }} {{ t('APA101_12') }}</td>
                                <td class="text-right">{{ p.earlyDiscountRate }}%</td>
                                <td class="text-right">{{ p.warningPct }}%</td>
                                <td>
                                    <button class="btn btn--outline btn--sm" @click="openEditForm(p)">
                                        {{ t('APA101_16') }}
                                    </button>
                                    <button
                                        class="btn btn--outline btn--sm btn--danger"
                                        @click="deletePartner(p)"
                                    >
                                        {{ t('APA101_49') }}
                                    </button>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- TAB 2 — Aging Standard (READONLY) -->
                <div v-else-if="activeTab === 'AGING_STANDARD'" class="card work-card">
                    <div class="readonly-banner">
                        <span class="readonly-icon">🔒</span>
                        {{ t('APA101_35') }}
                    </div>
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('APA101_32') }}</th>
                                <th>{{ t('APA101_33') }}</th>
                                <th class="text-right">{{ t('APA101_34') }} {{ t('APA101_12') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="b in agingBuckets" :key="b.bucketId">
                                <td><code>{{ b.bucketId }}</code></td>
                                <td>{{ b.label }}</td>
                                <td class="text-right">
                                    <span v-if="b.bucketId === 'CURRENT'">≤ 0</span>
                                    <span v-else-if="b.bucketId === 'PD90P'">≥ {{ b.minDays }}</span>
                                    <span v-else>{{ b.minDays }} – {{ b.maxDays }}</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- FORM — Create/Edit Partner -->
                <div v-if="screenState === 'FORM_OPEN' || screenState === 'FORM_SUBMITTING' || screenState === 'FORM_ERROR'" class="card form-card">
                    <div class="card__title">
                        {{ formMode === 'CREATE' ? t('APA101_2') : t('APA101_18') }}
                    </div>

                    <div class="form-grid">
                        <div class="form-field">
                            <label>{{ t('APA101_19') }} *</label>
                            <input
                                v-model="partnerForm.name"
                                type="text"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.name }"
                            />
                            <span v-if="formErrors.name" class="error-text">{{ formErrors.name }}</span>
                        </div>

                        <div class="form-field">
                            <label>{{ t('APA101_20') }} *</label>
                            <select v-model="partnerForm.partnerType" class="filter-input">
                                <option value="CUSTOMER">{{ t('APA101_46') }}</option>
                                <option value="SUPPLIER">{{ t('APA101_47') }}</option>
                            </select>
                        </div>

                        <div class="form-field">
                            <label>{{ t('APA101_21') }} *</label>
                            <input
                                v-model.number="partnerForm.creditLimit"
                                type="number"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.creditLimit }"
                            />
                            <span v-if="formErrors.creditLimit" class="error-text">{{ formErrors.creditLimit }}</span>
                        </div>

                        <div class="form-field">
                            <label>{{ t('APA101_22') }}</label>
                            <input
                                v-model.number="partnerForm.paymentDays"
                                type="number"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.paymentDays }"
                            />
                            <span v-if="formErrors.paymentDays" class="error-text">{{ formErrors.paymentDays }}</span>
                        </div>

                        <div class="form-field">
                            <label>{{ t('APA101_23') }}</label>
                            <input
                                v-model.number="partnerForm.earlyDiscountRate"
                                type="number"
                                step="0.1"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.earlyDiscountRate }"
                            />
                            <span v-if="formErrors.earlyDiscountRate" class="error-text">{{ formErrors.earlyDiscountRate }}</span>
                        </div>

                        <div class="form-field">
                            <label>{{ t('APA101_24') }}</label>
                            <input
                                v-model.number="partnerForm.warningPct"
                                type="number"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.warningPct }"
                            />
                            <span v-if="formErrors.warningPct" class="error-text">{{ formErrors.warningPct }}</span>
                        </div>
                    </div>

                    <div class="form-actions">
                        <button
                            class="btn btn--outline"
                            :disabled="screenState === 'FORM_SUBMITTING'"
                            @click="cancelForm"
                        >
                            {{ t('APA101_26') }}
                        </button>
                        <button
                            class="btn btn--primary"
                            :disabled="screenState === 'FORM_SUBMITTING'"
                            @click="savePartner"
                        >
                            {{ screenState === 'FORM_SUBMITTING' ? '...' : t('APA101_25') }}
                        </button>
                    </div>
                </div>

            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    agingBuckets,
    cancelForm,
    deletePartner,
    filteredPartners,
    formatVND,
    formErrors,
    formMode,
    goBack,
    loadData,
    openAddForm,
    openEditForm,
    partnerForm,
    _partners,
    partnerTypeColor,
    partnerTypeLabel,
    retry,
    savePartner,
    screenState,
    searchQuery,
    setTab,
    t,
} from './apa101.vm'

import {onMounted} from 'vue'

const tabs = [
    {value: 'CREDIT_LIMITS' as const, label: 'Hạn mức đối tác'},
    {value: 'AGING_STANDARD' as const, label: 'Chuẩn Aging'},
]

function importMaster() {
    // P1 — not yet implemented
    alert(t('APA101_53'))
}

onMounted(() => { loadData() })
</script>

<style scoped src="./apa101.style.css"></style>
