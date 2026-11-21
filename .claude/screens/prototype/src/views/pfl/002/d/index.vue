<template>
    <screen-template :title="embedded ? '' : t('PFL002D_1')" screen-id="PFL002D">
        <div :class="['pfl002d', 'pfl-root', { embedded }]">
            <!-- Toast Notification -->
            <div v-if="toast" :class="['pfl002d__toast', 'pfl002d__toast--' + toast.type]" role="alert" aria-live="polite">
                <span>{{ toast.message }}</span>
                <button class="pfl002d__toast-close" @click="toast = null" aria-label="Đóng">×</button>
            </div>

            <!-- Provenance Notice -->
            <div class="pfl002d__provenance" role="note" aria-label="Thông tin nguồn dữ liệu">
                <span class="pfl002d__provenance-icon" aria-hidden="true">ⓘ</span>
                <span class="pfl002d__provenance-text">{{ t('PFL002D_PROV_NOTICE') }}</span>
            </div>

            <!-- Z-CMD: Action Toolbar -->
            <div class="pfl002d__toolbar" role="toolbar" :aria-label="t('PFL002D_ARIA_KPI')">
                <div class="pfl002d__toolbar-left">
                    <button class="pfl002d__back" type="button" @click="goBack()">
                        ← {{ t('PFL002D_100') }}
                    </button>
                    <strong v-if="!embedded">{{ t('PFL002D_1') }}</strong>
                    <span aria-hidden="true" v-if="!embedded">|</span>
                    <span>{{ filteredTransactions.length }} {{ t('PFL002D_ARIA_ITEM') }}(s)</span>
                </div>
                <div class="pfl002d__toolbar-right">
                    <button
                        class="pfl002d__btn pfl002d__btn--primary"
                        type="button"
                        :disabled="screenState === 'EXPORTING'"
                        @click="exportTransactions(portfolioId)"
                        :aria-busy="screenState === 'EXPORTING'"
                    >
                        {{ t('PFL002D_2') }}
                    </button>
                    <button
                        class="pfl002d__btn"
                        type="button"
                        @click="onBulkAction"
                    >
                        {{ t('PFL002D_55') }}
                    </button>
                </div>
            </div>

            <!-- KPI Strip -->
            <div v-if="filteredTransactions.length > 0 && screenState === 'LOADED'" class="pfl002d__kpi-strip" role="region" :aria-label="t('PFL002D_ARIA_KPI')">
                <div class="kpi-tile">
                    <div class="kpi-tile__label">{{ t('PFL002D_11') }}</div>
                    <div class="kpi-tile__value">{{ filteredTransactions.length }}</div>
                </div>
                <div class="kpi-tile">
                    <div class="kpi-tile__label">{{ t('PFL002D_14') }}</div>
                    <div class="kpi-tile__value">{{ fmtVND(totalAmount) }}</div>
                </div>
                <div class="kpi-tile">
                    <div class="kpi-tile__label">{{ t('PFL002D_15') }}</div>
                    <div class="kpi-tile__value">{{ fmtVND(totalFee) }}</div>
                </div>
                <div class="kpi-tile">
                    <div class="kpi-tile__label">{{ t('PFL002D_16') }}</div>
                    <div class="kpi-tile__value" :class="totalRealizedGain >= 0 ? 'gain--positive' : 'gain--negative'">
                        {{ totalRealizedGain >= 0 ? '+' : '' }}{{ fmtVND(totalRealizedGain) }}
                    </div>
                </div>
            </div>

            <!-- Z-AUX: Filter Toolbar -->
            <div class="pfl002d__filters" role="search" :aria-label="t('PFL002D_ARIA_FILTER')">
                <div class="pfl002d__filter">
                    <label for="pfl002d-type">{{ t('PFL002D_4') }}</label>
                    <select
                        id="pfl002d-type"
                        v-model="filter.type"
                        class="filter-input"
                        :aria-label="t('PFL002D_ARIA_TYPE')"
                        @change="applyFilter(portfolioId)"
                    >
                        <option value="ALL">{{ t('PFL002D_5') }}</option>
                        <option value="BUY">{{ t('PFL002D_18') }}</option>
                        <option value="SELL">{{ t('PFL002D_19') }}</option>
                        <option value="DIVIDEND">{{ t('PFL002D_20') }}</option>
                        <option value="FEE">{{ t('PFL002D_21') }}</option>
                        <option value="DEPOSIT">{{ t('PFL002D_22') }}</option>
                        <option value="WITHDRAW">{{ t('PFL002D_23') }}</option>
                    </select>
                </div>
                <div class="pfl002d__filter">
                    <label for="pfl002d-date-from" class="filter-label">{{ t('PFL002D_6') }}:</label>
                    <input
                        id="pfl002d-date-from"
                        v-model="filter.dateFrom"
                        class="filter-input filter-input--date"
                        type="date"
                        :aria-label="t('PFL002D_ARIA_DATE_FROM')"
                        @change="applyFilter(portfolioId)"
                    />
                </div>
                <div class="pfl002d__filter">
                    <label for="pfl002d-date-to" class="filter-label">{{ t('PFL002D_7') }}:</label>
                    <input
                        id="pfl002d-date-to"
                        v-model="filter.dateTo"
                        class="filter-input filter-input--date"
                        type="date"
                        :aria-label="t('PFL002D_ARIA_DATE_TO')"
                        @change="applyFilter(portfolioId)"
                    />
                </div>
                <div class="pfl002d__filter pfl002d__search">
                    <input
                        v-model="filter.search"
                        :placeholder="t('PFL002D_8')"
                        class="filter-input filter-input--search"
                        type="search"
                        :aria-label="t('PFL002D_ARIA_SEARCH')"
                        @input="applyFilter(portfolioId)"
                    />
                </div>
                <div class="pfl002d__filter">
                    <button
                        class="btn btn--outline btn--sm"
                        @click="clearFilters(portfolioId)"
                    >
                        {{ t('PFL002D_3') }}
                    </button>
                </div>
            </div>

            <!-- Z-WORK: Main split - table + detail panel -->
            <div class="pfl002d__main">
                <!-- Data Table -->
                <div class="pfl002d__table-wrap" role="region" :aria-label="t('PFL002D_ARIA_TABLE')">
                    <template v-if="screenState === 'LOADING'">
                        <div class="skeleton-table">
                            <div v-for="i in 5" :key="i" class="skeleton-row"></div>
                        </div>
                    </template>

                    <template v-else-if="screenState === 'ERROR'">
                        <div class="error-state">
                            <p>{{ t('PFL002D_29') }}</p>
                            <button class="btn btn--outline btn--sm" @click="retry(portfolioId)">
                                {{ t('PFL002D_33') }}
                            </button>
                        </div>
                    </template>

                    <template v-else-if="filteredTransactions.length === 0">
                        <div class="empty-state pfl002d__empty">
                            {{ t('PFL002D_28') }}
                        </div>
                    </template>

                    <template v-else>
                        <FinoraTable
                            :columns="tableColumns"
                            :data="filteredTransactions"
                            :loading="false"
                            :striped="true"
                            :rowClickable="true"
                            :showSearch="false"
                            :showFilters="false"
                            :showPagination="false"
                            :emptyMessage="t('PFL002D_28')"
                            :itemLabel="t('PFL002D_ARIA_ITEM')"
                            :pageSize="50"
                            @row-click="onRowClick"
                        >
                            <!-- Date cell -->
                            <template #cell-executedAt="{ value }">
                                <span class="date-cell">{{ formatDate(value) }}</span>
                            </template>

                            <!-- Type cell: badge -->
                            <template #cell-type="{ row }">
                                <span :class="['badge', 'badge--' + row.type.toLowerCase()]" class="type-badge">
                                    {{ typeLabel(row.type) }}
                                </span>
                            </template>

                            <!-- Symbol cell: asset or dash -->
                            <template #cell-securitySymbol="{ value }">
                                <span v-if="value" class="symbol-cell">{{ value }}</span>
                                <span v-else class="symbol-cell dash">—</span>
                            </template>

                            <!-- Qty cell -->
                            <template #cell-quantity="{ value }">
                                <span v-if="value !== undefined" class="num">{{ value.toLocaleString('vi-VN') }}</span>
                                <span v-else class="num dash">—</span>
                            </template>

                            <!-- Price cell: currency -->
                            <template #cell-executedPrice="{ value }">
                                <span v-if="value !== undefined" class="num">{{ fmtVND(value) }}</span>
                                <span v-else class="num dash">—</span>
                            </template>

                            <!-- Amount cell: currency (sign by type) -->
                            <template #cell-executedValue="{ row }">
                                <span
                                    :class="[
                                        'num',
                                        row.type === 'BUY' || row.type === 'FEE' || row.type === 'WITHDRAW'
                                            ? 'amount--outflow'
                                            : 'amount--inflow'
                                    ]"
                                >
                                    {{
                                        row.type === 'BUY' || row.type === 'FEE' || row.type === 'WITHDRAW'
                                            ? '-'
                                            : '+'
                                    }}{{ fmtVND(row.executedValue ?? 0) }}
                                </span>
                            </template>

                            <!-- Fee cell: currency -->
                            <template #cell-brokerFee="{ value }">
                                <span v-if="value !== undefined" class="num">{{ fmtVND(value) }}</span>
                                <span v-else class="num dash">—</span>
                            </template>

                            <!-- Realized Gain: delta -->
                            <template #cell-realizedGain="{ row }">
                                <span
                                    v-if="row.realizedGain !== undefined"
                                    :class="[
                                        'delta-cell',
                                        row.realizedGain > 0 ? 'delta--positive' :
                                        row.realizedGain < 0 ? 'delta--negative' : 'delta--flat'
                                    ]"
                                >
                                    {{
                                        row.realizedGain > 0 ? '+' :
                                        row.realizedGain < 0 ? '' : ''
                                    }}{{ fmtVND(row.realizedGain) }}
                                </span>
                                <span v-else class="num dash">—</span>
                            </template>

                            <!-- Status cell: badge -->
                            <template #cell-status="{ row }">
                                <span :class="['badge', 'badge--' + row.status.toLowerCase()]" class="status-badge">
                                    {{ statusLabel(row.status) }}
                                </span>
                            </template>
                        </FinoraTable>
                    </template>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
const _props = withDefaults(defineProps<{
    embedded?: boolean
}>(), { embedded: false })
void _props

import {computed, onMounted, watch} from 'vue'
import {useRoute} from 'vue-router'
import {useNavigationContext} from '@/composables/useNavigationContext'
import {useModalHost} from '@/composables/useModalHost'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import FinoraTable from '@/components/ui/FinoraTable.vue'
import TransactionDetailModal from './TransactionDetailModal.vue'
import {
    applyFilter,
    clearFilters,
    exportTransactions,
    filter,
    filteredTransactions,
    formatDate,
    formatVND as fmtVND,
    loadData,
    retry,
    screenState,
    statusLabel,
    t,
    toast,
    totalAmount,
    totalFee,
    totalRealizedGain,
    typeLabel
} from './pfl002d.vm'

const route = useRoute()
const {goBack} = useNavigationContext()
const modalHost = useModalHost()

// Read portfolioId from route query
const portfolioId = computed(() => {
    const raw = route.query.portfolioId
    const id = Array.isArray(raw) ? raw[0] : raw
    return id ? String(id) : 'pf-001'
})

onMounted(() => {
    loadData(portfolioId.value)
})

watch(portfolioId, (newId) => {
    if (newId) {
        loadData(newId)
    }
})

const tableColumns = [
    { key: 'executedAt', label: 'Ngày', align: 'left' as const, width: '140px', sortable: true },
    { key: 'type', label: 'Loại', align: 'center' as const, width: '110px' },
    { key: 'securitySymbol', label: 'Mã CK', align: 'left' as const, width: '100px' },
    { key: 'quantity', label: 'SL', align: 'right' as const, width: '90px', format: 'number' as const },
    { key: 'executedPrice', label: 'Giá', align: 'right' as const, width: '120px', format: 'currency' as const, currency: 'VND' as const },
    { key: 'executedValue', label: 'Tổng', align: 'right' as const, width: '130px', format: 'currency' as const, currency: 'VND' as const },
    { key: 'brokerFee', label: 'Phí', align: 'right' as const, width: '100px', format: 'currency' as const, currency: 'VND' as const },
    { key: 'realizedGain', label: 'Lãi đã thực hiện', align: 'right' as const, width: '130px', format: 'currency' as const, currency: 'VND' as const },
    { key: 'status', label: 'Trạng thái', align: 'left' as const, width: '100px', format: 'status' as const },
]

function onRowClick(row: any) {
    modalHost.openModal(TransactionDetailModal, {transaction: row})
}

function onBulkAction(): void {
    // Placeholder for bulk actions
}

// Template-bound refs
void toast
</script>

<style scoped src="./pfl002d.style.css"></style>