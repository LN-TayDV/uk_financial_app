<script lang="ts" setup>
/**
 * ACC 002 — C: Rút tiền (modal)
 * Template only — mọi logic/binding nằm ở `./acc002.c.vm.ts`.
 */
const vm = getModel('ACC002_C');
</script>

<template>
    <app-page-layout :max-width="1100" align="center" class="acc002c-a-page">
        <app-form-layout class="acc002c-a-form">
            <!-- Thanh trigger -->
            <section class="acc002c-trigger">
                <div class="acc002c-trigger__head">
                    <nts-button
                        :text="'ACC002C_34'"
                        :variant="'primary'"
                        :disabled="vm.isLoading || vm.isProcessing"
                        @click="() => vm.reopen()"
                    />
                    <span class="acc002c-sub">
                        {{ i18n('ACC002C_30') }}: {{ vm.account.accountNumber }} - {{ vm.account.bankName }}
                    </span>
                </div>
                <span v-if="vm.isClosed" class="acc002c-sub">{{ i18n('ACC002C_35') }}</span>
            </section>

            <!-- Z-DLG-BODY -->
            <section v-if="vm.isOpen" class="acc002c-overlay" role="dialog" aria-modal="true">
                <div class="acc002c-dialog">
                    <!-- LOADING -->
                    <p v-if="vm.isLoading" class="acc002c-state" role="status">
                        {{ i18n('ACC002C_25') }}
                    </p>

                    <!-- SUCCESS -->
                    <template v-else-if="vm.isSuccess && vm.response">
                        <header class="acc002c-dialog__head">
                            <h2 class="acc002c-dialog__title">{{ i18n('ACC002C_19') }}</h2>
                        </header>

                        <div class="acc002c-detail">
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_4') }}</span>
                                <span class="acc002c-num--out">-{{ vm.formatMoney(vm.response.amount) }}</span>
                            </div>
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_9') }}</span>
                                <span>{{ vm.formatMoney(vm.response.fee) }}</span>
                            </div>
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_10') }}</span>
                                <span class="acc002c-strong">{{ vm.formatMoney(vm.response.netAmount) }}</span>
                            </div>
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_23') }}</span>
                                <span>{{ vm.formatMoney(vm.response.availableBalance) }}</span>
                            </div>
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_11') }}</span>
                                <span>{{ vm.response.processingTime }}</span>
                            </div>
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_3') }}</span>
                                <span class="acc002c-mono">{{ vm.response.reference }}</span>
                            </div>
                        </div>

                        <p class="acc002c-note">{{ i18n('ACC002C_32') }}</p>

                        <!-- Z-DLG-CMD: [PRI Đóng] -->
                        <div class="acc002c-cmd">
                            <div class="fn-actions fn-actions--halves">
                                <div class="fn-actions__main">
                                    <nts-button
                                        :text="'ACC002C_22'"
                                        :variant="'primary'"
                                        @click="() => vm.closeModal()"
                                    />
                                </div>
                            </div>
                        </div>
                    </template>

                    <!-- IDLE / PROCESSING / ERROR: form -->
                    <template v-else-if="vm.isFormVisible">
                        <header class="acc002c-dialog__head">
                            <h2 class="acc002c-dialog__title">{{ i18n('ACC002C_1') }}</h2>
                            <nts-button :text="'ACC002C_13'" size="small" @click="() => vm.closeModal()" />
                        </header>

                        <ui-notification
                            v-if="vm.isError && vm.errorMessage"
                            :message="i18n(vm.errorMessage)"
                            storage-key="acc002c-error"
                        />
                        <div v-if="vm.isError" class="acc002c-cmd">
                            <nts-button :text="'ACC002C_33'" size="small" @click="() => vm.retry()" />
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002C_30'" />
                            <div class="uk-app-value-cell">
                                <span class="acc002c-display">
                                    {{ vm.account.accountNumber }} - {{ vm.account.bankName }}
                                </span>
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002C_23'" />
                            <div class="uk-app-value-cell">
                                <span class="acc002c-strong">{{ vm.formatMoney(vm.account.availableBalance) }}</span>
                                <span class="acc002c-sub">
                                    ({{ i18n('ACC002C_28') }}: {{ vm.formatMoney(vm.account.dailyWithdrawLimit) }},
                                    {{ i18n('ACC002C_29') }}: {{ vm.formatMoney(vm.account.todayWithdrawAmount) }})
                                </span>
                            </div>
                        </div>

                        <!-- Số tiền -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002C_4'" required />
                            <div class="uk-app-value-cell">
                                <nts-number-editor
                                    :model-value="vm.amount"
                                    :enable="!vm.isLocked"
                                    :min="0"
                                    :max="vm.maxWithdrawable"
                                    symbol-char="₫"
                                    @update:model-value="(v: number | null) => vm.setAmount(v)"
                                />
                                <p v-if="vm.amountError" class="acc002c-error" role="alert">
                                    {{ i18n(vm.amountError) }}
                                </p>
                                <p v-else class="acc002c-sub">
                                    {{ i18n('ACC002C_27') }}: {{ vm.formatMoney(vm.maxWithdrawable) }}
                                </p>
                            </div>
                        </div>

                        <!-- Ngân hàng nhận -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002C_6'" required />
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    :model-value="vm.bankCode === '' ? null : vm.bankCode"
                                    :options="vm.bankOptions"
                                    options-text="text"
                                    options-value="value"
                                    :null-text="i18n('ACC002C_31')"
                                    :enable="!vm.isLocked"
                                    @update:model-value="(v: string | number | boolean | null) => vm.setBankCode(v)"
                                />
                            </div>
                        </div>

                        <!-- Số tài khoản nhận -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002C_7'" required />
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :model-value="vm.bankAccountNumber"
                                    :enable="!vm.isLocked"
                                    @update:model-value="(v: string) => vm.setBankAccountNumber(v)"
                                />
                                <p v-if="vm.bankAccountNumberError" class="acc002c-error" role="alert">
                                    {{ i18n(vm.bankAccountNumberError) }}
                                </p>
                            </div>
                        </div>

                        <!-- Tên chủ tài khoản -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002C_8'" required />
                            <div class="uk-app-value-cell">
                                <nts-text-editor
                                    :model-value="vm.bankAccountName"
                                    :enable="!vm.isLocked"
                                    @update:model-value="(v: string) => vm.setBankAccountName(v)"
                                />
                                <p v-if="vm.bankAccountNameError" class="acc002c-error" role="alert">
                                    {{ i18n(vm.bankAccountNameError) }}
                                </p>
                            </div>
                        </div>

                        <!-- Phí / thực nhận -->
                        <section class="acc002c-panel">
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_9') }}</span>
                                <span>{{ vm.formatMoney(vm.fee) }}</span>
                            </div>
                            <div class="acc002c-detail__row">
                                <span class="acc002c-detail__label">{{ i18n('ACC002C_10') }}</span>
                                <span class="acc002c-strong">{{ vm.formatMoney(vm.netAmount) }}</span>
                            </div>
                        </section>

                        <p class="acc002c-note">
                            <strong>{{ i18n('ACC002C_36') }}:</strong>
                            {{ i18n('ACC002C_11') }}: {{ vm.account ? '1-3' : '' }} {{ i18n('ACC002C_24') }}
                        </p>

                        <!-- Z-DLG-CMD: [Hủy] [PRI Xác nhận rút] -->
                        <div class="acc002c-cmd">
                            <div class="fn-actions fn-actions--halves">
                                <div class="fn-actions__main">
                                    <nts-button
                                        :text="vm.confirmLabel"
                                        :variant="'primary'"
                                        :disabled="!vm.canConfirm"
                                        @click="() => vm.confirmWithdrawal()"
                                    />
                                </div>
                                <div class="fn-actions__support">
                                    <nts-button
                                        :text="'ACC002C_13'"
                                        :disabled="vm.isLocked"
                                        @click="() => vm.closeModal()"
                                    />
                                </div>
                            </div>
                        </div>
                    </template>
                </div>
            </section>
        </app-form-layout>
    </app-page-layout>
</template>

<style scoped src="./acc002.c.style.css"></style>