<template>
    <screen-template :title="t('ACC002A_1')" screen-id="ACC002A">
        <div class="acc002">
            <!-- Header -->
            <header class="screen-header">
                <div class="screen-header__left">
                    <button class="btn btn--outline" @click="goBack">← {{ t('ACC002A_12') }}</button>
                    <h1 class="screen-title">{{ account?.accountNumber }}</h1>
                </div>
                <div class="screen-header__actions">
                    <button class="btn btn--success" @click="deposit">+ {{ t('ACC002A_9') }}</button>
                    <button class="btn btn--danger" @click="withdraw">- {{ t('ACC002A_10') }}</button>
                </div>
            </header>

            <!-- Balance Card -->
            <section class="balance-card" v-if="account">
                <div class="balance-card__label">{{ t('ACC002A_4') }}</div>
                <div class="balance-card__value">{{ formatVND(account.totalBalance) }}</div>
                <div class="balance-card__detail">
                    <div class="balance-card__item">
                        <div class="balance-card__item-label">{{ t('ACC002A_2') }}</div>
                        <div class="balance-card__item-value">{{ formatVND(account.availableBalance) }}</div>
                    </div>
                    <div class="balance-card__item">
                        <div class="balance-card__item-label">{{ t('ACC002A_3') }}</div>
                        <div class="balance-card__item-value">{{ formatVND(account.pendingBalance) }}</div>
                    </div>
                </div>
            </section>

            <!-- Info Grid -->
            <div class="info-grid" v-if="account">
                <div class="info-card">
                    <div class="info-card__title">{{ t('ACC002A_5') }}</div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_5') }}</span>
                        <span class="info-row__value">{{ account.accountNumber }}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_7') }}</span>
                        <span class="info-row__value">{{ account.type }}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_6') }}</span>
                        <span class="info-row__value">{{ account.bankName }}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_30') }}</span>
                        <span class="info-row__value">{{ account.bankBranch }}</span>
                    </div>
                </div>

                <div class="info-card">
                    <div class="info-card__title">{{ t('ACC002A_31') }}</div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_6') }}</span>
                        <span class="info-row__value">{{ account.bankName }}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_30') }}</span>
                        <span class="info-row__value">{{ account.bankBranch }}</span>
                    </div>
                </div>

                <div class="info-card">
                    <div class="info-card__title">{{ t('ACC002A_32') }}</div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_33') }}</span>
                        <span class="info-row__value">{{ formatVND(account.dailyDepositLimit) }}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-row__label">{{ t('ACC002A_34') }}</span>
                        <span class="info-row__value">{{ formatVND(account.dailyWithdrawLimit) }}</span>
                    </div>
                </div>
            </div>

            <!-- Tabs -->
            <div class="tabs">
                <button
                    v-for="tab in tabs"
                    :key="tab.id"
                    :class="{ active: activeTab === tab.id }"
                    class="tab"
                    @click="setTab(tab.id as Tab)"
                >{{ t(tab.labelKey) }}</button>
            </div>

            <!-- Tab Content -->
            <div class="tab-content" :class="{ active: activeTab === 'ALL' }" id="tab-all">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('ACC002A_8') }}</h2>
                    </div>
                    <div class="card__body" style="padding: 0;">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('ACC002A_16') }}</th>
                                <th>{{ t('ACC002A_17') }}</th>
                                <th>{{ t('ACC002A_18') }}</th>
                                <th>{{ t('ACC002A_19') }}</th>
                                <th>{{ t('ACC002A_20') }}</th>
                                <th>{{ t('ACC002A_21') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr
                                v-for="tx in filteredTransactions"
                                :key="tx.id"
                            >
                                <td>{{ formatDate(tx.createdAt) }}</td>
                                <td>{{ tx.type }}</td>
                                <td :class="['amount', tx.type === 'DEPOSIT' ? 'amount--positive' : 'amount--negative']">
                                    {{ (tx.type === 'DEPOSIT' || tx.type === 'DIVIDEND' || tx.type === 'INTEREST') ? '+' : '-' }}{{ formatVND(tx.amount) }}
                                </td>
                                <td>{{ formatVND(tx.fee) }}</td>
                                <td>{{ formatVND(tx.netAmount) }}</td>
                                <td><span :class="{
                                    'badge--completed': tx.status === 'COMPLETED',
                                    'badge--pending': tx.status === 'PENDING',
                                    'badge--processing': tx.status === 'PROCESSING',
                                    'badge--failed': tx.status === 'FAILED'
                                }" class="badge">{{ tx.status }}</span></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="tab-content" v-if="activeTab === 'DEPOSIT'" id="tab-deposit">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('ACC002A_9') }}</h2>
                    </div>
                    <div class="card__body" style="padding: 0;">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('ACC002A_16') }}</th>
                                <th>{{ t('ACC002A_18') }}</th>
                                <th>{{ t('ACC002A_35') }}</th>
                                <th>{{ t('ACC002A_21') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="tx in filteredTransactions.filter(t => t.type === 'DEPOSIT')" :key="tx.id">

                                <td>{{ formatDate(tx.createdAt) }}</td>
                                <td class="amount--positive">+{{ formatVND(tx.amount) }}</td>
                                <td>{{ tx.paymentMethod || '—' }}</td>
                                <td><span class="badge badge--completed">{{ tx.status }}</span></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="tab-content" v-if="activeTab === 'WITHDRAW'" id="tab-withdraw">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('ACC002A_10') }}</h2>
                    </div>
                    <div class="card__body" style="padding: 0;">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('ACC002A_16') }}</th>
                                <th>{{ t('ACC002A_18') }}</th>
                                <th>{{ t('ACC002A_6') }}</th>
                                <th>{{ t('ACC002A_21') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="tx in filteredTransactions.filter(t => t.type === 'WITHDRAW')" :key="tx.id">
                                <td>{{ formatDate(tx.createdAt) }}</td>
                                <td class="amount--negative">-{{ formatVND(tx.amount) }}</td>
                                <td>{{ (account && account.bankName) || '—' }}</td>
                                <td><span :class="{'badge--completed': tx.status === 'COMPLETED', 'badge--pending': tx.status !== 'COMPLETED'}" class="badge">{{ tx.status }}</span></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div class="tab-content" v-if="activeTab === 'HISTORY'" id="tab-history">
                <div class="card">
                    <div class="card__header">
                        <h2 class="card__title">{{ t('ACC002A_11') }}</h2>
                    </div>
                    <div class="card__body" style="padding: 0;">
                        <table class="data-table">
                            <thead>
                            <tr>
                                <th>{{ t('ACC002A_16') }}</th>
                                <th>{{ t('ACC002A_17') }}</th>
                                <th>{{ t('ACC002A_18') }}</th>
                                <th>{{ t('ACC002A_21') }}</th>
                            </tr>
                            </thead>
                            <tbody>
                            <tr v-for="tx in filteredTransactions.filter(t => t.status === 'COMPLETED')" :key="tx.id">
                                <td>{{ formatDate(tx.createdAt) }}</td>
                                <td>{{ tx.type }}</td>
                                <td :class="['amount', tx.type === 'DEPOSIT' ? 'amount--positive' : 'amount--negative']">
                                    {{ (tx.type === 'DEPOSIT' || tx.type === 'DIVIDEND' || tx.type === 'INTEREST') ? '+' : '-' }}{{ formatVND(tx.amount) }}
                                </td>
                                <td><span class="badge badge--completed">{{ tx.status }}</span></td>
                            </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div v-if="screenState === 'ERROR'" class="state-error">
                <div class="state-error__icon">⚠</div>
                <div class="state-error__message">{{ t('ACC002A_26') }}</div>
                <button class="btn btn--outline" @click="retry">{{ t('ACC002A_27') }}</button>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    account,
    activeTab,
    deposit,
    filteredTransactions,
    formatDate,
    formatVND,
    goBack,
    loadData,
    retry,
    screenState,
    setTab,
    t,
    withdraw,
    type Tab
} from './acc002.vm'

const tabs = [
    {id: 'ALL', labelKey: 'ACC002A_8'},
    {id: 'DEPOSIT', labelKey: 'ACC002A_9'},
    {id: 'WITHDRAW', labelKey: 'ACC002A_10'},
    {id: 'HISTORY', labelKey: 'ACC002A_11'}
]

loadData('acc-001')
</script>

<style scoped src="./acc002.style.css"></style>