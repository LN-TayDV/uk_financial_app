<script lang="ts" setup>
/**
 * SET 001 — D: Bảo mật
 * Template only — mọi logic/binding nằm ở `./set001.d.vm.ts`.
 */
const vm = getModel('SET001_D');
</script>

<template>
    <app-page-layout :max-width="900" align="center" class="set001d-a-page">
        <app-form-layout class="set001d-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="set001d-error"
            />

            <section v-if="vm.isLoading" class="set001d-state" role="status">
                <p class="set001d-state__text">{{ i18n('SET001D_24') }}</p>
            </section>

            <section v-else-if="vm.isError" class="set001d-state" role="alert">
                <p class="set001d-state__text">{{ i18n('SET001D_23') }}</p>
                <nts-button :text="'SET001D_21'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <!-- MẬT KHẨU -->
                <section class="set001d-section">
                    <h2 class="set001d-section__title">{{ i18n('SET001D_40') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001D_2'" required />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :error="!!vm.errorMessage"
                                :model-value="vm.password.currentPassword"
                                @update:model-value="(v: unknown) => vm.setField('currentPassword', v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001D_6'" required />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 100}"
                                :model-value="vm.password.newPassword"
                                @update:model-value="(v: unknown) => vm.setField('newPassword', v)"
                            />
                            <p class="set001d-hint">{{ i18n('SET001D_28') }}</p>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001D_1'" required />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 100}"
                                :error="vm.passwordMismatch"
                                :model-value="vm.password.confirmPassword"
                                @update:model-value="(v: unknown) => vm.setField('confirmPassword', v)"
                            />
                            <p v-if="vm.weakPassword" class="set001d-field-error" role="alert">
                                {{ i18n('SET001D_28') }}
                            </p>
                            <p v-else-if="vm.passwordMismatch" class="set001d-field-error" role="alert">
                                {{ i18n('SET001D_29') }}
                            </p>
                        </div>
                    </div>
                </section>

                <!-- 2FA -->
                <section class="set001d-section">
                    <h2 class="set001d-section__title">{{ i18n('SET001D_41') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001D_9'" />
                        <div class="uk-app-value-cell">
                            <span class="set001d-readonly">{{ i18n(vm.twoFactorStatusKey) }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001D_10'" />
                        <div class="uk-app-value-cell">
                            <span class="set001d-readonly">{{ vm.twoFactor.method }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001D_11'" />
                        <div class="uk-app-value-cell set001d-inline">
                            <span class="set001d-readonly">{{ vm.twoFactor.phone ?? '—' }}</span>
                            <nts-button :text="'SET001D_17'" @click="() => vm.onChangePhone()" />
                        </div>
                    </div>

                    <template v-if="!vm.twoFactor.enabled">
                        <div class="uk-app-form-row">
                            <nts-form-label />
                            <div class="uk-app-value-cell">
                                <nts-button
                                    :disabled="!vm.canSendOtp || vm.isBusy"
                                    :text="'SET001D_22'"
                                    variant="primary"
                                    @click="() => vm.onSendOtp()"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001D_7'" />
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :constraint="{maxLength: 6}"
                                    :error="vm.otpInvalid && vm.otp.length > 0"
                                    :model-value="vm.otp"
                                    @update:model-value="(v: unknown) => vm.setOtp(v)"
                                />
                                <p v-if="vm.otpInvalid && vm.otp.length > 0" class="set001d-field-error" role="alert">
                                    {{ i18n('SET001D_27') }}
                                </p>
                                <p v-else-if="vm.otpExpired" class="set001d-field-error" role="alert">
                                    {{ i18n('SET001D_26') }}
                                </p>
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label />
                            <div class="uk-app-value-cell">
                                <nts-button
                                    :disabled="!vm.canVerifyOtp || vm.isEnabling2Fa"
                                    :text="'SET001D_36'"
                                    @click="() => vm.onVerifyOtp()"
                                />
                            </div>
                        </div>
                    </template>

                    <div v-else class="uk-app-form-row">
                        <nts-form-label />
                        <div class="uk-app-value-cell">
                            <nts-button
                                :disabled="!vm.canDisable2Fa || vm.isBusy"
                                :text="'SET001D_21'"
                                @click="() => vm.onDisable2Fa()"
                            />
                        </div>
                    </div>
                </section>

                <!-- PHIÊN ĐĂNG NHẬP -->
                <section class="set001d-section">
                    <h2 class="set001d-section__title">{{ i18n('SET001D_38') }}</h2>
                    <p class="set001d-hint">{{ i18n('SET001D_25') }}</p>

                    <div class="uk-app-grid-host">
                        <table class="set001d-sessions app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('SET001D_3') }}</th>
                                    <th scope="col">{{ i18n('SET001D_4') }}</th>
                                    <th scope="col">{{ i18n('SET001D_5') }}</th>
                                    <th scope="col" />
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="session in vm.sessions" :key="session.id">
                                    <td>
                                        <span>{{ session.device }}</span>
                                        <span v-if="session.isCurrent" class="set001d-badge">
                                            {{ i18n('SET001D_18') }}
                                        </span>
                                    </td>
                                    <td>{{ session.ipAddress }}</td>
                                    <td>
                                        {{ vm.formatDate(session.lastActiveAt) }}
                                        {{ vm.formatTime(session.lastActiveAt) }}
                                    </td>
                                    <td>
                                        <nts-button
                                            :disabled="!vm.canRevoke(session.id) || vm.isRevokingSession"
                                            :text="'SET001D_32'"
                                            @click="() => vm.onRevokeSession(session.id)"
                                        />
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- VÙNG NGUY HIỂM -->
                <section class="set001d-section set001d-section--danger">
                    <h2 class="set001d-section__title">{{ i18n('SET001D_39') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label />
                        <div class="uk-app-value-cell">
                            <nts-button
                                :text="'SET001D_20'"
                                variant="danger"
                                @click="() => vm.onDeleteAccount()"
                            />
                        </div>
                    </div>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canChangePassword || vm.isBusy"
                        :text="'SET001D_16'"
                        variant="primary"
                        @click="() => vm.onChangePassword()"
                    />
                    <nts-button
                        :disabled="!vm.isPasswordDirty"
                        :text="'SET001D_14'"
                        @click="() => vm.onCancelPassword()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button
                        :disabled="!vm.canRevokeAll || vm.isRevokingSession"
                        :text="'SET001D_31'"
                        @click="() => vm.onRevokeAllSessions()"
                    />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./set001.d.style.css"></style>