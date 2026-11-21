<template>
    <screen-template :title="t('ACC002B_1')" screen-id="ACC002B">
        <div class="acc002b">

            <!-- Trigger button (since this is a modal) -->
            <div class="trigger-bar">
                <button
                    :disabled="screenState === 'LOADING' || !account"
                    class="btn btn--primary"
                    @click="reopen"
                >
                    + {{ t('ACC002B_1') }}
                </button>
                <span class="text-muted text-sm">
                    {{ account ? `${t('ACC002B_2')}: ${account.accountNumber}` : '' }}
                </span>
            </div>

            <!-- Z-DLG-BODY (modal) -->
            <div v-if="isOpen" class="modal-overlay" @click.self="closeModal">
                <div class="modal-dialog">

                    <!-- Loading state -->
                    <div v-if="screenState === 'LOADING'" class="modal-loading">
                        {{ t('ACC002B_23') }}
                    </div>

                    <!-- Success state -->
                    <div v-else-if="screenState === 'SUCCESS' && response" class="modal-body">
                        <header class="modal-header">
                            <h2 class="modal-title">✅ {{ t('ACC002B_16') }}</h2>
                        </header>

                        <div class="success-details">
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002B_29') }}:</span>
                                <span class="info-row__value mono">{{ response.transactionId }}</span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002B_4') }}:</span>
                                <span class="info-row__value amount-in">
                                    +{{ formatVND(response.amount) }}
                                </span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002B_28') }}:</span>
                                <span class="info-row__value">
                                    {{ formatVND(response.availableBalance) }}
                                </span>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002B_30') }}:</span>
                                <span class="info-row__value">{{ formatDateTime(response.transactionDate) }}</span>
                            </div>
                        </div>

                        <div class="modal-cmd">
                            <button class="btn btn--primary" @click="closeModal">
                                {{ t('ACC002B_19') }}
                            </button>
                        </div>
                    </div>

                    <!-- Form (IDLE / PROCESSING / ERROR) -->
                    <div v-else-if="account" class="modal-body">

                        <!-- Z-DLG-BODY: Title -->
                        <header class="modal-header">
                            <h2 class="modal-title">{{ t('ACC002B_1') }}</h2>
                            <button aria-label="Close" class="modal-close" @click="closeModal">✕</button>
                        </header>

                        <!-- Error toast -->
                        <div v-if="screenState === 'ERROR'" class="error-toast">
                            <span>⚠ {{ t('ACC002B_17') }}</span>
                            <button class="btn btn--outline btn--sm" @click="retry">
                                {{ t('ACC002B_27') }}
                            </button>
                        </div>

                        <!-- Account display (read-only) -->
                        <div class="form-row">
                            <label class="form-label">{{ t('ACC002B_24') }}</label>
                            <div class="form-display">
                                {{ account.accountNumber }} - {{ account.bankName }}
                            </div>
                        </div>

                        <div class="form-row">
                            <label class="form-label">{{ t('ACC002B_2') }}</label>
                            <div class="form-display mono">{{ account.bankAccountName }}</div>
                        </div>

                        <!-- Amount input -->
                        <div class="form-row">
                            <label class="form-label form-label--required">{{ t('ACC002B_4') }}</label>
                            <div class="input-with-suffix">
                                <input
                                    :class="{ 'form-input--error': fieldError('amount') }"
                                    :disabled="screenState === 'PROCESSING'"
                                    :min="0"
                                    :step="1000"
                                    :value="request.amount || ''"
                                    class="form-input"
                                    type="number"
                                    @input="onAmountInput"
                                />
                                <span class="input-suffix">đ</span>
                            </div>
                            <div v-if="fieldError('amount')" class="form-error">
                                {{ t(fieldError('amount')!) }}
                            </div>
                            <div v-else class="form-hint">
                                {{ t('ACC002B_21') }}: {{ formatVND(10000) }} •
                                {{ t('ACC002B_22') }}: {{ formatVND(remainingDailyLimit) }}
                            </div>
                        </div>

                        <!-- Payment method -->
                        <div class="form-row">
                            <label class="form-label form-label--required">{{ t('ACC002B_5') }}</label>
                            <select
                                :class="{ 'form-input--error': fieldError('paymentMethod') }"
                                :disabled="screenState === 'PROCESSING'"
                                :value="request.paymentMethod"
                                class="form-input"
                                @change="onPaymentMethodChange"
                            >
                                <option value="BANK_TRANSFER">{{ t('ACC002B_31') }}</option>
                                <option value="CARD">{{ t('ACC002B_32') }}</option>
                            </select>
                            <div v-if="fieldError('paymentMethod')" class="form-error">
                                {{ t(fieldError('paymentMethod')!) }}
                            </div>
                        </div>

                        <!-- Reference (auto-generated, copyable) -->
                        <div class="form-row">
                            <label class="form-label">{{ t('ACC002B_6') }}</label>
                            <div class="copyable">
                                <code class="form-display mono">{{ request.reference }}</code>
                                <button
                                    class="btn btn--outline btn--sm"
                                    type="button"
                                    @click="onCopyReference"
                                >
                                    {{ t('ACC002B_27') }}
                                </button>
                            </div>
                        </div>

                        <!-- Bank info panel -->
                        <div class="info-panel">
                            <div class="info-panel__title">{{ t('ACC002B_7') }}</div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002B_8') }}:</span>
                                <span class="info-row__value">{{ account.bankName }}</span>
                                <button
                                    class="btn btn--outline btn--sm"
                                    type="button"
                                    @click="onCopyBankName"
                                >
                                    {{ t('ACC002B_27') }}
                                </button>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002B_9') }}:</span>
                                <span class="info-row__value mono">{{ account.accountNumber }}</span>
                                <button
                                    class="btn btn--outline btn--sm"
                                    type="button"
                                    @click="onCopyAccountNumber"
                                >
                                    {{ t('ACC002B_27') }}
                                </button>
                            </div>
                            <div class="info-row">
                                <span class="info-row__label">{{ t('ACC002B_10') }}:</span>
                                <span class="info-row__value mono">{{ request.reference }}</span>
                                <button
                                    class="btn btn--outline btn--sm"
                                    type="button"
                                    @click="onCopyReference"
                                >
                                    {{ t('ACC002B_27') }}
                                </button>
                            </div>
                        </div>

                        <!-- Note -->
                        <div class="note">
                            <strong>⚠ {{ t('ACC002B_25') }}:</strong>
                            {{ t('ACC002B_26') }}
                        </div>

                        <!-- Z-DLG-CMD: [Hủy] [PRI Xác nhận nạp] -->
                        <div class="modal-cmd">
                            <button
                                :disabled="screenState === 'PROCESSING'"
                                class="btn btn--outline"
                                type="button"
                                @click="closeModal"
                            >
                                {{ t('ACC002B_12') }}
                            </button>
                            <button
                                :disabled="!isFormValid || screenState === 'PROCESSING'"
                                class="btn btn--primary"
                                type="button"
                                @click="confirmDeposit"
                            >
                                <span v-if="screenState === 'PROCESSING'">{{ t('ACC002B_18') }}</span>
                                <span v-else>{{ t('ACC002B_11') }}</span>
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
    closeModal,
    confirmDeposit,
    copyToClipboard,
    fieldError,
    formatDateTime,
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
    setPaymentMethod,
    t,
} from './acc002b.vm'
import {onMounted} from 'vue'

function onAmountInput(e: Event) {
    const value = Number((e.target as HTMLInputElement).value) || 0
    setAmount(value)
}

function onPaymentMethodChange(e: Event) {
    const value = (e.target as HTMLSelectElement).value as 'BANK_TRANSFER' | 'CARD'
    setPaymentMethod(value)
}

async function onCopyReference() {
    await copyToClipboard(request.value.reference)
}

async function onCopyBankName() {
    if (account.value) await copyToClipboard(account.value.bankName)
}

async function onCopyAccountNumber() {
    if (account.value) await copyToClipboard(account.value.accountNumber)
}

function reopen() {
    regenerateReference()
    openModal(account.value?.accountId ?? 'acc-001')
}

onMounted(() => {
    openModal('acc-001')
})
</script>

<style scoped src="./acc002b.style.css"></style>
