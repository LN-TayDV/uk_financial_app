<script lang="ts" setup>
/**
 * DAT 001 — A: Trung tâm & Ma trận sẵn sàng dữ liệu
 * Template only — mọi logic/binding nằm ở `./dat001.a.vm.ts`.
 */
const vm = getModel('DAT001_A');
</script>

<template>
    <app-page-layout :max-width="1200" align="center" class="dat001-a-page">
        <app-form-layout class="dat001-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage)"
                storage-key="dat001-error"
            />

            <!-- Z-CMD: bộ lọc kỳ + chuẩn kế toán + tab -->
            <section class="dat001-cmd">
                <div class="uk-app-form-row">
                    <nts-form-label :text="'DAT001A_1'" required />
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
                    <nts-form-label :text="'DAT001A_16'" />
                    <div class="uk-app-value-cell">
                        <span class="dat001-readonly">{{ vm.accountingStandard }}</span>
                    </div>
                </div>

                <nav class="dat001-tabs" role="tablist">
                    <button
                        :aria-selected="vm.isTabActive('current')"
                        :class="{'dat001-tab--active': vm.isTabActive('current')}"
                        class="dat001-tab"
                        role="tab"
                        type="button"
                        @click="() => vm.setTab('current')"
                    >
                        {{ i18n('DAT001A_10') }}
                    </button>
                    <button
                        :aria-selected="vm.isTabActive('history')"
                        :class="{'dat001-tab--active': vm.isTabActive('history')}"
                        class="dat001-tab"
                        role="tab"
                        type="button"
                        @click="() => vm.setTab('history')"
                    >
                        {{ i18n('DAT001A_18') }}
                    </button>
                </nav>
            </section>

            <!-- Z-SUB: KPI strip -->
            <section class="dat001-kpis">
                <div class="dat001-kpi">
                    <span class="dat001-kpi__label">{{ i18n('DAT001A_14') }}</span>
                    <span class="dat001-kpi__value">{{ vm.readyCount }}/{{ vm.totalPacks }}</span>
                    <span class="dat001-kpi__sub">{{ vm.overallReadyPct }}%</span>
                </div>
                <div class="dat001-kpi">
                    <span class="dat001-kpi__label">{{ i18n('DAT001A_18') }}</span>
                    <span class="dat001-kpi__value">{{ vm.historyCoverage }}/{{ vm.historyTotal }}</span>
                </div>
                <div class="dat001-kpi">
                    <span class="dat001-kpi__label">{{ i18n('DAT001A_17') }}</span>
                    <span class="dat001-kpi__value">{{ vm.missingPeriodCount }}</span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="dat001-state" role="status">
                <p class="dat001-state__text">{{ i18n('DAT001A_12') }}</p>
            </section>

            <section v-else-if="vm.isError" class="dat001-state" role="alert">
                <p class="dat001-state__text">{{ i18n('DAT001A_12') }}</p>
                <nts-button :text="'DAT001A_19'" @click="() => vm.onRetry()" />
            </section>

            <section v-else-if="vm.isEmpty" class="dat001-state" role="status">
                <h2 class="dat001-state__title">{{ i18n('DAT001A_7') }}</h2>
                <p class="dat001-state__text">{{ i18n('DAT001A_8') }}</p>
            </section>

            <!-- TAB: KỲ HIỆN TẠI -->
            <template v-else-if="vm.isTabActive('current')">
                <section class="dat001-work">
                    <section class="dat001-panel">
                        <h2 class="dat001-panel__title">{{ i18n('DAT001A_11') }}</h2>

                        <div class="uk-app-grid-host">
                            <table class="dat001-matrix app-fin-table">
                                <thead>
                                    <tr>
                                        <th scope="col">Pack</th>
                                        <th v-for="source in vm.sources" :key="source" scope="col">
                                            {{ source }}
                                        </th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="pack in vm.packs" :key="pack.packId">
                                        <th scope="row">{{ pack.label }}</th>
                                        <td v-for="source in vm.sources" :key="source">
                                            <button
                                                :class="['dat001-badge', vm.cellClass(vm.cellStatus(pack, source))]"
                                                type="button"
                                                @click="() => vm.openSource(pack, source)"
                                            >
                                                {{ i18n(vm.cellLabelKey(vm.cellStatus(pack, source))) }}
                                            </button>
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>
                    </section>

                    <section class="dat001-panel">
                        <h2 class="dat001-panel__title">{{ i18n('DAT001A_15') }}</h2>

                        <ul class="dat001-todo">
                            <li v-for="(item, idx) in vm.todoList" :key="idx" class="dat001-todo__item">
                                <span :class="['dat001-priority', `dat001-priority--${item.priority.toLowerCase()}`]">
                                    {{ item.priority }}
                                </span>
                                <span class="dat001-todo__action">{{ item.action }}</span>
                            </li>
                        </ul>
                    </section>
                </section>
            </template>

            <!-- TAB: LỊCH SỬ ĐA KỲ -->
            <template v-else>
                <section v-if="vm.showMissingPeriodBanner" class="dat001-banner" role="alert">
                    <span>{{ i18n('DAT001A_17') }}</span>
                    <nts-button :text="'DAT001A_3'" @click="() => vm.onLoadHistoryBulk()" />
                </section>

                <section class="dat001-panel">
                    <h2 class="dat001-panel__title">{{ i18n('DAT001A_18') }}</h2>

                    <div class="uk-app-grid-host">
                        <table class="dat001-history app-fin-table">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('DAT001A_1') }}</th>
                                    <th scope="col">BCTC</th>
                                    <th scope="col">AR/AP</th>
                                    <th scope="col">NH</th>
                                    <th scope="col" class="app-fin-table__num">{{ i18n('DAT001A_14') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="row in vm.history" :key="row.periodId">
                                    <th scope="row">{{ row.periodId }}</th>
                                    <td>{{ row.bctc ? '✓' : '✗' }}</td>
                                    <td>{{ row.arAp ? '✓' : '✗' }}</td>
                                    <td>{{ row.nh ? '✓' : '✗' }}</td>
                                    <td class="app-fin-table__num">{{ row.pctReady }}%</td>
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
                        :disabled="vm.isBusy"
                        :text="'DAT001A_19'"
                        variant="primary"
                        @click="() => vm.onRefresh()"
                    />
                    <nts-button
                        :disabled="!vm.canPublishDraft || vm.isBusy"
                        :text="'DAT001A_4'"
                        @click="() => vm.onPublishDraft()"
                    />
                    <nts-button
                        :disabled="!vm.canCertify"
                        :text="'DAT001A_5'"
                        @click="() => vm.onCertifyPeriod()"
                    />
                </div>
                <div class="fn-actions__support">
                    <nts-button :text="'DAT001A_2'" @click="() => vm.onOpenSource()" />
                    <nts-button :text="'DAT001A_3'" @click="() => vm.onLoadHistoryBulk()" />
                    <nts-button :text="'DAT001A_6'" @click="() => vm.onDownloadTemplate()" />
                </div>
            </div>
        </template>
    </app-page-layout>
</template>

<style src="./dat001.a.style.css"></style>