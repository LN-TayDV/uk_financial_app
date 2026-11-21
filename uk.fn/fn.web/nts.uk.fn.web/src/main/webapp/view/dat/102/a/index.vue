<script lang="ts" setup>
/**
 * DAT 102 — A: Mapping chỉ tiêu & quy tắc validate
 * Template only — mọi logic/binding nằm ở `./dat102.a.vm.ts`.
 */
const vm = getModel('DAT102_A');
</script>

<template>
    <app-page-layout :max-width="1440" align="center" class="dat102-a-page">
        <app-form-layout class="dat102-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat102-error"
            />

            <!-- Z-CMD: command bar -->
            <section class="dat102-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT102A_2'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.sourceId"
                            :options="vm.sourceOptions()"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onSourceChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT102A_16'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.regime"
                            :options="vm.regimeOptions()"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onRegimeChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT102A_43'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.entityType"
                            :options="vm.entityOptions()"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onEntityTypeChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label />
                    <div class="uk-app-value-cell">
                        <span class="cert-badge" :class="vm.certClass">{{ i18n(vm.mappingStatus) }}</span>
                    </div>
                </div>
            </section>

            <!-- Z-SUB: KPI strip -->
            <section v-if="!vm.isLoading && !vm.isError" class="dat102-kpis">
                <div class="dat102-kpi">
                    <span class="dat102-kpi__label">{{ i18n('DAT102A_12') }}</span>
                    <span class="dat102-kpi__value">{{ vm.total }}</span>
                </div>
                <div class="dat102-kpi">
                    <span class="dat102-kpi__label">{{ i18n('DAT102A_13') }}</span>
                    <span class="dat102-kpi__value">{{ vm.mappedCount }}</span>
                </div>
                <div v-if="vm.unmappedCount > 0" class="dat102-kpi dat102-kpi--alert">
                    <span class="dat102-kpi__label">{{ i18n('DAT102A_14') }}</span>
                    <span class="dat102-kpi__value dat102-kpi__value--danger">{{ vm.unmappedCount }}</span>
                </div>
                <div class="dat102-kpi">
                    <span class="dat102-kpi__label">{{ i18n('DAT102A_22') }}</span>
                    <span class="dat102-kpi__value">{{ vm.wcEnabledCount }}</span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="dat102-state" role="status">
                <p class="dat102-state__text">{{ i18n('DAT102A_39') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat102-state" role="alert">
                <p class="dat102-state__text">{{ i18n('DAT102A_7') }}</p>
                <nts-button :text="'DAT102A_42'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <!-- Z-WORK: mapping grid -->
                <section class="dat102-panel">
                    <header class="dat102-panel__head">
                        <h2 class="dat102-panel__title">{{ i18n('DAT102A_15') }}</h2>
                        <div class="fn-actions fn-actions--halves">
                            <div class="fn-actions__main">
                                <nts-button
                                    :text="'DAT102A_28'"
                                    :variant="'primary'"
                                    :disabled="!vm.canSave || vm.isSaving"
                                    @click="() => vm.onSave()"
                                />
                                <nts-button :text="'DAT102A_29'" @click="() => vm.onCancel()" />
                            </div>
                            <div class="fn-actions__support">
                                <nts-button
                                    :text="'DAT102A_3'"
                                    :disabled="vm.isImporting"
                                    @click="() => vm.onAddMapping()"
                                />
                                <nts-button
                                    :text="'DAT102A_4'"
                                    :disabled="!vm.canValidate"
                                    @click="() => vm.onValidate()"
                                />
                                <nts-button
                                    :text="'DAT102A_5'"
                                    :disabled="!vm.canExport"
                                    @click="() => vm.onExport()"
                                />
                                <nts-button
                                    :text="'DAT102A_30'"
                                    :disabled="vm.isImporting"
                                    @click="() => vm.onImportMap()"
                                />
                            </div>
                        </div>
                    </header>

                    <div v-if="vm.unmappedCount > 0" class="dat102-notice">
                        {{ vm.unmappedCount }} {{ i18n('DAT102A_38') }}
                    </div>

                    <div class="uk-app-grid-host">
                        <table class="dat102-grid app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT102A_17') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_18') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_19') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_20') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_43') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_21') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_22') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_23') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="r in vm.rowsView"
                                    :key="r.id"
                                    :class="vm.rowErrorClass(r)"
                                >
                                    <td class="dat102-mono">{{ r.maNoiBo }}</td>
                                    <td class="dat102-mono">{{ r.cotFile }}</td>
                                    <td class="dat102-mono">{{ r.maDongTT || '—' }}</td>
                                    <td>{{ r.nhanVN || '—' }}</td>
                                    <td>{{ r.loaiDuLieu }}</td>
                                    <td>
                                        <span
                                            v-if="r.packBatBuoc.length > 0"
                                            class="dat102-badge dat102-badge--draft"
                                        >
                                            {{ r.packLabel }}
                                        </span>
                                        <span v-else>—</span>
                                    </td>
                                    <td>
                                        <span :class="['dat102-badge', r.choPhepTinhWCTuCA_CL ? 'dat102-badge--ok' : 'dat102-badge--muted']">
                                            {{ r.choPhepTinhWCTuCA_CL ? 'ON' : 'OFF' }}
                                        </span>
                                    </td>
                                    <td>
                                        <span :class="['dat102-badge', r.statusClass]">{{ r.statusLabel }}</span>
                                    </td>
                                </tr>
                                <tr v-if="vm.isEmpty">
                                    <td colspan="8" class="dat102-empty">{{ i18n('DAT102A_6') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- Kết quả validate -->
                <section v-if="vm.validation" class="dat102-panel">
                    <header class="dat102-panel__head">
                        <h2 class="dat102-panel__title">{{ i18n('DAT102A_4') }}</h2>
                        <span :class="['dat102-badge', vm.validationValid ? 'dat102-badge--ok' : 'dat102-badge--error']">
                            {{ vm.validationValid ? 'PASS' : 'FAIL' }}
                        </span>
                    </header>

                    <div v-if="vm.validationErrors.length === 0" class="dat102-pass">
                        {{ vm.validationValid ? 'PASS' : 'FAIL' }}
                    </div>

                    <div v-else class="uk-app-grid-host">
                        <table class="dat102-errors app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col" class="app-fin-table__num">#</th>
                                    <th scope="col">Field</th>
                                    <th scope="col">Code</th>
                                    <th scope="col">Message</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="(e, i) in vm.validationErrors" :key="i">
                                    <td class="app-fin-table__num">{{ e.row }}</td>
                                    <td class="dat102-mono">{{ e.field }}</td>
                                    <td class="dat102-mono">{{ e.errorCode }}</td>
                                    <td class="dat102-sub">{{ e.message }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- Quy tắc pack -->
                <section class="dat102-panel">
                    <h2 class="dat102-panel__title">{{ i18n('DAT102A_27') }}</h2>
                    <div class="uk-app-grid-host">
                        <table class="dat102-packs app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">Pack</th>
                                    <th scope="col">{{ i18n('DAT102A_35') }}</th>
                                    <th scope="col">{{ i18n('DAT102A_36') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="p in vm.packRulesView" :key="p.packId">
                                    <td class="dat102-mono">{{ p.packId }}</td>
                                    <td class="dat102-mono">{{ p.requiredLabel }}</td>
                                    <td class="dat102-mono">{{ p.optionalLabel }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./dat102.a.style.css"></style>