<script lang="ts" setup>
/**
 * DAT 200 — A: Chi tiết tập dữ liệu
 * Template only — mọi logic/binding nằm ở `./dat200.a.vm.ts`.
 */
const vm = getModel('DAT200_A');
</script>

<template>
    <app-page-layout :max-width="1280" align="center" class="dat200-a-page">
        <app-form-layout class="dat200-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat200-error"
            />

            <!-- Z-CMD: Quay lại / Xuất / Làm mới -->
            <section class="dat200-cmd">
                <div class="dat200-cmd__head">
                    <h1 class="dat200-cmd__title">{{ i18n('DAT200A_1') }}</h1>
                    <span v-if="vm.dataset" class="dat200-cmd__code">{{ vm.dataset.maTap }}</span>
                </div>
                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button
                            :text="'DAT200A_3'"
                            :variant="'primary'"
                            :disabled="!vm.canExport"
                            @click="() => vm.onExport()"
                        />
                        <nts-button
                            :text="'DAT200A_4'"
                            :disabled="vm.isBusy"
                            @click="() => vm.onRefresh()"
                        />
                    </div>
                    <div class="fn-actions__support">
                        <nts-button :text="'DAT200A_2'" @click="() => vm.onBack()" />
                    </div>
                </div>
                <span v-if="vm.statusLabel" class="dat200-sub">{{ i18n(vm.statusLabel) }}</span>
            </section>

            <section v-if="vm.isLoading" class="dat200-state" role="status">
                <p class="dat200-state__text">{{ i18n('DAT200A_13') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat200-state" role="alert">
                <p class="dat200-state__text">{{ i18n('DAT200A_34') }}</p>
                <nts-button :text="'DAT200A_18'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat200-state" role="status">
                <p class="dat200-state__text">{{ i18n('DAT200A_17') }}</p>
            </section>

            <template v-else-if="vm.dataset">
                <!-- Z-WORK: tab strip -->
                <div class="dat200-tabs" role="tablist">
                    <button
                        v-for="tab in vm.tabOptions"
                        :key="tab.id"
                        type="button"
                        role="tab"
                        class="dat200-tab"
                        :class="{'dat200-tab--active': vm.activeTab === tab.id}"
                        :aria-selected="vm.activeTab === tab.id"
                        @click="() => vm.setTab(tab.id)"
                    >
                        {{ i18n(tab.label) }}
                    </button>
                </div>

                <!-- TAB: TỔNG QUAN -->
                <section v-if="vm.activeTab === 'OVERVIEW'" class="dat200-panel">
                    <h2 class="dat200-panel__title">{{ i18n('DAT200A_1') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT200A_9'" />
                        <div class="uk-app-value-cell">
                            <span class="dat200-mono">{{ vm.dataset.maTap }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT200A_10'" />
                        <div class="uk-app-value-cell">
                            <span>{{ vm.dataset.tenTap }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT200A_11'" />
                        <div class="uk-app-value-cell">
                            <span class="dat200-num">{{ vm.formatNumber(vm.dataset.soDong) }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT200A_31'" />
                        <div class="uk-app-value-cell">
                            <span class="dat200-num">{{ vm.dataset.soCot }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT200A_12'" />
                        <div class="uk-app-value-cell">
                            <span>{{ vm.formatDateTime(vm.dataset.ngayTao) }}</span>
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT200A_30'" />
                        <div class="uk-app-value-cell">
                            <span>{{ vm.formatDateTime(vm.dataset.capNhatLanCuoi) }}</span>
                        </div>
                    </div>
                </section>

                <!-- TAB: SCHEMA -->
                <section v-else-if="vm.activeTab === 'SCHEMA'" class="dat200-panel">
                    <h2 class="dat200-panel__title">{{ i18n('DAT200A_19') }}</h2>
                    <span class="dat200-sub">
                        {{ i18n('DAT200A_31') }}: {{ vm.dataset.soCot }} ·
                        {{ i18n('DAT200A_32') }}: {{ vm.requiredFieldCount }}
                    </span>

                    <div class="dat200-table-wrap">
                        <table class="app-fin-table dat200-grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT200A_20') }}</th>
                                    <th scope="col">{{ i18n('DAT200A_21') }}</th>
                                    <th scope="col">{{ i18n('DAT200A_22') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="field in vm.dataset.schema" :key="field.tenTruong">
                                    <td class="dat200-mono">{{ field.tenTruong }}</td>
                                    <td>{{ field.kieuDuLieu }}</td>
                                    <td>
                                        <span
                                            class="dat200-badge"
                                            :class="field.batBuoc ? 'dat200-badge--req' : ''"
                                        >
                                            {{ i18n(vm.fieldRequiredLabel(field)) }}
                                        </span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- TAB: MẪU DỮ LIỆU -->
                <section v-else-if="vm.activeTab === 'SAMPLE'" class="dat200-panel">
                    <h2 class="dat200-panel__title">{{ i18n('DAT200A_23') }}</h2>

                    <div class="dat200-table-wrap">
                        <table class="app-fin-table dat200-grid">
                            <thead>
                                <tr>
                                    <th
                                        v-for="col in vm.dataset.sampleColumns"
                                        :key="col"
                                        scope="col"
                                    >
                                        {{ col }}
                                    </th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(row, idx) in vm.dataset.sample" :key="idx">
                                    <td v-for="(cell, i) in row.cells" :key="i" class="dat200-mono">
                                        {{ cell }}
                                    </td>
                                </tr>
                                <tr v-if="vm.dataset.sample.length === 0">
                                    <td :colspan="vm.dataset.sampleColumns.length">
                                        {{ i18n('DAT200A_17') }}
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- TAB: CHẤT LƯỢNG -->
                <section v-else-if="vm.activeTab === 'QUALITY'" class="dat200-panel">
                    <h2 class="dat200-panel__title">{{ i18n('DAT200A_24') }}</h2>

                    <div class="dat200-kpis">
                        <div v-for="metric in vm.qualityRows" :key="metric.maChiSo" class="dat200-kpi">
                            <span class="dat200-kpi__label">{{ i18n(metric.label) }}</span>
                            <span class="dat200-kpi__value">{{ vm.formatMetric(metric) }}</span>
                        </div>
                    </div>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>