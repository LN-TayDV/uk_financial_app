<template>
    <screen-template :title="t('APA002_1')" screen-id="APA002A">
        <div class="apa002">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" aria-live="polite" class="toast" role="status">
                {{ toastMessage }}
            </div>

            <!-- Action Toolbar -->
            <div class="apa002__toolbar">
                <div class="apa002__toolbar-left">
                    <strong>{{ t('APA002_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ t('APA002_54') }}: {{ supplierRows.length }}</span>
                </div>
                <div class="apa002__toolbar-right">
                    <button
                        class="apa002__btn apa002__btn--primary"
                        type="button"
                        @click="onExport"
                    >
                        📥 {{ t('APA002_31') }}
                    </button>
                    <button
                        class="apa002__btn"
                        type="button"
                        @click="onFeedCashFlow"
                    >
                        {{ t('APA002_32') }}
                    </button>
                    <button
                        class="apa002__btn"
                        type="button"
                        @click="onDPOExplain"
                    >
                        {{ t('APA002_49') }}
                    </button>
                    <button
                        class="apa002__btn"
                        type="button"
                        @click="onOpenDataSource"
                    >
                        {{ t('APA002_34') }}
                    </button>
                    <button
                        class="apa002__btn"
                        type="button"
                        @click="onBulkAction"
                    >
                        {{ t('APA002_51') }}
                    </button>
                </div>
            </div>

            <!-- Filter Toolbar -->
            <div class="apa002__filters" role="search">
                <div class="apa002__filter apa002__search">
                    <input
                        v-model="searchQuery"
                        :placeholder="t('APA002_4')"
                        type="search"
                        aria-label="Tìm kiếm nhà cung cấp / hóa đơn"
                    />
                </div>
                <div class="apa002__filter">
                    <label for="apa002-bucket">{{ t('APA002_52') }}</label>
                    <select id="apa002-bucket" v-model="bucketFilter">
                        <option value="">{{ t('APA002_11') }}</option>
                        <option value="CURRENT">{{ t('APA002_12') }}</option>
                        <option value="PD1_30">{{ t('APA002_13') }}</option>
                        <option value="PD31_60">{{ t('APA002_14') }}</option>
                        <option value="PD61_90">{{ t('APA002_15') }}</option>
                        <option value="PD90P">{{ t('APA002_16') }}</option>
                    </select>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="apa002__main">
                <!-- Data Table: Payment Schedule (primary) -->
                <div class="apa002__table-wrap" role="region" aria-label="Lịch thanh toán tuần này">
                    <table class="apa002__table" role="grid">
                        <thead>
                            <tr>
                                <th scope="col">{{ t('APA002_17') }}</th>
                                <th scope="col">{{ t('APA002_18') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA002_48') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA002_20') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA002_21') }}</th>
                                <th class="cell-right" scope="col">{{ t('APA002_22') }}</th>
                                <th class="cell-center" scope="col">{{ t('APA002A_TR_NG_TH_I') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="row in filteredSupplierRows"
                                :key="row.contract"
                                :class="{ 'is-selected': selectedRowId === row.contract }"
                                @click="openDetail(row.contract)"
                            >
                                <td><strong class="supplier-name">{{ row.supplier }}</strong></td>
                                <td class="contract">{{ row.contract }}</td>
                                <td class="cell-right">{{ row.dueDate }}</td>
                                <td class="cell-right">{{ fmtMoney(row.amount) }}</td>
                                <td class="cell-right">{{ row.discountPct }}%</td>
                                <td class="cell-right">
                                    {{ row.discountPct > 0 ? fmtMoney(row.savings) : '-' }}
                                </td>
                                <td class="cell-center">
                                    <span
                                        :class="[
                                            'badge',
                                            row.status === 'current' ? 'badge--ok' :
                                            row.status === 'due-soon' ? 'badge--warning' :
                                            'badge--danger'
                                        ]"
                                    >
                                        {{
                                            row.status === 'current' ? t('APA002_12') :
                                            row.status === 'due-soon' ? 'Sắp đến hạn' : 'Quá hạn'
                                        }}
                                    </span>
                                </td>
                            </tr>
                            <tr v-if="filteredSupplierRows.length === 0">
                                <td colspan="7" class="apa002__empty">{{ t('APA002_39') }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedRow" class="apa002__detail" aria-label="Chi tiết khoản phải trả">
                    <div class="apa002__detail-header">
                        <h3 class="apa002__detail-title">{{ selectedRow.invoiceId || selectedRow.contract }}</h3>
                        <button
                            class="apa002__btn"
                            type="button"
                            @click="closeDetail"
                        >
                            {{ t('APA002_37') }}
                        </button>
                    </div>

                    <div class="apa002__detail-grid">
                        <div class="apa002__detail-label">{{ t('APA002_17') }}</div>
                        <div class="apa002__detail-value">{{ selectedRow.supplier }}</div>

                        <div class="apa002__detail-label">{{ t('APA002_18') }}</div>
                        <div class="apa002__detail-value">{{ selectedRow.contract }}</div>

                        <div class="apa002__detail-label">{{ t('APA002_48') }}</div>
                        <div class="apa002__detail-value">{{ selectedRow.dueDate }}</div>

                        <div class="apa002__detail-label">{{ t('APA002_20') }}</div>
                        <div class="apa002__detail-value">{{ fmtMoney(selectedRow.amount) }}</div>

                        <div class="apa002__detail-label">{{ t('APA002_21') }}</div>
                        <div class="apa002__detail-value">{{ selectedRow.discountPct }}%</div>

                        <div class="apa002__detail-label">{{ t('APA002_22') }}</div>
                        <div class="apa002__detail-value">{{ selectedRow.discountPct > 0 ? fmtMoney(selectedRow.savings) : '-' }}</div>
                    </div>

                    <div style="margin-top: 12px; display: flex; gap: 8px;">
                        <button
                            class="apa002__btn apa002__btn--primary"
                            type="button"
                            @click="onExport"
                        >
                            {{ t('APA002_31') }}
                        </button>
                    </div>
                </aside>
            </div>

            <!-- DPO Trend Table (secondary) -->
            <div class="apa002__table-wrap dpo-wrap" role="region" aria-label="Bảng DPO 24 tháng">
                <table class="apa002__table dpo-table" role="grid">
                    <thead>
                        <tr>
                            <th scope="col">{{ t('APA002_24') }}</th>
                            <th class="cell-right" scope="col">{{ t('APA002_29') }}</th>
                            <th class="cell-right" scope="col">{{ t('APA002_26') }}</th>
                            <th class="cell-right" scope="col">{{ t('APA002_27') }}</th>
                            <th class="cell-center" scope="col">{{ t('APA002_28') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in bucketRows" :key="row.period">
                            <td>{{ row.period }}</td>
                            <td class="cell-right">{{ row.dpo }}</td>
                            <td class="cell-right">{{ row.change > 0 ? '+' : '' }}{{ row.change }}</td>
                            <td class="cell-right">{{ row.yoy > 0 ? '+' : '' }}{{ row.yoy }}%</td>
                            <td class="cell-center">
                                <span v-if="row.verified" class="badge badge--ok">✓</span>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, ref, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './apa002.style.css'
import {
    avgDPO,
    bucketRows,
    dueIn7Days,
    earlyPaySavings,
    fmtMoney,
    loadData,
    onExport,
    onFeedCashFlow,
    onOpenDataSource,
    onDPOExplain,
    showToast,
    showToastMsg,
    supplierRows,
    t,
    toastMessage,
    toastType,
    totalAP
} from './apa002.vm'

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

// State
const searchQuery = ref('')
const bucketFilter = ref('')

// Detail panel state (layout standard: click row → detail panel)
const selectedRowId = ref<string | null>(null)

const selectedRow = computed(() => {
    if (!selectedRowId.value) return undefined
    return filteredSupplierRows.value.find(r => r.contract === selectedRowId.value)
})

const filteredSupplierRows = computed(() => {
    let data = [...supplierRows.value]
    if (searchQuery.value.trim()) {
        const search = searchQuery.value.toLowerCase()
        data = data.filter(r =>
            r.supplier.toLowerCase().includes(search) ||
            r.contract.toLowerCase().includes(search)
        )
    }
    if (bucketFilter.value && bucketFilter.value.length > 0) {
        // Map bucket to status for filtering
        data = data.filter(r => {
            if (bucketFilter.value === 'CURRENT') return r.status === 'current'
            if (bucketFilter.value === 'PD1_30') return r.status === 'due-soon'
            if (bucketFilter.value === 'PD31_60' || bucketFilter.value === 'PD61_90' || bucketFilter.value === 'PD90P')
                return r.status === 'overdue'
            return true
        })
    }
    return data
})

function closeDetail(): void {
    selectedRowId.value = null
}

function openDetail(contractId: string): void {
    selectedRowId.value = contractId
}

function onBulkAction(): void {
    showToastMsg('Chức năng thao tác hàng loạt sẽ được triển khai.', 'success')
}

// Load data on mount
loadData()

// Export for template access
defineExpose({
    searchQuery,
    bucketFilter,
    totalAP,
    avgDPO,
    earlyPaySavings,
    dueIn7Days,
    supplierRows,
    filteredSupplierRows,
    selectedRow,
    openDetail,
    closeDetail,
    onExport,
    onFeedCashFlow,
    onDPOExplain,
    onOpenDataSource,
    onBulkAction,
    fmtMoney,
    showToast,
    toastMessage,
    toastType,
    t,
    loadData
})
</script>