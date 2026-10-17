<template>
    <screen-template :title="t('APA001_1')" screen-id="APA001A">
        <div class="apa001">
            <!-- Toast -->
            <div v-if="toast" :class="'toast--' + toast.type" class="toast">{{ toast.message }}</div>

            <!-- Action Toolbar -->
            <div class="apa001__toolbar">
                <div class="apa001__toolbar-left">
                    <strong>{{ t('APA001_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('APA001_18') }}: {{ filteredInvoices.length }}</span>
                </div>
                <div class="apa001__toolbar-right">
                    <button
                        class="apa001__btn apa001__btn--primary"
                        type="button"
                        @click="exportExcel()"
                    >
                        {{ t('APA001_2') }}
                    </button>
                    <button
                        class="apa001__btn"
                        type="button"
                        @click="filterOverdue()"
                    >
                        {{ t('APA001_3') }}
                    </button>
                    <button
                        class="apa001__btn"
                        type="button"
                        @click="openSource()"
                    >
                        {{ t('APA001_50') }}
                    </button>
                    <button
                        class="apa001__btn"
                        type="button"
                        @click="onBulkAction()"
                    >
                        {{ t('APA001_51') }}
                    </button>
                </div>
            </div>

            <!-- KPI Strip (giữ nguyên) -->
            <section class="kpi-strip" role="region" aria-label="Tóm tắt APAR">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('APA001_10') }}</div>
                    <div class="kpi-card__value">{{ formatCurrency(summary.totalOpenAmount) }}</div>
                    <div class="kpi-card__change kpi-card__change--negative">{{ t('APA001_11') }}</div>
                    <div class="kpi-card__subtitle">{{ t('APA001_12') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('APA001_13') }}</div>
                    <div class="kpi-card__value">{{ summary.dsoDays }} {{ t('APA001_14') }}</div>
                    <div class="kpi-card__change kpi-card__change--negative">{{ t('APA001_15') }}</div>
                    <div class="kpi-card__subtitle">{{ t('APA001_16') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('APA001_17') }}</div>
                    <div class="kpi-card__value">{{ formatCurrency(summary.totalOverdue) }}</div>
                    <div class="kpi-card__change kpi-card__change--negative">{{ t('APA001_19') }}</div>
                    <div class="kpi-card__subtitle">{{ t('APA001_20') }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('APA001_21') }}</div>
                    <div class="kpi-card__value">{{ summary.customerCount }}</div>
                    <div class="kpi-card__change kpi-card__change--negative">{{ t('APA001_22') }}</div>
                    <div class="kpi-card__subtitle">{{ t('APA001_23') }}</div>
                </div>
            </section>

            <!-- Filter Toolbar -->
            <div class="apa001__filters" role="search">
                <div class="apa001__filter apa001__search">
                    <input
                        v-model="searchQuery"
                        :placeholder="t('APA001_40')"
                        type="search"
                        aria-label="Tìm kiếm hóa đơn"
                    />
                </div>
                <div class="apa001__filter">
                    <label for="apa001-bucket">{{ t('APA001_41') }}</label>
                    <select id="apa001-bucket" v-model="bucketFilter">
                        <option value="">{{ t('APA001_42') }}</option>
                        <option value="CURRENT">{{ t('APA001_43') }}</option>
                        <option value="PD1_30">{{ t('APA001_44') }}</option>
                        <option value="PD31_60">{{ t('APA001_45') }}</option>
                        <option value="PD61_90">{{ t('APA001_46') }}</option>
                        <option value="PD90P">{{ t('APA001_47') }}</option>
                    </select>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="apa001__main">
                <!-- Data Table: Aging Grid -->
                <div class="apa001__table-wrap" role="region" aria-label="Bảng tuổi công nợ phải thu">
                    <table class="apa001__table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('APA001_60') }}</th>
                                <th scope="col">{{ t('APA001_61') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_62') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_63') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_64') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_65') }}</th>
                                <th class="cell-center" scope="col">{{ t('APA001_66') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="inv in filteredInvoices"
                                :key="inv.id"
                                :class="{ 'is-selected': selectedInvoiceId === inv.id }"
                                @click="openDetail(inv.id)"
                            >
                                <td><strong class="invoice-no">{{ inv.invoiceNumber }}</strong></td>
                                <td>{{ inv.customerName }}</td>
                                <td class="cell-right">{{ inv.dueDate }}</td>
                                <td class="cell-right">{{ formatCurrency(inv.openAmount) }}</td>
                                <td class="cell-right">{{ inv.daysPastDue }}</td>
                                <td class="cell-right">{{ formatCurrency(inv.amountDue) }}</td>
                                <td class="cell-center">
                                    <span
                                        :class="[
                                            'badge',
                                            inv.bucket === 'CURRENT' ? 'badge--current' :
                                            inv.bucket === 'PD1_30' ? 'badge--pd1-30' :
                                            inv.bucket === 'PD31_60' ? 'badge--pd31-60' :
                                            inv.bucket === 'PD61_90' ? 'badge--pd61-90' :
                                            'badge--pd90p'
                                        ]"
                                    >
                                        {{ bucketLabel(inv.bucket) }}
                                    </span>
                                </td>
                            </tr>
                            <tr v-if="filteredInvoices.length === 0">
                                <td colspan="7" class="apa001__empty">{{ t('APA001_90') }} — không có hóa đơn khớp</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- DSO table (secondary, kept as-is) -->
                <div class="apa001__table-wrap dso-wrap" role="region" aria-label="Chỉ số DSO">
                    <table class="apa001__table dso-table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('APA001_70') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_71') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_72') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA001_73') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="d in dsoTrend" :key="d.period">
                                <td>{{ d.period }}</td>
                                <td class="cell-right">{{ formatCurrency(d.avgAR) }}</td>
                                <td class="cell-right">{{ d.dso }} {{ t('APA001_74') }}</td>
                                <td class="cell-right">{{ d.trend }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedInvoice" class="apa001__detail" aria-label="Chi tiết hóa đơn">
                    <div class="apa001__detail-header">
                        <h3 class="apa001__detail-title">{{ selectedInvoice.invoiceNumber }}</h3>
                        <button
                            class="apa001__btn"
                            type="button"
                            @click="closeDetail"
                        >
                            {{ t('APA001_91') }}
                        </button>
                    </div>

                    <div class="apa001__detail-grid">
                        <div class="apa001__detail-label">{{ t('APA001_61') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.customerName }}</div>

                        <div class="apa001__detail-label">{{ t('APA001_62') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.dueDate }}</div>

                        <div class="apa001__detail-label">{{ t('APA001_63') }}</div>
                        <div class="apa001__detail-value">{{ formatCurrency(selectedInvoice.openAmount) }}</div>

                        <div class="apa001__detail-label">{{ t('APA001_64') }}</div>
                        <div class="apa001__detail-value">{{ formatCurrency(selectedInvoice.amountDue) }}</div>

                        <div class="apa001__detail-label">{{ t('APA001_65') }}</div>
                        <div class="apa001__detail-value">{{ selectedInvoice.daysPastDue }} {{ t('APA001_74') }}</div>

                        <div class="apa001__detail-label">{{ t('APA001_66') }}</div>
                        <div class="apa001__detail-value">{{ bucketLabel(selectedInvoice.bucket) }}</div>
                    </div>

                    <div style="margin-top: 12px; display: flex; gap: 8px;">
                        <button
                            class="apa001__btn apa001__btn--primary"
                            type="button"
                            @click="editInvoice(selectedInvoice)"
                        >
                            {{ t('APA001_92') }}
                        </button>
                        <button
                            class="apa001__btn"
                            type="button"
                            @click="confirmDelete(selectedInvoice)"
                        >
                            {{ t('APA001_93') }}
                        </button>
                    </div>
                </aside>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './apa001.style.css'
import {
    bucketLabel,
    closeCreateModal,
    closeDeleteModal,
    closeEditModal,
    confirmDelete,
    createInvoice,
    deleteInvoice,
    deleteTarget,
    editForm,
    editingInvoice,
    editInvoice,
    editModalOpen,
    exportExcel,
    filterOverdue,
    filteredInvoices,
    formatCurrency,
    getInvoiceList,
    getInvoiceSummary,
    newInvoice,
    openCreateModal,
    openDetail,
    openSource,
    selectedInvoice,
    selectedInvoiceId,
    showCreateModal,
    showDeleteModal,
    showEditModal,
    showToast,
    toast,
    t,
    updateCurrentParams
} from './apa001.vm'

const route = useRoute()
const {updateCurrentParams: navUpdate} = useNavigationContext()

// Khôi phục filter từ query khi quay lại từ màn con.
watch(
    () => route.query,
    (q) => {
        if (q.search !== undefined) searchQuery.value = String(q.search)
        if (q.bucket !== undefined) bucketFilter.value = String(q.bucket)
    },
    {immediate: true},
)

// Giữ trạng thái filter vào navigation stack để khôi phục khi quay lại từ màn con.
watch([searchQuery, bucketFilter], () => {
    navUpdate({search: searchQuery.value, bucket: bucketFilter.value})
})

function filterInvoices() {
    // Filter is reactive via computed, no action needed
}

function closeDetail(): void {
    selectedInvoiceId.value = null
}

function onBulkAction(): void {
    showToast('Chức năng thao tác hàng loạt sẽ được triển khai.', 'success')
}

function openSource(): void {
    showToast('Mở nguồn dữ liệu gốc.', 'info')
}

// Export for template access
defineExpose({
    searchQuery,
    bucketFilter,
    summary,
    filteredInvoices,
    newInvoice,
    showCreateModal,
    showDeleteModal,
    deleteTarget,
    openCreateModal,
    closeCreateModal,
    confirmDelete,
    closeDeleteModal,
    deleteInvoice: deleteInvoice,
    createInvoice,
    filterInvoices,
    exportExcel,
    openDetail,
    closeDetail,
    editInvoice,
    showEditModal,
    showToast,
    toast,
    editModalOpen,
    editingInvoice,
    editForm,
    formatCurrency,
    bucketLabel,
    t,
    updateCurrentParams
})
</script>