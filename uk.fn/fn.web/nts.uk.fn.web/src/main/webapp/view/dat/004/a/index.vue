<script lang="ts" setup>
/**
 * DAT 004 — A: Công nợ mở (Phải thu / Phải trả)
 * Template only — mọi logic/binding nằm ở `./dat004.a.vm.ts`.
 */
const vm = getModel('DAT004_A');
</script>

<template>
    <app-page-layout :max-width="1280" align="center" class="dat004-a-page">
        <app-form-layout class="dat004-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat004-error"
            />

            <!-- Z-CMD: loại công nợ / đối tác / kỳ -->
            <section class="dat004-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT004A_4'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.loaiCongNo"
                            :options="vm.typeOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onLoaiChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT004A_12'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.partnerId"
                            :options="vm.partnerOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onPartnerChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.periodId"
                            :options="vm.periodOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onPeriodChange(v)"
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
            <section class="dat004-kpis">
                <div class="dat004-kpi">
                    <span class="dat004-kpi__label">{{ i18n(vm.totalLabel) }}</span>
                    <span class="dat004-kpi__value">{{ vm.formatAmount(vm.totalOutstanding) }} VND</span>
                    <span class="dat004-kpi__sub">{{ vm.openCount }} phiếu mở</span>
                </div>
                <div class="dat004-kpi" :class="{'dat004-kpi--alert': vm.overdueCount > 0}">
                    <span class="dat004-kpi__label">{{ i18n('DAT004A_16') }}</span>
                    <span :class="['dat004-kpi__value', {'dat004-kpi__value--danger': vm.overdueCount > 0}]">
                        {{ vm.overdueCount }}
                    </span>
                    <span class="dat004-kpi__sub">{{ i18n('DAT004A_15') }}</span>
                </div>
                <div class="dat004-kpi">
                    <span class="dat004-kpi__label">{{ i18n('DAT004A_3') }}</span>
                    <span class="dat004-kpi__value">{{ vm.filteredItems.length }}</span>
                </div>
            </section>

            <section v-if="vm.isLoading || vm.isAging || vm.isMarking" class="dat004-state" role="status">
                <p class="dat004-state__text">{{ i18n('DAT004A_8') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat004-state" role="alert">
                <p class="dat004-state__text">{{ i18n('DAT004A_9') }}</p>
                <nts-button :text="'DAT004A_5'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat004-state" role="status">
                <p class="dat004-state__text">{{ i18n('DAT004A_8') }}</p>
            </section>

            <!-- Z-WORK: danh sách open items -->
            <template v-else>
                <section class="dat004-panel">
                    <header class="dat004-panel__head">
                        <h2 class="dat004-panel__title">{{ i18n(vm.listTitle) }}</h2>
                        <nts-checkbox
                            :model-value="vm.showOverdueOnly"
                            :text="'DAT004A_16'"
                            @update:model-value="(v: unknown) => vm.onOverdueFilterChange(v)"
                        />
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat004-items app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT004A_17') }}</th>
                                    <th scope="col">{{ i18n('DAT004A_4') }}</th>
                                    <th scope="col">{{ i18n('DAT004A_2') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT004A_6') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT004A_15') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT004A_16') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="it in vm.filteredItems"
                                    :key="it.openItemId"
                                    :class="vm.rowClass(it)"
                                >
                                    <td>{{ it.openItemId }}</td>
                                    <td><strong>{{ it.tenDoiTuong }}</strong></td>
                                    <td>{{ it.hanTra }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatAmount(it.soTienGoc) }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatAmount(it.soTienConNo) }}</td>
                                    <td class="app-fin-table__num">
                                        <span :class="['dat004-badge', vm.earTagClass(it.earTag)]">
                                            {{ it.soNgayQuaHan }}
                                        </span>
                                    </td>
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
                        :disabled="vm.isAging || vm.isMarking || vm.isLoading"
                        :text="'DAT004A_5'"
                        variant="primary"
                        @click="() => vm.onComputeAging()"
                    />
                    <nts-button
                        :disabled="vm.isMarking || vm.isLoading || vm.filteredItems.length === 0"
                        :text="'DAT004A_7'"
                        @click="() => vm.onMarkPaid()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button
                        :disabled="vm.isLoading || vm.isMarking"
                        :text="'DAT004A_6'"
                        @click="() => vm.onExportAging()"
                    />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./dat004.a.style.css"></style>