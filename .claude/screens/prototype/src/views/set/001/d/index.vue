<template>
    <screen-template :title="t('screenName')" screen-id="SET001D">
        <!-- We don't use the actions slot for this screen -->

        <!-- Main content -->
        <div class="set001d">
            <!-- Show loading skeleton if state is LOADING -->
            <div v-if="isLoading" class="loading-skeleton">
                <div class="skeleton-section">
                    <div class="skeleton-line" style="width: 80%;"></div>
                    <div class="skeleton-line" style="width: 60%;"></div>
                    <div class="skeleton-line" style="width: 40%;"></div>
                </div>
                <div class="skeleton-section">
                    <div class="skeleton-line" style="width: 100%;"></div>
                    <div class="skeleton-line" style="width: 80%;"></div>
                    <div class="skeleton-line" style="width: 60%;"></div>
                </div>
                <div class="skeleton-section">
                    <div class="skeleton-line" style="width: 100%;"></div>
                    <div class="skeleton-line" style="width: 80%;"></div>
                </div>
            </div>

            <!-- Show error if state is ERROR -->
            <div v-else-if="hasError" class="error-state">
                <div class="error-message">{{ errorMessage || t('messages.error') }}</div>
                <button v-if="!isLoading" class="btn btn--outline" @click="onRetryClick">
                    {{ t('messages.cancel') }}
                </button>
            </div>

            <!-- Show success message if applicable -->
            <div v-else-if="successMessage" class="success-message">
                {{ successMessage }}
            </div>

            <!-- Main form content -->
            <div v-else class="form-content">
                <!-- Security Tab Title (Z-CMD) -->
                <header class="security-header">
                    <h2 class="security-title">{{ t('screenName') }}</h2>
                </header>

                <!-- Sections (Z-WORK) -->
                <div class="sections-container">
                    <!-- Password Section -->
                    <section class="section password-section">
                        <h3 class="section-title">{{ t('sections.password') }}</h3>
                        <div class="form-group">
                            <label class="form-label" for="current-password">
                                {{ t('fields.currentPassword') }}
                            </label>
                            <input
                                id="current-password"
                                v-model="password.currentPassword"
                                :class="{ 'is-invalid': currentPasswordWrong }"
                                :disabled="isChangingPassword || isDisabling2Fa || isRevokingSession"
                                class="form-input"
                                placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;"
                                type="password"
                                @input="onCurrentPasswordChange"
                            >
                            <div v-if="currentPasswordWrong" class="invalid-feedback">
                                {{ t('messages.wrongCurrentPwd') }}
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="new-password">
                                {{ t('fields.newPassword') }}
                            </label>
                            <input
                                id="new-password"
                                v-model="password.newPassword"
                                :class="{ 'is-invalid': weakPassword || passwordReused }"
                                :disabled="isChangingPassword || isDisabling2Fa || isRevokingSession"
                                class="form-input"
                                placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;"
                                type="password"
                                @input="onNewPasswordChange"
                            >
                            <div v-if="weakPassword" class="invalid-feedback">
                                {{ t('messages.passwordHint') }}
                            </div>
                            <div v-if="passwordReused" class="invalid-feedback">
                                {{ t('messages.passwordReused') }}
                            </div>
                        </div>

                        <div class="form-group">
                            <label class="form-label" for="confirm-password">
                                {{ t('fields.confirmPassword') }}
                            </label>
                            <input
                                id="confirm-password"
                                v-model="password.confirmPassword"
                                :class="{ 'is-invalid': passwordMismatch }"
                                :disabled="isChangingPassword || isDisabling2Fa || isRevokingSession"
                                class="form-input"
                                placeholder="&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;&#8226;"
                                type="password"
                                @input="onConfirmPasswordChange"
                            >
                            <div v-if="passwordMismatch" class="invalid-feedback">
                                Mật khẩu mới không khớp
                            </div>
                        </div>

                        <div class="form-actions">
                            <button
                                v-if="isChangingPassword"
                                class="btn btn--loading"
                                disabled
                            >
                                Đang đổi...
                            </button>
                            <button
                                v-else
                                :disabled="!canChangePassword || isLoading || isChangingPassword || isDisabling2Fa || isRevokingSession"
                                class="btn btn--primary"
                                @click="onChangePasswordClick"
                            >
                                {{ t('messages.changePassword') }}
                            </button>
                        </div>
                    </section>

                    <!-- Two-Factor Section -->
                    <section class="section twofactor-section">
                        <h3 class="section-title">{{ t('sections.twoFactorAuth') }}</h3>
                        <div class="form-group">
                            <div class="form-check">
                                <input
                                    v-model="twoFactor.enabled"
                                    :disabled="isLoading || isEnabling2Fa || isDisabling2Fa || isRevokingSession"
                                    class="form-check-input"
                                    type="checkbox"
                                    @change="onTwoFactorToggle"
                                >
                                <label class="form-check-label">
                                    {{ t('fields.twoFactor') }}
                                </label>
                            </div>
                        </div>

                        <div v-if="twoFactor.enabled" class="twofactor-details">
                            <div class="form-group">
                                <label class="form-label">
                                    {{ t('fields.twoFactor') }}:
                                    <span class="status-badge">
                    {{
                                            twoFactor.enabled
                                                ? t('messages.2FAEnabled') + ' — ' + twoFactor.method
                                                : t('messages.2FADisabled')
                                        }}
                </span>
                                </label>
                            </div>

                            <div class="form-group">
                                <label class="form-label" for="twofactor-phone">
                                    {{ twoFactor.method }}:
                                </label>
                                <div class="input-group">
                                    <span class="input-group-text">{{ twoFactor.phone ? twoFactor.phone : '—' }}</span>
                                </div>
                            </div>

                            <div class="form-group">
                                <label class="form-label" for="otp-input">
                                    Mã xác thực
                                </label>
                                <input
                                    id="otp-input"
                                    v-model="otp"
                                    :class="{ 'is-invalid': otpInvalid || otpExpired }"
                                    :disabled="!isEnabling2Fa || isLoading"
                                    class="form-input otp-input"
                                    maxlength="6"
                                    placeholder="_ _ _ _ _ _"
                                    type="text"
                                    @input="onOtpInput"
                                >
                                <div v-if="otpInvalid" class="invalid-feedback">
                                    {{ t('messages.otpInvalid') }}
                                </div>
                                <div v-if="otpExpired" class="invalid-feedback">
                                    {{ t('messages.otpExpired') }}
                                </div>
                            </div>

                            <div class="form-actions">
                                <button
                                    v-if="isEnabling2Fa"
                                    class="btn btn--loading"
                                    disabled
                                >
                                    Đang gửi...
                                </button>
                                <button
                                    v-else
                                    :disabled="!canSendOtp || isLoading || isEnabling2Fa"
                                    class="btn btn--action"
                                    @click="onSendOtpClick"
                                >
                                    {{ t('messages.enable2FA') }}
                                </button>
                                <button
                                    v-if="isEnabling2Fa"
                                    :disabled="!canVerifyOtp || isLoading || isEnabling2Fa"
                                    class="btn btn--primary"
                                    @click="onVerifyOtpClick"
                                >
                                    {{ t('messages.verifyOtp') }}
                                </button>
                            </div>

                            <div class="form-actions mt-3">
                                <button
                                    :disabled="!canDisable2Fa || isLoading || isDisabling2Fa"
                                    class="btn btn--danger"
                                    @click="onDisable2FaClick"
                                >
                                    {{ t('messages.disable2FA') }}
                                </button>
                                <!-- Button for changing phone number - not implemented in this prototype -->
                                <button
                                    :disabled="true"
                                    class="btn btn--outline"
                                    @click="onChangePhoneClick"
                                >
                                    {{ t('messages.changePhone') }}
                                </button>
                            </div>
                        </div>
                    </section>

                    <!-- Sessions Section -->
                    <section class="section sessions-section">
                        <h3 class="section-title">{{ t('sections.activeSessions') }}</h3>
                        <div v-if="sessions.length === 0" class="empty-state">
                            <p>Chưa có phiên đăng nhập nào</p>
                        </div>
                        <div v-else class="sessions-table">
                            <table class="table">
                                <thead>
                                <tr>
                                    <th>{{ t('fields.device') }}</th>
                                    <th>{{ t('fields.browser') }}</th>
                                    <th>{{ t('fields.ip') }}</th>
                                    <th>{{ t('fields.lastActive') }}</th>
                                    <th class="text-end"></th>
                                </tr>
                                </thead>
                                <tbody>
                                <tr
                                    v-for="session in sessions"
                                    :key="session.id"
                                    class="session-row"
                                >
                                    <td>{{ session.device }}</td>
                                    <td>{{ session.browser }}</td>
                                    <td>{{ session.ipAddress }}</td>
                                    <td>
                                            <span :class="{ 'current': session.isCurrent }"
                                                  class="session-badge"
                                            >
                                                {{
                                                    session.isCurrent ? t('messages.currentSession') : formatTime(session.lastActiveAt)
                                                }}
                                            </span>
                                        <span class="session-date">
                                                {{ formatDate(session.lastActiveAt) }}
                                            </span>
                                    </td>
                                    <td class="text-end">
                                        <button
                                            v-if="!session.isCurrent"
                                            :disabled="isLoading || isRevokingSession"
                                            class="btn btn--sm btn--outline"
                                            @click="onRevokeSessionClick(session.id)"
                                        >
                                            {{ t('messages.revokeSession') }}
                                        </button>
                                        <button
                                            v-if="session.isCurrent"
                                            class="btn btn--sm btn--outline"
                                            disabled
                                        >
                                            Không thể thu hồi phiên hiện tại
                                        </button>
                                    </td>
                                </tr>
                                </tbody>
                            </table>
                            <div class="table-actions mt-3">
                                <button
                                    :disabled="sessions.length <= 1 || isLoading || isRevokingSession"
                                    class="btn btn--danger"
                                    @click="onRevokeAllSessionsClick"
                                >
                                    {{ t('messages.revokeAll') }}
                                </button>
                            </div>
                        </div>
                    </section>

                    <!-- Danger Zone Section (i18n-only) -->
                    <section class="section dangerzone-section">
                        <h3 class="section-title">{{ t('sections.dangerZone') }}</h3>
                        <div class="form-group">
                            <button
                                :disabled="isLoading"
                                class="btn btn--danger"
                                @click="onDeleteAccountClick"
                            >
                                {{ t('messages.deleteAccount') }}
                            </button>
                        </div>
                    </section>
                </div>
            </div>
        </div>
    </screen-template>
</template>

<script lang="ts" setup>
import ScreenTemplate from '@/views/screens/ScreenTemplate.vue'
import {
    canChangePassword,
    canDisable2Fa,
    canSendOtp,
    canVerifyOtp,
    currentPasswordWrong,
    errorMessage,
    formatDate,
    formatTime,
    hasError,
    initialize,
    isChangingPassword,
    isDisabling2Fa,
    isEnabling2Fa,
    isLoaded,
    isLoading,
    isPasswordChanged,
    isPasswordDirty,
    isRevokingSession,
    loadingSecurity,
    loadingSessions,
    onChangePasswordClick,
    onChangePhoneClick,
    onConfirmPasswordChange,
    onCurrentPasswordChange,
    onDeleteAccountClick,
    onDisable2FaClick,
    onNewPasswordChange,
    onOtpInput,
    onRetryClick,
    onRevokeAllSessionsClick,
    onRevokeSessionClick,
    onSendOtpClick,
    onTwoFactorToggle,
    onVerifyOtpClick,
    otp,
    otpExpired,
    otpInvalid,
    password,
    passwordMismatch,
    passwordReused,
    sessions,
    state,
    successMessage,
    t,
    twoFactor,
    weakPassword
} from './set001d.vm'

// Use all imported items from './set001d.vm' to avoid "unused variable" warnings
if (false) {
    console.log(
        state,
        password,
        twoFactor,
        otp,
        sessions,
        errorMessage,
        successMessage,
        loadingSecurity,
        loadingSessions,
        isLoading,
        isLoaded,
        isPasswordDirty,
        isChangingPassword,
        isPasswordChanged,
        isEnabling2Fa,
        isDisabling2Fa,
        isRevokingSession,
        hasError,
        passwordMismatch,
        weakPassword,
        passwordReused,
        currentPasswordWrong,
        otpInvalid,
        otpExpired,
        canChangePassword,
        canSendOtp,
        canVerifyOtp,
        canDisable2Fa,
        initialize,
        onCurrentPasswordChange,
        onNewPasswordChange,
        onConfirmPasswordChange,
        onChangePasswordClick,
        onTwoFactorToggle,
        onSendOtpClick,
        onOtpInput,
        onVerifyOtpClick,
        onDisable2FaClick,
        onRevokeSessionClick,
        onRevokeAllSessionsClick,
        onDeleteAccountClick,
        onChangePhoneClick,
        onRetryClick,
        formatDate,
        formatTime
    )
}

// Initialize on mount
initialize()
</script>

<style scoped src="./set001d.style.css"></style>
