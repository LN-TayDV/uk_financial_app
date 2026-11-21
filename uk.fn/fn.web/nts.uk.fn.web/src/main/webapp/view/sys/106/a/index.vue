<script lang="ts" setup>
/**
 * SYS 106 — A: Chính sách hiển thị
 * Template only — mọi logic/binding nằm ở `./sys106.a.vm.ts`.
 */
const vm = getModel('SYS106_A');
</script>

<template>
    <app-page-layout :max-width="760" align="center" class="sys106-a-page">
        <app-form-layout class="sys106-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="sys106-error"
            />

            <section class="sys106-section">
                <h2 class="sys106-section__title">{{ i18n('SYS106A_7') }}</h2>

                <div class="uk-app-form-row">
                    <nts-form-label required :text="'SYS106A_8'"/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor
                            :constraint="{maxLength: 10}"
                            :error="!!vm.errorFor('locale')"
                            :model-value="vm.form.locale"
                            required
                            @update:model-value="(v: string) => { vm.form.locale = v; vm.onFieldChange(); }"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'SYS106A_9'"/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor
                            :model-value="vm.form.language"
                            disabled
                            @update:model-value="(v: string) => { vm.form.language = v; }"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'SYS106A_10'"/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor
                            :model-value="vm.form.dateFormat"
                            disabled
                        />
                    </div>
                </div>
            </section>

            <section class="sys106-section">
                <h2 class="sys106-section__title">{{ i18n('SYS106A_11') }}</h2>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'SYS106A_13'"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.thousandsSeparator"
                            :options="vm.thousandsOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onThousandsChange(String(v ?? '.'))"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'SYS106A_14'"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.decimalSeparator"
                            :options="vm.decimalOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onDecimalChange(String(v ?? ','))"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'SYS106A_15'"/>
                    <div class="uk-app-value-cell">
                        <nts-checkbox
                            :model-value="vm.showDecimal"
                            :text="'SYS106A_15'"
                            @update:model-value="(v: unknown) => vm.onShowDecimalChange(v === true)"
                        />
                    </div>
                </div>

                <p v-if="vm.errorFor('separators')" class="sys106-field-error" role="alert">
                    {{ i18n(vm.errorFor('separators') ?? '') }}
                </p>
                <p v-if="vm.errorFor('numberFormat')" class="sys106-field-error" role="alert">
                    {{ i18n(vm.errorFor('numberFormat') ?? '') }}
                </p>
            </section>

            <section class="sys106-section">
                <h2 class="sys106-section__title">{{ i18n('SYS106A_16') }}</h2>

                <div class="uk-app-form-row">
                    <nts-form-label required :text="'SYS106A_17'"/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor
                            :constraint="{maxLength: 6}"
                            :error="!!vm.errorFor('currencySymbol')"
                            :model-value="vm.form.currencySymbol"
                            required
                            @update:model-value="(v: string) => { vm.form.currencySymbol = v; vm.onFieldChange(); }"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label required :text="'SYS106A_18'"/>
                    <div class="uk-app-value-cell">
                        <nts-text-editor
                            :constraint="{maxLength: 3}"
                            :error="!!vm.errorFor('currencyCode')"
                            :model-value="vm.form.currencyCode"
                            required
                            @update:model-value="(v: string) => { vm.form.currencyCode = v; vm.onFieldChange(); }"
                        />
                    </div>
                </div>
            </section>

            <section class="sys106-section">
                <h2 class="sys106-section__title">{{ i18n('SYS106A_19') }}</h2>
                <dl class="sys106-preview">
                    <dt class="sys106-preview__label">{{ i18n('SYS106A_20') }}</dt>
                    <dd class="sys106-preview__value">{{ vm.previewNumber }}</dd>

                    <dt class="sys106-preview__label">{{ i18n('SYS106A_21') }}</dt>
                    <dd class="sys106-preview__value">{{ vm.previewDate }}</dd>

                    <dt class="sys106-preview__label">{{ i18n('SYS106A_22') }}</dt>
                    <dd class="sys106-preview__value">{{ vm.previewCurrency }}</dd>
                </dl>
            </section>

            <p class="sys106-hint">{{ i18n('SYS106A_29') }}</p>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SYS106A_5'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.hasChanges"
                        :text="'SYS106A_6'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys106.a.style.css"></style>