<template>
    <screen-template :title="t('APA102_1')" screen-id="APA102A">
        <div class="apa102">

            <!-- Z-CMD — top bar -->
            <div class="cmd-bar">
                <div class="cmd-bar__left">
                    <button class="btn btn--outline" @click="goBack">
                        ← Quay lại
                    </button>
                </div>
                <div class="cmd-bar__right">
                    <button
                        class="btn btn--primary"
                        :disabled="!canSave || screenState === 'SAVING'"
                        @click="save"
                    >
                        {{ screenState === 'SAVING' ? t('APA102_40') : t('APA102_2') }}
                    </button>
                    <button
                        class="btn btn--outline"
                        :disabled="screenState === 'SAVING'"
                        @click="askReset"
                    >
                        {{ t('APA102_4') }}
                    </button>
                    <button
                        class="btn btn--outline"
                        :disabled="screenState === 'SAVING'"
                        @click="cancel"
                    >
                        {{ t('APA102_3') }}
                    </button>
                </div>
            </div>

            <!-- Success toast -->
            <div v-if="showSuccessToast" class="toast toast--success">
                ✓ {{ t('APA102_31') }}
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'INITIAL' || screenState === 'LOADING'" class="state-loading">
                {{ t('APA102_40') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ t('APA102_32') }}</p>
                <button class="btn btn--primary" @click="retry">
                    Thử lại
                </button>
            </div>

            <!-- Z-WORK — form sections -->
            <div v-else class="apa102__content">

                <!-- Section 1: Stale Thresholds -->
                <div class="card section-card">
                    <div class="section-card__title">{{ t('APA102_5') }}</div>
                    <div class="form-grid form-grid--3">
                        <div class="form-field">
                            <label>{{ t('APA102_6') }}</label>
                            <input
                                v-model.number="formStale.freshMaxDays"
                                type="number"
                                min="0"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.freshMaxDays }"
                                @input="onFieldChange"
                            />
                            <span v-if="formErrors.freshMaxDays" class="error-text">{{ formErrors.freshMaxDays }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_7') }}</label>
                            <input
                                v-model.number="formStale.warningMaxDays"
                                type="number"
                                min="0"
                                class="filter-input"
                                @input="onFieldChange"
                            />
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_8') }}</label>
                            <input
                                v-model.number="formStale.staleMaxDays"
                                type="number"
                                min="0"
                                class="filter-input"
                                @input="onFieldChange"
                            />
                        </div>
                    </div>
                    <div v-if="formErrors.thresholds" class="order-warning">
                        ⚠ {{ formErrors.thresholds }}
                    </div>
                    <div v-else-if="!thresholdsValid" class="order-warning">
                        ⚠ {{ t('APA102_9') }}
                    </div>
                </div>

                <!-- Section 2: Aging Buckets -->
                <div class="card section-card">
                    <div class="section-card__title">{{ t('APA102_11') }}</div>
                    <table class="data-table">
                        <thead>
                            <tr>
                                <th>Bucket</th>
                                <th>Nhãn</th>
                                <th class="text-right">{{ t('APA102_17') }}</th>
                                <th class="text-right">{{ t('APA102_18') }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="b in formBuckets" :key="b.bucketId">
                                <td><code>{{ bucketLabel(b.bucketId) }}</code></td>
                                <td>{{ b.label }}</td>
                                <td class="text-right">
                                    <input
                                        v-if="!isBucketReadOnly(b.bucketId)"
                                        v-model.number="b.minDays"
                                        type="number"
                                        class="filter-input filter-input--inline"
                                        @input="onFieldChange"
                                    />
                                    <span v-else class="readonly-cell">{{ b.minDays }}</span>
                                </td>
                                <td class="text-right">
                                    <input
                                        v-if="!isBucketReadOnly(b.bucketId)"
                                        v-model.number="b.maxDays"
                                        type="number"
                                        class="filter-input filter-input--inline"
                                        @input="onFieldChange"
                                    />
                                    <span v-else class="readonly-cell">{{ b.maxDays }}</span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>

                <!-- Section 3: Notifications -->
                <div class="card section-card">
                    <div class="section-card__title">{{ t('APA102_21') }}</div>
                    <div class="form-grid">
                        <label class="toggle-field">
                            <input
                                v-model="formNotifications.dashboardBadge"
                                type="checkbox"
                                @change="onFieldChange"
                            />
                            <span>{{ t('APA102_22') }}</span>
                        </label>
                        <label class="toggle-field">
                            <input
                                v-model="formNotifications.emailOnBreach"
                                type="checkbox"
                                @change="onFieldChange"
                            />
                            <span>{{ t('APA102_23') }}</span>
                        </label>
                    </div>
                    <div v-if="formNotifications.emailOnBreach" class="form-field form-field--full">
                        <label>{{ t('APA102_24') }}</label>
                        <input
                            v-model="formNotifications.recipients"
                            type="text"
                            class="filter-input"
                            :placeholder="'cfo@company.vn, ktt@company.vn'"
                            @input="onFieldChange"
                        />
                        <span v-if="formErrors.recipients" class="error-text">{{ formErrors.recipients }}</span>
                        <span v-else class="hint-text">{{ recipientsArray.length }} email</span>
                    </div>
                </div>

                <!-- Section 4: Defaults -->
                <div class="card section-card">
                    <div class="section-card__title">{{ t('APA102_26') }}</div>
                    <div class="form-grid form-grid--2">
                        <div class="form-field">
                            <label>{{ t('APA102_27') }}</label>
                            <input
                                v-model.number="formDefaults.defaultCreditLimit"
                                type="number"
                                min="0"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.defaultCreditLimit }"
                                @input="onFieldChange"
                            />
                            <span v-if="formErrors.defaultCreditLimit" class="error-text">{{ formErrors.defaultCreditLimit }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_28') }}</label>
                            <input
                                v-model.number="formDefaults.defaultPaymentDays"
                                type="number"
                                min="1"
                                max="365"
                                class="filter-input"
                                :class="{ 'filter-input--error': formErrors.defaultPaymentDays }"
                                @input="onFieldChange"
                            />
                            <span v-if="formErrors.defaultPaymentDays" class="error-text">{{ formErrors.defaultPaymentDays }}</span>
                        </div>
                    </div>
                </div>

            </div>

            <!-- Reset confirmation dialog -->
            <div v-if="showResetConfirm" class="modal-overlay" @click.self="cancelReset">
                <div class="modal">
                    <div class="modal__title">{{ t('APA102_4') }}</div>
                    <div class="modal__body">
                        <p>{{ t('APA102_34') }}</p>
                    </div>
                    <div class="modal__actions">
                        <button class="btn btn--outline" @click="cancelReset">
                            {{ t('APA102_3') }}
                        </button>
                        <button class="btn btn--primary" @click="confirmReset">
                            {{ t('APA102_4') }}
                        </button>
                    </div>
                </div>
            </div>

        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    askReset,
    bucketLabel,
    _bucketsValid,
    canSave,
    cancel,
    cancelReset,
    confirmReset,
    formBuckets,
    formDefaults,
    formErrors,
    formNotifications,
    formStale,
    goBack,
    isBucketReadOnly,
    loadData,
    onFieldChange,
    recipientsArray,
    _recipientsValid,
    retry,
    save,
    screenState,
    showResetConfirm,
    showSuccessToast,
    t,
    thresholdsValid,
} from './apa102.vm'

import {onMounted} from 'vue'

onMounted(() => { loadData() })
</script>

<style scoped src="./apa102.style.css"></style>
