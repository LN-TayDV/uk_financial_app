<template>
    <screen-template :title="t('APA101_1')" screen-id="APA101A">
        <div class="apa101">

            <!-- Action Toolbar (Z-CMD) -->
            <div class="apa101__toolbar">
                <div class="apa101__toolbar-left">
                    <strong>{{ t('APA101_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('APA101_7') }}: {{ filteredPartners.length }}</span>
                </div>
                <div class="apa101__toolbar-right">
                    <button
                        class="apa101__btn apa101__btn--primary"
                        type="button"
                        @click="openAddForm"
                    >
                        + {{ t('APA101_2') }}
                    </button>
                    <button
                        class="apa101__btn"
                        type="button"
                        @click="onImportMaster"
                    >
                        {{ t('APA101_3') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="apa101__filters" role="search">
                <div class="apa101__filter apa101__search">
                    <input
                        v-model="searchQuery"
                        :placeholder="t('APA101_6')"
                        type="search"
                        aria-label="Tìm kiếm đối tác"
                    />
                </div>
            </div>

            <!-- Tabs -->
            <div class="apa101__tabs">
                <button
                    v-for="tab in tabs"
                    :key="tab.value"
                    :class="{ 'apa101__tab--active': activeTab === tab.value }"
                    class="apa101__tab"
                    @click="setTab(tab.value)"
                >
                    {{ tab.label }}
                </button>
            </div>

            <!-- Loading / Error -->
            <div v-if="screenState === 'LOADING'" class="apa101__state-loading">
                {{ t('APA101_38') }}
            </div>
            <div v-else-if="screenState === 'ERROR'" class="apa101__state-error">
                <p>{{ t('APA101_48') }}</p>
                <button class="apa101__btn apa101__btn--primary" @click="retry">
                    {{ t('APA101_38') }}
                </button>
            </div>

            <!-- TAB 1 — Hạn mức đối tác (Partner Credit Limits) -->
            <div v-else-if="activeTab === 'CREDIT_LIMITS'" class="apa101__work-card">
                <div v-if="filteredPartners.length === 0" class="apa101__empty-state">
                    {{ t('APA101_36') }}
                </div>
                <table v-else class="apa101__table" role="grid">
                    <thead>
                        <tr>
                            <th scope="col">{{ t('APA101_8') }}</th>
                            <th scope="col">{{ t('APA101_9') }}</th>
                            <th class="text-right" scope="col">{{ t('APA101_10') }}</th>
                            <th class="text-right" scope="col">{{ t('APA101_11') }}</th>
                            <th class="text-right" scope="col">{{ t('APA101_13') }}</th>
                            <th class="text-right" scope="col">{{ t('APA101_14') }}</th>
                            <th scope="col">{{ t('APA101_15') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="p in filteredPartners"
                            :key="p.id"
                            :class="{ 'is-selected': selectedPartnerId === p.id }"
                            @click="openEditForm(p)"
                        >
                            <td><strong class="partner-name">{{ p.name }}</strong></td>
                            <td>
                                <span :class="'badge badge--' + partnerTypeColor(p.partnerType)">
                                    {{ partnerTypeLabel(p.partnerType) }}
                                </span>
                            </td>
                            <td class="text-right">{{ formatVND(p.creditLimit) }}</td>
                            <td class="text-right">{{ p.paymentDays }} {{ t('APA101_12') }}</td>
                            <td class="text-right">{{ p.earlyDiscountRate }}%</td>
                            <td class="text-right">{{ p.warningPct }}%</td>
                            <td class="text-center">
                                <span :class="{
                                    'badge--red': p.warningPct >= 100,
                                    'badge--yellow': p.warningPct >= 80,
                                    'badge--green': p.warningPct < 80
                                }" class="badge">
                                    {{ p.utilizationPct >= 100 ? 'Over' : p.utilizationPct >= 80 ? 'Near' : 'Within' }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- TAB 2 — Chuẩn Aging (Aging Standard) -->
            <div v-else-if="activeTab === 'AGING_STANDARD'" class="apa101__work-card">
                <div class="apa101__readonly-banner">
                    {{ t('APA101_35') }} — {{ t('APA101_5') }}
                </div>
                <table class="apa101__table" role="grid">
                    <thead>
                        <tr>
                            <th scope="col">{{ t('APA101_32') }}</th>
                            <th scope="col">{{ t('APA101_33') }}</th>
                            <th class="text-right" scope="col">{{ t('APA101_34') }}</th>
                            <th class="text-right" scope="col">{{ t('APA101_34') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="b in agingBuckets" :key="b.bucketId">
                            <td>{{ b.bucketId }}</td>
                            <td>{{ b.label }}</td>
                            <td class="text-right">{{ b.minDays === -1 ? '—' : b.minDays }}</td>
                            <td class="text-right">{{ b.maxDays === -1 ? '∞' : b.maxDays }}</td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- Form Card (FORM_OPEN state) -->
            <div v-if="screenState === 'FORM_OPEN'" class="apa101__form-card">
                <div class="apa101__card-title">
                    {{ formMode === 'CREATE' ? t('APA101_2') : t('APA101_18') }}
                </div>

                <div v-if="Object.keys(formErrors).length > 0" class="apa101__form-error">
                    <ul>
                        <li v-for="(msg, field) in formErrors" :key="field">{{ msg }}</li>
                    </ul>
                </div>

                <div class="apa101__form-grid">
                    <div class="apa101__form-field">
                        <label>{{ t('APA101_19') }} *</label>
                        <input v-model="partnerForm.name" class="apa101__form-input" type="text"/>
                        <span v-if="formErrors.name" class="apa101__error-text">{{ formErrors.name }}</span>
                    </div>
                    <div class="apa101__form-field">
                        <label>{{ t('APA101_20') }} *</label>
                        <select v-model="partnerForm.partnerType" class="apa101__form-select">
                            <option value="CUSTOMER">{{ t('APA101_46') }}</option>
                            <option value="SUPPLIER">{{ t('APA101_47') }}</option>
                        </select>
                    </div>
                    <div class="apa101__form-field">
                        <label>{{ t('APA101_21') }} *</label>
                        <input v-model.number="partnerForm.creditLimit" class="apa101__form-input" type="number"/>
                        <span v-if="formErrors.creditLimit" class="apa101__error-text">{{ formErrors.creditLimit }}</span>
                    </div>
                    <div class="apa101__form-field">
                        <label>{{ t('APA101_22') }}</label>
                        <input v-model.number="partnerForm.paymentDays" class="apa101__form-input" type="number"/>
                        <span v-if="formErrors.paymentDays" class="apa101__error-text">{{ formErrors.paymentDays }}</span>
                    </div>
                    <div class="apa101__form-field">
                        <label>{{ t('APA101_23') }}</label>
                        <input v-model.number="partnerForm.earlyDiscountRate" class="apa101__form-input" type="number"/>
                        <span v-if="formErrors.earlyDiscountRate" class="apa101__error-text">{{ formErrors.earlyDiscountRate }}</span>
                    </div>
                    <div class="apa101__form-field">
                        <label>{{ t('APA101_24') }}</label>
                        <input v-model.number="partnerForm.warningPct" class="apa101__form-input" type="number"/>
                        <span v-if="formErrors.warningPct" class="apa101__error-text">{{ formErrors.warningPct }}</span>
                    </div>
                </div>

                <div class="apa101__form-actions">
                    <button class="apa101__btn apa101__btn--outline" @click="cancelForm">
                        {{ t('APA101_26') }}
                    </button>
                    <button
                        class="apa101__btn apa101__btn--primary"
                        :disabled="screenState === 'FORM_SUBMITTING'"
                        @click="savePartner"
                    >
                        {{ t('APA101_25') }}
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
    formErrors,
    formMode,
    loadData,
    partnerForm,
    partners,
    agingBuckets,
    savePartner,
    screenState,
    searchQuery,
    setTab,
    t,
    partnerTypeLabel,
    partnerTypeColor,
    openAddForm,
    openEditForm,
    retry,
    formatVND,
} from './apa101.vm'

import {onMounted} from 'vue'

const tabs = [
    {value: 'CREDIT_LIMITS' as const, label: 'Hạn mức đối tác'},
    {value: 'AGING_STANDARD' as const, label: 'Chuẩn Aging'},
]

const route = useRoute()
const {updateCurrentParams} = useNavigationContext()

// Khôi phục tab từ query khi quay lại từ màn con.
watch(
    () => route.query,
    (q) => {
        if (q.tab !== undefined) setTab(q.tab as any)
    },
    {immediate: true},
)

// Giữ trạng thái tab vào navigation stack.
watch(activeTab, (tab) => {
    updateCurrentParams({tab})
})

// Selected partner for detail/edit (layout standard: row click → edit form)
const selectedPartnerId = ref<string | null>(null)

const filteredPartners = computed(() => {
    if (!searchQuery.value) return partners.value
    const q = searchQuery.value.toLowerCase()
    return partners.value.filter(p => p.name.toLowerCase().includes(q))
})

function onImportMaster(): void {
    // Import master - navigate to import flow (P1 per SPEC)
    // Placeholder: feature marked as "In development" per APA101_53
}

onMounted(() => {
    loadData()
})
</script>