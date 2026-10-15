<template>
    <screen-template :title="t('APA003_1')" screen-id="APA003A">
        <div class="apa003">

            <!-- Z-CMD — KPI strip + tabs + actions -->
            <div class="cmd-bar">
                <div class="cmd-bar__kpis">
                    <div class="kpi">
                        <div class="kpi__label">{{ t('APA003_7') }}</div>
                        <div class="kpi__value">
                            {{ cashPosition ? formatVND(cashPosition.totalReceived) : '—' }}
                        </div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('APA003_8') }}</div>
                        <div class="kpi__value kpi__value--green">
                            {{ cashPosition ? formatVND(cashPosition.totalApplied) : '—' }}
                        </div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('APA003_9') }}</div>
                        <div class="kpi__value kpi__value--yellow">
                            {{ cashPosition ? formatVND(cashPosition.totalUnapplied) : '—' }}
                        </div>
                    </div>
                    <div class="kpi">
                        <div class="kpi__label">{{ t('APA003_10') }}</div>
                        <div class="kpi__value kpi__value--primary">
                            {{ cashPosition ? cashPosition.customerDebtCount : '—' }}
                        </div>
                    </div>
                </div>
                <div class="cmd-bar__actions">
                    <button class="btn btn--primary" @click="openCreateModal('')">
                        + {{ t('APA003_3') }}
                    </button>
                </div>
            </div>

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

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('APA003_67') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ t('APA003_65') }}</p>
                <button class="btn btn--primary" @click="retry">
                    {{ t('APA003_66') }}
                </button>
            </div>

            <!-- TAB 1 — Phiếu thu (Receipt List) -->
            <div v-else-if="activeTab === 'RECEIPTS'" class="card work-card">
                <div class="filter-bar">
                    <input
                        v-model="searchQuery"
                        type="text"
                        class="filter-input"
                        :placeholder="t('APA003_20')"
                    />
                    <select v-model="filterStatus" class="filter-input">
                        <option value="ALL">{{ t('APA003_60') }}</option>
                        <option value="OPEN">{{ t('APA003_58') }}</option>
                        <option value="FULLY_APPLIED">{{ t('APA003_57') }}</option>
                    </select>
                </div>

                <div v-if="filteredReceipts.length === 0" class="empty-state">
                    {{ t('APA003_62') }}
                </div>
                <table v-else class="data-table">
                    <thead>
                        <tr>
                            <th>{{ t('APA003_11') }}</th>
                            <th>{{ t('APA003_12') }}</th>
                            <th>{{ t('APA003_13') }}</th>
                            <th class="text-right">{{ t('APA003_14') }}</th>
                            <th>{{ t('APA003_16') }}</th>
                            <th>{{ t('APA003_17') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="r in filteredReceipts" :key="r.id">
                            <td>{{ r.receiptNumber }}</td>
                            <td>{{ r.customerName }}</td>
                            <td>{{ formatDate(r.receiptDate) }}</td>
                            <td class="text-right">{{ formatVND(r.totalAmount) }}</td>
                            <td>
                                <span :class="'badge badge--' + receiptStatusColor(r.status)">
                                    {{ r.status === 'OPEN' ? t('APA003_58') : t('APA003_57') }}
                                </span>
                            </td>
                            <td>
                                <button class="btn btn--outline btn--sm" @click="viewReceiptDetail(r)">
                                    {{ t('APA003_18') }}
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- TAB 2 — Đối soát (Reconciliation) -->
            <div v-else-if="activeTab === 'RECONCILE'" class="reconcile">
                <div class="split-panel">
                    <!-- Left: Customer list -->
                    <div class="card split-panel__left">
                        <div class="card__title">{{ t('APA003_12') }}</div>
                        <input
                            v-model="searchCustomer"
                            type="text"
                            class="filter-input"
                            :placeholder="t('APA003_20')"
                        />
                        <div class="customer-list">
                            <label
                                v-for="c in filteredCustomers"
                                :key="c.customerId"
                                class="customer-item"
                                :class="{ 'customer-item--active': selectedCustomerId === c.customerId }"
                            >
                                <input
                                    type="radio"
                                    :value="c.customerId"
                                    :checked="selectedCustomerId === c.customerId"
                                    @change="selectCustomer(c.customerId)"
                                />
                                <div class="customer-item__main">
                                    <div class="customer-item__name">{{ c.customerName }}</div>
                                    <div class="customer-item__amount">{{ formatVND(c.totalOpenAmount) }}</div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <!-- Right: Detail + Open Invoices -->
                    <div class="card split-panel__right">
                        <div v-if="!selectedCustomer" class="empty-state">
                            {{ t('APA003_31') }}
                        </div>
                        <div v-else>
                            <div class="card__title">
                                {{ selectedCustomer.customerName }} — {{ t('APA003_25') }}:
                                {{ formatVND(selectedCustomer.totalOpenAmount) }}
                            </div>
                            <div class="open-items">
                                <table class="data-table">
                                    <thead>
                                        <tr>
                                            <th></th>
                                            <th>{{ t('APA003_69') }}</th>
                                            <th>{{ t('APA003_68') }}</th>
                                            <th class="text-right">{{ t('APA003_70') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="item in openItems" :key="item.id">
                                            <td>
                                                <input
                                                    type="checkbox"
                                                    :checked="selectedInvoiceIds.includes(item.id)"
                                                    @change="toggleInvoiceSelection(item.id)"
                                                />
                                            </td>
                                            <td>{{ item.invoiceNumber }}</td>
                                            <td>{{ formatDate(item.dueDate) }}</td>
                                            <td class="text-right">{{ formatVND(item.openAmount) }}</td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div v-if="openItems.length === 0" class="empty-state">
                                    {{ t('APA003_64') }}
                                </div>
                            </div>
                            <div class="reconcile-actions">
                                <div class="matched-total">
                                    {{ t('APA003_47') }}: <strong>{{ formatVND(matchedTotal) }}</strong>
                                </div>
                                <button class="btn btn--outline" @click="runAutoMatch">
                                    {{ t('APA003_29') }}
                                </button>
                                <button
                                    class="btn btn--primary"
                                    :disabled="selectedInvoiceIds.length === 0"
                                    @click="applySelected"
                                >
                                    {{ t('APA003_30') }}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            <!-- TAB 3 — KH nợ (Customers) -->
            <div v-else-if="activeTab === 'CUSTOMERS'" class="card work-card">
                <div v-if="customers.length === 0" class="empty-state">
                    {{ t('APA003_63') }}
                </div>
                <table v-else class="data-table">
                    <thead>
                        <tr>
                            <th>{{ t('APA003_12') }}</th>
                            <th class="text-right">{{ t('APA003_33') }}</th>
                            <th class="text-right">{{ t('APA003_34') }}</th>
                            <th class="text-right">{{ t('APA003_35') }}</th>
                            <th>{{ t('APA003_36') }}</th>
                            <th>{{ t('APA003_17') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="c in customers" :key="c.customerId">
                            <td>{{ c.customerName }}</td>
                            <td class="text-right">{{ formatVND(c.totalOpenAmount) }}</td>
                            <td class="text-right">{{ formatVND(c.creditLimit) }}</td>
                            <td class="text-right">{{ c.utilizationPct }}%</td>
                            <td>
                                <span :class="'badge badge--' + customerWarningColor(c.warningStatus)">
                                    {{
                                        c.warningStatus === 'OVER' ? t('APA003_76')
                                        : c.warningStatus === 'NEAR' ? t('APA003_75')
                                        : t('APA003_74')
                                    }}
                                </span>
                            </td>
                            <td>
                                <button class="btn btn--primary btn--sm" @click="recordForCustomer(c.customerId)">
                                    {{ t('APA003_37') }}
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- MODAL — Tạo / Sửa Phiếu thu -->
            <div v-if="modalOpen" class="modal-overlay" @click.self="closeModal">
                <div class="modal">
                    <div class="modal__title">
                        {{ modalMode === 'CREATE' ? t('APA003_42')
                            : modalMode === 'EDIT' ? t('APA003_44')
                            : t('APA003_43') }}
                    </div>

                    <div class="modal__body">
                        <div v-if="modalMode !== 'VIEW'" class="form-grid">
                            <div class="form-field">
                                <label>{{ t('APA003_12') }} *</label>
                                <select v-model="receiptForm.customerId" class="filter-input">
                                    <option value="">--</option>
                                    <option v-for="c in customers" :key="c.customerId" :value="c.customerId">
                                        {{ c.customerName }}
                                    </option>
                                </select>
                            </div>
                            <div class="form-field">
                                <label>{{ t('APA003_21') }} *</label>
                                <input v-model="receiptForm.receiptDate" type="date" class="filter-input" />
                            </div>
                            <div class="form-field">
                                <label>{{ t('APA003_22') }} *</label>
                                <select v-model="receiptForm.paymentMethod" class="filter-input">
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
                                    type="number"
                                    class="filter-input"
                                />
                            </div>
                            <div class="form-field form-field--full">
                                <label>{{ t('APA003_23') }}</label>
                                <input v-model="receiptForm.reference" type="text" class="filter-input" />
                            </div>
                            <div class="form-field form-field--full">
                                <label>{{ t('APA003_24') }}</label>
                                <textarea v-model="receiptForm.notes" class="filter-input" rows="2"></textarea>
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

                    <div class="modal__actions">
                        <button class="btn btn--outline" @click="closeModal">
                            {{ t('APA003_41') }}
                        </button>
                        <button
                            v-if="modalMode !== 'VIEW'"
                            class="btn btn--primary"
                            :disabled="!receiptForm.customerId || receiptForm.totalAmount <= 0"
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
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    activeTab,
    applySelected,
    cashPosition,
    closeModal,
    customers,
    editingReceipt,
    filterStatus,
    filteredCustomers,
    filteredReceipts,
    formatDate,
    formatVND,
    loadData,
    matchedTotal,
    modalMode,
    modalOpen,
    openCreateModal,
    openItems,
    receiptForm,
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
    customerWarningColor,
    t,
    toggleInvoiceSelection,
    viewReceiptDetail,
} from './apa003.vm'

import {onMounted} from 'vue'

const tabs = [
    {value: 'RECEIPTS' as const, label: 'Phiếu thu'},
    {value: 'RECONCILE' as const, label: 'Đối soát'},
    {value: 'CUSTOMERS' as const, label: 'Danh sách KH nợ'},
]

onMounted(() => { loadData() })
</script>

<style scoped src="./apa003.style.css"></style>
