<script lang="ts" setup>
/**
 * ACC 003 — A: Xuất báo cáo dòng tiền (modal)
 * Template only — mọi logic/binding nằm ở `./acc003.a.vm.ts`.
 */
const vm = getModel('ACC003_A');
</script>

<template>
    <app-page-layout :max-width="1100" align="center" class="acc003-a-page">
        <app-form-layout class="acc003-a-form">
            <!-- Thanh trigger -->
            <section class="acc003-trigger">
                <div class="acc003-trigger__head">
                    <nts-button
                        :text="'ACC003A_28'"
                        :variant="'primary'"
                        :disabled="vm.isLoading || vm.isGenerating"
                        @click="() => vm.reopen()"
                    />
                    <span class="acc003-sub">
                        {{ i18n('ACC003A_27') }}: acc-001
                    </span>
                </div>
                <span v-if="vm.isClosed" class="acc003-sub">{{ i18n('ACC003A_29') }}</span>
            </section>

            <!-- Z-DLG-BODY -->
            <section v-if="vm.isOpen" class="acc003-overlay" role="dialog" aria-modal="true">
                <div class="acc003-dialog">
                    <!-- LOADING -->
                    <p v-if="vm.isLoading" class="acc003-state" role="status">
                        {{ i18n('ACC003A_33') }}
                    </p>

                    <!-- SUCCESS -->
                    <template v-else-if="vm.isSuccess && vm.response">
                        <header class="acc003-dialog__head">
                            <h2 class="acc003-dialog__title">{{ i18n('ACC003A_9') }}</h2>
                        </header>

                        <div class="acc003-detail">
                            <div class="acc003-detail__row">
                                <span class="acc003-detail__label">{{ i18n('ACC003A_12') }}</span>
                                <span>{{ vm.formatLabelOf(vm.response.format) }}</span>
                            </div>
                            <div class="acc003-detail__row">
                                <span class="acc003-detail__label">{{ i18n('ACC003A_10') }}</span>
                                <span class="acc003-mono">
                                    {{ i18n('ACC003A_10', vm.response.fileName, vm.response.recordCount) }}
                                </span>
                            </div>
                            <div class="acc003-detail__row">
                                <span class="acc003-detail__label">{{ i18n('ACC003A_8') }}</span>
                                <span class="acc003-mono">{{ vm.response.fileName }}</span>
                            </div>
                            <div class="acc003-detail__row">
                                <span class="acc003-detail__label">{{ i18n('ACC003A_11') }}</span>
                                <span>
                                    {{ vm.formatDateTime(vm.response.expiresAt) }}
                                    <span v-if="vm.isExpired" class="acc003-error">
                                        ({{ i18n('ACC003A_30') }})
                                    </span>
                                </span>
                            </div>
                        </div>

                        <!-- Z-DLG-CMD: [PRI Tải file] [Hủy] -->
                        <div class="acc003-cmd">
                            <div class="fn-actions fn-actions--halves">
                                <div class="fn-actions__main">
                                    <nts-button
                                        :text="'ACC003A_8'"
                                        :variant="'primary'"
                                        :disabled="vm.isExpired"
                                        @click="() => vm.downloadFile()"
                                    />
                                </div>
                                <div class="fn-actions__support">
                                    <nts-button :text="'ACC003A_7'" @click="() => vm.closeModal()" />
                                </div>
                            </div>
                        </div>
                    </template>

                    <!-- IDLE / VALIDATING / GENERATING / ERROR: form -->
                    <template v-else-if="vm.isFormVisible">
                        <header class="acc003-dialog__head">
                            <h2 class="acc003-dialog__title">{{ i18n('ACC003A_1') }}</h2>
                            <nts-button :text="'ACC003A_26'" size="small" @click="() => vm.closeModal()" />
                        </header>

                        <ui-notification
                            v-if="vm.isError && vm.errorMessage"
                            :message="i18n(vm.errorMessage)"
                            storage-key="acc003-error"
                        />
                        <div v-if="vm.isError" class="acc003-cmd">
                            <nts-button :text="'ACC003A_18'" size="small" @click="() => vm.retry()" />
                        </div>

                        <!-- Định dạng -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC003A_12'" required />
                            <div class="uk-app-value-cell">
                                <nts-radio-box
                                    :model-value="vm.format"
                                    :enable="!vm.isLocked"
                                    @update:model-value="(v: unknown) => vm.setFormat(v)"
                                >
                                    <label v-for="opt in vm.formatOptions" :key="String(opt.value)" class="acc003-radio">
                                        <input
                                            type="radio"
                                            name="acc003-format"
                                            :value="String(opt.value)"
                                            :checked="vm.format === opt.value"
                                            :disabled="vm.isLocked"
                                            @change="() => vm.setFormat(opt.value)"
                                        />
                                        {{ i18n(String(opt.text)) }}
                                    </label>
                                </nts-radio-box>
                            </div>
                        </div>

                        <!-- Khoảng ngày -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC003A_23'" />
                            <div class="uk-app-value-cell">
                                <nts-date-range-picker
                                    :start="vm.dateFrom === '' ? null : vm.dateFrom"
                                    :end="vm.dateTo === '' ? null : vm.dateTo"
                                    :enable="!vm.isLocked"
                                    @update:start="(v: string | null) => vm.setDateFrom(v)"
                                    @update:end="(v: string | null) => vm.setDateTo(v)"
                                />
                                <p v-if="vm.dateError" class="acc003-error" role="alert">
                                    {{ i18n(vm.dateError) }}
                                </p>
                                <p v-else class="acc003-sub">{{ i18n('ACC003A_2') }}</p>
                            </div>
                        </div>

                        <!-- Ước tính -->
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'ACC003A_4'" />
                            <div class="uk-app-value-cell">
                                <span class="acc003-strong">{{ i18n('ACC003A_4', vm.recordEstimate) }}</span>
                            </div>
                        </div>

                        <p v-if="vm.noData" class="acc003-error" role="alert">
                            {{ i18n('ACC003A_14') }}
                        </p>
                        <p v-else-if="vm.isTooLarge" class="acc003-error" role="alert">
                            {{ i18n('ACC003A_5') }}
                        </p>
                        <p v-if="vm.isOutsideFiscalYear" class="acc003-sub">
                            {{ i18n('ACC003A_31') }}
                        </p>

                        <!-- Z-DLG-CMD: [PRI Bắt đầu xuất] [Hủy] -->
                        <div class="acc003-cmd">
                            <div class="fn-actions fn-actions--halves">
                                <div class="fn-actions__main">
                                    <nts-button
                                        :text="vm.confirmLabel"
                                        :variant="'primary'"
                                        :disabled="!vm.canExport"
                                        @click="() => vm.startExport()"
                                    />
                                </div>
                                <div class="fn-actions__support">
                                    <nts-button
                                        :text="'ACC003A_7'"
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

<style scoped src="./acc003.a.style.css"></style>