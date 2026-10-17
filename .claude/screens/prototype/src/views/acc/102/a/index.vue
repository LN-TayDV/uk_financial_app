<template>
    <screen-template :title="t('ACC102_1')" screen-id="ACC102A">
        <div class="acc102">
            <!-- Page Header -->
            <div class="section-header">
                <div>
                    <h1 class="section-header__title">{{ t('ACC102_1') }}</h1>
                    <nav class="breadcrumb">
                        <a href="#" @click.prevent>{{ t('ACC102_34') }}</a>
                        <span>/</span>
                        <a href="#" @click.prevent>{{ t('ACC102_35') }}</a>
                        <span>/</span>
                        <span>{{ t('ACC102_1') }}</span>
                    </nav>
                </div>
            </div>

            <!-- Z-CMD -->
            <div class="cmd-bar">
                <button class="btn btn--outline" @click="goBack">
                    <span>←</span>
                    {{ t('ACC102_33') }}
                </button>
            </div>

            <!-- Error State -->
            <div v-if="error" class="detail-card">
                <div class="error-state">
                    <div class="error-state__icon">⚠</div>
                    <div class="error-state__message">{{ t('ACC102_31') }}</div>
                    <button class="btn btn--outline" @click="retry">{{ t('ACC102_RETRY') }}</button>
                </div>
            </div>

            <!-- Detail Card -->
            <div v-else class="detail-card">
                <!-- Card Header -->
                <div class="card-header">
                    <span class="card-title">{{ tx.transactionId }}</span>
                    <div class="badges">
                        <span :class="['badge', typeBadgeClass]">{{ typeText }}</span>
                        <span :class="['badge', statusBadgeClass]">{{ statusText }}</span>
                    </div>
                </div>

                <!-- Card Body -->
                <div class="card-body">
                    <!-- Amount Section -->
                    <div class="detail-section">
                        <div class="amount-card">
                            <div class="amount-value" :class="{ 'amount-value--negative': sign === '-' }">{{ sign }}{{ fmtNum(tx.amount) }}</div>
                            <div class="amount-label">{{ t('ACC102_16') }}</div>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_17') }}</span>
                            <span class="detail-value">{{ fmtMoney(tx.fee) }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_18') }}</span>
                            <span class="detail-value" :class="sign === '+' ? 'detail-value--positive' : ''">{{ sign }}{{ fmtMoney(tx.netAmount) }}</span>
                        </div>
                    </div>

                    <!-- Identity Section -->
                    <div class="detail-section">
                        <div class="section-title">{{ t('ACC102_36') }}</div>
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
                            <span class="detail-value">{{ tx.accountNumber }} ({{ tx.accountId }})</span>
                        </div>
                    </div>

                    <!-- Balance Section -->
                    <div class="detail-section">
                        <div class="section-title">{{ t('ACC102_37') }}</div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_19') }}</span>
                            <span class="detail-value">{{ fmtMoney(tx.balanceBefore) }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_16') }}</span>
                            <span class="detail-value detail-value--positive">+{{ fmtMoney(tx.amount) }}</span>
                        </div>
                        <div class="detail-row">
                            <span class="detail-label">{{ t('ACC102_20') }}</span>
                            <span class="detail-value">{{ fmtMoney(tx.balanceAfter) }}</span>
                        </div>
                        <div class="balance-check" v-if="reconciled">
                            <span class="balance-check__icon">✓</span>
                            <span class="balance-check__text">{{ t('ACC102_21') }}</span>
                        </div>
                    </div>

                    <!-- Bank Section -->
                    <div class="detail-section">
                        <div class="section-title">{{ t('ACC102_22') }}</div>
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
                            <span class="detail-label">{{ t('ACC102_27') }}</span>
                            <span class="detail-value">{{ paymentMethodText }}</span>
                        </div>
                    </div>

                    <!-- Timeline Section -->
                    <div class="detail-section">
                        <div class="section-title">{{ t('ACC102_29') }}</div>
                        <div class="timeline">
                            <div
                                v-for="step in timelineSteps"
                                :key="step.labelKey"
                                class="timeline-item"
                            >
                                <div
                                    :class="['timeline-dot', { 'timeline-dot--done': step.done, 'timeline-dot--current': step.current }]"
                                ></div>
                                <div class="timeline-label">{{ t(step.labelKey) }}</div>
                                <div class="timeline-time">{{ step.time }}</div>
                            </div>
                        </div>
                        <div class="detail-row" style="margin-top: 12px;">
                            <span class="detail-label">{{ t('ACC102_30') }}</span>
                            <span class="detail-value">{{ durationText }}</span>
                        </div>
                    </div>

                    <!-- Description Section -->
                    <div class="detail-section">
                        <div class="section-title">{{ t('ACC102_28') }}</div>
                        <div class="detail-row">
                            <span class="detail-value" style="text-align:left">{{ tx.description }}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {useNavigation} from '@/composables/useNavigation'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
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

const {navigateTo} = useNavigation()

function goBack() {
    navigateTo('/view/acc/002/a')
}
</script>

<style scoped src="./acc102.style.css"></style>