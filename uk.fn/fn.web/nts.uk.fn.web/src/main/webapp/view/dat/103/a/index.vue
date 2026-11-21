<script lang="ts" setup>
/**
 * DAT 103 — A: Ngưỡng stale & cảnh báo thiếu field
 * Template only — mọi logic/binding nằm ở `./dat103.a.vm.ts`.
 */
const vm = getModel('DAT103_A');
</script>

<template>
    <app-page-layout :max-width="1280" align="center" class="dat103-a-page">
        <app-form-layout class="dat103-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat103-error"
            />

            <!-- Z-CMD: command bar -->
            <section class="dat103-cmd">
                <span class="cert-badge" :class="vm.certClass">{{ i18n(vm.thresholdStatus) }}</span>
                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button
                            :text="'DAT103A_2'"
                            :variant="'primary'"
                            :disabled="!vm.canSave || vm.isSaving"
                            @click="() => vm.onSave()"
                        />
                        <nts-button :text="'DAT103A_26'" @click="() => vm.onCancel()" />
                    </div>
                    <div class="fn-actions__support">
                        <nts-button :text="'DAT103A_3'" :disabled="vm.isBusy" @click="() => vm.onReset()" />
                        <nts-button :text="'DAT103A_4'" :disabled="vm.isBusy" @click="() => vm.onExport()" />
                    </div>
                </div>
                <span v-if="vm.statusLabel" class="dat103-sub">{{ i18n(vm.statusLabel) }}</span>
            </section>

            <!-- Z-SUB: KPI -->
            <section v-if="!vm.isLoading && !vm.isError" class="dat103-kpis">
                <div class="dat103-kpi">
                    <span class="dat103-kpi__label">{{ i18n('DAT103A_11') }}</span>
                    <span class="dat103-kpi__value">
                        {{ vm.soNgayStaleBCTC }}/{{ vm.soNgayStaleBANK }}/{{ vm.soNgayStaleARAP }}
                    </span>
                </div>
                <div class="dat103-kpi">
                    <span class="dat103-kpi__label">{{ i18n('DAT103A_12') }}</span>
                    <span class="dat103-kpi__value">{{ vm.affectedSources }}</span>
                </div>
                <div class="dat103-kpi" :class="{'dat103-kpi--alert': vm.violationCount > 0}">
                    <span class="dat103-kpi__label">{{ i18n('DAT103A_13') }}</span>
                    <span
                        class="dat103-kpi__value"
                        :class="{'dat103-kpi__value--danger': vm.violationCount > 0}"
                    >
                        {{ vm.violationCount }}
                    </span>
                </div>
                <div class="dat103-kpi" :class="{'dat103-kpi--alert': vm.cashDeviationBreach}">
                    <span class="dat103-kpi__label">{{ i18n('DAT103A_20') }}</span>
                    <span
                        class="dat103-kpi__value"
                        :class="{'dat103-kpi__value--danger': vm.cashDeviationBreach}"
                    >
                        {{ i18n(vm.cashDeviationLabel) }}
                    </span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="dat103-state" role="status">
                <p class="dat103-state__text">{{ i18n('DAT103A_28') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat103-state" role="alert">
                <p class="dat103-state__text">{{ i18n('DAT103A_6') }}</p>
                <nts-button :text="'DAT103A_37'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <!-- SECTION 1: ngưỡng stale theo nguồn -->
                <section class="dat103-panel">
                    <h2 class="dat103-panel__title">{{ i18n('DAT103A_15') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT103A_17'" />
                        <div class="uk-app-value-cell">
                            <nts-number-editor
                                :model-value="vm.soNgayStaleBCTC"
                                @update:model-value="(v: number | null) => vm.onBctcDaysChange(v)"
                            />
                            <span v-if="vm.bctcDaysError" class="dat103-field-error">
                                {{ i18n(vm.bctcDaysError) }}
                            </span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT103A_18'" />
                        <div class="uk-app-value-cell">
                            <nts-number-editor
                                :model-value="vm.soNgayStaleBANK"
                                @update:model-value="(v: number | null) => vm.onBankDaysChange(v)"
                            />
                            <span v-if="vm.bankDaysError" class="dat103-field-error">
                                {{ i18n(vm.bankDaysError) }}
                            </span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT103A_19'" />
                        <div class="uk-app-value-cell">
                            <nts-number-editor
                                :model-value="vm.soNgayStaleARAP"
                                @update:model-value="(v: number | null) => vm.onArapDaysChange(v)"
                            />
                            <span v-if="vm.arapDaysError" class="dat103-field-error">
                                {{ i18n(vm.arapDaysError) }}
                            </span>
                        </div>
                    </div>
                </section>

                <!-- SECTION 2: ngưỡng lệch & cảnh báo -->
                <section class="dat103-panel">
                    <h2 class="dat103-panel__title">{{ i18n('DAT103A_16') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT103A_20'" />
                        <div class="uk-app-value-cell">
                            <nts-number-editor
                                :model-value="vm.nguongLechTienBctcNh"
                                @update:model-value="(v: number | null) => vm.onDeviationChange(v)"
                            />
                            <span v-if="vm.deviationError" class="dat103-field-error">
                                {{ i18n(vm.deviationError) }}
                            </span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT103A_21'" />
                        <div class="uk-app-value-cell">
                            <div class="dat103-email-row">
                                <nts-text-editor
                                    :model-value="vm.emailDraft"
                                    @update:model-value="(v: string) => vm.onEmailDraftChange(v)"
                                />
                                <nts-button :text="'DAT103A_31'" @click="() => vm.onAddEmail()" />
                            </div>
                            <span v-if="vm.draftEmailError" class="dat103-field-error">
                                {{ i18n(vm.draftEmailError) }}
                            </span>
                            <div class="dat103-chips">
                                <span
                                    v-for="email in vm.emailCanhBao"
                                    :key="email"
                                    :class="[
                                        'dat103-chip',
                                        vm.emailErrors.includes(email) ? 'dat103-chip--error' : '',
                                    ]"
                                >
                                    {{ email }}
                                    <button
                                        type="button"
                                        class="dat103-chip__remove"
                                        :aria-label="'DAT103A_32'"
                                        @click="() => vm.onRemoveEmail(email)"
                                    >
                                        ×
                                    </button>
                                </span>
                                <span v-if="vm.emailCanhBao.length === 0" class="dat103-sub">
                                    {{ i18n('DAT103A_23') }}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT103A_22'" />
                        <div class="uk-app-value-cell">
                            <div class="dat103-channels">
                                <label
                                    v-for="c in vm.channelOptions"
                                    :key="String(c.value)"
                                    class="dat103-channel"
                                >
                                    <input
                                        type="checkbox"
                                        :checked="Boolean(c.checked)"
                                        @change="() => vm.onToggleChannel(c.value as never)"
                                    />
                                    <span>{{ c.label }}</span>
                                </label>
                            </div>
                            <nts-button
                                :text="'DAT103A_27'"
                                :disabled="!vm.canTest || vm.isTesting"
                                @click="() => vm.onTest()"
                            />
                        </div>
                    </div>
                </section>

                <!-- Bảng chẩn đoán staleness (BR-DAT103-004/005/006) -->
                <section class="dat103-panel">
                    <header class="dat103-panel__head">
                        <h2 class="dat103-panel__title">{{ i18n('DAT103A_14') }}</h2>
                        <span v-if="vm.violationCount > 0" class="dat103-notice">
                            {{ vm.violationCount }} × {{ i18n('DAT103A_34') }}
                        </span>
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat103-grid app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT103A_35') }}</th>
                                    <th scope="col" class="app-fin-table__num">
                                        {{ i18n('DAT103A_11') }}
                                    </th>
                                    <th scope="col" class="app-fin-table__num">Age</th>
                                    <th scope="col">{{ i18n('DAT103A_33') }}</th>
                                    <th scope="col">{{ i18n('DAT103A_13') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="row in vm.staleRows"
                                    :key="row.sourceId"
                                    :class="{'dat103-row--error': row.stale}"
                                >
                                    <td>
                                        <strong>{{ row.sourceLabel }}</strong>
                                        <span class="dat103-sub"> {{ row.sourceId }}</span>
                                    </td>
                                    <td class="app-fin-table__num">{{ row.thresholdDays }}</td>
                                    <td class="app-fin-table__num">{{ row.ageDays }}</td>
                                    <td class="dat103-mono">{{ row.lastUpdate }}</td>
                                    <td>
                                        <span :class="['dat103-badge', vm.staleClass(row)]">
                                            {{ i18n(vm.staleLabel(row)) }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="dat103-cash">
                        <span class="dat103-sub">
                            BCTC {{ vm.formatMoney(vm.bctcCash) }} · NH
                            {{ vm.formatMoney(vm.bankCash) }} ·
                            {{ i18n(vm.cashDeviationLabel) }}
                        </span>
                        <span
                            v-if="vm.cashDeviationBreach"
                            :class="['dat103-badge', 'dat103-badge--error']"
                        >
                            {{ i18n('DAT103A_34') }}
                        </span>
                    </div>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./dat103.a.style.css"></style>