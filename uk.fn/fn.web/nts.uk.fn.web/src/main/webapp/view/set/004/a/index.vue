<script lang="ts" setup>
/**
 * SET 004 — A: Cài đặt Bảo mật
 * Template only — mọi logic/binding nằm ở `./set004.a.vm.ts`.
 */
const vm = getModel('SET004_A');
</script>

<template>
    <app-page-layout :max-width="820" align="center" class="set004-a-page">
        <app-form-layout class="set004-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="set004-error"
            />

            <section v-if="vm.isLoading" class="set004-state" role="status">
                <p class="set004-state__text">{{ i18n('SET004A_14') }}</p>
            </section>

            <section v-else-if="vm.isError && !vm.hasErrors" class="set004-state" role="alert">
                <p class="set004-state__text">{{ i18n('SET004A_9') }}</p>
                <nts-button :text="'SET004A_20'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <section class="set004-section">
                    <h2 class="set004-section__title">{{ i18n('SET004A_1') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET004A_1'"/>
                        <div class="uk-app-value-cell">
                            <nts-checkbox
                                :model-value="vm.form.twoFactorEnabled"
                                :text="'SET004A_1'"
                                @update:model-value="(v: unknown) => vm.onToggle('twoFactorEnabled', v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET004A_15'"/>
                        <div class="uk-app-value-cell">
                            <nts-checkbox
                                :model-value="vm.form.activityLogging"
                                :text="'SET004A_15'"
                                @update:model-value="(v: unknown) => vm.onToggle('activityLogging', v)"
                            />
                        </div>
                    </div>
                </section>

                <section class="set004-section">
                    <h2 class="set004-section__title">{{ i18n('SET004A_23') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET004A_23'" required />
                        <div class="uk-app-value-cell">
                            <nts-number-editor
                                :error="!!vm.errorFor('sessionTimeout')"
                                :model-value="vm.form.sessionTimeout"
                                required
                                @update:model-value="(v: unknown) => { vm.form.sessionTimeout = Number(v); vm.onFieldChange(); }"
                            />
                            <p v-if="vm.errorFor('sessionTimeout')" class="set004-field-error" role="alert">
                                {{ i18n(vm.errorFor('sessionTimeout') ?? '') }}
                            </p>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET004A_17'" required />
                        <div class="uk-app-value-cell">
                            <nts-number-editor
                                :error="!!vm.errorFor('passwordExpiry')"
                                :model-value="vm.form.passwordExpiry"
                                required
                                @update:model-value="(v: unknown) => { vm.form.passwordExpiry = Number(v); vm.onFieldChange(); }"
                            />
                            <p v-if="vm.errorFor('passwordExpiry')" class="set004-field-error" role="alert">
                                {{ i18n(vm.errorFor('passwordExpiry') ?? '') }}
                            </p>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET004A_13'"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :error="!!vm.errorFor('ipWhitelist')"
                                :model-value="vm.form.ipWhitelist"
                                @update:model-value="(v: string) => { vm.form.ipWhitelist = v; vm.onFieldChange(); }"
                            />
                            <p class="set004-hint">
                                {{ vm.ipCount }}
                            </p>
                            <p v-if="vm.errorFor('ipWhitelist')" class="set004-field-error" role="alert">
                                {{ i18n(vm.errorFor('ipWhitelist') ?? '') }}
                            </p>
                        </div>
                    </div>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SET004A_21'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.isDirty || vm.isSaving"
                        :text="'SET004A_3'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support" />
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./set004.a.style.css"></style>