<template>
    <screen-template screen-id="CAS001A" :title="t('CAS001_1')">
        <div class="cas001" :class="{ 'is-loading': screenState === 'LOADING' }">
            <div class="cas001-container">
                <!-- Command Bar -->
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('CAS001_1') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="onRefresh">🔄 {{ t('CAS001_11') }}</button>
                        <button class="btn btn--outline" @click="onExport">📥 {{ t('CAS001_12') }}</button>
                        <button class="btn btn--primary" @click="onAdd">+ {{ t('CAS001_4') }}</button>
                    </div>
                </header>

                <!-- KPI Strip -->
                <div class="kpi-strip">
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_5') }}</div>
                        <div class="kpi-card__value">{{ fmtMoney(totalBalance) }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_6') }}</div>
                        <div class="kpi-card__value" style="color:var(--uk-app-success)">{{ fmtMoney(netCashFlow) }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_7') }}</div>
                        <div class="kpi-card__value">{{ quickRatio }}</div>
                    </div>
                    <div class="kpi-card">
                        <div class="kpi-card__label">{{ t('CAS001_8') }}</div>
                        <div class="kpi-card__value">{{ cashRatio }}</div>
                    </div>
                </div>

                <!-- Bank Accounts -->
                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('CAS001_2') }}</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('CAS001_2') }}</th>
                                    <th style="text-align:right">{{ t('CAS001_22') }}</th>
                                    <th style="text-align:right">{{ t('CAS001_15') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="acc in accounts" :key="acc.id">
                                    <td>{{ acc.name }}</td>
                                    <td style="text-align:right;font-weight:600">{{ fmtMoney(acc.balance) }}</td>
                                    <td style="text-align:right">{{ acc.currency }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>

                <!-- Transactions -->
                <div class="card">
                    <div class="card__header"><h2 class="card__title">{{ t('CAS001_31') }}</h2></div>
                    <div class="card__body">
                        <table class="data-table">
                            <thead>
                                <tr>
                                    <th>{{ t('CAS001_18') }}</th>
                                    <th>{{ t('CAS001_19') }}</th>
                                    <th style="text-align:right">{{ t('CAS001_20') }}</th>
                                    <th style="text-align:right">{{ t('CAS001_21') }}</th>
                                    <th style="text-align:right">{{ t('CAS001_22') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="tx in transactions" :key="tx.id">
                                    <td>{{ tx.date }}</td>
                                    <td>{{ tx.description }}</td>
                                    <td style="text-align:right;color:var(--uk-app-success)">{{ tx.inflow ? fmtMoney(tx.inflow) : '' }}</td>
                                    <td style="text-align:right;color:var(--uk-app-danger)">{{ tx.outflow ? fmtMoney(tx.outflow) : '' }}</td>
                                    <td style="text-align:right;font-weight:600">{{ fmtMoney(tx.balance) }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            <div v-if="showToast" class="toast" :class="'toast--' + toastType" role="status" aria-live="polite">{{ toastMessage }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import { onMounted } from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import { t, screenState, totalBalance, netCashFlow, quickRatio, cashRatio, accounts, transactions, toastMessage, toastType, showToast, fmtMoney, loadData, onRefresh, onExport, onAdd } from './cas001.vm'
onMounted(() => { loadData() })
</script>

<style scoped src="./cas001.style.css"></style>
