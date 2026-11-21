<script lang="ts" setup>
/**
 * SYS 101 — A: Cấu hình doanh nghiệp
 * Template only — mọi logic/binding nằm ở `./sys101.a.vm.ts`.
 */
const vm = getModel('SYS101_A');
</script>

<template>
    <app-page-layout :max-width="760" align="center" class="sys101-a-page">
        <app-form-layout class="sys101-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="sys101-error"
            />

            <div class="uk-app-form-row">
                <nts-form-label required text="SYS101A_11"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor
                        :constraint="{maxLength: 200}"
                        :error="!!vm.errors.name"
                        :model-value="vm.form.name"
                        required
                        @update:model-value="(v: string) => { vm.form.name = v; vm.onFieldChange(); }"
                    />
                </div>
            </div>

            <div class="uk-app-form-row">
                <nts-form-label required text="SYS101A_12"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor
                        :constraint="{maxLength: 13}"
                        :error="!!vm.errors.taxId"
                        :model-value="vm.form.taxId"
                        required
                        @update:model-value="(v: string) => { vm.form.taxId = v; vm.onFieldChange(); }"
                    />
                </div>
            </div>

            <div class="uk-app-form-row">
                <nts-form-label text="SYS101A_13"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor
                        :model-value="vm.form.address"
                        @update:model-value="(v: string) => { vm.form.address = v; vm.onFieldChange(); }"
                    />
                </div>
            </div>

            <div class="uk-app-form-row">
                <nts-form-label text="SYS101A_17"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor
                        :constraint="{maxLength: 5}"
                        :error="!!vm.errors.industryCode"
                        :model-value="vm.form.industryCode"
                        @update:model-value="(v: string) => { vm.form.industryCode = v; vm.onFieldChange(); }"
                    />
                </div>
            </div>

            <div class="uk-app-form-row">
                <nts-form-label text="SYS101A_18"/>
                <div class="uk-app-value-cell">
                    <nts-text-editor
                        :model-value="vm.form.industryLabel"
                        @update:model-value="(v: string) => { vm.form.industryLabel = v; vm.onFieldChange(); }"
                    />
                </div>
            </div>

            <div class="uk-app-form-row">
                <nts-form-label text="SYS101A_14"/>
                <div class="uk-app-value-cell">
                    <nts-combo-box
                        :model-value="vm.form.entityType"
                        :options="vm.entityTypeOptions"
                        options-text="text"
                        options-value="value"
                        @update:model-value="(v: string | number | boolean | null) => { vm.form.entityType = String(v ?? ''); vm.onFieldChange(); }"
                    />
                </div>
            </div>

            <div class="uk-app-form-row">
                <nts-form-label required text="SYS101A_15"/>
                <div class="uk-app-value-cell">
                    <nts-combo-box
                        :model-value="vm.form.bctcCircular"
                        :options="vm.circularOptions"
                        options-text="text"
                        options-value="value"
                        @update:model-value="(v: string | number | boolean | null) => vm.onCircularChange(v)"
                    />
                </div>
            </div>

            <div class="uk-app-form-row">
                <nts-form-label required text="SYS101A_16"/>
                <div class="uk-app-value-cell">
                    <nts-number-editor
                        :decimallength="0"
                        :error="!!vm.errors.fiscalYearStartMonth"
                        :max="12"
                        :min="1"
                        :model-value="vm.form.fiscalYearStartMonth"
                        :width="100"
                        @update:model-value="(v: number | string | null) => { vm.form.fiscalYearStartMonth = Number(v ?? 1); vm.onFieldChange(); }"
                    />
                </div>
            </div>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        text="SYS101A_5"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.hasChanges"
                        text="SYS101A_6"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys101.a.style.css"></style>