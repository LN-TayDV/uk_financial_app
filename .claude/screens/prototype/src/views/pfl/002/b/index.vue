<template>
    <screen-template :title="t('PFL002B_1')" screen-id="PFL002B">
        <div class="pfl002b">

            <!-- Trigger row (to demo modal in a non-modal host screen) -->
            <div class="cmd-bar">
                <button class="btn btn--outline" @click="openCreate">
                    {{ t('PFL002B_14') }}
                </button>
                <button class="btn btn--outline" @click="openEdit('pf-001')">
                    {{ t('PFL002B_2') }}
                </button>
            </div>

            <!-- Loading skeleton -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('PFL002B_32') }}
            </div>

            <!-- ============================================== -->
            <!-- DIALOG — SDL-G (modal Z-DLG-TITLE / BODY / CMD) -->
            <!-- ============================================== -->
            <div
                v-else-if="modalOpen"
                class="dlg-backdrop"
                @click.self="closeModal"
            >
                <div class="dlg">

                    <!-- Z-DLG-TITLE -->
                    <div class="dlg__title">
                        <h3>{{ title }}</h3>
                        <button class="dlg__close" @click="closeModal">✕</button>
                    </div>

                    <!-- Z-DLG-BODY -->
                    <div class="dlg__body">

                        <!-- Name input (BR-PFL002B-01) -->
                        <div class="form-row">
                            <label class="form-label">{{ t('PFL002B_3') }} *</label>
                            <input
                                v-model="name"
                                type="text"
                                class="form-input"
                                :class="{ 'form-input--error': nameError }"
                                maxlength="255"
                                @input="validateName(); onFieldChange()"
                            />
                            <span v-if="nameError" class="form-error">{{ nameError }}</span>
                        </div>

                        <!-- Description textarea -->
                        <div class="form-row">
                            <label class="form-label">{{ t('PFL002B_4') }}</label>
                            <textarea
                                v-model="description"
                                class="form-input form-input--area"
                                rows="3"
                                @input="onFieldChange"
                            ></textarea>
                        </div>

                        <!-- Currency select (CREATE only — readonly in EDIT) -->
                        <div class="form-row" v-if="!isEditMode">
                            <label class="form-label">{{ t('PFL002B_5') }} *</label>
                            <select v-model="currency" class="form-input" @change="onFieldChange">
                                <option value="VND">{{ t('PFL002B_8') }}</option>
                                <option value="USD">{{ t('PFL002B_9') }}</option>
                            </select>
                        </div>

                        <!-- EDIT-only fields -->
                        <template v-if="isEditMode">
                            <div class="form-row">
                                <label class="form-label">{{ t('PFL002B_5') }}</label>
                                <div class="readonly">{{ currency === 'VND' ? t('PFL002B_8') : t('PFL002B_9') }}</div>
                            </div>

                            <div class="form-row">
                                <label class="form-label">{{ t('PFL002B_6') }}</label>
                                <select v-model="status" class="form-input" @change="onStatusChange">
                                    <option value="ACTIVE">{{ t('PFL002B_10') }}</option>
                                    <option value="INACTIVE">{{ t('PFL002B_11') }}</option>
                                    <option value="ARCHIVED">{{ t('PFL002B_12') }}</option>
                                </select>
                                <span v-if="errorMessage" class="form-warn">{{ errorMessage }}</span>
                            </div>

                            <div class="form-row">
                                <label class="form-label">{{ t('PFL002B_7') }}</label>
                                <div class="readonly readonly--money">{{ formatVND(cashBalance) }}</div>
                                <div class="form-actions-inline">
                                    <button
                                        type="button"
                                        class="btn btn--outline btn--sm"
                                        @click="openDepositDialog"
                                    >{{ t('PFL002B_17') }}</button>
                                    <button
                                        type="button"
                                        class="btn btn--outline btn--sm"
                                        @click="openWithdrawalDialog"
                                    >{{ t('PFL002B_18') }}</button>
                                </div>
                            </div>
                        </template>

                        <!-- Last saved toast -->
                        <div v-if="lastSavedToast" class="toast toast--success">
                            {{ lastSavedToast }}
                        </div>
                    </div>

                    <!-- Z-DLG-CMD -->
                    <div class="dlg__cmd">
                        <button class="btn btn--outline" @click="closeModal">
                            {{ t('PFL002B_15') }}
                        </button>
                        <button
                            class="btn btn--primary"
                            :disabled="!canSubmit"
                            @click="submit"
                        >
                            {{ screenState === 'SAVING' ? t('PFL002B_33') : submitLabel }}
                        </button>
                    </div>
                </div>

                <!-- ============================================== -->
                <!-- NESTED: Deposit dialog (UC-PFL002B-003)         -->
                <!-- ============================================== -->
                <div v-if="depositDialogOpen" class="dlg dlg--nested" @click.stop>
                    <div class="dlg__title">
                        <h3>{{ t('PFL002B_19') }}</h3>
                    </div>
                    <div class="dlg__body">
                        <div class="form-row">
                            <label class="form-label">{{ t('PFL002B_21') }} *</label>
                            <input
                                v-model.number="depositAmount"
                                type="number"
                                min="0"
                                step="1000"
                                class="form-input"
                            />
                            <span v-if="depositAmount <= 0" class="form-error">{{ t('PFL002B_34') }}</span>
                        </div>
                        <div class="form-row">
                            <label class="form-label">{{ t('PFL002B_4') }}</label>
                            <textarea
                                v-model="depositDescription"
                                class="form-input form-input--area"
                                rows="2"
                            ></textarea>
                        </div>
                    </div>
                    <div class="dlg__cmd">
                        <button class="btn btn--outline" @click="closeDepositDialog">
                            {{ t('PFL002B_15') }}
                        </button>
                        <button
                            class="btn btn--primary"
                            :disabled="!canConfirmDeposit"
                            @click="confirmDeposit"
                        >{{ t('PFL002B_17') }}</button>
                    </div>
                </div>

                <!-- ============================================== -->
                <!-- NESTED: Withdrawal dialog (UC-PFL002B-004)       -->
                <!-- ============================================== -->
                <div v-if="withdrawalDialogOpen" class="dlg dlg--nested" @click.stop>
                    <div class="dlg__title">
                        <h3>{{ t('PFL002B_20') }}</h3>
                    </div>
                    <div class="dlg__body">
                        <div class="form-row">
                            <label class="form-label">{{ t('PFL002B_21') }} *</label>
                            <input
                                v-model.number="withdrawalAmount"
                                type="number"
                                min="0"
                                step="1000"
                                class="form-input"
                            />
                            <div class="form-hint">
                                {{ t('PFL002B_35') }}: {{ formatVND(cashBalance) }}
                            </div>
                            <span v-if="withdrawalAmount > cashBalance" class="form-error">
                                {{ t('PFL002B_26') }}
                            </span>
                            <span v-else-if="withdrawalAmount <= 0" class="form-error">
                                {{ t('PFL002B_34') }}
                            </span>
                        </div>
                        <div class="form-row">
                            <label class="form-label">{{ t('PFL002B_4') }}</label>
                            <textarea
                                v-model="withdrawalDescription"
                                class="form-input form-input--area"
                                rows="2"
                            ></textarea>
                        </div>
                    </div>
                    <div class="dlg__cmd">
                        <button class="btn btn--outline" @click="closeWithdrawalDialog">
                            {{ t('PFL002B_15') }}
                        </button>
                        <button
                            class="btn btn--primary"
                            :disabled="!canConfirmWithdrawal"
                            @click="confirmWithdrawal"
                        >{{ t('PFL002B_18') }}</button>
                    </div>
                </div>
            </div>

            <!-- Error state -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    canConfirmDeposit,
    canConfirmWithdrawal,
    canSubmit,
    cashBalance,
    closeDepositDialog,
    closeModal,
    closeWithdrawalDialog,
    confirmDeposit,
    confirmWithdrawal,
    currency,
    depositAmount,
    depositDescription,
    depositDialogOpen,
    description,
    errorMessage,
    formatVND,
    isEditMode,
    lastSavedToast,
    modalOpen,
    name,
    nameError,
    onFieldChange,
    onStatusChange,
    openDepositDialog,
    openModal,
    openWithdrawalDialog,
    screenState,
    status,
    submit,
    submitLabel,
    t,
    title,
    validateName,
    withdrawalAmount,
    withdrawalDescription,
    withdrawalDialogOpen
} from './pfl002b.vm'

function openCreate() { openModal('CREATE') }
function openEdit(id: string) { openModal('EDIT', id) }

onMounted(() => { /* modal opens on demand */ })
</script>

<style scoped src="./pfl002b.style.css"></style>
