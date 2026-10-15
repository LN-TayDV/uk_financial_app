<template>
    <screen-template :title="t('ACC002A_1')" screen-id="ACC002A">
        <div class="acc002">

            <!-- Z-CMD — Top bar: back + actions -->
            <div class="cmd-bar">
                <button class="btn btn--outline" @click="goBack">
                    ← {{ t('ACC002A_12') }}
                </button>
                <div class="cmd-bar__right">
                    <button
                        class="btn btn--primary"
                        :disabled="screenState === 'DEPOSITING' || !account"
                        @click="deposit"
                    >
                        {{ t('ACC002A_13') }}
                    </button>
                    <button
                        class="btn btn--outline"
                        :disabled="screenState === 'WITHDRAWING' || !account"
                        @click="withdraw"
                    >
                        {{ t('ACC002A_14') }}
                    </button>
                </div>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('ACC002A_1') }}...
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ t('ACC002A_26') }}</p>
                <button class="btn btn--primary" @click="retry">
                    {{ t('ACC002A_27') }}
                </button>
            </div>

            <!-- Main content -->
            <div v-else-if="account" class="acc002__content">

                <!-- Z-SUB — Balance card + account info -->
                <div class="card balance-card">
                    <div class="balance-card__kpis">
                        <div class="kpi">
                            <div class="kpi__label">{{ t('ACC002A_2') }}</div>
                            <div class="kpi__value kpi__value--green">
                                {{ formatVND(account.availableBalance) }}
                            </div>
                        </div>
                        <div class="kpi">
                            <div class="kpi__label">{{ t('ACC002A_3') }}</div>
                            <div class="kpi__value kpi__value--yellow">
                                {{ formatVND(account.pendingBalance) }}
                            </div>
                        </div>
                        <div class="kpi kpi--primary">
                            <div class="kpi__label">{{ t('ACC002A_4') }}</div>
                            <div class="kpi__value kpi__value--primary">
                                {{ formatVND(account.totalBalance) }}
                            </div>
                        </div>
                    </div>

                    <div class="balance-card__info">
                        <div class="info-row">
                            <span class="info-row__label">{{ t('ACC002A_5') }}:</span>
                            <span class="info-row__value">{{ account.accountNumber }}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-row__label">{{ t('ACC002A_6') }}:</span>
                            <span class="info-row__value">{{ account.bankName }} - {{ account.bankBranch }}</span>
                        </div>
                        <div class="info-row">
                            <span class="info-row__label">{{ t('ACC002A_7') }}:</span>
                            <span class="info-row__value">{{ account.type }}</span>
                        </div>
                    </div>
                </div>

                <!-- Z-WORK — Tabs + transactions table -->
                <div class="card work-card">
                    <div class="tabs">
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

                    <!-- Z-AUX — Filter bar inside Z-WORK -->
                    <div class="filter-bar">
                        <select v-model="filter.period" class="filter-input">
                            <option>Q3-2026</option>
                            <option>Q2-2026</option>
                            <option>Q1-2026</option>
                        </select>
                        <select v-model="filter.type" class="filter-input">
                            <option value="ALL">{{ t('ACC002A_8') }}</option>
                            <option value="DEPOSIT">{{ t('ACC002A_9') }}</option>
                            <option value="WITHDRAW">{{ t('ACC002A_10') }}</option>
                            <option value="TRADE">Trade</option>
                            <option value="DIVIDEND">Dividend</option>
                        </select>
                        <select v-model="filter.status" class="filter-input">
                            <option value="ALL">{{ t('ACC002A_8') }}</option>
                            <option value="PENDING">{{ t('ACC002A_22') }}</option>
                            <option value="COMPLETED">{{ t('ACC002A_23') }}</option>
                            <option value="FAILED">{{ t('ACC002A_24') }}</option>
                        </select>
                        <button class="btn btn--outline btn--sm" @click="applyFilter">
                            {{ t('ACC002A_28') }}
                        </button>
                        <button class="btn btn--outline btn--sm" @click="clearFilter">
                            {{ t('ACC002A_29') }}
                        </button>
                    </div>

                    <!-- Transactions table -->
                    <div v-if="filteredTransactions.length === 0" class="empty-state">
                        {{ t('ACC002A_25') }}
                    </div>
                    <table v-else class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('ACC002A_16') }}</th>
                                <th>{{ t('ACC002A_17') }}</th>
                                <th class="text-right">{{ t('ACC002A_18') }}</th>
                                <th class="text-right">{{ t('ACC002A_19') }}</th>
                                <th class="text-right">{{ t('ACC002A_20') }}</th>
                                <th>{{ t('ACC002A_21') }}</th>
                                <th>Reference</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="tx in filteredTransactions" :key="tx.id">
                                <td>{{ formatDate(tx.createdAt) }}</td>
                                <td>
                                    <span :class="'badge badge--' + transactionTypeColor(tx.type)">
                                        {{ tx.type }}
                                    </span>
                                </td>
                                <td class="text-right">
                                    <span :class="transactionTypeColor(tx.type) === 'green' ? 'amount-in' : 'amount-out'">
                                        {{ transactionTypeColor(tx.type) === 'green' ? '+' : '-' }}{{ formatVND(tx.amount) }}
                                    </span>
                                </td>
                                <td class="text-right text-muted">
                                    {{ tx.fee > 0 ? formatVND(tx.fee) : '-' }}
                                </td>
                                <td class="text-right">
                                    {{ formatVND(tx.netAmount) }}
                                </td>
                                <td>
                                    <span :class="'badge badge--' + statusColor(tx.status)">
                                        {{ tx.status }}
                                    </span>
                                </td>
                                <td class="text-muted text-sm">{{ tx.reference }}</td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    account,
    activeTab,
    applyFilter,
    clearFilter,
    deposit,
    filteredTransactions,
    filter,
    formatDate,
    formatVND,
    goBack,
    loadData,
    retry,
    screenState,
    setTab,
    statusColor,
    t,
    transactionTypeColor,
    withdraw,
} from './acc002.vm'

import {onMounted} from 'vue'

const tabs = [
    {value: 'ALL' as const, label: 'Tất cả'},
    {value: 'DEPOSIT' as const, label: 'Nạp tiền'},
    {value: 'WITHDRAW' as const, label: 'Rút tiền'},
    {value: 'HISTORY' as const, label: 'Lịch sử'},
]

onMounted(() => { loadData() })
</script>

<style scoped src="./acc002.style.css"></style>
