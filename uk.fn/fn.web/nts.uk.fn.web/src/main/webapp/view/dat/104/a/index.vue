<script lang="ts" setup>
/**
 * DAT 104 — A: Lịch sử validation & xử lý lỗi
 * Template only — mọi logic/binding nằm ở `./dat104.a.vm.ts`.
 */
const vm = getModel('DAT104_A');
</script>

<template>
    <app-page-layout :max-width="1440" align="center" class="dat104-a-page">
        <app-form-layout class="dat104-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat104-error"
            />

            <!-- Z-CMD: lịch sử lượt chạy -->
            <section class="dat104-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT104A_4'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.selectedRunId"
                            :options="vm.runOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onSelectRun(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label />
                    <div class="uk-app-value-cell">
                        <span class="cert-badge" :class="vm.historyClass">{{ i18n(vm.historyStatus) }}</span>
                    </div>
                </div>

                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button
                            :text="'DAT104A_5'"
                            :variant="'primary'"
                            :disabled="vm.isBusy || !vm.selectedRunId"
                            @click="() => vm.onRerun()"
                        />
                        <nts-button :text="'DAT104A_6'" :disabled="vm.isBusy" @click="() => vm.onExport('history')" />
                        <nts-button :text="'DAT104A_7'" :disabled="vm.isBusy || !vm.hasHistory" @click="() => vm.onClearHistory()" />
                    </div>
                    <div class="fn-actions__support">
                        <nts-button :text="'DAT104A_49'" :disabled="vm.isBusy || !vm.hasHistory" @click="() => vm.onExport('errors')" />
                    </div>
                </div>
            </section>

            <!-- Z-SUB: KPI lịch sử + summary lỗi -->
            <section v-if="!vm.isLoading && !vm.isError" class="dat104-kpis">
                <div class="dat104-kpi">
                    <span class="dat104-kpi__label">{{ i18n('DAT104A_17') }}</span>
                    <span class="dat104-kpi__value">{{ vm.totalRuns }}</span>
                </div>
                <div class="dat104-kpi">
                    <span class="dat104-kpi__label">{{ i18n('DAT104A_2') }}</span>
                    <span class="dat104-kpi__value">{{ vm.passCount }}</span>
                </div>
                <div class="dat104-kpi" :class="{'dat104-kpi--alert': vm.failCount > 0}">
                    <span class="dat104-kpi__label">{{ i18n('DAT104A_3') }}</span>
                    <span class="dat104-kpi__value" :class="{'dat104-kpi__value--danger': vm.failCount > 0}">
                        {{ vm.failCount }}
                    </span>
                </div>
                <div class="dat104-kpi">
                    <span class="dat104-kpi__label">{{ i18n('DAT104A_39') }}</span>
                    <span class="dat104-kpi__value">
                        {{ vm.summary.validRows }} / {{ vm.summary.totalRows }}
                    </span>
                </div>
                <div class="dat104-kpi" :class="{'dat104-kpi--alert': vm.summary.errorCount > 0}">
                    <span class="dat104-kpi__label">{{ i18n('DAT104A_36') }}</span>
                    <span class="dat104-kpi__value" :class="{'dat104-kpi__value--danger': vm.summary.errorCount > 0}">
                        {{ vm.summary.errorCount }}
                    </span>
                </div>
                <div class="dat104-kpi" :class="{'dat104-kpi--alert': vm.summary.warningCount > 0}">
                    <span class="dat104-kpi__label">{{ i18n('DAT104A_37') }}</span>
                    <span class="dat104-kpi__value">{{ vm.summary.warningCount }}</span>
                </div>
                <div class="dat104-kpi">
                    <span class="dat104-kpi__label">{{ i18n('DAT104A_38') }}</span>
                    <span class="dat104-kpi__value">{{ vm.summary.infoCount }}</span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="dat104-state" role="status">
                <p class="dat104-state__text">{{ i18n('DAT104A_1') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat104-state" role="alert">
                <p class="dat104-state__text">{{ i18n('DAT104A_9') }}</p>
                <nts-button :text="'DAT104A_5'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <!-- SECTION 1: bộ lọc -->
                <section class="dat104-panel">
                    <h2 class="dat104-panel__title">{{ i18n('DAT104A_21') }}</h2>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT104A_20'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="vm.filterDataType"
                                :options="vm.dataTypeOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="(v: string | number | boolean | null) => vm.onFilterDataType(v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT104A_42'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="vm.filterSeverity"
                                :options="vm.severityOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="(v: string | number | boolean | null) => vm.onFilterSeverity(v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT104A_19'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="vm.filterSourceSystem"
                                :options="vm.sourceOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="(v: string | number | boolean | null) => vm.onFilterSource(v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'DAT104A_43'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="vm.filterTimeRange"
                                :options="vm.timeRangeOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="(v: string | number | boolean | null) => vm.onFilterTimeRange(v)"
                            />
                        </div>
                    </div>

                    <div class="fn-actions fn-actions--halves">
                        <div class="fn-actions__main">
                            <nts-button :text="'DAT104A_47'" :disabled="vm.selectableIds.length === 0" @click="() => vm.onSelectAll()" />
                            <nts-button :text="'DAT104A_48'" :disabled="!vm.hasSelection" @click="() => vm.onClearSelection()" />
                        </div>
                        <div class="fn-actions__support">
                            <span class="dat104-sub">
                                {{ vm.selectionCount }} / {{ vm.filteredErrors.length }}
                            </span>
                        </div>
                    </div>
                </section>

                <!-- SECTION 2: danh sách lỗi -->
                <section class="dat104-panel">
                    <header class="dat104-panel__head">
                        <h2 class="dat104-panel__title">{{ i18n('DAT104A_18') }}</h2>
                        <div class="fn-actions fn-actions--halves">
                            <div class="fn-actions__main">
                                <nts-button :text="'DAT104A_32'" :disabled="!vm.canBulk" @click="() => vm.onBulkAccept()" />
                                <nts-button
                                    :text="'DAT104A_33'"
                                    :disabled="!vm.canBulk"
                                    @click="() => vm.onBulkCorrect()"
                                />
                                <nts-button :text="'DAT104A_34'" :disabled="!vm.canBulk" @click="() => vm.onBulkSkip()" />
                            </div>
                            <div class="fn-actions__support">
                                <span class="dat104-sub">{{ vm.unprocessedCount }}</span>
                            </div>
                        </div>
                    </header>

                    <div v-if="!vm.hasHistory" class="dat104-empty">{{ i18n('DAT104A_8') }}</div>

                    <div v-else class="uk-app-grid-host">
                        <table class="dat104-grid app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col" class="app-fin-table__num">#</th>
                                    <th scope="col">{{ i18n('DAT104A_18') }}</th>
                                    <th scope="col">{{ i18n('DAT104A_19') }}</th>
                                    <th scope="col">{{ i18n('DAT104A_20') }}</th>
                                    <th scope="col">{{ i18n('DAT104A_42') }}</th>
                                    <th scope="col">{{ i18n('DAT104A_21') }}</th>
                                    <th scope="col">{{ i18n('DAT104A_24') }}</th>
                                    <th scope="col">{{ i18n('DAT104A_22') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr
                                    v-for="(row, i) in vm.filteredErrors"
                                    :key="row.id"
                                    :class="{
                                        'dat104-row--selected': row.id === vm.selectedErrorId,
                                        'dat104-row--done': vm.isProcessed(row),
                                    }"
                                    @click="() => vm.onSelectError(row.id)"
                                >
                                    <td class="app-fin-table__num">
                                        <input
                                            type="checkbox"
                                            :checked="vm.isSelected(row.id)"
                                            @click.stop
                                            @change="() => vm.onToggleSelect(row.id)"
                                        />
                                        {{ i + 1 }}
                                    </td>
                                    <td class="dat104-mono">{{ row.validationRuleId }}</td>
                                    <td>{{ row.sourceSystem }}</td>
                                    <td class="dat104-mono">{{ row.dataType }}</td>
                                    <td>
                                        <span :class="['dat104-badge', vm.severityClass(row.severity)]">
                                            {{ i18n(vm.severityLabel(row.severity)) }}
                                        </span>
                                    </td>
                                    <td>{{ row.errorDescription }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatValue(row.invalidValue) }}</td>
                                    <td>
                                        <span :class="['dat104-badge', vm.actionClass(row.actionTaken)]">
                                            {{ i18n(vm.actionLabel(row.actionTaken)) }}
                                        </span>
                                    </td>
                                </tr>
                                <tr v-if="vm.isEmpty">
                                    <td colspan="8" class="dat104-empty">{{ i18n('DAT104A_8') }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- SECTION 3: chi tiết lỗi -->
                <section v-if="vm.detailVisible" class="dat104-panel">
                    <h2 class="dat104-panel__title">{{ i18n('DAT104A_23') }}</h2>

                    <div class="dat104-detail">
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_18'" />
                            <div class="uk-app-value-cell dat104-mono">{{ vm.selectedError?.validationRuleId }}</div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_19'" />
                            <div class="uk-app-value-cell">{{ vm.selectedError?.sourceSystem }}</div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_20'" />
                            <div class="uk-app-value-cell dat104-mono">{{ vm.selectedError?.dataType }}</div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_21'" />
                            <div class="uk-app-value-cell">{{ vm.selectedError?.errorDescription }}</div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_24'" />
                            <div class="uk-app-value-cell app-fin-table__num">
                                {{ vm.formatValue(vm.selectedError?.invalidValue) }}
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_25'" />
                            <div class="uk-app-value-cell">
                                <nts-number-editor
                                    :model-value="Number(vm.correctionDraft)"
                                    @update:model-value="(v: number | null) => vm.onCorrectionDraftChange(v)"
                                />
                                <span class="dat104-sub">
                                    {{ vm.formatValue(vm.selectedError?.suggestedCorrection) }}
                                </span>
                            </div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_26'" />
                            <div class="uk-app-value-cell dat104-mono">{{ vm.selectedError?.recordId }}</div>
                        </div>
                        <div class="uk-app-form-row">
                            <nts-form-label :text="'DAT104A_27'" />
                            <div class="uk-app-value-cell dat104-mono">{{ vm.detailRecordJson }}</div>
                        </div>
                    </div>

                    <div class="fn-actions fn-actions--halves">
                        <div class="fn-actions__main">
                            <nts-button
                                :text="'DAT104A_28'"
                                :disabled="vm.detailProcessed || vm.isBusy"
                                @click="() => vm.onAccept(vm.selectedErrorId)"
                            />
                            <nts-button
                                :text="'DAT104A_29'"
                                :disabled="vm.detailProcessed || vm.isBusy"
                                @click="() => vm.onCorrect(vm.selectedErrorId)"
                            />
                            <nts-button
                                :text="'DAT104A_30'"
                                :disabled="vm.detailProcessed || vm.isBusy"
                                @click="() => vm.onSkip(vm.selectedErrorId)"
                            />
                        </div>
                        <div class="fn-actions__support">
                            <nts-combo-box
                                :model-value="''"
                                :options="vm.ruleOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="(v: string | number | boolean | null) => vm.onApplyRule(vm.selectedErrorId, String(v ?? ''))"
                            />
                            <nts-button
                                :text="'DAT104A_31'"
                                :disabled="vm.detailProcessed || vm.isBusy"
                                @click="() => vm.onBulkApplyRule('ABS')"
                            />
                        </div>
                    </div>

                    <div v-if="vm.detailProcessed" class="dat104-sub">
                        {{ i18n('DAT104A_50') }}: {{ i18n(vm.actionLabel(vm.selectedError?.actionTaken)) }}
                    </div>
                </section>

                <p v-else class="dat104-sub">{{ i18n('DAT104A_55') }}</p>

                <p v-if="vm.isProcessing" class="dat104-sub">{{ i18n('DAT104A_54') }}</p>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>

<style src="./dat104.a.style.css"></style>