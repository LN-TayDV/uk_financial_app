<script lang="ts" setup>
/**
 * ACC 002 — B: Nạp tiền (modal)
 * Template only — mọi logic/binding nằm ở `./acc002.b.vm.ts`.
 */
const vm = getModel('ACC002_B');
</script>

<template>
    <app-page-layout :max-width="1100" align="center" class="acc002b-a-page">
        <app-form-layout class="acc002b-a-form">
            <!-- Thanh trigger (modal được mở lại từ đây) -->
            <section class="acc002b-trigger">
                <div class="acc002b-trigger__head">
                    <nts-button
                        :text="'ACC002B_37'"
                        :variant="'primary'"
                        :disabled="vm.isLoading || vm.isProcessing"
                        @click="() => vm.reopen()"
                    />
                    <span class="acc002b-sub">
                        {{ i18n('ACC002B_24') }}: {{ vm.account.accountNumber }} - {{ vm.account.bankName }}
                    </span>
                </div>
                <span v-if="vm.isClosed" class="acc002b-sub">{{ i18n('ACC002B_38') }}</span>
            </section>

            <!-- Z-DLG-BODY: dialog -->
            <section v-if="vm.isOpen" class="acc002b-overlay" role="dialog" aria-modal="true">
                <div class="acc002b-dialog">
                    <!-- LOADING -->
                    <p v-if="vm.isLoading" class="acc002b-state" role="status">
                        {{ i18n('ACC002B_23') }}
                    </p>

                    <!-- SUCCESS -->
                    <template v-else-if="vm.isSuccess && vm.response">
                        <header class="acc002b-dialog__head">
                            <h2 class="acc002b-dialog__title">{{ i18n('ACC002B_16') }}</h2>
                        </header>

                        <div class="acc002b-detail">
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_29') }}</span>
                                <span class="acc002b-mono">{{ vm.response.transactionId }}</span>
                            </div>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_4') }}</span>
                                <span class="acc002b-num--in">+{{ vm.formatMoney(vm.response.amount) }}</span>
                            </div>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_36') }}</span>
                                <span>{{ vm.formatMoney(vm.response.fee) }}</span>
                            </div>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_28') }}</span>
                                <span class="acc002b-strong">{{ vm.formatMoney(vm.response.availableBalance) }}</span>
                            </div>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_6') }}</span>
                                <span class="acc002b-mono">{{ vm.response.reference }}</span>
                            </div>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_30') }}</span>
                                <span>{{ vm.formatDateTime(vm.response.transactionDate) }}</span>
                            </div>
                        </div>

                        <!-- Z-DLG-CMD: [PRI Đóng] -->
                        <div class="acc002b-cmd">
                            <div class="fn-actions fn-actions--halves">
                                <div class="fn-actions__main">
                                    <nts-button
                                        :text="'ACC002B_19'"
                                        :variant="'primary'"
                                        @click="() => vm.closeModal()"
                                    />
                                </div>
                            </div>
                        </div>
                    </template>

                    <!-- IDLE / PROCESSING / ERROR: form -->
                    <template v-else-if="vm.isFormVisible">
                        <header class="acc002b-dialog__head">
                            <h2 class="acc002b-dialog__title">{{ i18n('ACC002B_1') }}</h2>
                            <nts-button :text="'ACC002B_12'" size="small" @click="() => vm.closeModal()" />
                        </header>

                        <ui-notification
                            v-if="vm.isError && vm.errorMessage"
                            :message="i18n(vm.errorMessage)"
                            storage-key="acc002b-error"
                        />
                        <div v-if="vm.isError" class="acc002b-cmd">
                            <nts-button :text="'ACC002B_33'" size="small" @click="() => vm.retry()" />
                        </div>

                        <!-- Tài khoản nhận (read-only) -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002B_24'" />
                            <div class="uk-app-value-cell">
                                <span class="acc002b-display">{{ vm.account.accountNumber }} - {{ vm.account.bankName }}</span>
                            </div>
                        </div>

                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002B_2'" />
                            <div class="uk-app-value-cell">
                                <span class="acc002b-display acc002b-mono">{{ vm.account.bankAccountName }}</span>
                            </div>
                        </div>

                        <!-- Số tiền -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002B_4'" required />
                            <div class="uk-app-value-cell">
                                <nts-number-editor
                                    :model-value="vm.amount"
                                    :enable="!vm.isLocked"
                                    :min="0"
                                    :max="vm.remainingDailyLimit"
                                    symbol-char="₫"
                                    @update:model-value="(v: number | null) => vm.setAmount(v)"
                                />
                                <p v-if="vm.amountError" class="acc002b-error" role="alert">
                                    {{ i18n(vm.amountError) }}
                                </p>
                                <p v-else class="acc002b-sub">
                                    {{ i18n('ACC002B_21') }}: {{ vm.formatMoney(vm.minDeposit) }}
                                    • {{ i18n('ACC002B_22') }}: {{ vm.formatMoney(vm.remainingDailyLimit) }}
                                </p>
                            </div>
                        </div>

                        <!-- Phương thức -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002B_5'" required />
                            <div class="uk-app-value-cell">
                                <nts-combo-box
                                    :model-value="vm.paymentMethod"
                                    :options="vm.paymentMethodOptions"
                                    options-text="text"
                                    options-value="value"
                                    :enable="!vm.isLocked"
                                    @update:model-value="(v: string | number | boolean | null) => vm.setPaymentMethod(v)"
                                />
                                <p v-if="vm.paymentMethodError" class="acc002b-error" role="alert">
                                    {{ i18n(vm.paymentMethodError) }}
                                </p>
                            </div>
                        </div>

                        <!-- Nội dung CK (auto) -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC002B_6'" />
                            <div class="uk-app-value-cell acc002b-copyline">
                                <span class="acc002b-mono acc002b-display">{{ vm.reference }}</span>
                                <nts-button :text="'ACC002B_27'" size="small" @click="() => vm.copyReference()" />
                                <span v-if="vm.lastCopied" class="acc002b-sub">{{ i18n('ACC002B_34') }}</span>
                            </div>
                        </div>

                        <!-- Thông tin chuyển khoản -->
                        <section class="acc002b-panel">
                            <h3 class="acc002b-panel__title">{{ i18n('ACC002B_7') }}</h3>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_8') }}</span>
                                <span class="acc002b-display">{{ vm.account.bankName }}</span>
                                <nts-button :text="'ACC002B_27'" size="small" @click="() => vm.copyBankName()" />
                            </div>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_9') }}</span>
                                <span class="acc002b-mono acc002b-display">{{ vm.account.accountNumber }}</span>
                                <nts-button :text="'ACC002B_27'" size="small" @click="() => vm.copyAccountNumber()" />
                            </div>
                            <div class="acc002b-detail__row">
                                <span class="acc002b-detail__label">{{ i18n('ACC002B_10') }}</span>
                                <span class="acc002b-mono acc002b-display">{{ vm.reference }}</span>
                                <nts-button :text="'ACC002B_27'" size="small" @click="() => vm.copyReference()" />
                            </div>
                        </section>

                        <p class="acc002b-note">
                            <strong>{{ i18n('ACC002B_25') }}:</strong> {{ i18n('ACC002B_26') }}
                        </p>

                        <!-- Z-DLG-CMD: [Hủy] [PRI Xác nhận nạp] -->
                        <div class="acc002b-cmd">
                            <div class="fn-actions fn-actions--halves">
                                <div class="fn-actions__main">
                                    <nts-button
                                        :text="vm.confirmLabel"
                                        :variant="'primary'"
                                        :disabled="!vm.canConfirm"
                                        @click="() => vm.confirmDeposit()"
                                    />
                                </div>
                                <div class="fn-actions__support">
                                    <nts-button
                                        :text="'ACC002B_12'"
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

<style scoped src="./acc002.b.style.css"></style>