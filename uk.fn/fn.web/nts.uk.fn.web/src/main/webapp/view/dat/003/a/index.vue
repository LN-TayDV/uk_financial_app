<script lang="ts" setup>
/**
 * DAT 003 — A: Dữ liệu ngân hàng
 * Template only — mọi logic/binding nằm ở `./dat003.a.vm.ts`.
 */
const vm = getModel('DAT003_A');
</script>

<template>
    <app-page-layout :max-width="1200" align="center" class="dat003-a-page">
        <app-form-layout class="dat003-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat003-error"
            />

            <!-- Z-CMD: bộ lọc ngân hàng / tài khoản / kỳ -->
            <section class="dat003-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT003A_1'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.bankId"
                            :options="vm.bankOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onBankChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT003A_18'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.accountId"
                            :options="vm.accountOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onAccountChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label />
                    <div class="uk-app-value-cell">
                        <span class="cert-badge" :class="vm.certClass">{{ i18n(vm.certLabel) }}</span>
                    </div>
                </div>
            </section>

            <!-- Z-SUB: KPI -->
            <section class="dat003-kpis">
                <div class="dat003-kpi">
                    <span class="dat003-kpi__label">{{ i18n('DAT003A_11') }}</span>
                    <span class="dat003-kpi__value">{{ vm.formatAmount(vm.balance) }}</span>
                </div>
                <div class="dat003-kpi">
                    <span class="dat003-kpi__label">{{ i18n('DAT003A_12') }}</span>
                    <span class="dat003-kpi__value">{{ vm.txnCount }}</span>
                </div>
                <div class="dat003-kpi">
                    <span class="dat003-kpi__label">{{ i18n('DAT003A_13') }}</span>
                    <span class="dat003-kpi__value">{{ vm.unmatchedCount }}</span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="dat003-state" role="status">
                <p class="dat003-state__text">{{ i18n('DAT003A_10') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat003-state" role="alert">
                <p class="dat003-state__text">{{ i18n('DAT003A_10') }}</p>
                <nts-button :text="'DAT003A_6'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat003-state" role="status">
                <p class="dat003-state__text">{{ i18n('DAT003A_9') }}</p>
            </section>

            <!-- Z-WORK: danh sách giao dịch -->
            <template v-else>
                <section class="dat003-panel">
                    <header class="dat003-panel__head">
                        <h2 class="dat003-panel__title">{{ i18n('DAT003A_14') }}</h2>
                        <nts-checkbox
                            :model-value="vm.showOnlyUnmatched"
                            :text="'DAT003A_13'"
                            @update:model-value="(v: unknown) => vm.onUnmatchedFilterChange(v)"
                        />
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat003-txns app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT003A_15') }}</th>
                                    <th scope="col">{{ i18n('DAT003A_16') }}</th>
                                    <th scope="col">{{ i18n('DAT003A_17') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT003A_18') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT003A_2') }}</th>
                                    <th scope="col">{{ i18n('DAT003A_3') }}</th>
                                    <th scope="col">{{ i18n('DAT003A_4') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="txn in vm.filteredTxns" :key="txn.maGD">
                                    <td>{{ txn.ngay }}</td>
                                    <td>{{ txn.maGD }}</td>
                                    <td>{{ txn.dienGiai }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatAmount(txn.soDuTK) }}</td>
                                    <td :class="['app-fin-table__num', vm.amountClass(txn.phatSinh)]">
                                        {{ vm.formatAmount(txn.phatSinh) }}
                                    </td>
                                    <td>
                                        <span :class="['dat003-badge', vm.txnClass(txn.trangThai)]">
                                            {{ txn.trangThai === 'MATCHED' ? 'DAT003A_5' : 'DAT003A_13' }}
                                        </span>
                                    </td>
                                    <td>{{ txn.nguon }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="vm.isSyncing"
                        :text="'DAT003A_6'"
                        variant="primary"
                        @click="() => vm.onSyncBank()"
                    />
                    <nts-button
                        :disabled="vm.isReconciling || vm.txnCount === 0"
                        :text="'DAT003A_7'"
                        @click="() => vm.onReconcile()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button :text="'DAT003A_8'" @click="() => vm.onDownloadStatement()" />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./dat003.a.style.css"></style>