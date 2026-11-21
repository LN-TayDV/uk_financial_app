<script lang="ts" setup>
/**
 * ACC 002 — A: Chi tiết tài khoản
 * Template only — mọi logic/binding nằm ở `./acc002.a.vm.ts`.
 */
const vm = getModel('ACC002_A');
</script>

<template>
    <app-page-layout :max-width="1440" align="center" class="acc002-a-page">
        <app-form-layout class="acc002-a-form">
            <ui-notification
                v-if="vm.errorMessage"
                :message="i18n(vm.errorMessage ?? '')"
                storage-key="acc002-error"
            />

            <!-- Z-CMD -->
            <section class="acc002-cmd">
                <div class="acc002-cmd__head">
                    <nts-button :text="'ACC002A_2'" size="small" @click="() => vm.onBack()" />
                    <h1 class="acc002-cmd__title">{{ i18n('ACC002A_1') }}</h1>
                    <span class="acc002-sub">{{ vm.account.accountNumber }}</span>
                </div>
                <div class="fn-actions fn-actions--halves">
                    <div class="fn-actions__main">
                        <nts-button
                            :text="'ACC002A_14'"
                            :variant="'primary'"
                            :disabled="vm.isLoading"
                            @click="() => vm.openDeposit()"
                        />
                        <nts-button
                            :text="'ACC002A_15'"
                            :variant="'primary'"
                            :disabled="vm.isLoading"
                            @click="() => vm.openWithdraw()"
                        />
                        <nts-button
                            :text="'ACC002A_17'"
                            :variant="'primary'"
                            :disabled="!vm.isLoaded && !vm.isEmpty"
                            @click="() => vm.onExport()"
                        />
                    </div>
                    <div class="fn-actions__support">
                        <nts-button
                            :text="'ACC002A_16'"
                            :disabled="vm.isLoading"
                            @click="() => vm.onRefresh()"
                        />
                    </div>
                </div>
                <span v-if="vm.statusLabel" class="acc002-sub">{{ i18n(vm.statusLabel) }}</span>
            </section>

            <!-- Z-SUB: balance card -->
            <section class="acc002-balance">
                <div class="acc002-balance__main">
                    <span class="acc002-balance__label">{{ i18n('ACC002A_5') }}</span>
                    <span class="acc002-balance__value">{{ vm.formatMoney(vm.account.totalBalance) }}</span>
                </div>
                <div class="acc002-balance__cell">
                    <span class="acc002-balance__label">{{ i18n('ACC002A_3') }}</span>
                    <span class="acc002-balance__item">{{ vm.formatMoney(vm.account.availableBalance) }}</span>
                </div>
                <div class="acc002-balance__cell">
                    <span class="acc002-balance__label">{{ i18n('ACC002A_4') }}</span>
                    <span class="acc002-balance__item">{{ vm.formatMoney(vm.account.pendingBalance) }}</span>
                </div>
            </section>

            <!-- Z-SUB: account info -->
            <section class="acc002-info">
                <div class="acc002-info__row">
                    <span class="acc002-info__label">{{ i18n('ACC002A_6') }}</span>
                    <span class="acc002-info__value">{{ vm.account.accountNumber }}</span>
                </div>
                <div class="acc002-info__row">
                    <span class="acc002-info__label">{{ i18n('ACC002A_7') }}</span>
                    <span class="acc002-info__value">{{ vm.account.bankName }}</span>
                </div>
                <div class="acc002-info__row">
                    <span class="acc002-info__label">{{ i18n('ACC002A_8') }}</span>
                    <span class="acc002-info__value">{{ vm.account.bankBranch }}</span>
                </div>
                <div class="acc002-info__row">
                    <span class="acc002-info__label">{{ i18n('ACC002A_9') }}</span>
                    <span class="acc002-info__value">{{ i18n(vm.accountTypeLabelOf(vm.account.type)) }}</span>
                </div>
                <div class="acc002-info__row">
                    <span class="acc002-info__label">{{ i18n('ACC002A_58') }}</span>
                    <span class="acc002-info__value">
                        {{ vm.formatMoney(vm.account.todayDepositAmount) }} / {{ vm.formatMoney(vm.account.dailyDepositLimit) }}
                        <span class="acc002-sub">({{ vm.depositLimitUsage }}%)</span>
                    </span>
                </div>
                <div class="acc002-info__row">
                    <span class="acc002-info__label">{{ i18n('ACC002A_59') }}</span>
                    <span class="acc002-info__value">
                        {{ vm.formatMoney(vm.account.todayWithdrawAmount) }} / {{ vm.formatMoney(vm.account.dailyWithdrawLimit) }}
                        <span class="acc002-sub">({{ vm.withdrawLimitUsage }}%)</span>
                    </span>
                </div>
            </section>

            <section v-if="vm.isLoading" class="acc002-state" role="status">
                <p class="acc002-state__text">{{ i18n('ACC002A_50') }}</p>
            </section>

            <section v-else-if="vm.isError" class="acc002-state" role="alert">
                <p class="acc002-state__text">{{ i18n('ACC002A_48') }}</p>
                <nts-button :text="'ACC002A_49'" @click="() => vm.onRetry()" />
            </section>

            <template v-else>
                <!-- Z-AUX: filter bar -->
                <section class="acc002-filter">
                    <div class="uk-app-form-row">
                        <nts-form-label :text="'ACC002A_39'" required />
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
                        <nts-form-label :text="'ACC002A_40'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="vm.filterType"
                                :options="vm.typeOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="(v: string | number | boolean | null) => vm.setFilterType(v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'ACC002A_41'" />
                        <div class="uk-app-value-cell">
                            <nts-combo-box
                                :model-value="vm.filterStatus"
                                :options="vm.statusOptions"
                                options-text="text"
                                options-value="value"
                                @update:model-value="(v: string | number | boolean | null) => vm.setFilterStatus(v)"
                            />
                        </div>
                    </div>

                    <div class="uk-app-form-row">
                        <nts-form-label :text="'ACC002A_42'" />
                        <div class="uk-app-value-cell">
                            <nts-text-editor
                                :model-value="vm.filterSearch"
                                @update:model-value="(v: string) => vm.setFilterSearch(v)"
                            />
                            <span class="acc002-sub">{{ i18n('ACC002A_43') }}</span>
                        </div>
                    </div>

                    <div class="fn-actions">
                        <nts-button
                            :text="'ACC002A_44'"
                            :variant="'primary'"
                            size="small"
                            :disabled="!vm.hasDraftFilter"
                            @click="() => vm.applyFilters()"
                        />
                        <nts-button
                            :text="'ACC002A_45'"
                            size="small"
                            :disabled="!vm.hasDraftFilter && !vm.hasAppliedFilter"
                            @click="() => vm.clearFilters()"
                        />
                    </div>
                </section>

                <!-- Z-WORK: tabs -->
                <div class="acc002-tabs" role="tablist">
                    <button
                        v-for="tab in vm.tabOptions"
                        :key="tab.id"
                        type="button"
                        role="tab"
                        class="acc002-tab"
                        :class="{'acc002-tab--active': vm.activeTab === tab.id}"
                        :aria-selected="vm.activeTab === tab.id"
                        @click="() => vm.setTab(tab.id)"
                    >
                        {{ i18n(tab.label) }}
                    </button>
                </div>

                <section class="acc002-panel">
                    <p v-if="vm.isEmpty" class="acc002-state__text" role="status">
                        {{ i18n('ACC002A_47') }}
                    </p>

                    <template v-else>
                        <div class="acc002-table-wrap">
                            <table class="app-fin-table acc002-grid">
                                <thead>
                                    <tr>
                                        <th scope="col">
                                            <button type="button" class="acc002-sort" @click="() => vm.toggleSort()">
                                                {{ i18n('ACC002A_18') }}
                                            </button>
                                        </th>
                                        <th scope="col">{{ i18n('ACC002A_19') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_20') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_21') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_22') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_23') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_24') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_25') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_26') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_27') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_28') }}</th>
                                        <th scope="col">{{ i18n('ACC002A_68') }}</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    <tr v-for="row in vm.pagedRows" :key="row.id">
                                        <td>{{ vm.formatDate(row.date) }}</td>
                                        <td class="acc002-mono">{{ row.reference }}</td>
                                        <td>{{ i18n(row.typeLabel) }}</td>
                                        <td>{{ row.description }}</td>
                                        <td>{{ row.counterparty }}</td>
                                        <td class="app-fin-table__num acc002-num--in">
                                            {{ row.isInflow ? vm.formatMoney(row.netAmount) : '—' }}
                                        </td>
                                        <td class="app-fin-table__num acc002-num--out">
                                            {{ row.isInflow ? '—' : vm.formatMoney(row.netAmount) }}
                                        </td>
                                        <td class="app-fin-table__num">{{ vm.formatMoney(row.fee) }}</td>
                                        <td class="app-fin-table__num" :class="vm.amountClassOf(row)">
                                            {{ vm.formatSigned(row) }}
                                        </td>
                                        <td class="app-fin-table__num">
                                            {{ vm.formatMoney(row.balanceAfter) }}
                                            <span v-if="row.isPending" class="acc002-sub">
                                                ({{ i18n('ACC002A_56') }})
                                            </span>
                                        </td>
                                        <td>
                                            <span class="acc002-badge" :class="row.statusClass">
                                                {{ i18n(row.statusLabel) }}
                                            </span>
                                        </td>
                                        <td>
                                            <nts-button
                                                :text="'ACC002A_68'"
                                                size="small"
                                                @click="() => vm.selectTransaction(row.id)"
                                            />
                                        </td>
                                    </tr>
                                </tbody>
                            </table>
                        </div>

                        <p class="acc002-sub">
                            {{ i18n('ACC002A_69') }}:
                            <span class="acc002-num--in">{{ vm.formatMoney(vm.sumInflow) }}</span>
                            /
                            <span class="acc002-num--out">{{ vm.formatMoney(vm.sumOutflow) }}</span>
                            =
                            <strong>{{ vm.formatMoney(vm.netView) }}</strong>
                        </p>

                        <div v-if="vm.showPagination" class="acc002-pager">
                            <span class="acc002-sub">
                                {{ i18n('ACC002A_51') }}: {{ vm.pageLabel() }}
                            </span>
                            <span class="acc002-pager__size">
                                {{ i18n('ACC002A_52') }}:
                                <button
                                    v-for="size in vm.pageSizeOptions"
                                    :key="size"
                                    type="button"
                                    class="acc002-chip"
                                    :class="{'acc002-chip--on': vm.pageSize === size}"
                                    @click="() => vm.changePageSize(size)"
                                >
                                    {{ size }}
                                </button>
                            </span>
                            <span class="acc002-pager__nav">
                                <nts-button
                                    :text="'ACC002A_53'"
                                    size="small"
                                    :disabled="!vm.hasPrevPage"
                                    @click="() => vm.prevPage()"
                                />
                                <nts-button
                                    :text="'ACC002A_54'"
                                    size="small"
                                    :disabled="!vm.hasNextPage"
                                    @click="() => vm.nextPage()"
                                />
                            </span>
                        </div>
                    </template>
                </section>
            </template>
        </app-form-layout>
    </app-page-layout>
</template>

<style scoped src="./acc002.a.style.css"></style>