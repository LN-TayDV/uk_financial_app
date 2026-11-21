<script lang="ts" setup>
/**
 * SYS 102 — A: Tham số thuế mô hình
 * Template only — mọi logic/binding nằm ở `./sys102.a.vm.ts`.
 */
const vm = getModel('SYS102_A');
</script>

<template>
    <app-page-layout :max-width="900" align="center" class="sys102-a-page">
        <app-form-layout class="sys102-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="sys102-error"
            />

            <section class="sys102-section">
                <h2 class="sys102-section__title">{{ i18n('SYS102A_7') }}</h2>
                <p class="sys102-section__hint">{{ i18n('SYS102A_23') }}</p>

                <div class="uk-app-grid-host">
                    <table class="sys102-ladder app-fin-table">
                    <thead>
                        <tr>
                            <th scope="col">{{ i18n('SYS102A_8') }}</th>
                            <th scope="col">{{ i18n('SYS102A_9') }}</th>
                            <th scope="col">{{ i18n('SYS102A_10') }}</th>
                            <th scope="col">{{ i18n('SYS102A_12') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="row in vm.ladder" :key="row.year">
                            <td>
                                <nts-number-editor
                                    :decimallength="0"
                                    :error="!!vm.errorFor(`year-${row.year}`)"
                                    :max="2100"
                                    :min="2000"
                                    :model-value="row.year"
                                    :width="100"
                                    @update:model-value="(v: number | string | null) => vm.updateRowYear(row.year, Number(v ?? row.year))"
                                />
                            </td>
                            <td>
                                <nts-number-editor
                                    :decimallength="2"
                                    :error="!!vm.errorFor(`cit-${row.year}`)"
                                    :max="50"
                                    :min="0"
                                    :model-value="row.citPct"
                                    :width="110"
                                    @update:model-value="(v: number | string | null) => vm.updateRowCit(row.year, Number(v ?? 0))"
                                />
                            </td>
                            <td>
                                <nts-checkbox
                                    :model-value="row.current"
                                    disabled
                                    :text="'SYS102A_10'"
                                />
                            </td>
                            <td>
                                <nts-button
                                    :disabled="vm.ladder.length <= 1"
                                    size="small"
                                    :text="'SYS102A_12'"
                                    @click="() => vm.removeYear(row.year)"
                                />
                            </td>
                        </tr>
                    </tbody>
                </table>
                </div>

                <p
                    v-for="(msg, key) in vm.fieldErrors"
                    :key="key"
                    class="sys102-field-error"
                    role="alert"
                >
                    {{ msg }}
                </p>

                <div class="sys102-ladder-actions">
                    <nts-button :text="'SYS102A_11'" @click="() => vm.addYear()" />
                </div>
            </section>

            <section class="sys102-section">
                <h2 class="sys102-section__title">{{ i18n('SYS102A_13') }}</h2>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'SYS102A_14'"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.vatReference.method"
                            :options="vm.vatMethodOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => { vm.vatReference.method = String(v ?? ''); vm.onFieldChange(); }"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'SYS102A_15'"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.vatReference.filingPeriod"
                            :options="vm.vatPeriodOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => { vm.vatReference.filingPeriod = String(v ?? ''); vm.onFieldChange(); }"
                        />
                    </div>
                </div>

                <p class="sys102-section__hint">{{ i18n('SYS102A_16') }}</p>
            </section>

            <section class="sys102-section sys102-section--preview">
                <h2 class="sys102-section__title">{{ i18n('SYS102A_17') }}</h2>
                <p class="sys102-preview">
                    <span class="sys102-preview__label">{{ i18n('SYS102A_18') }}</span>
                    <strong class="sys102-preview__value">
                        {{ vm.afterTaxFactor.toFixed(4) }}
                    </strong>
                </p>
            </section>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SYS102A_5'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.hasChanges"
                        :text="'SYS102A_6'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys102.a.style.css"></style>