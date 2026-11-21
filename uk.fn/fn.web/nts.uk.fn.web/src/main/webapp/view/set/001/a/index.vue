<script lang="ts" setup>
/**
 * SET 001 — A: Cài đặt Người dùng
 * Template only — mọi logic/binding nằm ở `./set001.a.vm.ts`.
 */
const vm = getModel('SET001_A');
</script>

<template>
    <app-page-layout :max-width="900" align="center" class="set001-a-page">
        <app-form-layout class="set001-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="set001-error"
            />

            <section v-if="vm.isLoading" class="set001-state" role="status">
                <p class="set001-state__text">{{ i18n('SET001A_22') }}</p>
            </section>

            <section v-else-if="vm.isError && !vm.hasErrors" class="set001-state" role="alert">
                <p class="set001-state__text">{{ i18n('SET001A_15') }}</p>
                <nts-button :text="'SET001A_31'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <nav class="set001-tabs" role="tablist">
                    <button
                        v-for="tab in vm.tabs"
                        :key="tab.id"
                        :aria-selected="vm.isTabActive(tab.id)"
                        :class="{'set001-tab--active': vm.isTabActive(tab.id)}"
                        class="set001-tab"
                        role="tab"
                        type="button"
                        @click="() => vm.setTab(tab.id)"
                    >
                        {{ tab.labelKey }}
                    </button>
                </nav>

                <section class="set001-panel">
                    <h2 class="set001-panel__title">{{ i18n(vm.activeTabTitle) }}</h2>

                    <!-- TAB: HỒ SƠ -->
                    <template v-if="vm.activeTab === 'profile'">
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_23'" required />
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :constraint="{maxLength: 200}"
                                    :error="!!vm.errorFor('name')"
                                    :model-value="vm.profile.name"
                                    required
                                    @update:model-value="(v: string) => { vm.profile.name = v; vm.onFieldChange(); }"
                                />
                                <p v-if="vm.errorFor('name')" class="set001-field-error" role="alert">
                                    {{ i18n(vm.errorFor('name') ?? '') }}
                                </p>
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_12'" required />
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :constraint="{maxLength: 200}"
                                    :error="!!vm.errorFor('email')"
                                    :model-value="vm.profile.email"
                                    required
                                    @update:model-value="(v: string) => { vm.profile.email = v; vm.onFieldChange(); }"
                                />
                                <p v-if="vm.errorFor('email')" class="set001-field-error" role="alert">
                                    {{ i18n(vm.errorFor('email') ?? '') }}
                                </p>
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_27'"/>
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :constraint="{maxLength: 20}"
                                    :model-value="vm.profile.phone"
                                    @update:model-value="(v: string) => { vm.profile.phone = v; vm.onFieldChange(); }"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_9'"/>
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :constraint="{maxLength: 200}"
                                    :model-value="vm.profile.department"
                                    @update:model-value="(v: string) => { vm.profile.department = v; vm.onFieldChange(); }"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_33'"/>
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :constraint="{maxLength: 200}"
                                    :model-value="vm.profile.role"
                                    @update:model-value="(v: string) => { vm.profile.role = v; vm.onFieldChange(); }"
                                />
                            </div>
                        </div>
                    </template>

                    <!-- TAB: TÙY CHỈNH -->
                    <template v-else-if="vm.activeTab === 'preferences'">
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_19'" />
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    :model-value="vm.preferences.language"
                                    :options="vm.languageOptions"
                                    options-text="text"
                                    options-value="value"
                                    @update:model-value="vm.onLanguageChange"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_40'"/>
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    :model-value="vm.preferences.theme"
                                    :options="vm.themeOptions"
                                    options-text="text"
                                    options-value="value"
                                    @update:model-value="vm.onThemeChange"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_41'"/>
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    :model-value="vm.preferences.timezone"
                                    :options="vm.timezoneOptions"
                                    options-text="text"
                                    options-value="value"
                                    @update:model-value="vm.onTimezoneChange"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_7'"/>
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    :model-value="vm.preferences.dateFormat"
                                    :options="vm.dateFormatOptions"
                                    options-text="text"
                                    options-value="value"
                                    @update:model-value="vm.onDateFormatChange"
                                />
                            </div>
                        </div>
                    </template>

                    <!-- TAB: THÔNG BÁO -->
                    <template v-else-if="vm.activeTab === 'notifications'">
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_13'"/>
                            <div class="uk-app-value-cell">
                                <nts-checkbox
                                    :model-value="vm.notifications.emailAlerts"
                                    :text="'SET001A_13'"
                                    @update:model-value="(v: unknown) => vm.onToggleNotification('emailAlerts', v)"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_30'"/>
                            <div class="uk-app-value-cell">
                                <nts-checkbox
                                    :model-value="vm.notifications.pushAlerts"
                                    :text="'SET001A_30'"
                                    @update:model-value="(v: unknown) => vm.onToggleNotification('pushAlerts', v)"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_38'"/>
                            <div class="uk-app-value-cell">
                                <nts-checkbox
                                    :model-value="vm.notifications.smsEnabled"
                                    :text="'SET001A_38'"
                                    @update:model-value="(v: unknown) => vm.onToggleNotification('smsEnabled', v)"
                                />
                            </div>
                        </div>
                    </template>

                    <!-- TAB: BẢO MẬT -->
                    <template v-else-if="vm.activeTab === 'security'">
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_43'"/>
                            <div class="uk-app-value-cell">
                                <nts-checkbox
                                    :model-value="vm.security.twoFactorEnabled"
                                    :text="'SET001A_43'"
                                    @update:model-value="(v: unknown) => vm.onToggleSecurity('twoFactorEnabled', v)"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_37'"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor
                                    :model-value="vm.security.sessionTimeout"
                                    @update:model-value="(v: unknown) => { vm.security.sessionTimeout = Number(v); vm.onFieldChange(); }"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_26'"/>
                            <div class="uk-app-value-cell">
                                <nts-number-editor
                                    :model-value="vm.security.passwordExpiry"
                                    @update:model-value="(v: unknown) => { vm.security.passwordExpiry = Number(v); vm.onFieldChange(); }"
                                />
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'SET001A_5'"/>
                            <div class="uk-app-value-cell">
                                <nts-button :text="'SET001A_5'" @click="() => vm.onChangePassword()" />
                            </div>
                        </div>
                    </template>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SET001A_34'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.canCancel"
                        :text="'SET001A_2'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button :text="'SET001A_11'" @click="() => vm.onEditProfile()" />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./set001.a.style.css"></style>