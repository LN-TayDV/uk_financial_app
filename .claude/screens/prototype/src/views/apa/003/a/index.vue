<template>
    <screen-template :title="t('APA003_1')" screen-id="APA003A">
        <div class="apa003">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- ===== Z-CMD: KPI Strip + Actions + Tabs ===== -->
            <header class="z-cmd">
                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA003_7') }}</div>
                        <div class="kpi-card__value">{{ totalReceivedFormatted }}</div>
                        <div class="kpi-card__sub">{{ t('APA003_59') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA003_8') }}</div>
                        <div class="kpi-card__value">{{ totalAppliedFormatted }}</div>
                        <div class="kpi-card__sub">{{ t('APA003_59') }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('APA003_9') }}</div>
                        <div class="kpi-card__value">{{ totalUnappliedFormatted }}</div>
                        <div class="kpi-card__sub">{{ t('APA003_59') }}</div>
                    </div>
                    <div class="kpi-card kpi-card--count">
                        <div class="kpi-card__label">{{ t('APA003_10') }}</div>
                        <div class="kpi-card__value">{{ customerCountFormatted }}</div>
                        <div class="kpi-card__sub">{{ t('APA003_61') }}</div>
                    </div>
                </div>
                <div class="cmd-actions">
                    <button class="cmd-btn cmd-btn--primary" @click="openCreateModal('')">
                        + {{ t('APA003_3') }}
                    </button>
                </div>
            </header>

            <nav class="z-cmd-tabs">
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
                <div class="empty-text">{{ t('APA003_67') }}</div>
            </div>
            <div v-if="screenState === 'LOADING'" class="state-loading">
                <div class="loading-skeleton-grid">
                    <div class="skeleton kpi-skeleton" v-for="i in 4" :key="i"></div>
                    <div class="skeleton table-skeleton" v-for="i in 3" :key="i"></div>
                    <div class="skeleton chart-skeleton"></div>
                </div>
            </div>
            <div v-if="screenState === 'ERROR'" class="state-error">
                {{ errorMessage || t('APA003_65') }}
                <button class="cmd-btn cmd-btn--outline" @click="retry">{{ t('APA003_66') }}</button>
            </div>

            <!-- ===== Z-WORK Tab 1: Receipts List ===== -->
            <section v-if="screenState === 'LOADED' && activeTab === 'RECEIPTS'" class="z-work tab-receipts">
                <div class="filter-toolbar">
                    <div class="search-wrap">
                        <input
                            v-model="searchQuery"
                            :placeholder="t('APA003_20')"
                            class="search-input"
                            type="text"
                            aria-label="Tìm kiếm phiếu thu"
                        />
                    </div>
                    <div class="filter-wrap">
                        <label class="filter-label">{{ t('APA003_16') }}</label>
                        <select v-model="filterStatus" class="filter-select">
                            <option value="ALL">{{ t('APA003_60') }}</option>
                            <option value="OPEN">{{ t('APA003_58') }}</option>
                            <option value="FULLY_APPLIED">{{ t('APA003_57') }}</option>
                        </select>
                    </div>
                </div>

                <div v-if="filteredReceipts.length === 0" class="state-empty">
                    <span class="empty-icon">📭</span>
                    <div class="empty-text">{{ t('APA003_62') }}</div>
                </div>

                <table v-else class="receipts-table">
                    <thead>
                        <tr>
                            <th class="cell-left">{{ t('APA003_11') }}</th>
                            <th class="cell-left">{{ t('APA003_12') }}</th>
                            <th class="cell-center">{{ t('APA003_13') }}</th>
                            <th class="cell-right">{{ t('APA003_14') }}</th>
                            <th class="cell-right">{{ t('APA003_15') }}</th>
                            <th class="cell-center">{{ t('APA003_16') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="r in filteredReceipts"
                            :key="r.id"
                            :class="{ 'row--selected': selectedReceiptId === r.id }"
                            class="receipts-row"
                            @click="viewReceiptDetail(r)"
                        >
                            <td class="cell-left">{{ r.receiptNumber }}</td>
                            <td class="cell-left">{{ r.customerName }}</td>
                            <td class="cell-center">{{ formatDate(r.receiptDate) }}</td>
                            <td class="cell-right money">{{ formatVND(r.totalAmount) }}</td>
                            <td class="cell-right money">{{ formatVND(r.lines.reduce((s, l) => s + (l.discountTaken || 0), 0)) }}</td>
                            <td class="cell-center">
                                <span
                                    class="status-badge"
                                    :class="`status-badge--${r.status.toLowerCase()}`"
                                >
                                    {{ r.status === 'FULLY_APPLIED' ? t('APA003_57') : t('APA003_58') }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <!-- ===== Z-WORK Tab 2: Reconciliation (Split Panel) ===== -->
            <section v-if="screenState === 'LOADED' && activeTab === 'RECONCILE'" class="z-work tab-reconcile">
                <div class="split-panel">
                    <!-- Left: Customer List -->
                    <div class="split-panel__left card">
                        <div class="card-header">{{ t('APA003_12') }}</div>
                        <div class="search-wrap">
                            <input
                                v-model="searchCustomer"
                                :placeholder="t('APA003_20')"
                                class="search-input"
                                type="text"
                            />
                        </div>
                        <div class="customer-list">
                            <label
                                v-for="c in filteredCustomers"
                                :key="c.customerId"
                                :class="{ 'customer-item--active': selectedCustomerId === c.customerId }"
                                class="customer-item"
                            >
                                <input
                                    :checked="selectedCustomerId === c.customerId"
                                    :value="c.customerId"
                                    type="radio"
                                    @change="selectCustomer(c.customerId)"
                                />
                                <div class="customer-item__main">
                                    <div class="customer-item__name">{{ c.customerName }}</div>
                                    <div class="customer-item__amount">{{ formatVND(c.totalOpenAmount) }}</div>
                                </div>
                            </label>
                        </div>
                        <div v-if="filteredCustomers.length === 0" class="state-empty">
                            {{ t('APA003_63') }}
                        </div>
                    </div>

                    <!-- Right: Customer Detail + Open Items -->
                    <div class="split-panel__right card">
                        <div v-if="!selectedCustomer" class="state-empty">
                            {{ t('APA003_31') }}
                        </div>
                        <div v-else>
                            <div class="card-header">
                                {{ selectedCustomer.customerName }} — {{ t('APA003_25') }}:
                                {{ formatVND(selectedCustomer.totalOpenAmount) }}
                            </div>
                            <div class="open-items">
                                <table class="open-items-table">
                                    <thead>
                                        <tr>
                                            <th class="cell-center" style="width: 32px"></th>
                                            <th class="cell-left">{{ t('APA003_69') }}</th>
                                            <th class="cell-center">{{ t('APA003_68') }}</th>
                                            <th class="cell-right">{{ t('APA003_70') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="item in openItems" :key="item.id" class="open-item-row">
                                            <td class="cell-center">
                                                <input
                                                    :checked="selectedInvoiceIds.includes(item.id)"
                                                    type="checkbox"
                                                    @change="toggleInvoiceSelection(item.id)"
                                                />
                                            </td>
                                            <td class="cell-left">{{ item.invoiceNumber }}</td>
                                            <td class="cell-center">{{ formatDate(item.dueDate) }}</td>
                                            <td class="cell-right money">{{ formatVND(item.openAmount) }}</td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div v-if="openItems.length === 0" class="state-empty">
                                    {{ t('APA003_64') }}
                                </div>
                            </div>

                            <div class="reconcile-actions">
                                <div class="matched-total">
                                    {{ t('APA003_47') }}: <strong>{{ formatVND(matchedTotal) }}</strong>
                                </div>
                                <button class="cmd-btn cmd-btn--outline" @click="runAutoMatch">
                                    {{ t('APA003_29') }}
                                </button>
                                <button
                                    :disabled="selectedInvoiceIds.length === 0"
                                    class="cmd-btn cmd-btn--primary"
                                    @click="applySelected"
                                >
                                    {{ t('APA003_30') }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- ===== Z-WORK Tab 3: Customers Owing ===== -->
            <section v-if="screenState === 'LOADED' && activeTab === 'CUSTOMERS'" class="z-work tab-customers">
                <div v-if="customers.length === 0" class="state-empty">
                    <span class="empty-icon">📭</span>
                    <div class="empty-text">{{ t('APA003_63') }}</div>
                </div>
                <table v-else class="customers-table">
                    <thead>
                        <tr>
                            <th class="cell-left">{{ t('APA003_12') }}</th>
                            <th class="cell-right">{{ t('APA003_33') }}</th>
                            <th class="cell-right">{{ t('APA003_34') }}</th>
                            <th class="cell-right">{{ t('APA003_35') }}</th>
                            <th class="cell-center">{{ t('APA003_36') }}</th>
                            <th class="cell-center">{{ t('APA003_17') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="c in customers" :key="c.customerId" class="customers-row">
                            <td class="cell-left">{{ c.customerName }}</td>
                            <td class="cell-right money">{{ formatVND(c.totalOpenAmount) }}</td>
                            <td class="cell-right money">{{ formatVND(c.creditLimit) }}</td>
                            <td class="cell-right">{{ c.utilizationPct }}%</td>
                            <td class="cell-center">
                                <span
                                    class="warning-badge"
                                    :class="`warning-badge--${c.warningStatus.toLowerCase()}`"
                                >
                                    {{
                                        c.warningStatus === 'OVER' ? t('APA003_76')
                                            : c.warningStatus === 'NEAR' ? t('APA003_75')
                                                : t('APA003_74')
                                    }}
                                </span>
                            </td>
                            <td class="cell-center">
                                <button class="cmd-btn cmd-btn--primary cmd-btn--sm" @click="recordForCustomer(c.customerId)">
                                    {{ t('APA003_37') }}
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <!-- ===== MODAL: Create/Edit/View Receipt ===== -->
            <div v-if="modalOpen" class="modal-overlay" @click.self="closeModal">
                <div class="modal">
                    <div class="modal-header">
                        {{
                            modalMode === 'CREATE' ? t('APA003_42')
                                : modalMode === 'EDIT' ? t('APA003_44')
                                    : t('APA003_43')
                        }}
                    </div>

                    <div class="modal-body">
                        <div v-if="modalMode !== 'VIEW'" class="form-grid">
                            <div class="form-field">
                                <label>{{ t('APA003_12') }} *</label>
                                <select v-model="receiptForm.customerId" class="form-input">
                                    <option value="">-- {{ t('APA003_61') }} --</option>
                                    <option v-for="c in customers" :key="c.customerId" :value="c.customerId">
                                        {{ c.customerName }}
                                    </option>
                                </select>
                            </div>
                            <div class="form-field">
                                <label>{{ t('APA003_21') }} *</label>
                                <input v-model="receiptForm.receiptDate" class="form-input" type="date"/>
                            </div>
                            <div class="form-field">
                                <label>{{ t('APA003_22') }} *</label>
                                <select v-model="receiptForm.paymentMethod" class="form-input">
                                    <option value="CASH">{{ t('APA003_79') }}</option>
                                    <option value="BANK_TRANSFER">{{ t('APA003_80') }}</option>
                                    <option value="CHEQUE">{{ t('APA003_81') }}</option>
                                    <option value="CARD">{{ t('APA003_82') }}</option>
                                </select>
                            </div>
                            <div class="form-field">
                                <label>{{ t('APA003_14') }} *</label>
                                <input
                                    v-model.number="receiptForm.totalAmount"
                                    class="form-input"
                                    type="number"
                                />
                            </div>
                            <div class="form-field form-field--full">
                                <label>{{ t('APA003_23') }}</label>
                                <input v-model="receiptForm.reference" class="form-input" type="text"/>
                            </div>
                            <div class="form-field form-field--full">
                                <label>{{ t('APA003_24') }}</label>
                                <textarea v-model="receiptForm.notes" class="form-input" rows="2"></textarea>
                            </div>

                            <!-- Auto Match section in modal -->
                            <div class="form-field form-field--full auto-match-section">
                                <button class="cmd-btn cmd-btn--outline" @click="runAutoMatchInModal">
                                    {{ t('APA003_29') }}
                                </button>
                                <div class="matched-display" v-if="matchedTotal > 0">
                                    {{ t('APA003_45') }} ({{ t('APA003_47') }}): <strong>{{ formatVND(matchedTotal) }}</strong>
                                </div>
                            </div>
                        </div>
                        <div v-else>
                            <p><strong>{{ t('APA003_11') }}:</strong> {{ editingReceipt?.receiptNumber }}</p>
                            <p><strong>{{ t('APA003_12') }}:</strong> {{ editingReceipt?.customerName }}</p>
                            <p><strong>{{ t('APA003_14') }}:</strong>
                                {{ editingReceipt ? formatVND(editingReceipt.totalAmount) : '' }}
                            </p>
                            <p><strong>{{ t('APA003_16') }}:</strong> {{ editingReceipt?.status }}</p>
                        </div>
                    </div>

                    <div class="modal-actions">
                        <button class="cmd-btn cmd-btn--outline" @click="closeModal">
                            {{ t('APA003_41') }}
                        </button>
                        <button
                            v-if="modalMode !== 'VIEW'"
                            :disabled="!receiptForm.customerId || receiptForm.totalAmount <= 0"
                            class="cmd-btn cmd-btn--primary"
                            @click="saveReceipt"
                        >
                            {{ t('APA003_40') }}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './apa003.style.css'
import {
    activeTab,
    applySelected,
    cancelReceipt,
    cashPosition,
    closeModal,
    customers,
    customerWarningColor,
    editingReceipt,
    errorMessage,
    filteredCustomers,
    filteredReceipts,
    filterStatus,
    formatDate,
    formatVND,
    loadData,
    loading,
    matchedTotal,
    modalMode,
    modalOpen,
    openCreateModal,
    openEditModal,
    openItems,
    receiptForm,
    receipts,
    receiptStatusColor,
    recordForCustomer,
    retry,
    runAutoMatch,
    saveReceipt,
    screenState,
    searchCustomer,
    searchQuery,
    selectCustomer,
    selectedCustomer,
    selectedCustomerId,
    selectedInvoiceIds,
    setTab,
    showToast,
    showToastMsg,
    toastMessage,
    toastType,
    t,
    toggleInvoiceSelection,
    totalAppliedFormatted,
    totalReceivedFormatted,
    totalUnappliedFormatted,
    customerCountFormatted,
    viewReceiptDetail,
} from './apa003.vm'

import {onMounted} from 'vue'

// Local UI state
const selectedReceiptId = ref<string>('')

const tabs = [
    {value: 'RECEIPTS' as const, label: t('APA003_4')},
    {value: 'RECONCILE' as const, label: t('APA003_5')},
    {value: 'CUSTOMERS' as const, label: t('APA003_6')},
]

const route = useRoute()
const {updateCurrentParams} = useNavigationContext()

// Restore tab from query when returning from child screen
watch(
    () => route.query,
    (q) => {
        if (q.tab !== undefined) setTab(q.tab as any)
    },
    {immediate: true}
)

// Keep tab status in navigation stack
watch(activeTab, (tab) => {
    updateCurrentParams({tab})
})

onMounted(() => {
    loadData()
})

function runAutoMatchInModal() {
    runAutoMatch()
    showToastMsg(t('APA003_84'), 'success')
}

// Expose
defineExpose({
    screenState,
    activeTab,
    cashPosition,
    receipts,
    customers,
    openItems,
    selectedCustomerId,
    searchQuery,
    filterStatus,
    searchCustomer,
    modalOpen,
    modalMode,
    editingReceipt,
    receiptForm,
    selectedInvoiceIds,
    loading,
    errorMessage,
    showToast,
    toastMessage,
    toastType,
    filteredReceipts,
    filteredCustomers,
    selectedCustomer,
    matchedTotal,
    totalReceivedFormatted,
    totalAppliedFormatted,
    totalUnappliedFormatted,
    customerCountFormatted,
    loadData,
    setTab,
    openCreateModal,
    openEditModal,
    closeModal,
    selectCustomer,
    toggleInvoiceSelection,
    runAutoMatch,
    applySelected,
    saveReceipt,
    cancelReceipt,
    retry,
    recordForCustomer,
    viewReceiptDetail,
    showToastMsg,
    formatVND,
    formatDate,
    receiptStatusColor,
    customerWarningColor,
    selectedReceiptId,
    t,
})
</script>

<style scoped src="./apa003.style.css"></style>