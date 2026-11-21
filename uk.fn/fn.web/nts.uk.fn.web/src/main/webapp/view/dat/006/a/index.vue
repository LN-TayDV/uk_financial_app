<script lang="ts" setup>
/**
 * DAT 006 — A: Nạp bulk dữ liệu
 * Template only — mọi logic/binding nằm ở `./dat006.a.vm.ts`.
 */
const vm = getModel('DAT006_A');
</script>

<template>
    <app-page-layout :max-width="1280" align="center" class="dat006-a-page">
        <app-form-layout class="dat006-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat006-error"
            />

            <!-- Z-CMD: loại dữ liệu / file / kỳ -->
            <section class="dat006-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT006A_1'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.bulkType"
                            :options="vm.typeOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onBulkTypeChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label />
                    <div class="uk-app-value-cell">
                        <span class="dat006-file">
                            <input
                                class="dat006-file__input"
                                type="file"
                                @change="() => vm.onFileSelect()"
                            />
                        </span>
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
                        <span class="cert-badge" :class="vm.certClass">{{ i18n(vm.loadStatusLabel) }}</span>
                    </div>
                </div>
            </section>

            <!-- Z-SUB: KPI -->
            <section v-if="vm.hasFile" class="dat006-kpis">
                <div class="dat006-kpi">
                    <span class="dat006-kpi__label">{{ i18n('DAT006A_15') }}</span>
                    <span class="dat006-kpi__value">{{ vm.totalRows }}</span>
                </div>
                <div class="dat006-kpi">
                    <span class="dat006-kpi__label">{{ i18n('DAT006A_16') }}</span>
                    <span class="dat006-kpi__value">{{ vm.loadedRows }}</span>
                </div>
                <div v-if="vm.errorRows > 0" class="dat006-kpi dat006-kpi--alert">
                    <span class="dat006-kpi__label">{{ i18n('DAT006A_17') }}</span>
                    <span class="dat006-kpi__value dat006-kpi__value--danger">{{ vm.errorRows }}</span>
                </div>
            </section>

            <section
                v-if="vm.isLoading || vm.isBulkLoading || vm.isValidating"
                class="dat006-state"
                role="status"
            >
                <p class="dat006-state__text">{{ i18n('DAT006A_8') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat006-state" role="alert">
                <p class="dat006-state__text">{{ i18n('DAT006A_10') }}</p>
                <nts-button :text="'DAT006A_5'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat006-state" role="status">
                <p class="dat006-state__text">{{ i18n('DAT006A_8') }}</p>
            </section>

            <!-- Z-WORK: bảng dòng -->
            <template v-else-if="vm.isLoaded || vm.isBulkResult">
                <section class="dat006-panel">
                    <header class="dat006-panel__head">
                        <h2 class="dat006-panel__title">{{ i18n('DAT006A_18') }}</h2>
                        <nts-checkbox
                            :model-value="vm.showErrorsOnly"
                            :text="'DAT006A_23'"
                            @update:model-value="(v: unknown) => vm.onErrorsFilterChange(v)"
                        />
                    </header>

                    <div class="uk-app-grid-host">
                        <table class="dat006-rows app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT006A_2') }}</th>
                                    <th scope="col">{{ i18n('DAT006A_3') }}</th>
                                    <th scope="col">{{ i18n('DAT006A_7') }}</th>
                                    <th scope="col">{{ i18n('DAT006A_24') }}</th>
                                    <th scope="col">{{ i18n('DAT006A_25') }}</th>
                                    <th scope="col">{{ i18n('DAT006A_26') }}</th>
                                    <th scope="col">{{ i18n('DAT006A_27') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="row in vm.filteredRows"
                                    :key="row.dong"
                                    :class="vm.rowClass(row)"
                                >
                                    <td>{{ row.dong }}</td>
                                    <td>{{ row.ma }}</td>
                                    <td>{{ row.truong }}</td>
                                    <td>{{ row.giaTriGoc }}</td>
                                    <td>{{ row.giaTriSau }}</td>
                                    <td>
                                        <span :class="['dat006-badge', vm.rowBadgeClass(row)]">
                                            {{ i18n(vm.rowStatusLabel(row)) }}
                                        </span>
                                    </td>
                                    <td>{{ row.thongBao }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p v-if="vm.errorRows > 0" class="dat006-notice">
                        {{ i18n('DAT006A_17') }}: {{ vm.errorRows }}
                    </p>
                </section>

                <!-- Kết quả nạp bulk -->
                <section v-if="vm.isBulkResult && vm.bulkResult" class="dat006-panel">
                    <h2 class="dat006-panel__title">{{ i18n('DAT006A_9') }}</h2>
                    <dl class="dat006-result">
                        <div class="dat006-result__row">
                            <dt>{{ i18n('DAT006A_15') }}</dt>
                            <dd>{{ vm.bulkResult.totalRows }}</dd>
                        </div>
                        <div class="dat006-result__row">
                            <dt>{{ i18n('DAT006A_16') }}</dt>
                            <dd>{{ vm.bulkResult.successRows }}</dd>
                        </div>
                        <div class="dat006-result__row">
                            <dt>{{ i18n('DAT006A_17') }}</dt>
                            <dd>{{ vm.bulkResult.errorRows }}</dd>
                        </div>
                        <div class="dat006-result__row">
                            <dt>{{ i18n('DAT006A_28') }}</dt>
                            <dd>{{ vm.bulkResult.loadHash }}</dd>
                        </div>
                    </dl>
                    <nts-button :text="'DAT006A_18'" @click="() => vm.onBackToRows()" />
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="!vm.canBulkLoad"
                        :text="'DAT006A_4'"
                        variant="primary"
                        @click="() => vm.onStartBulkLoad()"
                    />
                    <nts-button
                        :disabled="vm.isBulkLoading || vm.isLoading"
                        :text="'DAT006A_6'"
                        @click="() => vm.onValidateOnly()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button
                        :disabled="vm.isLoading"
                        :text="'DAT006A_5'"
                        @click="() => vm.onPreviewFile()"
                    />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./dat006.a.style.css"></style>