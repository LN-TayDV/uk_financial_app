<template>
    <screen-template :title="t('APA102_1')" screen-id="APA102A">
        <div class="apa102">
            <div class="apa102__content">
                <!-- Command Bar -->
                <header class="cmd-bar">
                    <h1 class="cmd-bar__title">{{ t('APA102_1') }}</h1>
                    <div class="cmd-bar__right">
                        <button class="btn btn--outline" @click="goBack">← {{ t('APA102_BACK') }}</button>
                        <button class="btn btn--primary" @click="save" :disabled="!canSave">{{ t('APA102_2') }}</button>
                        <button class="btn btn--outline" @click="askReset">{{ t('APA102_4') }}</button>
                        <button class="btn btn--outline" @click="cancel">{{ t('APA102_3') }}</button>
                    </div>
                </header>

                <!-- Section 1: Stale Thresholds -->
                <section class="section-card">
                    <h2 class="section-card__title">{{ t('APA102_5') }}</h2>
                    <div class="form-grid form-grid--3">
                        <div class="form-field">
                            <label>{{ t('APA102_6') }} *</label>
                            <input v-model.number="formStale.freshMaxDays" class="filter-input" type="number" @change="onFieldChange"/>
                            <span v-if="formErrors.freshMaxDays" class="error-text">{{ formErrors.freshMaxDays }}</span>
                            <span class="hint-text">{{ t('APA102_10') }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_7') }} *</label>
                            <input v-model.number="formStale.warningMaxDays" class="filter-input" type="number" @change="onFieldChange"/>
                            <span v-if="formErrors.warningMaxDays" class="error-text">{{ formErrors.warningMaxDays }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_8') }} *</label>
                            <input v-model.number="formStale.staleMaxDays" class="filter-input" type="number" @change="onFieldChange"/>
                            <span v-if="formErrors.staleMaxDays" class="error-text">{{ formErrors.staleMaxDays }}</span>
                        </div>
                    </div>
                    <div v-if="formErrors.thresholds" class="order-warning">{{ formErrors.thresholds }}</div>
                </section>

                <!-- Section 2: Aging Buckets -->
                <section class="section-card">
                    <h2 class="section-card__title">{{ t('APA102_11') }}</h2>
                    <div class="data-table">
                        <table>
                            <thead>
                                <tr>
                                    <th>Bucket ID</th>
                                    <th>{{ t('APA102_LABEL') }}</th>
                                    <th class="text-right">{{ t('APA102_17') }}</th>
                                    <th class="text-right">{{ t('APA102_18') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="b in formBuckets" :key="b.bucketId">
                                    <td>{{ b.bucketId }}</td>
                                    <td>{{ b.label }}</td>
                                    <td class="text-right">
                                        <input v-model.number="b.minDays" class="filter-input--inline" type="number" :disabled="isBucketReadOnly(b.bucketId)" @change="onFieldChange"/>
                                    </td>
                                    <td class="text-right">
                                        <input v-model.number="b.maxDays" class="filter-input--inline" type="number" :disabled="isBucketReadOnly(b.bucketId)" @change="onFieldChange"/>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                    <div class="readonly-cell">{{ t('APA102_19') }}</div>
                    <div class="readonly-cell">{{ t('APA102_20') }}</div>
                </section>

                <!-- Section 3: Notifications -->
                <section class="section-card">
                    <h2 class="section-card__title">{{ t('APA102_21') }}</h2>
                    <div class="form-grid form-grid--2">
                        <div class="form-field">
                            <label>{{ t('APA102_22') }}</label>
                            <div class="toggle-field" @click="formNotifications.dashboardBadge = !formNotifications.dashboardBadge; onFieldChange()">
                                <input type="checkbox" :checked="formNotifications.dashboardBadge" style="width:auto"/>
                                {{ formNotifications.dashboardBadge ? 'Bật' : 'Tắt' }}
                            </div>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_23') }}</label>
                            <div class="toggle-field" @click="formNotifications.emailOnBreach = !formNotifications.emailOnBreach; onFieldChange()">
                                <input type="checkbox" :checked="formNotifications.emailOnBreach" style="width:auto"/>
                                {{ formNotifications.emailOnBreach ? 'Bật' : 'Tắt' }}
                            </div>
                        </div>
                    </div>
                    <div class="form-field form-field--full">
                        <label>{{ t('APA102_24') }}{{ formNotifications.emailOnBreach ? ' *' : '' }}</label>
                        <input v-model="formNotifications.recipients" class="filter-input" type="text" @change="onFieldChange" placeholder="cfo@company.vn, accountant@company.vn"/>
                        <span v-if="formErrors.recipients" class="error-text">{{ formErrors.recipients }}</span>
                    </div>
                </section>

                <!-- Section 4: Default Values -->
                <section class="section-card">
                    <h2 class="section-card__title">{{ t('APA102_26') }}</h2>
                    <div class="form-grid form-grid--2">
                        <div class="form-field">
                            <label>{{ t('APA102_27') }} *</label>
                            <input v-model.number="formDefaults.defaultCreditLimit" class="filter-input" type="number" @change="onFieldChange"/>
                            <span v-if="formErrors.defaultCreditLimit" class="error-text">{{ formErrors.defaultCreditLimit }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_28') }} *</label>
                            <input v-model.number="formDefaults.defaultPaymentDays" class="filter-input" type="number" @change="onFieldChange"/>
                            <span v-if="formErrors.defaultPaymentDays" class="error-text">{{ formErrors.defaultPaymentDays }}</span>
                        </div>
                    </div>
                </section>

                <!-- Toast -->
                <div v-if="showSuccessToast" class="toast toast--success">{{ t('APA102_31') }}</div>
                <div v-if="screenState === 'ERROR'" class="toast toast--error">{{ t('APA102_33') }}</div>

                <!-- Reset Confirm Modal -->
                <div v-if="showResetConfirm" class="modal-overlay" @click.self="cancelReset">
                    <div class="modal">
                        <div class="modal__title">{{ t('APA102_4') }}</div>
                        <div class="modal__body">{{ t('APA102_34') }}</div>
                        <div class="modal__actions">
                            <button class="btn btn--outline" @click="cancelReset">{{ t('APA102_3') }}</button>
                            <button class="btn btn--danger" @click="confirmReset">{{ t('APA102_4') }}</button>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import './apa102.style.css'
import {
    canSave,
    cancel,
    cancelReset,
    confirmReset,
    formErrors,
    formStale,
    formBuckets,
    formNotifications,
    formDefaults,
    isBucketReadOnly,
    bucketLabel,
    loadData,
    save,
    screenState,
    showResetConfirm,
    showSuccessToast,
    t,
    goBack,
    askReset,
    retry,
    onFieldChange,
} from './apa102.vm'

onMounted(() => {
    loadData()
})
</script>