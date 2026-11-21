<script lang="ts" setup>
/**
 * SYS 103 — A: Tài khoản thanh khoản mặc định
 * Template only — mọi logic/binding nằm ở `./sys103.a.vm.ts`.
 */
const vm = getModel('SYS103_A');
</script>

<template>
    <app-page-layout :max-width="820" align="center" class="sys103-a-page">
        <app-form-layout class="sys103-a-form">
            <ui-notification
                v-if="vm.activeError"
                :message="i18n(vm.activeError)"
                storage-key="sys103-error"
            />

            <section v-if="vm.isEmptyAccounts" class="sys103-empty" role="status">
                <h2 class="sys103-empty__title">{{ i18n('SYS103A_15') }}</h2>
                <p class="sys103-empty__hint">{{ i18n('SYS103A_16') }}</p>
            </section>

            <section v-else class="sys103-section">
                <h2 class="sys103-section__title">{{ i18n('SYS103A_8') }}</h2>
                <p class="sys103-section__hint">{{ i18n('SYS103A_22') }}</p>

                <div class="uk-app-grid-host">
                    <table class="sys103-accounts app-fin-table">
                    <thead>
                        <tr>
                            <th scope="col">{{ i18n('SYS103A_9') }}</th>
                            <th scope="col">{{ i18n('SYS103A_11') }}</th>
                            <th scope="col">{{ i18n('SYS103A_12') }}</th>
                            <th scope="col">{{ i18n('SYS103A_13') }}</th>
                            <th scope="col">{{ i18n('SYS103A_14') }}</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr v-for="account in vm.cashFlowAccounts" :key="account.accountId">
                            <td>
                                <nts-radio-box
                                    :model-value="vm.defaultAccountId"
                                    :text="vm.accountLabel(account)"
                                    :value="account.accountId"
                                    @update:model-value="(v: string | number | boolean) => vm.onAccountChange(String(v))"
                                />
                            </td>
                            <td>{{ account.bank }}</td>
                            <td>{{ account.accountId }}</td>
                            <td>{{ account.glCode }}</td>
                            <td>{{ account.currency }}</td>
                        </tr>
                    </tbody>
                </table>
                </div>

                <p v-if="vm.errorFor('defaultAccountId')" class="sys103-field-error" role="alert">
                    {{ i18n(vm.errorFor('defaultAccountId') ?? '') }}
                </p>
            </section>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canSave"
                        :text="'SYS103A_5'"
                        variant="primary"
                        @click="() => vm.onSave()"
                    />
                    <nts-button
                        :disabled="!vm.hasChanges"
                        :text="'SYS103A_6'"
                        @click="() => vm.onCancel()"
                    />
                </div>
                <div class="fn-actions__support"/>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./sys103.a.style.css"></style>