<script lang="ts" setup>
/**
 * SET 002 — A: Cài đặt Hệ thống
 * Template only — mọi logic/binding nằm ở `./set002.a.vm.ts`.
 */
const vm = getModel('SET002_A');
</script>

<template>
    <app-page-layout :max-width="820" align="center" class="set002-a-page">
        <app-form-layout class="set002-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="set002-error"
            />

            <section v-if="vm.isLoading" class="set002-state" role="status">
                <p class="set002-state__text">{{ i18n('SET002A_17') }}</p>
            </section>

            <section v-else-if="vm.isError && !vm.hasErrors" class="set002-state" role="alert">
                <p class="set002-state__text">{{ i18n('SET002A_12') }}</p>
                <nts-button :text="'SET002A_21'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <section class="set002-section">
                    <h2 class="set002-section__title">{{ i18n('SET002A_25') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET002A_6'" required />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 200}"
                                :error="!!vm.errorFor('companyName')"
                                :model-value="vm.form.companyName"
                                required
                                @update:model-value="(v: string) => { vm.form.companyName = v; vm.onFieldChange(); }"
                            />
                            <p v-if="vm.errorFor('companyName')" class="set002-field-error" role="alert">
                                {{ i18n(vm.errorFor('companyName') ?? '') }}
                            </p>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET002A_27'" required />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 13}"
                                :error="!!vm.errorFor('taxId')"
                                :model-value="vm.form.taxId"
                                required
                                @update:model-value="(v: string) => { vm.form.taxId = v; vm.onFieldChange(); }"
                            />
                            <p v-if="vm.errorFor('taxId')" class="set002-field-error" role="alert">
                                {{ i18n(vm.errorFor('taxId') ?? '') }}
                            </p>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET002A_15'" required />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :constraint="{maxLength: 4}"
                                :error="!!vm.errorFor('fiscalYear')"
                                :model-value="vm.form.fiscalYear"
                                required
                                @update:model-value="(v: string) => { vm.form.fiscalYear = v; vm.onFieldChange(); }"
                            />
                            <p v-if="vm.errorFor('fiscalYear')" class="set002-field-error" role="alert">
                                {{ i18n(vm.errorFor('fiscalYear') ?? '') }}
                            </p>
                        </div>
                    </div>
                </section>

                <section class="set002-section">
                    <h2 class="set002-section__title">{{ i18n('SET002A_24') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET002A_2'" />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :model-value="vm.form.baseCurrency"
                                @update:model-value="(v: string) => { vm.form.baseCurrency = v; vm.onFieldChange(); }"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET002A_9'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="String(vm.form.decimalPlaces)"
                                :options="vm.decimalPlacesOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="vm.onDecimalPlacesChange"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'SET002A_8'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="vm.form.dateFormat"
                                :options="vm.dateFormatOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="vm.onDateFormatChange"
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
                        :text="'SET002A_22'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.isDirty || vm.isSaving"
                        :text="'SET002A_3'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support" />
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./set002.a.style.css"></style>