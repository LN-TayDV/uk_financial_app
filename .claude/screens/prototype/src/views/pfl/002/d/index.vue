<template>
    <screen-template :title="t('PFL002D_1')" screen-id="PFL002D">
        <div class="pfl002d">
            <!-- Action Toolbar -->
            <div class="pfl002d__toolbar">
                <div class="pfl002d__toolbar-left">
                    <strong>{{ t('PFL002D_1') }}</strong>
                    <span aria-hidden="true">|</span>
                    <span>{{ filteredTransactions.length }} {{ t('PFL002D_8') }}(s)</span>
                </div>
                <div class="pfl002d__toolbar-right">
                    <button
                        class="pfl002d__btn pfl002d__btn--primary"
                        type="button"
                        :disabled="screenState === 'EXPORTING'"
                        @click="exportTransactions('pf-001')"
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

            <!-- Filter Toolbar -->
            <div class="pfl002d__filters" role="search">
                <div class="pfl002d__filter">
                    <label for="pfl002d-type">{{ t('PFL002D_4') }}</label>
                    <select
                        id="pfl002d-type"
                        v-model="filter.type"
                        class="filter-input"
                        @change="applyFilter('pf-001')"
                    >
                        <option value="ALL">{{ t('PFL002D_4') }}: {{ t('PFL002D_4') }}</option>
                        <option value="BUY">{{ t('PFL002D_17') }}</option>
                        <option value="SELL">{{ t('PFL002D_18') }}</option>
                        <option value="DIVIDEND">{{ t('PFL002D_19') }}</option>
                        <option value="FEE">{{ t('PFL002D_20') }}</option>
                        <option value="DEPOSIT">{{ t('PFL002D_21') }}</option>
                        <option value="WITHDRAW">{{ t('PFL002D_22') }}</option>
                    </select>
                </div>
                <div class="pfl002d__filter">
                    <label class="filter-label">{{ t('PFL002D_5') }}:</label>
                    <input
                        v-model="filter.dateFrom"
                        class="filter-input"
                        type="date"
                        @change="applyFilter('pf-001')"
                    />
                </div>
                <div class="pfl002d__filter">
                    <label class="filter-label">{{ t('PFL002D_6') }}:</label>
                    <input
                        v-model="filter.dateTo"
                        class="filter-input"
                        type="date"
                        @change="applyFilter('pf-001')"
                    />
                </div>
                <div class="pfl002d__filter pfl002d__search">
                    <input
                        v-model="filter.search"
                        :placeholder="t('PFL002D_7')"
                        class="filter-input filter-input--search"
                        type="text"
                        @input="applyFilter('pf-001')"
                    />
                </div>
                <div class="pfl002d__filter">
                    <button
                        class="btn btn--outline btn--sm"
                        @click="clearFilters('pf-001')"
                    >
                        {{ t('PFL002D_3') }}
                    </button>
                </div>
            </div>

            <!-- Main split: table + detail panel -->
            <div class="pfl002d__main">
                <!-- Data Table -->
                <div class="pfl002d__table-wrap" role="region" aria-label="Danh sách giao dịch">
                    <div v-if="filteredTransactions.length === 0" class="empty-state">
                        {{ t('PFL002D_27') }}
                    </div>
                    <table v-else class="pfl002d__table data-table">
                        <thead>
                            <tr>
                                <th>{{ t('PFL002D_8') }}</th>
                                <th>{{ t('PFL002D_9') }}</th>
                                <th>{{ t('PFL002D_10') }}</th>
                                <th class="text-right">{{ t('PFL002D_11') }}</th>
                                <th class="text-right">{{ t('PFL002D_12') }}</th>
                                <th class="text-right">{{ t('PFL002D_13') }}</th>
                                <th class="text-right">{{ t('PFL002D_14') }}</th>
                                <th class="text-right">{{ t('PFL002D_15') }}</th>
                                <th>{{ t('PFL002D_16') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="tx in filteredTransactions"
                                :key="tx.id"
                                :class="{ 'is-selected': selectedTransactionId === tx.id }"
                                @click="selectTransaction(tx.id)"
                            >
                                <td>{{ formatDate(tx.executedAt) }}</td>
                                <td>
                                    <span :class="'badge ' + typeBadgeClass(tx.type)">
                                        {{ typeLabel(tx.type) }}
                                    </span>
                                </td>
                                <td>
                                    <span v-if="tx.securitySymbol" class="link-cell">{{ tx.securitySymbol }}</span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td class="text-right">
                                    <span v-if="tx.quantity">{{ tx.quantity.toLocaleString() }}</span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td class="text-right">{{ formatVND(tx.executedPrice) }}</td>
                                <td class="text-right">{{ formatVND(tx.executedValue) }}</td>
                                <td class="text-right text-muted">{{ formatVND(tx.brokerFee) }}</td>
                                <td :class="gainColorClass(tx.realizedGain)" class="text-right">
                                    <span v-if="tx.realizedGain !== undefined">
                                        {{ tx.realizedGain > 0 ? '+' : '' }}{{ formatVND(tx.realizedGain) }}
                                    </span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td>
                                    <span :class="'badge ' + statusBadgeClass(tx.status)" class="badge">
                                        {{ statusLabel(tx.status) }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Detail Panel -->
                <aside v-if="selectedTransaction" class="pfl002d__detail" aria-label="Chi tiết giao dịch">
                    <div class="pfl002d__detail-header">
                        <h3 class="pfl002d__detail-title">{{ selectedTransaction.securitySymbol || t('PFL002D_1') }}</h3>
                        <button
                            class="pfl002d__btn"
                            type="button"
                            @click="selectTransaction(null)"
                        >
                            {{ t('PFL002D_54') }}
                        </button>
                    </div>

                    <div class="pfl002d__detail-grid">
                        <div class="pfl002d__detail-label">{{ t('PFL002D_8') }}</div>
                        <div class="pfl002d__detail-value">{{ formatDate(selectedTransaction.executedAt) }}</div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_9') }}</div>
                        <div class="pfl002d__detail-value">{{ typeLabel(selectedTransaction.type) }}</div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_10') }}</div>
                        <div class="pfl002d__detail-value">{{ selectedTransaction.securitySymbol || '—' }}</div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_11') }}</div>
                        <div class="pfl002d__detail-value">{{ selectedTransaction.quantity?.toLocaleString() || '—' }}</div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_12') }}</div>
                        <div class="pfl002d__detail-value">{{ formatVND(selectedTransaction.executedPrice || 0) }}</div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_13') }}</div>
                        <div class="pfl002d__detail-value">{{ formatVND(selectedTransaction.executedValue || 0) }}</div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_14') }}</div>
                        <div class="pfl002d__detail-value">{{ formatVND(selectedTransaction.brokerFee || 0) }}</div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_15') }}</div>
                        <div class="pfl002d__detail-value">
                            {{
                                selectedTransaction.realizedGain !== undefined
                                    ? (selectedTransaction.realizedGain > 0 ? '+' : '') +
                                      formatVND(selectedTransaction.realizedGain)
                                    : '—'
                            }}
                        </div>

                        <div class="pfl002d__detail-label">{{ t('PFL002D_16') }}</div>
                        <div class="pfl002d__detail-value">{{ statusLabel(selectedTransaction.status) }}</div>
                    </div>
                </aside>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {computed, onMounted, ref} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    applyFilter,
    clearFilters,
    exportTransactions,
    filter,
    filteredTransactions,
    formatDate,
    formatVND,
    gainColorClass,
    loadData,
    screenState,
    statusBadgeClass,
    statusLabel,
    t,
    typeBadgeClass,
    typeLabel
} from './pfl002d.vm'

onMounted(() => {
    loadData('pf-001')
})

// Detail panel state (layout standard: click row → detail panel)
const selectedTransactionId = ref<string | null>(null)

const selectedTransaction = computed(() => filteredTransactions.value.find(tx => tx.id === selectedTransactionId.value))

function selectTransaction(id: string | null): void {
    selectedTransactionId.value = id
}

function onBulkAction(): void {
    // Placeholder for bulk actions
}
</script>

<style scoped src="./pfl002d.style.css"></style>
