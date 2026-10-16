<template>
    <screen-template>
        <div class="acc102">
            <!-- Header -->
            <header class="screen-header">
                <h1 class="screen-title">{{ t('ACC102_1') }}</h1>
                <p class="screen-subtitle">{{ tx.transactionId + ' · ' + tx.reference }}</p>
            </header>

            <!-- Breadcrumb -->
            <nav :aria-label="t('ACC102_1')" class="breadcrumb">
                <a href="#" @click.prevent>{{ t('ACC102_34') }}</a>
                <span>/</span>
                <a href="#" @click.prevent>{{ t('ACC102_35') }}</a>
                <span>/</span>
                <span>{{ t('ACC102_1') }}</span>
            </nav>

            <!-- Z-CMD -->
            <div class="cmd-bar">
                <button class="btn btn--outline" type="button" @click="goBack">
                    <span aria-hidden="true">←</span>
                    <span>{{ t('ACC102_33') }}</span>
                </button>
            </div>

            <!-- Detail card (ALGO-005) -->
            <div v-if="!error" class="detail-card">
                <!-- Card header -->
                <div class="card-header">
                    <span class="card-title">{{ tx.transactionId }}</span>
                    <div class="badges">
                        <span :class="typeBadgeClass" class="badge">{{ typeText }}</span>
                        <span :class="statusBadgeClass" class="badge">{{ statusText }}</span>
                    </div>
                </div>
                <div class="card-body">
                    <!-- Amount -->
                    <div class="detail-section">
                        <div class="amount-card">
                            <div :class="amountClass" class="amount-value">{{ sign }}{{ fmtNum(tx.amount) }}</div>
                            <div class="amount-label">{{ t('ACC102_16') }}</div>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_17') }}</span>
                            <span class="detail-value">{{ fmtMoney(tx.fee) }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_18') }}</span>
                            <span class="detail-value detail-value--positive">{{ sign }}{{
                                    fmtMoney(tx.netAmount)
                                }}</span>
                        </div>
                    </div>

                    <!-- Transaction general-info -->
                    <div class="detail-section">
                        <h3 class="section-title">{{ t('ACC102_36') }}</h3>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_2') }}</span>
                            <span class="detail-value detail-value--mono">{{ tx.transactionId }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_3') }}</span>
                            <span class="detail-value detail-value--mono">{{ tx.reference }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_15') }}</span>
                            <span class="detail-value">{{ tx.accountNumber }}</span>
                        </div>
                    </div>

                    <!-- Balance + reconciliation (INV-TXN-V-004) -->
                    <div class="detail-section">
                        <h3 class="section-title">{{ t('ACC102_37') }}</h3>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_19') }}</span>
                            <span class="detail-value">{{ fmtMoney(tx.balanceBefore) }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_16') }}</span>
                            <span class="detail-value detail-value--positive">{{ sign }}{{ fmtMoney(tx.amount) }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_20') }}</span>
                            <span class="detail-value">{{ fmtMoney(tx.balanceAfter) }}</span>
                        </div>
                        <div :class="{ 'balance-check--error': !reconciled }" class="balance-check">
                            <span aria-hidden="true" class="balance-check__icon">{{ reconciled ? '✔' : '⚠' }}</span>
                            <span class="balance-check__text">{{
                                    reconciled ? t('ACC102_21') : 'Số dư không khớp!'
                                }}</span>
                        </div>
                    </div>

                    <!-- Bank general-info -->
                    <div class="detail-section">
                        <h3 class="section-title">{{ t('ACC102_22') }}</h3>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_24') }}</span>
                            <span class="detail-value">{{ tx.bankName }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_38') }}</span>
                            <span class="detail-value detail-value--mono">{{ tx.bankCode }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_23') }}</span>
                            <span class="detail-value detail-value--mono">{{ tx.bankTransactionId }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_25') }}</span>
                            <span class="detail-value detail-value--mono">{{ tx.bankAccountNumber }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_26') }}</span>
                            <span class="detail-value">{{ tx.bankAccountName }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_27') }}</span>
                            <span class="detail-value">{{ paymentMethodText }}</span>
                        </div>
                    </div>

                    <!-- Timeline -->
                    <div class="detail-section">
                        <h3 class="section-title">{{ t('ACC102_29') }}</h3>
                        <div class="timeline">
                            <div
                                v-for="step in timelineSteps"
                                :key="step.labelKey"
                                class="timeline-item"
                            >
                                <div
                                    :class="{ 'timeline-dot--done': step.done, 'timeline-dot--current': step.current }"
                                    class="timeline-dot"
                                ></div>
                                <div class="timeline-label">{{ t(step.labelKey) }}</div>
                                <div class="timeline-time">{{ step.time }}</div>
                            </div>
                        </div>
                        <div class="detail-row duration-row">
                            <span class="detail-label">{{ t('ACC102_30') }}</span>
                            <span class="detail-value">{{ durationText }}</span>
                        </div>
                    </div>

                    <!-- Description -->
                    <div class="detail-section">
                        <h3 class="section-title">{{ t('ACC102_28') }}</h3>
                        <div class="detail-row">
                            <span class="detail-value description-value">{{ tx.description }}</span>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Error state -->
            <div v-else class="detail-card">
                <div class="error-state">
                    <div aria-hidden="true" class="error-state__icon">⚠</div>
                    <div class="error-state__message">{{ t('ACC102_31') }}</div>
                    <button class="btn btn--outline" type="button" @click="retry">Thử lại</button>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {useRouter} from 'vue-router'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    amountClass,
    durationText,
    error,
    fmtMoney,
    fmtNum,
    paymentMethodText,
    reconciled,
    retry,
    sign,
    statusBadgeClass,
    statusText,
    t,
    timelineSteps,
    tx,
    typeBadgeClass,
    typeText
} from './acc102.vm'

const router = useRouter()

// '/acc/account' in the HTML mock -> Account management screen (ACC002)
function goBack() {
    router.push({name: 'ACC002A'})
}
</script>

<style scoped src="./acc102.style.css"></style>
