<template>
    <screen-template screen-id="ACC101" :title="t('ACC101_1')">
        <div class="acc101">
            <!-- Breadcrumb -->
            <nav class="breadcrumb" :aria-label="t('ACC101_27')">
                <a href="#" @click.prevent>{{ t('ACC101_26') }}</a>
                <span>/</span>
                <a href="#" @click.prevent>{{ t('ACC101_27') }}</a>
                <span>/</span>
                <span>{{ t('ACC101_1') }}</span>
            </nav>

            <!-- Error banner -->
            <div v-if="errorVisible" class="error-banner visible" role="alert">
                <span class="error-banner__text">{{ errorText }}</span>
            </div>

            <!-- Z-CMD: Save / Cancel -->
            <div class="cmd-bar">
                <button class="btn btn--primary" type="button" :disabled="!dirty || saving" @click="save">
                    {{ saving ? t('ACC101_22') : t('ACC101_14') }}
                </button>
                <button class="btn btn--outline" type="button" :disabled="!dirty || saving" @click="cancel">
                    {{ t('ACC101_15') }}
                </button>
            </div>

            <!-- Bank accounts (ALGO-007) -->
            <section class="bank-accounts-section">
                <h2 class="section-title">{{ t('ACC101_28') }}</h2>
                <table class="data-table">
                    <thead>
                        <tr>
                            <th>{{ t('ACC101_29') }}</th>
                            <th>{{ t('ACC101_30') }}</th>
                            <th>{{ t('ACC101_31') }}</th>
                            <th>{{ t('ACC101_32') }}</th>
                            <th>{{ t('ACC101_33') }}</th>
                            <th>{{ t('ACC101_34') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="acc in bankAccounts" :key="acc.accountNumber">
                            <td>{{ acc.accountNumber }}</td>
                            <td>{{ acc.name }}</td>
                            <td>{{ acc.type }}</td>
                            <td>{{ acc.glAccount }}</td>
                            <td>
                                <span class="badge" :class="acc.status === 'ACTIVE' ? 'badge--success' : 'badge--danger'">
                                    {{ acc.status === 'ACTIVE' ? t('ACC101_35') : t('ACC101_36') }}
                                </span>
                            </td>
                            <td>{{ acc.lastSync }}</td>
                        </tr>
                    </tbody>
                </table>
            </section>

            <!-- Settings form (ALGO-006) -->
            <section class="settings-card">
                <!-- Limit settings -->
                <div class="settings-section">
                    <h3 class="settings-section__title">{{ t('ACC101_3') }}</h3>
                    <div class="form-row">
                        <div class="form-group">
                            <label class="form-label" for="deposit-limit">{{ t('ACC101_4') }}</label>
                            <input
                                id="deposit-limit"
                                v-model.number="depositLimit"
                                class="form-input"
                                type="number"
                                min="0"
                            >
                            <span v-if="!(Number(depositLimit) > 0)" class="error-message visible">{{ t('ACC101_17') }}</span>
                        </div>
                        <div class="form-group">
                            <label class="form-label" for="withdraw-limit">{{ t('ACC101_5') }}</label>
                            <input
                                id="withdraw-limit"
                                v-model.number="withdrawLimit"
                                class="form-input"
                                type="number"
                                min="0"
                            >
                            <span v-if="!(Number(withdrawLimit) > 0)" class="error-message visible">{{ t('ACC101_18') }}</span>
                            <!-- INV-SET-003 -->
                            <span class="warning-message" :class="{ visible: limitWarningVisible }">{{ t('ACC101_6') }}</span>
                        </div>
                    </div>
                </div>

                <!-- Notification settings -->
                <div class="settings-section">
                    <h3 class="settings-section__title">{{ t('ACC101_7') }}</h3>
                    <div class="toggle-row">
                        <span class="toggle-label">{{ t('ACC101_8') }}</span>
                        <label class="toggle">
                            <input v-model="emailOnDeposit" type="checkbox">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                    <div class="toggle-row">
                        <span class="toggle-label">{{ t('ACC101_9') }}</span>
                        <label class="toggle">
                            <input v-model="emailOnWithdraw" type="checkbox">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                    <div class="toggle-row">
                        <span class="toggle-label">{{ t('ACC101_10') }}</span>
                        <label class="toggle">
                            <input v-model="emailOnLargeChange" type="checkbox">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                    <div v-if="emailOnLargeChange" class="threshold-group form-group">
                        <label class="form-label" for="large-balance-threshold">{{ t('ACC101_11') }}</label>
                        <input
                            id="large-balance-threshold"
                            v-model.number="largeBalanceThreshold"
                            class="form-input threshold-input"
                            type="number"
                            min="0"
                        >
                        <span
                            v-if="emailOnLargeChange && !(Number(largeBalanceThreshold) >= 0)"
                            class="error-message visible"
                        >{{ t('ACC101_19') }}</span>
                    </div>
                    <div class="toggle-row">
                        <span class="toggle-label">{{ t('ACC101_12') }}</span>
                        <label class="toggle">
                            <input v-model="smsOnDeposit" type="checkbox">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                    <div class="toggle-row">
                        <span class="toggle-label">{{ t('ACC101_13') }}</span>
                        <label class="toggle">
                            <input v-model="smsOnWithdraw" type="checkbox">
                            <span class="toggle-slider"></span>
                        </label>
                    </div>
                </div>
            </section>

            <!-- Toast -->
            <div class="toast" :class="{ visible: toastVisible }" role="status">{{ t('ACC101_16') }}</div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    t,
    bankAccounts,
    saving,
    toastVisible,
    errorVisible,
    errorText,
    depositLimit,
    withdrawLimit,
    emailOnDeposit,
    emailOnWithdraw,
    emailOnLargeChange,
    largeBalanceThreshold,
    smsOnDeposit,
    smsOnWithdraw,
    dirty,
    limitWarningVisible,
    save,
    cancel
} from './acc101.vm'
</script>

<style scoped src="./acc101.style.css"></style>
