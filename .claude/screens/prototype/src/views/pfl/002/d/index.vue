<template>
    <screen-template :title="t('PFL002D_1')" screen-id="PFL002D">
        <div class="pfl002d">

            <!-- Z-CMD: Tab context + Export -->
            <div class="cmd-bar">
                <span class="cmd-bar__title">{{ t('PFL002D_1') }} — "Danh mục chính"</span>
                <button
                    class="btn btn--outline"
                    :disabled="screenState === 'EXPORTING'"
                    @click="exportTransactions('pf-001')"
                >
                    {{ t('PFL002D_2') }}
                </button>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('PFL002D_30') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry('pf-001')">
                    {{ t('PFL002D_32') }}
                </button>
            </div>

            <!-- Main content -->
            <div v-else class="pfl002d__content">

                <!-- Z-AUX: filter bar -->
                <div class="filter-bar">
                    <select v-model="filter.type" class="filter-input" @change="applyFilter('pf-001')">
                        <option value="ALL">{{ t('PFL002D_4') }}: {{ t('PFL002D_4') }}</option>
                        <option value="BUY">{{ t('PFL002D_17') }}</option>
                        <option value="SELL">{{ t('PFL002D_18') }}</option>
                        <option value="DIVIDEND">{{ t('PFL002D_19') }}</option>
                        <option value="FEE">{{ t('PFL002D_20') }}</option>
                        <option value="DEPOSIT">{{ t('PFL002D_21') }}</option>
                        <option value="WITHDRAW">{{ t('PFL002D_22') }}</option>
                    </select>
                    <label class="filter-label">{{ t('PFL002D_5') }}:</label>
                    <input v-model="filter.dateFrom" type="date" class="filter-input" @change="applyFilter('pf-001')" />
                    <label class="filter-label">{{ t('PFL002D_6') }}:</label>
                    <input v-model="filter.dateTo" type="date" class="filter-input" @change="applyFilter('pf-001')" />
                    <input
                        v-model="filter.search"
                        type="text"
                        class="filter-input filter-input--search"
                        :placeholder="t('PFL002D_7')"
                        @input="applyFilter('pf-001')"
                    />
                    <button class="btn btn--outline btn--sm" @click="clearFilters('pf-001')">
                        {{ t('PFL002D_3') }}
                    </button>
                </div>

                <!-- Z-WORK: transactions table -->
                <div class="card work-card">
                    <div v-if="filteredTransactions.length === 0" class="empty-state">
                        {{ t('PFL002D_27') }}
                    </div>
                    <table v-else class="data-table">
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
                            <tr v-for="tx in filteredTransactions" :key="tx.id">
                                <td>{{ formatDate(tx.executedAt) }}</td>
                                <td>
                                    <span :class="'badge ' + typeBadgeClass(tx.type)">
                                        {{ typeLabel(tx.type) }}
                                    </span>
                                </td>
                                <td>
                                    <a v-if="tx.securitySymbol" class="link-cell" href="#">{{ tx.securitySymbol }}</a>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td class="text-right">
                                    <span v-if="tx.quantity">{{ tx.quantity.toLocaleString() }}</span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td class="text-right">{{ formatVND(tx.executedPrice) }}</td>
                                <td class="text-right">{{ formatVND(tx.executedValue) }}</td>
                                <td class="text-right text-muted">{{ formatVND(tx.brokerFee) }}</td>
                                <td class="text-right" :class="gainColorClass(tx.realizedGain)">
                                    <span v-if="tx.realizedGain !== undefined">
                                        {{ tx.realizedGain > 0 ? '+' : '' }}{{ formatVND(tx.realizedGain) }}
                                    </span>
                                    <span v-else class="text-muted">—</span>
                                </td>
                                <td>
                                    <span :class="'badge ' + statusBadgeClass(tx.status)">
                                        {{ statusLabel(tx.status) }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    applyFilter,
    clearFilters,
    errorMessage,
    exportTransactions,
    filter,
    filteredTransactions,
    formatDate,
    formatVND,
    gainColorClass,
    loadData,
    retry,
    screenState,
    statusBadgeClass,
    statusLabel,
    t,
    typeBadgeClass,
    typeLabel
} from './pfl002d.vm'

onMounted(() => { loadData('pf-001') })
</script>

<style scoped src="./pfl002d.style.css"></style>
