<template>
    <screen-template :title="t('APA102_1')" screen-id="APA102A">
        <div class="apa102">
            <!-- Toast -->
            <div v-if="showToast" :class="'toast--' + toastType" class="toast">{{ toastMessage }}</div>

            <!-- Reset confirmation modal -->
            <div v-if="showResetConfirm" class="modal-overlay" @click.self="cancelReset">
                <div class="modal">
                    <div class="modal-header">{{ t('APA102_4') }}</div>
                    <div class="modal-body">{{ t('APA102_34') }}</div>
                    <div class="modal-actions">
                        <button class="cmd-btn cmd-btn--outline" @click="cancelReset">{{ t('APA102_3') }}</button>
                        <button class="cmd-btn cmd-btn--primary" @click="confirmReset">{{ t('APA102_4') }}</button>
                    </div>
                </div>
            </div>

            <!-- ===== Z-CMD: Action bar ===== -->
            <header class="z-cmd">
                <div class="cmd-actions-left">
                    <button class="cmd-btn cmd-btn--outline" @click="goBack">← {{ t('APA102_BACK') }}</button>
                </div>
                <div class="cmd-actions-right">
                    <button class="cmd-btn cmd-btn--outline" @click="cancel">{{ t('APA102_3') }}</button>
                    <button class="cmd-btn cmd-btn--outline" @click="askReset">{{ t('APA102_4') }}</button>
                    <button
                        class="cmd-btn cmd-btn--primary"
                        :disabled="!canSave || screenState === 'SAVING'"
                        @click="save"
                    >
                        {{ screenState === 'SAVING' ? 'Đang lưu...' : t('APA102_2') }}
                    </button>
                </div>
            </header>

            <!-- ===== States ===== -->
            <div v-if="screenState === 'INITIAL'" class="state-initial">
                <span class="empty-icon">⏳</span>
                <div class="empty-text">{{ t('APA102_40') }}</div>
            </div>
            <div v-if="screenState === 'LOADING'" class="state-loading">
                <div class="loading-skeleton-grid">
                    <div class="skeleton kpi-skeleton" v-for="i in 3" :key="i"></div>
                    <div class="skeleton table-skeleton"></div>
                    <div class="skeleton chart-skeleton" style="grid-column: span 3"></div>
                </div>
            </div>
            <div v-if="screenState === 'ERROR'" class="state-error">
                {{ errorMessage || t('APA102_32') }}
                <button class="cmd-btn cmd-btn--outline" @click="retry">{{ t('APA102_RETRY') }}</button>
            </div>

            <!-- ===== Z-WORK: Form sections (only when LOADED/DIRTY/SAVED) ===== -->
            <section
                v-if="screenState === 'LOADED' || screenState === 'DIRTY' || screenState === 'SAVED' || screenState === 'SAVING'"
                class="z-work"
            >
                <!-- Section 1: Stale Thresholds -->
                <div class="section-card">
                    <h2 class="section-title">{{ t('APA102_5') }}</h2>
                    <div class="form-grid form-grid--3">
                        <div class="form-field">
                            <label>{{ t('APA102_6') }} *</label>
                            <input
                                v-model.number="formStale.freshMaxDays"
                                class="form-input"
                                type="number"
                                @change="onFieldChange"
                                :disabled="screenState === 'SAVING'"
                            />
                            <span v-if="formErrors.freshMaxDays" class="error-text">{{ formErrors.freshMaxDays }}</span>
                            <span class="hint-text">{{ t('APA102_10') }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_7') }} *</label>
                            <input
                                v-model.number="formStale.warningMaxDays"
                                class="form-input"
                                type="number"
                                @change="onFieldChange"
                                :disabled="screenState === 'SAVING'"
                            />
                            <span v-if="formErrors.warningMaxDays" class="error-text">{{ formErrors.warningMaxDays }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_8') }} *</label>
                            <input
                                v-model.number="formStale.staleMaxDays"
                                class="form-input"
                                type="number"
                                @change="onFieldChange"
                                :disabled="screenState === 'SAVING'"
                            />
                            <span v-if="formErrors.staleMaxDays" class="error-text">{{ formErrors.staleMaxDays }}</span>
                        </div>
                    </div>
                    <div v-if="formErrors.thresholds" class="order-warning">{{ formErrors.thresholds }}</div>
                </div>

                <!-- Section 2: Aging Buckets -->
                <div class="section-card">
                    <h2 class="section-title">{{ t('APA102_11') }}</h2>
                    <table class="aging-table">
                        <thead>
                            <tr>
                                <th class="cell-left">{{ t('APA102_LABEL') }}</th>
                                <th class="cell-left">{{ t('APA102_12').split(' — ')[0] }}</th>
                                <th class="cell-right">{{ t('APA102_17') }}</th>
                                <th class="cell-right">{{ t('APA102_18') }}</th>
                                <th class="cell-center">Read-only</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr v-for="b in formBuckets" :key="b.bucketId" class="aging-row">
                                <td class="cell-left">{{ b.bucketId }}</td>
                                <td class="cell-left">{{ b.label }}</td>
                                <td class="cell-right">
                                    <input
                                        v-model.number="b.minDays"
                                        class="form-input form-input--inline"
                                        type="number"
                                        :disabled="isBucketReadOnly(b.bucketId) || screenState === 'SAVING'"
                                        @change="onFieldChange"
                                    />
                                </td>
                                <td class="cell-right">
                                    <input
                                        v-model.number="b.maxDays"
                                        class="form-input form-input--inline"
                                        type="number"
                                        :disabled="isBucketReadOnly(b.bucketId) || screenState === 'SAVING'"
                                        @change="onFieldChange"
                                    />
                                </td>
                                <td class="cell-center">
                                    <span
                                        :class="`readonly-badge readonly-badge--${isBucketReadOnly(b.bucketId) ? 'yes' : 'no'}`"
                                    >
                                        {{ isBucketReadOnly(b.bucketId) ? 'Có' : 'Không' }}
                                    </span>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                    <div class="form-hints">
                        <span class="hint">{{ t('APA102_19') }}</span>
                        <span class="hint">{{ t('APA102_20') }}</span>
                    </div>
                </div>

                <!-- Section 3: Notifications -->
                <div class="section-card">
                    <h2 class="section-title">{{ t('APA102_21') }}</h2>
                    <div class="form-grid form-grid--2">
                        <div class="form-field toggle-field">
                            <label>{{ t('APA102_22') }}</label>
                            <div class="toggle-control" @click="toggleDashboardBadge">
                                <input
                                    type="checkbox"
                                    :checked="formNotifications.dashboardBadge"
                                    :disabled="screenState === 'SAVING'"
                                />
                                <span>{{ formNotifications.dashboardBadge ? 'Bật' : 'Tắt' }}</span>
                            </div>
                        </div>
                        <div class="form-field toggle-field">
                            <label>{{ t('APA102_23') }}</label>
                            <div class="toggle-control" @click="toggleEmailOnBreach">
                                <input
                                    type="checkbox"
                                    :checked="formNotifications.emailOnBreach"
                                    :disabled="screenState === 'SAVING'"
                                />
                                <span>{{ formNotifications.emailOnBreach ? 'Bật' : 'Tắt' }}</span>
                            </div>
                        </div>
                    </div>
                    <div class="form-field form-field--full">
                        <label :class="{ 'required': formNotifications.emailOnBreach }">
                            {{ t('APA102_24') }}{{ formNotifications.emailOnBreach ? ' *' : '' }}
                        </label>
                        <input
                            v-model="formNotifications.recipients"
                            class="form-input"
                            type="text"
                            placeholder="cfo@company.vn, accountant@company.vn"
                            :disabled="screenState === 'SAVING'"
                            @change="onFieldChange"
                        />
                        <span v-if="formErrors.recipients" class="error-text">{{ formErrors.recipients }}</span>
                        <span v-if="formNotifications.emailOnBreach && !formErrors.recipients" class="hint-text">
                            {{ t('APA102_25') }}
                        </span>
                    </div>
                </div>

                <!-- Section 4: Default Values -->
                <div class="section-card">
                    <h2 class="section-title">{{ t('APA102_26') }}</h2>
                    <div class="form-grid form-grid--2">
                        <div class="form-field">
                            <label>{{ t('APA102_27') }} *</label>
                            <input
                                v-model.number="formDefaults.defaultCreditLimit"
                                class="form-input"
                                type="number"
                                @change="onFieldChange"
                                :disabled="screenState === 'SAVING'"
                            />
                            <span v-if="formErrors.defaultCreditLimit" class="error-text">{{ formErrors.defaultCreditLimit }}</span>
                        </div>
                        <div class="form-field">
                            <label>{{ t('APA102_28') }} *</label>
                            <input
                                v-model.number="formDefaults.defaultPaymentDays"
                                class="form-input"
                                type="number"
                                @change="onFieldChange"
                                :disabled="screenState === 'SAVING'"
                            />
                            <span v-if="formErrors.defaultPaymentDays" class="error-text">{{ formErrors.defaultPaymentDays }}</span>
                        </div>
                    </div>
                </div>
            </section>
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
    errorMessage,
    formErrors,
    formStale,
    formBuckets,
    formNotifications,
    formDefaults,
    isBucketReadOnly,
    isDirty,
    loadData,
    save,
    screenState,
    settings,
    showResetConfirm,
    showToast,
    toastMessage,
    toastType,
    t,
    goBack,
    askReset,
    onFieldChange,
    retry,
} from './apa102.vm'

onMounted(() => {
    loadData()
})

function toggleDashboardBadge() {
    formNotifications.value.dashboardBadge = !formNotifications.value.dashboardBadge
    onFieldChange()
}

function toggleEmailOnBreach() {
    formNotifications.value.emailOnBreach = !formNotifications.value.emailOnBreach
    onFieldChange()
}

// Expose
defineExpose({
    screenState,
    canSave,
    isDirty,
    settings,
    formStale,
    formBuckets,
    formNotifications,
    formDefaults,
    formErrors,
    showResetConfirm,
    showToast,
    toastMessage,
    toastType,
    loadData,
    save,
    cancel,
    askReset,
    confirmReset,
    cancelReset,
    goBack,
    onFieldChange,
    retry,
    isBucketReadOnly,
    t,
})
</script>

<style scoped src="./apa102.style.css"></style>