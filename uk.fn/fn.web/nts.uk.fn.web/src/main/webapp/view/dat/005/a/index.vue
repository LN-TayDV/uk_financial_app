<script lang="ts" setup>
/**
 * DAT 005 — A: Dữ liệu driver kinh doanh
 * Template only — mọi logic/binding nằm ở `./dat005.a.vm.ts`.
 */
const vm = getModel('DAT005_A');
</script>

<template>
    <app-page-layout :max-width="1280" align="center" class="dat005-a-page">
        <app-form-layout class="dat005-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat005-error"
            />

            <!-- Z-CMD: loại driver / đơn vị / kỳ -->
            <section class="dat005-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT005A_10'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.driverType"
                            :options="vm.typeOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onDriverTypeChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT005A_14'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.unitId"
                            :options="vm.unitOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onUnitChange(v)"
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
            <section class="dat005-kpis">
                <div class="dat005-kpi">
                    <span class="dat005-kpi__label">{{ i18n('DAT005A_15') }}</span>
                    <span class="dat005-kpi__value">
                        {{ vm.formatAmount(vm.driverValue) }} {{ vm.selectedUnit }}
                    </span>
                </div>
                <div class="dat005-kpi" :class="{'dat005-kpi--alert': vm.growthBreach}">
                    <span class="dat005-kpi__label">{{ i18n('DAT005A_16') }}</span>
                    <span
                        :class="['dat005-kpi__value', {'dat005-kpi__value--danger': vm.growthBreach}]"
                    >
                        {{ i18n(vm.changePctLabel) }}
                    </span>
                </div>
                <div v-if="vm.staleDriver" class="dat005-kpi dat005-kpi--alert">
                    <span class="dat005-kpi__label">{{ i18n('DAT005A_17') }}</span>
                    <span class="dat005-kpi__value dat005-kpi__value--danger">
                        {{ vm.staleDrivers.length }}
                    </span>
                </div>
            </section>

            <section v-if="vm.isLoading || vm.isRefreshing || vm.isEditing" class="dat005-state" role="status">
                <p class="dat005-state__text">{{ i18n('DAT005A_8') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat005-state" role="alert">
                <p class="dat005-state__text">{{ i18n('DAT005A_9') }}</p>
                <nts-button :text="'DAT005A_5'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat005-state" role="status">
                <p class="dat005-state__text">{{ i18n('DAT005A_8') }}</p>
            </section>

            <!-- Z-WORK: danh sách driver -->
            <template v-else>
                <section class="dat005-panel">
                    <header class="dat005-panel__head">
                        <h2 class="dat005-panel__title">{{ i18n('DAT005A_2') }}</h2>
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat005-drivers app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT005A_3') }}</th>
                                    <th scope="col">{{ i18n('DAT005A_4') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT005A_15') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT005A_16') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="d in vm.filteredDrivers"
                                    :key="d.driverId"
                                    :class="vm.rowClass(d)"
                                >
                                    <td>{{ d.maDriver }}</td>
                                    <td>
                                        <strong>{{ d.tenDriver }}</strong>
                                        <span class="dat005-unit">{{ d.donVi }}</span>
                                    </td>
                                    <td class="app-fin-table__num">{{ vm.formatAmount(d.giaTri) }}</td>
                                    <td class="app-fin-table__num">
                                        <span v-if="d.kyTruoc === null">—</span>
                                        <span v-else>{{ vm.formatAmount(d.kyTruoc) }}</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p v-if="vm.staleDriver" class="dat005-notice">
                        {{ i18n('DAT005A_17') }}
                    </p>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="vm.isRefreshing || vm.isLoading"
                        :text="'DAT005A_5'"
                        variant="primary"
                        @click="() => vm.onRefreshDriver()"
                    />
                    <nts-button
                        :disabled="vm.isEditing || vm.isLoading"
                        :text="'DAT005A_6'"
                        @click="() => vm.onEditDriver()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button
                        :disabled="vm.isLoading"
                        :text="'DAT005A_7'"
                        @click="() => vm.onExportDriver()"
                    />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./dat005.a.style.css"></style>