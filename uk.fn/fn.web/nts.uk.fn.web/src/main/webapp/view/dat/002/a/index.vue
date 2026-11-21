<script lang="ts" setup>
/**
 * DAT 002 — A: Bộ BCTC
 * Template only — mọi logic/binding nằm ở `./dat002.a.vm.ts`.
 */
const vm = getModel('DAT002_A');
</script>

<template>
    <app-page-layout :max-width="1200" align="center" class="dat002-a-page">
        <app-form-layout class="dat002-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat002-error"
            />

            <!-- Z-CMD -->
            <section class="dat002-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT002A_12'" required />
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
                    <nts-form-label :text="'DAT002A_16'" />
                    <div class="uk-app-value-cell">
                        <nts-combo-box
                            :model-value="vm.accountingStandard"
                            :options="vm.standardOptions"
                            options-text="text"
                            options-value="value"
                            @update:model-value="(v: string | number | boolean | null) => vm.onStandardChange(v)"
                        />
                    </div>
                </div>

                <div class="uk-app-form-row">
                    <nts-form-label />
                    <div class="uk-app-value-cell">
                        <span class="cert-badge" :class="vm.certClass">{{ i18n(vm.certLabel) }}</span>
                    </div>
                </div>

                <nav class="dat002-tabs" role="tablist">
                    <button
                        v-for="tab in vm.statementTabs"
                        :key="tab.id"
                        :aria-selected="vm.isStatementTabActive(tab.id)"
                        :class="{'dat002-tab--active': vm.isStatementTabActive(tab.id)}"
                        class="dat002-tab"
                        role="tab"
                        type="button"
                        @click="() => vm.setStatementTab(tab.id)"
                    >
                        {{ tab.labelKey }}
                    </button>
                </nav>

                <nav class="dat002-tabs" role="tablist">
                    <button
                        :aria-selected="vm.isTabActive('grid')"
                        :class="{'dat002-tab--active': vm.isTabActive('grid')}"
                        class="dat002-tab"
                        role="tab"
                        type="button"
                        @click="() => vm.setTab('grid')"
                    >
                        {{ i18n('DAT002A_1') }}
                    </button>
                    <button
                        :aria-selected="vm.isTabActive('history')"
                        :class="{'dat002-tab--active': vm.isTabActive('history')}"
                        class="dat002-tab"
                        role="tab"
                        type="button"
                        @click="() => vm.setTab('history')"
                    >
                        {{ i18n('DAT002A_11') }}
                    </button>
                </nav>
            </section>

            <section v-if="vm.isLoading" class="dat002-state" role="status">
                <p class="dat002-state__text">{{ i18n('DAT002A_2') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat002-state" role="alert">
                <p class="dat002-state__text">{{ i18n('DAT002A_2') }}</p>
                <nts-button :text="'DAT002A_8'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.certifiedLock" class="dat002-banner" role="alert">
                <span>{{ i18n('DAT002A_15') }}</span>
            </section>

            <section v-else-if="vm.isEmpty" class="dat002-state" role="status">
                <p class="dat002-state__text">{{ i18n('DAT002A_13') }}</p>
            </section>

            <!-- TAB: LỊCH SỬ VERSION -->
            <template v-else-if="vm.isTabActive('history')">
                <section class="dat002-panel">
                    <h2 class="dat002-panel__title">{{ i18n('DAT002A_11') }}</h2>

                    <div class="uk-app-grid-host">
                        <table class="dat002-versions app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">Version</th>
                                    <th scope="col">Hash</th>
                                    <th scope="col">Ngày tạo</th>
                                    <th scope="col">Người tạo</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="v in vm.versions" :key="v.version">
                                    <td>{{ v.version }}</td>
                                    <td>{{ v.hash }}</td>
                                    <td>{{ v.createdAt }}</td>
                                    <td>{{ v.createdBy }}</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>
            </template>

            <!-- TAB: BỘ CHỈ TIÊU -->
            <template v-else>
                <section class="dat002-panel">
                    <h2 class="dat002-panel__title">{{ i18n('DAT002A_1') }}</h2>

                    <div class="uk-app-grid-host">
                        <table class="dat002-items app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT002A_17') }}</th>
                                    <th scope="col">{{ i18n('DAT002A_18') }}</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT002A_19') }}</th>
                                    <th scope="col">{{ i18n('DAT002A_20') }}</th>
                                    <th scope="col">{{ i18n('DAT002A_21') }}</th>
                                    <th scope="col">{{ i18n('DAT002A_22') }}</th>
                                    <th v-if="vm.showDelta" scope="col" class="app-fin-table__num">
                                        {{ i18n('DAT002A_3') }}
                                    </th>
                                    <th scope="col">{{ i18n('DAT002A_14') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="item in vm.items" :key="item.maChiTieu">
                                    <td>{{ item.maChiTieu }}</td>
                                    <td>{{ item.nhanVN }}</td>
                                    <td class="app-fin-table__num">{{ item.giaTri ?? '—' }}</td>
                                    <td>{{ item.donVi }}</td>
                                    <td>{{ item.packBatBuoc.join(', ') }}</td>
                                    <td>{{ item.nguonCotFile }}</td>
                                    <td v-if="vm.showDelta" class="app-fin-table__num">
                                        {{ vm.deltaPercent(item) === null ? '—' : `${vm.deltaPercent(item)!.toFixed(2)}%` }}
                                    </td>
                                    <td>
                                        <span v-if="item.loiValidate" class="dat002-error">{{ item.loiValidate }}</span>
                                        <span v-else>—</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <p v-if="vm.errorCount > 0" class="dat002-error" role="alert">
                        {{ i18n('DAT002A_14') }}: {{ vm.errorCount }}
                    </p>
                </section>
            </template>
        </app-form-layout>

        <template #actions>
            <div class="fn-actions fn-actions--halves">
                <div class="fn-actions__main">
                    <nts-button
                        :disabled="vm.isImporting || vm.certifiedLock"
                        :text="'DAT002A_8'"
                        variant="primary"
                        @click="() => vm.onImportFile()"
                    />
                    <nts-button
                        :disabled="vm.publishDisabled || vm.isPublishing"
                        :text="'DAT002A_11'"
                        @click="() => vm.onPublishDraft()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button :text="'DAT002A_9'" @click="() => vm.onPreview()" />
                    <nts-button
                        :disabled="vm.isComparing || vm.items.length === 0"
                        :text="'DAT002A_10'"
                        @click="() => vm.onCompare()"
                    />
                    <nts-button :text="'DAT002A_11'" @click="() => vm.onExportDraft()" />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./dat002.a.style.css"></style>