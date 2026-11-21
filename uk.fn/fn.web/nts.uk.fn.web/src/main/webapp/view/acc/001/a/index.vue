<script lang="ts" setup>
/**
 * ACC 001 — A: Chi tiết Dòng tiền & Thanh khoản
 * Template only — mọi logic/binding nằm ở `./acc001.a.vm.ts`.
 */
const vm = getModel('ACC001_A');
</script>

<template>
    <app-page-layout :max-width="1440" align="center" class="acc001-a-page">
        <app-form-layout class="acc001-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage ?? '')"
                storage-key="acc001-error"
            />

            <!-- Z-CMD -->
            <section class="acc001-cmd">
                <div class="acc001-cmd__head">
                    <nts-button :text="'ACC001A_2'" size="small" @click="() => vm.onHome()" />
                    <h1 class="acc001-cmd__title">{{ i18n('ACC001A_1') }}</h1>
                </div>
                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button
                            :text="'ACC001A_3'"
                            :variant="'primary'"
                            :disabled="!vm.isLoaded && !vm.isEmpty"
                            @click="() => vm.onExport()"
                        />
                    </div>
                    <div class="fn-actions__support">
                        <nts-button
                            :text="'ACC001A_4'"
                            :disabled="vm.isBusy"
                            @click="() => vm.onRefresh()"
                        />
                    </div>
                </div>
                <span v-if="vm.statusLabel" class="acc001-sub">{{ i18n(vm.statusLabel) }}</span>
            </section>

            <!-- Z-SUB: KPI strip -->
            <section class="acc001-kpis">
                <div class="acc001-kpi">
                    <span class="acc001-kpi__label">{{ i18n('ACC001A_5') }}</span>
                    <span class="acc001-kpi__value acc001-num--in">{{ vm.formatMoney(vm.totalInflow) }}</span>
                </div>
                <div class="acc001-kpi">
                    <span class="acc001-kpi__label">{{ i18n('ACC001A_6') }}</span>
                    <span class="acc001-kpi__value acc001-num--out">{{ vm.formatMoney(vm.totalOutflow) }}</span>
                </div>
                <div class="acc001-kpi">
                    <span class="acc001-kpi__label">{{ i18n('ACC001A_7') }}</span>
                    <span
                        class="acc001-kpi__value"
                        :class="vm.netFlow.value >= 0 ? 'acc001-num--in' : 'acc001-num--out'"
                    >
                        {{ vm.formatMoney(vm.netFlow) }}
                    </span>
                </div>
                <div class="acc001-kpi" :class="{'acc001-kpi--alert': vm.isBreach}">
                    <span class="acc001-kpi__label">{{ i18n('ACC001A_8') }}</span>
                    <span class="acc001-kpi__value">{{ vm.formatMoney(vm.safetyThreshold) }}</span>
                    <span v-if="vm.isBreach" class="acc001-badge acc001-badge--error">
                        {{ i18n('ACC001A_38') }}: {{ vm.formatDate(vm.breachDate ?? '') }}
                    </span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="acc001-state" role="status">
                <p class="acc001-state__text">{{ i18n('ACC001A_31') }}</p>
            </section>

            <section v-else-if="vm.isError" class="acc001-state" role="alert">
                <p class="acc001-state__text">{{ i18n('ACC001A_33') }}</p>
                <nts-button :text="'ACC001A_34'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <!-- Z-AUX: filter bar -->
                <section class="acc001-filter">
                    <div class="acc001-filter__period">
                        <nts-form-label :text="'ACC001A_12'" />
                        <div class="acc001-period">
                            <nts-button
                                :text="'ACC001A_13'"
                                size="small"
                                @click="() => vm.prevPeriod()"
                            />
                            <span class="acc001-period__value">{{ vm.periodLabel(vm.period) }}</span>
                            <nts-button
                                :text="'ACC001A_14'"
                                size="small"
                                @click="() => vm.nextPeriod()"
                            />
                        </div>
                    </div>

                    <div class="acc001-filter__chips">
                        <span class="acc001-filter__label">{{ i18n('ACC001A_15') }}</span>
                        <button
                            v-for="opt in vm.categoryOptions"
                            :key="opt.value"
                            type="button"
                            class="acc001-chip"
                            :class="{'acc001-chip--on': vm.filterCategory.includes(opt.value)}"
                            :aria-pressed="vm.filterCategory.includes(opt.value)"
                            @click="() => vm.toggleCategory(opt.value)"
                        >
                            {{ i18n(opt.label) }}
                        </button>
                    </div>

                    <div class="acc001-filter__chips">
                        <span class="acc001-filter__label">{{ i18n('ACC001A_16') }}</span>
                        <button
                            v-for="opt in vm.statusOptions"
                            :key="opt.value"
                            type="button"
                            class="acc001-chip"
                            :class="{'acc001-chip--on': vm.filterStatus.includes(opt.value)}"
                            :aria-pressed="vm.filterStatus.includes(opt.value)"
                            @click="() => vm.toggleStatus(opt.value)"
                        >
                            {{ i18n(opt.label) }}
                        </button>
                    </div>

                    <div class="acc001-filter__chips">
                        <span class="acc001-filter__label">{{ i18n('ACC001A_17') }}</span>
                        <button
                            v-for="opt in vm.typeOptions"
                            :key="opt.value"
                            type="button"
                            class="acc001-chip"
                            :class="{'acc001-chip--on': vm.filterType.includes(opt.value)}"
                            :aria-pressed="vm.filterType.includes(opt.value)"
                            @click="() => vm.toggleType(opt.value)"
                        >
                            {{ i18n(opt.label) }}
                        </button>
                    </div>

                    <div class="acc001-filter__row">
                        <nts-date-range-picker
                            :start="vm.filterDateFrom === '' ? null : vm.filterDateFrom"
                            :end="vm.filterDateTo === '' ? null : vm.filterDateTo"
                            @update:start="(v: string | null) => vm.setDateFrom(v)"
                            @update:end="(v: string | null) => vm.setDateTo(v)"
                        />
                        <div class="fn-actions">
                            <nts-button
                                :text="'ACC001A_20'"
                                :variant="'primary'"
                                size="small"
                                :disabled="!vm.hasDraftFilter || vm.dateRangeInvalid"
                                @click="() => vm.applyFilters()"
                            />
                            <nts-button
                                :text="'ACC001A_21'"
                                size="small"
                                :disabled="!vm.hasDraftFilter && !vm.hasAppliedFilter"
                                @click="() => vm.clearFilters()"
                            />
                        </div>
                    </div>

                    <p v-if="vm.dateRangeInvalid" class="acc001-notice" role="alert">
                        {{ i18n('ACC001A_58') }}
                    </p>
                </section>

                <!-- Z-WORK: tabs -->
                <div class="acc001-tabs" role="tablist">
                    <button
                        v-for="tab in vm.tabOptions"
                        :key="tab.id"
                        type="button"
                        role="tab"
                        class="acc001-tab"
                        :class="{'acc001-tab--active': vm.activeTab === tab.id}"
                        :aria-selected="vm.activeTab === tab.id"
                        @click="() => vm.setTab(tab.id)"
                    >
                        {{ i18n(tab.label) }}
                    </button>
                </div>

                <!-- TAB: DANH SÁCH -->
                <section v-if="vm.activeTab === 'list'" class="acc001-panel">
                    <p v-if="vm.isEmpty" class="acc001-state__text" role="status">
                        {{ i18n('ACC001A_32') }}
                    </p>

                    <template v-else>
                        <div class="acc001-table-wrap">
                            <table class="app-fin-table acc001-grid">
                                <thead>
                                    <tr>
                                        <th scope="col">
                                            <button type="button" class="acc001-sort" @click="() => vm.toggleSort('date')">
                                                {{ i18n('ACC001A_22') }}
                                            </button>
                                        </th>
                                        <th scope="col">{{ i18n('ACC001A_23') }}</th>
                                        <th scope="col">{{ i18n('ACC001A_24') }}</th>
                                        <th scope="col">{{ i18n('ACC001A_25') }}</th>
                                        <th scope="col">
                                            <button type="button" class="acc001-sort" @click="() => vm.toggleSort('amount')">
                                                {{ i18n('ACC001A_26') }}
                                            </button>
                                        </th>
                                        <th scope="col">{{ i18n('ACC001A_27') }}</th>
                                        <th scope="col">{{ i18n('ACC001A_28') }}</th>
                                        <th scope="col">{{ i18n('ACC001A_29') }}</th>
                                        <th scope="col">{{ i18n('ACC001A_30') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr
                                        v-for="row in vm.pagedMovements"
                                        :key="row.id"
                                        :class="{'acc001-row--breach': row.isBreachDate}"
                                    >
                                        <td>{{ vm.formatDate(row.date) }}</td>
                                        <td class="acc001-mono">{{ row.reference }}</td>
                                        <td>{{ row.description }}</td>
                                        <td>{{ i18n(vm.categoryLabel(row.category)) }}</td>
                                        <td class="app-fin-table__num" :class="vm.amountClassOf(row)">
                                            {{ vm.formatSigned(row) }}
                                        </td>
                                        <td class="app-fin-table__num">{{ vm.formatMoney(row.netAmount) }}</td>
                                        <td class="app-fin-table__num">{{ vm.formatMoney(row.cumulative) }}</td>
                                        <td>
                                            <span class="acc001-badge" :class="vm.statusClassOf(row.status)">
                                                {{ i18n(vm.statusLabelOf(row.status)) }}
                                            </span>
                                        </td>
                                        <td>
                                            <nts-button
                                                :text="'ACC001A_45'"
                                                size="small"
                                                @click="() => vm.selectMovement(row.id)"
                                            />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <div class="acc001-pager">
                            <span class="acc001-sub">
                                {{ i18n('ACC001A_41') }}: {{ vm.pageLabel() }}
                            </span>
                            <span class="acc001-pager__size">
                                {{ i18n('ACC001A_42') }}:
                                <button
                                    v-for="size in vm.pageSizeOptions"
                                    :key="size"
                                    type="button"
                                    class="acc001-chip"
                                    :class="{'acc001-chip--on': vm.pageSize === size}"
                                    @click="() => vm.changePageSize(size)"
                                >
                                    {{ size }}
                                </button>
                            </span>
                            <span class="acc001-pager__nav">
                                <nts-button
                                    :text="'ACC001A_43'"
                                    size="small"
                                    :disabled="!vm.hasPrevPage"
                                    @click="() => vm.prevPage()"
                                />
                                <nts-button
                                    :text="'ACC001A_44'"
                                    size="small"
                                    :disabled="!vm.hasNextPage"
                                    @click="() => vm.nextPage()"
                                />
                            </span>
                        </div>
                    </template>
                </section>

                <!-- TAB: PHÂN BỔ -->
                <section v-else-if="vm.activeTab === 'category'" class="acc001-panel">
                    <h2 class="acc001-panel__title">{{ i18n('ACC001A_39') }}</h2>

                    <div class="acc001-filter__row">
                        <span class="acc001-filter__label">{{ i18n('ACC001A_46') }}</span>
                        <button
                            type="button"
                            class="acc001-chip"
                            :class="{'acc001-chip--on': vm.chartViewMode === 'amount'}"
                            @click="() => vm.setChartViewMode('amount')"
                        >
                            {{ i18n('ACC001A_47') }}
                        </button>
                        <button
                            type="button"
                            class="acc001-chip"
                            :class="{'acc001-chip--on': vm.chartViewMode === 'net'}"
                            @click="() => vm.setChartViewMode('net')"
                        >
                            {{ i18n('ACC001A_48') }}
                        </button>
                    </div>

                    <nts-chart :option="vm.categoryChartOption" height="280px" />

                    <div class="acc001-table-wrap">
                        <table class="app-fin-table acc001-grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('ACC001A_25') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_5') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_6') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_7') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_61') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="item in vm.categoryItems" :key="item.category">
                                    <td>
                                        <button
                                            type="button"
                                            class="acc001-link"
                                            @click="() => vm.filterByCategory(item.category)"
                                        >
                                            {{ i18n(vm.categoryLabel(item.category)) }}
                                        </button>
                                    </td>
                                    <td class="app-fin-table__num">{{ vm.formatMoney(item.inflowAmount) }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatMoney(item.outflowAmount) }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatMoney(item.totalAmount) }}</td>
                                    <td class="app-fin-table__num">{{ item.percentageOfTotal }}%</td>
                                </tr>
                            </tbody>
                        </table>
                    </div>
                </section>

                <!-- TAB: XU HƯỚNG -->
                <section v-else-if="vm.activeTab === 'trend'" class="acc001-panel">
                    <h2 class="acc001-panel__title">{{ i18n('ACC001A_40') }}</h2>

                    <div class="acc001-filter__row">
                        <nts-button
                            :text="'ACC001A_49'"
                            size="small"
                            @click="() => vm.resetTrendZoom()"
                        />
                    </div>

                    <nts-chart :option="vm.trendChartOption" height="280px" />

                    <div class="acc001-table-wrap">
                        <table class="app-fin-table acc001-grid">
                            <thead>
                                <tr>
                                    <th scope="col">{{ i18n('ACC001A_22') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_5') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_6') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_28') }}</th>
                                    <th scope="col">{{ i18n('ACC001A_38') }}</th>
                                </tr>
                            </thead>
                            <tbody>
                                <tr v-for="point in vm.trendPoints" :key="point.date">
                                    <td>{{ vm.formatDate(point.date) }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatMoney(point.inflow) }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatMoney(point.outflow) }}</td>
                                    <td class="app-fin-table__num">{{ vm.formatMoney(point.cumulative) }}</td>
                                    <td>
                                        <span v-if="point.isBreachDate" class="acc001-badge acc001-badge--error">
                                            {{ point.breachDepth === null ? '' : vm.formatMoney(point.breachDepth) }}
                                        </span>
                                        <span v-else class="acc001-sub">—</span>
                                    </td>
                                </tr>
                            </tbody>
                        </table>
                    </div>

                    <div class="acc001-kpis">
                        <div class="acc001-kpi">
                            <span class="acc001-kpi__label">{{ i18n('ACC001A_5') }}</span>
                            <span class="acc001-kpi__value">{{ vm.formatMoney(vm.trendSummary.avgDailyInflow) }}</span>
                        </div>
                        <div class="acc001-kpi">
                            <span class="acc001-kpi__label">{{ i18n('ACC001A_6') }}</span>
                            <span class="acc001-kpi__value">{{ vm.formatMoney(vm.trendSummary.avgDailyOutflow) }}</span>
                        </div>
                        <div class="acc001-kpi">
                            <span class="acc001-kpi__label">{{ i18n('ACC001A_28') }}</span>
                            <span class="acc001-kpi__value">{{ vm.formatMoney(vm.trendSummary.avgBalance) }}</span>
                        </div>
                    </div>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>