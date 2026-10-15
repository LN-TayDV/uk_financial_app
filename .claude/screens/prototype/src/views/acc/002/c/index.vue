<template>
    <screen-template :title="t('ACC002C_1')" screen-id="ACC002C">
        <div class="acc002c">

            <!-- Trigger button (since this is a modal) -->
            <div class="trigger-bar">
                <button
                    class="btn btn--outline"
                    :disabled="screenState === 'LOADING' || !account"
                    @click="reopen"
                >
                    - {{ t('ACC002C_1') }}
                </button>
                <span class="text-muted text-sm">
                    {{ account ? `${t('ACC002C_23')}: ${formatVND(account.availableBalance)}` : '' }}
                </span>
            </div>

            <!-- Z-DLG-BODY (modal) -->
            <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
                <div class="modal-dialog">

                    <!-- Loading state -->
                    <div v-if="screenState === 'LOADING'" class="modal-loading">
                        {{ t('ACC002C_25') }}
                    </div>

                    <!-- Success state -->
                    <div v-else-if="screenState === 'SUCCESS' && response" class="modal-body">
                        <header class="modal-header">
                            <h2 class="modal-title">✅ {{ t('ACC002C_19') }}</h2>
                        </header>

                        <div class="success-message">
                            {{ t('ACC002C_32') }}
                        </div>

                        <div class="success-details">
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_3') }}:</span>
                                <span class="info-row__value mono">{{ response.transactionId }}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_4') }}:</span>
                                <span class="info-row__value amount-out">
                                    -{{ formatVND(response.amount) }}
                                </span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_9') }}:</span>
                                <span class="info-row__value">{{ formatVND(response.fee) }}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_10') }}:</span>
                                <span class="info-row__value amount-in">
                                    {{ formatVND(response.netAmount) }}
                                </span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_23') }}:</span>
                                <span class="info-row__value">
                                    {{ formatVND(response.availableBalance) }}
                                </span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_11') }}:</span>
                                <span class="info-row__value">{{ response.processingTime }}</span>
                            </div>
                        </div>

                        <div class="modal-cmd">
                            <button class="btn btn--primary" @click="closeModal">
                                {{ t('ACC002C_22') }}
                            </button>
                        </div>
                    </div>

                    <!-- Form (IDLE / PROCESSING / ERROR) -->
                    <div v-else-if="account" class="modal-body">

                        <!-- Z-DLG-BODY: Title -->
                        <header class="modal-header">
                            <h2 class="modal-title">{{ t('ACC002C_1') }}</h2>
                            <button class="modal-close" @click="closeModal" aria-label="Close">✕</button>
                        </header>

                        <!-- Error toast -->
                        <div v-if="screenState === 'ERROR'" class="error-toast">
                            <span>⚠ {{ t('ACC002C_20') }}</span>
                            <button class="btn btn--outline btn--sm" @click="retry">
                                {{ t('ACC002C_22') }}
                            </button>
                        </div>

                        <!-- Source account display (read-only) -->
                        <div class="form-row">
                            <label class="form-label">{{ t('ACC002C_30') }}</label>
                            <div class="form-display">
                                {{ account.accountNumber }} - {{ account.bankName }}
                            </div>
                        </div>

                        <div class="form-row">
                            <label class="form-label">{{ t('ACC002C_23') }}</label>
                            <div class="form-display amount-in">
                                {{ formatVND(account.availableBalance) }}
                            </div>
                        </div>

                        <!-- Amount input -->
                        <div class="form-row">
                            <label class="form-label form-label--required">{{ t('ACC002C_4') }}</label>
                            <div class="input-with-prefix">
                                <span class="input-prefix">đ</span>
                                <input
                                    type="number"
                                    class="form-input"
                                    :class="{ 'form-input--error': fieldError('amount') }"
                                    :min="0"
                                    :step="1000"
                                    :value="request.amount || ''"
                                    :disabled="screenState === 'PROCESSING'"
                                    @input="onAmountInput"
                                />
                            </div>
                            <div v-if="fieldError('amount')" class="form-error">
                                {{ t(fieldError('amount')!) }}
                            </div>
                            <div v-else class="form-hint">
                                {{ t('ACC002C_26') }}: {{ formatVND(10000) }} •
                                {{ t('ACC002C_27') }}: {{ formatVND(account.availableBalance) }} •
                                {{ t('ACC002C_28') }}: {{ formatVND(remainingDailyLimit) }}
                            </div>
                        </div>

                        <!-- Bank select -->
                        <div class="form-row">
                            <label class="form-label form-label--required">{{ t('ACC002C_6') }}</label>
                            <select
                                class="form-input"
                                :value="request.bankCode"
                                :disabled="screenState === 'PROCESSING'"
                                @change="onBankCodeChange"
                            >
                                <option value="">{{ t('ACC002C_31') }}</option>
                                <option v-for="b in BANK_LIST" :key="b.code" :value="b.code">
                                    {{ b.name }}
                                </option>
                            </select>
                        </div>

                        <!-- Bank account number -->
                        <div class="form-row">
                            <label class="form-label form-label--required">{{ t('ACC002C_7') }}</label>
                            <input
                                type="text"
                                class="form-input"
                                :class="{ 'form-input--error': fieldError('bankAccountNumber') }"
                                :value="request.bankAccountNumber"
                                :disabled="screenState === 'PROCESSING'"
                                placeholder="9876543210"
                                @input="onBankAccountNumberInput"
                            />
                            <div v-if="fieldError('bankAccountNumber')" class="form-error">
                                {{ t(fieldError('bankAccountNumber')!) }}
                            </div>
                        </div>

                        <!-- Bank account holder name -->
                        <div class="form-row">
                            <label class="form-label form-label--required">{{ t('ACC002C_8') }}</label>
                            <input
                                type="text"
                                class="form-input form-input--wide"
                                :class="{ 'form-input--error': fieldError('bankAccountName') }"
                                :value="request.bankAccountName"
                                :disabled="screenState === 'PROCESSING'"
                                placeholder="Nguyễn Văn A"
                                @input="onBankAccountNameInput"
                            />
                            <div v-if="fieldError('bankAccountName')" class="form-error">
                                {{ t(fieldError('bankAccountName')!) }}
                            </div>
                        </div>

                        <!-- Fee + net amount display (computed live per INV-FEE-001) -->
                        <div class="fee-panel">
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_9') }}:</span>
                                <span class="info-row__value">{{ formatVND(feeBreakdown.fee) }}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002C_10') }}:</span>
                                <span class="info-row__value amount-in">
                                    {{ formatVND(feeBreakdown.netAmount) }}
                                </span>
                            </div>
                        </div>

                        <!-- Processing time note -->
                        <div class="note">
                            ⚠ {{ t('ACC002C_11') }}: 1-3 {{ t('ACC002C_24') }}
                        </div>

                        <!-- Z-DLG-CMD: [Hủy] [PRI Xác nhận rút] -->
                        <div class="modal-cmd">
                            <button
                                type="button"
                                class="btn btn--outline"
                                :disabled="screenState === 'PROCESSING'"
                                @click="closeModal"
                            >
                                {{ t('ACC002C_13') }}
                            </button>
                            <button
                                type="button"
                                class="btn btn--primary"
                                :disabled="!isFormValid || screenState === 'PROCESSING'"
                                @click="confirmWithdrawal"
                            >
                                <span v-if="screenState === 'PROCESSING'">{{ t('ACC002C_21') }}</span>
                                <span v-else>{{ t('ACC002C_12') }}</span>
                            </button>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    account,
    BANK_LIST,
    closeModal,
    confirmWithdrawal,
    _errors,
    feeBreakdown,
    fieldError,
    _formatDateTime,
    formatVND,
    isFormValid,
    isOpen,
    openModal,
    regenerateReference,
    remainingDailyLimit,
    request,
    response,
    retry,
    screenState,
    setAmount,
    setBankAccountName,
    setBankAccountNumber,
    setBankCode,
    t,
} from './acc002c.vm'
import {onMounted} from 'vue'

function onAmountInput(e: Event) {
    const value = Number((e.target as HTMLInputElement).value) || 0
    setAmount(value)
}

function onBankCodeChange(e: Event) {
    setBankCode((e.target as HTMLSelectElement).value)
}

function onBankAccountNumberInput(e: Event) {
    setBankAccountNumber((e.target as HTMLInputElement).value)
}

function onBankAccountNameInput(e: Event) {
    setBankAccountName((e.target as HTMLInputElement).value)
}

function reopen() {
    regenerateReference()
    openModal(account.value?.accountId ?? 'acc-001')
}

onMounted(() => { openModal('acc-001') })
</script>

<style scoped src="./acc002c.style.css"></style>
