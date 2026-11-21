<script lang="ts" setup>
/**
 * SYS 105 — A: Kỳ phân tích
 * Template only — mọi logic/binding nằm ở `./sys105.a.vm.ts`.
 */
const vm = getModel('SYS105_A');
</script>

<template>
    <app-page-layout :max-width="820" align="center" class="sys105-a-page">
        <app-form-layout class="sys105-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="sys105-error"
            />

            <section v-if="vm.isEmpty" class="sys105-empty" role="status">
                <h2 class="sys105-empty__title">{{ i18n('SYS105A_23') }}</h2>
                <p class="sys105-empty__hint">{{ i18n('SYS105A_24') }}</p>
            </section>

            <section v-else class="sys105-section">
                <h2 class="sys105-section__title">{{ i18n('SYS105A_7') }}</h2>
                <p class="sys105-section__hint">{{ i18n('SYS105A_20') }}</p>

                <div class="uk-app-form-row">
                    <nts-form-label required :text="'SYS105A_10'"/>
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.currentPeriodId"
                            :options="vm.periodRows"
                            options-text="label"
                            options-value="periodId"
                            @update:model-value="(v: string | number | boolean | null) => vm.onPeriodChange(String(v ?? ''))"
                        />
                    </div>
                </div>

                <p v-if="vm.errorFor('periodId')" class="sys105-field-error" role="alert">
                    {{ i18n(vm.errorFor('periodId') ?? '') }}
                </p>

                <div class="uk-app-grid-host">
                    <table class="sys105-periods app-fin-table">
                        <thead>
                            <tr>
                                <th scope="col">{{ i18n('SYS105A_8') }}</th>
                                <th scope="col">{{ i18n('SYS105A_9') }}</th>
                                <th scope="col">{{ 'SYS105_COL_STATUS' }}</th>
                            </tr>
                        </thead>
                        <tbody>
                            <tr
                                v-for="row in vm.periodRows"
                                :key="row.periodId"
                                :class="{'sys105-periods__current': row.periodId === vm.currentPeriodId}"
                            >
                                <td>{{ row.label }}</td>
                                <td>{{ row.asOf }}</td>
                                <td>
                                    <template v-if="row.periodId === vm.currentPeriodId">
                                        {{ i18n(vm.dataStatusLabel) }}
                                    </template>
                                    <template v-else>—</template>
                                </td>
                            </tr>
                        </tbody>
                    </table>
                </div>
            </section>

            <p class="sys105-broadcast-note">{{ i18n('SYS105A_16') }}</p>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SYS105A_5'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.hasChanges"
                        :text="'SYS105A_6'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys105.a.style.css"></style>