<template>
    <screen-template :title="t('APA003_1')" screen-id="APA003A">
        <div class="apa003">

            <!-- Action Toolbar (Z-CMD) -->
            <div class="apa003__toolbar">
                <div class="apa003__toolbar-left">
                    <strong>{{ t('APA003_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('APA003_7') }}: {{ formatVND(cashPosition?.totalReceived || 0) }}</span>
                </div>
                <div class="apa003__toolbar-right">
                    <button
                        class="apa003__btn apa003__btn--primary"
                        type="button"
                        @click="openCreateModal('')"
                    >
                        + {{ t('APA003_3') }}
                    </button>
                </div>
            </div>

            <!-- Tabs -->
            <div class="apa003__tabs">
                <button
                    v-for="tab in tabs"
                    :key="tab.value"
                    :class="{ 'apa003__tab--active': activeTab === tab.value }"
                    class="apa003__tab"
                    @click="setTab(tab.value)"
                >
                    {{ tab.label }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="apa003__state-loading">
                {{ t('APA003_67') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="apa003__state-error">
                <p>{{ t('APA003_65') }}</p>
                <button class="apa003__btn apa003__btn--primary" @click="retry">
                    {{ t('APA003_66') }}
                </button>
            </div>

            <!-- TAB 1 — Phiếu thu (Receipt List) -->
            <div v-else-if="activeTab === 'RECEIPTS'" class="apa003__work-card">
                <!-- Filter Toolbar -->
                <div class="apa003__filters" role="search">
                    <div class="apa003__filter apa003__search">
                        <input
                            v-model="searchQuery"
                            :placeholder="t('APA003_20')"
                            type="text"
                            aria-label="Tìm kiếm phiếu thu"
                        />
                    </div>
                    <div class="apa003__filter">
                        <label for="apa003-filter-status">{{ t('APA003_52') }}</label>
                        <select id="apa003-filter-status" v-model="filterStatus">
                            <option value="ALL">{{ t('APA003_60') }}</option>
                            <option value="OPEN">{{ t('APA003_58') }}</option>
                            <option value="FULLY_APPLIED">{{ t('APA003_57') }}</option>
                        </select>
                    </div>
                </div>

                <div v-if="filteredReceipts.length === 0" class="apa003__empty-state">
                    {{ t('APA003_62') }}
                </div>
                <table v-else class="apa003__table" role="grid">
                    <thead>
                        <tr>
                            <th scope="col">{{ t('APA003_11') }}</th>
                            <th scope="col">{{ t('APA003_12') }}</th>
                            <th scope="col">{{ t('APA003_13') }}</th>
                            <th class="text-right" scope="col">{{ t('APA003_14') }}</th>
                            <th scope="col">{{ t('APA003_16') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr
                            v-for="r in filteredReceipts"
                            :key="r.id"
                            :class="{ 'is-selected': selectedReceiptId === r.id }"
                            @click="viewReceiptDetail(r)"
                        >
                            <td>{{ r.receiptNumber }}</td>
                            <td>{{ r.customerName }}</td>
                            <td>{{ formatDate(r.receiptDate) }}</td>
                            <td class="text-right">{{ formatVND(r.totalAmount) }}</td>
                            <td>
                                <span :class="'badge badge--' + receiptStatusColor(r.status)">
                                    {{ r.status === 'OPEN' ? t('APA003_58') : t('APA003_57') }}
                                </span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- TAB 2 — Đối soát (Reconciliation) -->
            <div v-else-if="activeTab === 'RECONCILE'" class="apa003__reconcile">
                <div class="apa003__split-panel">
                    <!-- Left: Customer list -->
                    <div class="apa003__card apa003__split-panel__left">
                        <div class="apa003__card-title">{{ t('APA003_12') }}</div>
                        <input
                            v-model="searchCustomer"
                            :placeholder="t('APA003_20')"
                            class="apa003__filter-input"
                            type="text"
                        />
                        <div class="apa003__customer-list">
                            <label
                                v-for="c in filteredCustomers"
                                :key="c.customerId"
                                :class="{ 'apa003__customer-item--active': selectedCustomerId === c.customerId }"
                                class="apa003__customer-item"
                            >
                                <input
                                    :checked="selectedCustomerId === c.customerId"
                                    :value="c.customerId"
                                    type="radio"
                                    @change="selectCustomer(c.customerId)"
                                />
                                <div class="apa003__customer-item__main">
                                    <div class="apa003__customer-item__name">{{ c.customerName }}</div>
                                    <div class="apa003__customer-item__amount">{{ formatVND(c.totalOpenAmount) }}</div>
                                </div>
                            </label>
                        </div>
                    </div>

                    <!-- Right: Detail + Open Invoices -->
                    <div class="apa003__card apa003__split-panel__right">
                        <div v-if="!selectedCustomer" class="apa003__empty-state">
                            {{ t('APA003_31') }}
                        </div>
                        <div v-else>
                            <div class="apa003__card-title">
                                {{ selectedCustomer.customerName }} — {{ t('APA003_25') }}:
                                {{ formatVND(selectedCustomer.totalOpenAmount) }}
                            </div>
                            <div class="apa003__open-items">
                                <table class="apa003__table">
                                    <thead>
                                        <tr>
                                            <th scope="col"></th>
                                            <th scope="col">{{ t('APA003_69') }}</th>
                                            <th scope="col">{{ t('APA003_68') }}</th>
                                            <th class="text-right" scope="col">{{ t('APA003_70') }}</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        <tr v-for="item in openItems" :key="item.id">
                                            <td>
                                                <input
                                                    :checked="selectedInvoiceIds.includes(item.id)"
                                                    type="checkbox"
                                                    @change="toggleInvoiceSelection(item.id)"
                                                />
                                            </td>
                                            <td>{{ item.invoiceNumber }}</td>
                                            <td>{{ formatDate(item.dueDate) }}</td>
                                            <td class="text-right">{{ formatVND(item.openAmount) }}</td>
                                        </tr>
                                    </tbody>
                                </table>
                                <div v-if="openItems.length === 0" class="apa003__empty-state">
                                    {{ t('APA003_64') }}
                                </div>
                            </div>
                            <div class="apa003__reconcile-actions">
                                <div class="apa003__matched-total">
                                    {{ t('APA003_47') }}: <strong>{{ formatVND(matchedTotal) }}</strong>
                                </div>
                                <button class="apa003__btn apa003__btn--outline" @click="runAutoMatch">
                                    {{ t('APA003_29') }}
                                </button>
                                <button
                                    :disabled="selectedInvoiceIds.length === 0"
                                    class="apa003__btn apa003__btn--primary"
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
            <div v-else-if="activeTab === 'CUSTOMERS'" class="apa003__work-card">
                <div v-if="customers.length === 0" class="apa003__empty-state">
                    {{ t('APA003_63') }}
                </div>
                <table v-else class="apa003__table" role="grid">
                    <thead>
                        <tr>
                            <th scope="col">{{ t('APA003_12') }}</th>
                            <th class="text-right" scope="col">{{ t('APA003_33') }}</th>
                            <th class="text-right" scope="col">{{ t('APA003_34') }}</th>
                            <th class="text-right" scope="col">{{ t('APA003_35') }}</th>
                            <th scope="col">{{ t('APA003_36') }}</th>
                            <th scope="col">{{ t('APA003_17') }}</th>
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
                                <button class="apa003__btn apa003__btn--primary apa003__btn--sm" @click="recordForCustomer(c.customerId)">
                                    {{ t('APA003_37') }}
                                </button>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>

            <!-- MODAL — Tạo / Sửa Phiếu thu -->
            <div v-if="modalOpen" class="apa003__modal-overlay" @click.self="closeModal">
                <div class="apa003__modal">
                    <div class="apa003__modal__title">
                        {{
                            modalMode === 'CREATE' ? t('APA003_42')
                                : modalMode === 'EDIT' ? t('APA003_44')
                                    : t('APA003_43')
                        }}
                    </div>

                    <div class="apa003__modal__body">
                        <div v-if="modalMode !== 'VIEW'" class="apa003__form-grid">
                            <div class="apa003__form-field">
                                <label>{{ t('APA003_12') }} *</label>
                                <select v-model="receiptForm.customerId" class="apa003__filter-input">
                                    <option value="">--</option>
                                    <option v-for="c in customers" :key="c.customerId" :value="c.customerId">
                                        {{ c.customerName }}
                                    </option>
                                </select>
                            </div>
                            <div class="apa003__form-field">
                                <label>{{ t('APA003_21') }} *</label>
                                <input v-model="receiptForm.receiptDate" class="apa003__filter-input" type="date"/>
                            </div>
                            <div class="apa003__form-field">
                                <label>{{ t('APA003_22') }} *</label>
                                <select v-model="receiptForm.paymentMethod" class="apa003__filter-input">
                                    <option value="CASH">{{ t('APA003_79') }}</option>
                                    <option value="BANK_TRANSFER">{{ t('APA003_80') }}</option>
                                    <option value="CHEQUE">{{ t('APA003_81') }}</option>
                                    <option value="CARD">{{ t('APA003_82') }}</option>
                                </select>
                            </div>
                            <div class="apa003__form-field">
                                <label>{{ t('APA003_14') }} *</label>
                                <input
                                    v-model.number="receiptForm.totalAmount"
                                    class="apa003__filter-input"
                                    type="number"
                                />
                            </div>
                            <div class="apa003__form-field apa003__form-field--full">
                                <label>{{ t('APA003_23') }}</label>
                                <input v-model="receiptForm.reference" class="apa003__filter-input" type="text"/>
                            </div>
                            <div class="apa003__form-field apa003__form-field--full">
                                <label>{{ t('APA003_24') }}</label>
                                <textarea v-model="receiptForm.notes" class="apa003__filter-input" rows="2"></textarea>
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

                    <div class="apa003__modal__actions">
                        <button class="apa003__btn apa003__btn--outline" @click="closeModal">
                            {{ t('APA003_41') }}
                        </button>
                        <button
                            v-if="modalMode !== 'VIEW'"
                            :disabled="!receiptForm.customerId || receiptForm.totalAmount <= 0"
                            class="apa003__btn apa003__btn--primary"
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
    cashPosition,
    closeModal,
    customers,
    customerWarningColor,
    editingReceipt,
    filteredCustomers,
    filteredReceipts,
    filterStatus,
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

const route = useRoute()
const {updateCurrentParams} = useNavigationContext()

// Selected receipt id for row highlight (layout standard)
const selectedReceiptId = ref<string>('')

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

onMounted(() => {
    loadData()
})
</script>