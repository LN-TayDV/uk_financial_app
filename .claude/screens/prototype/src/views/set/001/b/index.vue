<template>
    <screen-template :title="t('screenName')" screen-id="SET001B">
        <div class="set001b">

            <!-- Z-CMD: Title + Save / Cancel -->
            <div class="cmd-bar">
                <span class="cmd-bar__title">{{ t('screenName') }} (Profile)</span>
                <div class="cmd-bar__actions">
                    <button
                        :disabled="!canSave || !isDirty"
                        class="btn btn--primary"
                        @click="save"
                    >
                        {{ screenState === 'SAVING' ? t('messages.loading') : t('messages.save') }}
                    </button>
                    <button
                        :disabled="!isDirty"
                        class="btn btn--outline"
                        @click="cancel"
                    >{{ t('messages.cancel') }}
                    </button>
                </div>
            </div>

            <!-- Loading -->
            <div v-if="screenState === 'LOADING'" class="state-loading">
                {{ t('messages.loading') }}
            </div>

            <!-- Error -->
            <div v-else-if="screenState === 'ERROR'" class="state-error">
                <p>{{ errorMessage }}</p>
                <button class="btn btn--primary" @click="retry">{{ t('messages.error') }}</button>
            </div>

            <!-- Uploading -->
            <div v-else-if="screenState === 'UPLOADING'" class="state-loading">
                {{ t('messages.loading') }}
            </div>

            <!-- Main form -->
            <div v-else-if="profile" class="set001b__form">

                <!-- Avatar section -->
                <div class="card form-section">
                    <h3 class="section-header">▸ {{ t('fields.avatar') }}</h3>
                    <div class="avatar-row">
                        <div class="avatar-display">
                            <img
                                v-if="profile.avatarUrl"
                                :alt="profile.fullName"
                                :src="profile.avatarUrl"
                                class="avatar-img"
                            />
                            <div v-else class="avatar-placeholder">
                                {{ profile.fullName.substring(0, 1) }}
                            </div>
                        </div>
                        <div class="avatar-actions">
                            <button class="btn btn--outline" @click="changeAvatar">
                                {{ t('messages.changeAvatar') }}
                            </button>
                            <button
                                v-if="profile.avatarUrl"
                                class="btn btn--outline"
                                @click="removeAvatar"
                            >{{ t('messages.removeAvatar') }}
                            </button>
                        </div>
                    </div>
                </div>

                <!-- Personal info section -->
                <div class="card form-section">
                    <h3 class="section-header">▸ {{ t('sections.personalInfo') }}</h3>
                    <div class="form-row">
                        <label class="form-label">{{ t('fields.fullName') }} *</label>
                        <input
                            :class="{ 'form-input--error': fullNameError }"
                            :value="getField('fullName') || ''"
                            class="form-input"
                            type="text"
                            @input="setField('fullName', ($event.target as HTMLInputElement).value)"
                        />
                        <span v-if="fullNameError" class="form-error">{{ fullNameError }}</span>
                    </div>
                    <div class="form-row">
                        <label class="form-label">{{ t('fields.phone') }}</label>
                        <div class="phone-input-wrap">
                            <input
                                :value="getField('phone') || ''"
                                class="form-input"
                                type="tel"
                                @input="setField('phone', ($event.target as HTMLInputElement).value)"
                            />
                            <span v-if="profile.phoneVerified" class="badge badge--verified">✓</span>
                        </div>
                    </div>
                    <div class="form-row">
                        <label class="form-label">{{ t('fields.dateOfBirth') }}</label>
                        <input
                            :value="getField('dateOfBirth') || ''"
                            class="form-input"
                            type="date"
                            @input="setField('dateOfBirth', ($event.target as HTMLInputElement).value)"
                        />
                    </div>
                </div>

                <!-- Address section -->
                <div class="card form-section">
                    <h3 class="section-header">▸ {{ t('sections.address') }}</h3>
                    <div class="form-row">
                        <label class="form-label">{{ t('fields.address') }}</label>
                        <textarea
                            :value="getField('address') || ''"
                            class="form-input form-input--area"
                            rows="2"
                            @input="setField('address', ($event.target as HTMLTextAreaElement).value)"
                        ></textarea>
                    </div>
                </div>

                <!-- Account info (read-only) -->
                <div class="card form-section">
                    <h3 class="section-header">▸ {{ t('sections.accountInfo') }}</h3>
                    <div class="info-row">
                        <span class="info-label">{{ t('fields.email') }}</span>
                        <span class="info-value">
                            {{ profile.email }}
                            <span v-if="profile.emailVerified" class="badge badge--verified">✓</span>
                            <span v-else class="badge badge--unverified">!</span>
                        </span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">{{ t('fields.joinDate') }}</span>
                        <span class="info-value">{{ formatDate(profile.createdAt) }}</span>
                    </div>
                    <div class="info-row">
                        <span class="info-label">{{ t('fields.status') }}</span>
                        <span class="info-value">
                            <span :class="'badge badge--status-' + profile.status.toLowerCase()">
                                {{ t('ENUM.USER_STATUS.' + profile.status) }}
                            </span>
                        </span>
                    </div>
                </div>

                <!-- Saved indicator -->
                <div v-if="savedIndicator" class="toast toast--success">
                    ✓ {{ t('messages.success') }}
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import {onMounted} from 'vue'
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    cancel,
    canSave,
    changeAvatar,
    errorMessage,
    formatDate,
    fullNameError,
    getField,
    isDirty,
    loadData,
    profile,
    removeAvatar,
    retry,
    save,
    savedIndicator,
    screenState,
    setField,
    t
} from './set001b.vm'

onMounted(() => {
    loadData()
})
</script>

<style scoped src="./set001b.style.css"></style>
