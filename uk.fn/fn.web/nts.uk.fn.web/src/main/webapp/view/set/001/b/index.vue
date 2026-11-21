<script lang="ts" setup>
/**
 * SET 001 — B: Hồ sơ người dùng
 * Template only — mọi logic/binding nằm ở `./set001.b.vm.ts`.
 */
const vm = getModel('SET001_B');
</script>

<template>
    <app-page-layout :max-width="820" align="center" class="set001b-a-page">
        <app-form-layout class="set001b-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="set001b-error"
            />

            <section v-if="vm.isLoading" class="set001b-state" role="status">
                <p class="set001b-state__text">{{ i18n('SET001B_14') }}</p>
            </section>

            <section v-else-if="vm.isError" class="set001b-state" role="alert">
                <p class="set001b-state__text">{{ i18n('SET001B_11') }}</p>
                <nts-button :text="'SET001B_21'" @click="() => vm.onRetry()" />
            </section>

            <template v-else-if="vm.profile">
                <section class="set001b-section">
                    <h2 class="set001b-section__title">{{ i18n('SET001B_15') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_12'" required />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 100}"
                                :invalid="!!vm.fullNameError"
                                :model-value="vm.getField('fullName')"
                                required
                                @update:model-value="(v: string) => vm.setField('fullName', v)"
                            />
                            <p v-if="vm.fullNameError" class="set001b-field-error" role="alert">
                                {{ i18n(vm.fullNameError) }}
                            </p>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_10'"/>
                        <div class="uk-app-value-cell">
                            <span class="set001b-readonly">{{ vm.profile.email }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_16'"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 20}"
                                :model-value="vm.getField('phone')"
                                @update:model-value="(v: string) => vm.setField('phone', v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_9'"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :model-value="vm.getField('dateOfBirth')"
                                @update:model-value="(v: string) => vm.setField('dateOfBirth', v)"
                            />
                        </div>
                    </div>
                </section>

                <section class="set001b-section">
                    <h2 class="set001b-section__title">{{ i18n('SET001B_3') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_5'"/>
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 500}"
                                :model-value="vm.getField('address')"
                                @update:model-value="(v: string) => vm.setField('address', v)"
                            />
                        </div>
                    </div>
                </section>

                <section class="set001b-section">
                    <h2 class="set001b-section__title">{{ i18n('SET001B_4') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_13'"/>
                        <div class="uk-app-value-cell">
                            <span class="set001b-readonly">{{ i18n(vm.joinDateLabel) }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_19'"/>
                        <div class="uk-app-value-cell">
                            <span class="set001b-readonly">{{ i18n(vm.statusLabel) }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET001B_6'"/>
                        <div class="uk-app-value-cell set001b-avatar">
                            <img
                                v-if="vm.profile.avatarUrl"
                                :src="vm.profile.avatarUrl"
                                alt=""
                                class="set001b-avatar__img"
                            />
                            <nts-button
                                :disabled="vm.isUploading"
                                :text="'SET001B_8'"
                                @click="() => vm.changeAvatar()"
                            />
                            <nts-button
                                :disabled="!vm.profile.avatarUrl || vm.isUploading"
                                :text="'SET001B_17'"
                                @click="() => vm.removeAvatar()"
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
                        :disabled="!vm.canSave"
                        :text="'SET001B_18'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.canCancel"
                        :text="'SET001B_7'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support" />
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./set001.b.style.css"></style>