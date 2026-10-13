<template>
    <screen-template screen-id="DAT003A" :title="t('DAT003_2')">
        <template #actions>
            <button class="btn btn--outline" @click="importCSV()">{{ t('DAT003_4') }}</button>
            <button class="btn btn--outline" @click="refreshBankFeed()">{{ t('DAT003_5') }}</button>
            <button class="btn btn--success" @click="publishDraft()">{{ t('DAT003_6') }}</button>
        </template>

        <div class="dat003">
            <!-- KPI Strip -->
            <div class="kpi-strip">
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT003_7') }}</div>
                    <div class="kpi-card__value kpi-card__value--success">{{ fmtMoney(totalAvailable) }}</div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT003_8') }}</div>
                    <div class="kpi-card__value" :class="bctcVariance > 0 ? 'kpi-card__value--danger' : 'kpi-card__value--success'">
                        {{ fmtMoney(bctcVariance) }}
                    </div>
                </div>
                <div class="kpi-card">
                    <div class="kpi-card__label">{{ t('DAT003_9') }}</div>
                    <div class="kpi-card__value">{{ accounts.length }}</div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="tabs">
                <button class="tab" :class="{ active: activeTab === 'accounts' }" @click="setTab('accounts')">
                    {{ t('DAT003_10') }}
                </button>
                <button class="tab" :class="{ active: activeTab === 'transactions' }" @click="setTab('transactions')">
                    {{ t('DAT003_11') }}
                </button>
                <button class="tab" :class="{ active: activeTab === 'history' }" @click="setTab('history')">
                    {{ t('DAT003_12') }}
                </button>
            </div>

            <!-- Accounts Tab -->
            <div v-if="activeTab === 'accounts'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT003_13') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>{{ t('DAT003_14') }}</th>
                                <th>{{ t('DAT003_15') }}</th>
                                <th class="cell-right">{{ t('DAT003_16') }}</th>
                                <th>{{ t('DAT003_17') }}</th>
                                <th>{{ t('DAT003_18') }}</th>
                                <th>{{ t('DAT003_19') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="acc in accounts" :key="acc.id">
                                <td><strong>{{ acc.bank }}</strong></td>
                                <td class="cell-mono">{{ acc.accountNumber }}</td>
                                <td class="cell-right cell-mono">{{ fmtMoney(acc.balance) }}</td>
                                <td class="cell-mono">{{ acc.asOf }}</td>
                                <td>
                                    <span class="badge" :class="'badge--' + acc.source">
                                        {{ acc.source === 'feed' ? t('DAT003_21') : acc.source === 'import' ? t('DAT003_24') : t('DAT003_26') }}
                                    </span>
                                </td>
                                <td>
                                    <span class="badge" :class="'badge--' + acc.status">
                                        {{ acc.status === 'ok' ? t('DAT003_22') : t('DAT003_27') }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- Transactions Tab -->
            <div v-else-if="activeTab === 'transactions'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT003_11') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Ngày</th>
                                <th>Mô tả</th>
                                <th class="cell-right">Số tiền</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="(tx, idx) in transactions" :key="idx">
                                <td class="cell-mono">{{ tx.date }}</td>
                                <td>{{ tx.description }}</td>
                                <td class="cell-right cell-mono" :class="tx.type === 'credit' ? 'positive' : 'negative'">
                                    {{ tx.type === 'credit' ? '+' : '-' }}{{ fmtMoney(tx.amount) }}
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>

            <!-- History Tab -->
            <div v-else-if="activeTab === 'history'" class="card">
                <div class="card__header">
                    <h2 class="card__title">{{ t('DAT003_12') }}</h2>
                </div>
                <div class="card__body">
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Ngày</th>
                                <th>Hành động</th>
                                <th>Người dùng</th>
                                <th>Trạng thái</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr>
                                <td class="cell-mono">2026-09-19</td>
                                <td>Import CSV Vietcombank</td>
                                <td>admin</td>
                                <td><span class="badge badge--ok">OK</span></td>
                            </tr>
                            <tr>
                                <td class="cell-mono">2026-09-18</td>
                                <td>Refresh Bank Feed</td>
                                <td>admin</td>
                                <td><span class="badge badge--ok">OK</span></td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    accounts,
    transactions,
    totalAvailable,
    bctcVariance,
    activeTab,
    loadData,
    setTab,
    importCSV,
    refreshBankFeed,
    publishDraft,
    fmtMoney
} from './dat003.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./dat003.style.css"></style>
